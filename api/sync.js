// Shared storage for Stall Till, backed by Upstash Redis (added from the Vercel dashboard).
//
//   GET  /api/sync?since=<rev>              -> changes since <rev>
//   POST /api/sync {since, ops:[[id,json]]} -> saves ops, then returns changes since <rev>
//
// Response: {rev, menu: <json string or null>, orders: [[id, json], ...]}
// Each order is stored once by id. A deleted order is stored as {"id":..,"_del":1}
// so other phones learn about the delete. "__menu" holds the menu and offer switches.

// Vercel names these KV_REST_API_URL / KV_REST_API_TOKEN, or <PREFIX>_KV_REST_API_URL if a custom
// prefix was chosen when connecting the database; Upstash's own names also work.
function env(...suffixes) {
  for (const sfx of suffixes) if (process.env[sfx]) return process.env[sfx];
  for (const sfx of suffixes) {
    const k = Object.keys(process.env).find((key) => key.endsWith("_" + sfx) && process.env[key]);
    if (k) return process.env[k];
  }
}
const URL_ = env("KV_REST_API_URL", "UPSTASH_REDIS_REST_URL");
const TOKEN = env("KV_REST_API_TOKEN", "UPSTASH_REDIS_REST_TOKEN");

// Runs inside Redis, so a write and the read that follows it happen in one step.
const SCRIPT = `
local since = tonumber(ARGV[1]) or 0
local rev = tonumber(redis.call('GET', 'stall:rev') or '0')
if #ARGV > 1 then
  rev = redis.call('INCR', 'stall:rev')
  for i = 2, #ARGV, 2 do
    local id, val = ARGV[i], ARGV[i + 1]
    if id == '__menu' then
      redis.call('SET', 'stall:menu', val)
      redis.call('SET', 'stall:menurev', rev)
    else
      redis.call('HSET', 'stall:orders', id, val)
      redis.call('ZADD', 'stall:changes', rev, id)
    end
  end
end
if since > rev then since = 0 end
local out = {rev, ''}
local mr = tonumber(redis.call('GET', 'stall:menurev') or '0')
if mr > since then out[2] = redis.call('GET', 'stall:menu') or '' end
local ids = redis.call('ZRANGEBYSCORE', 'stall:changes', '(' .. since, '+inf')
for s = 1, #ids, 500 do
  local chunk = {}
  for i = s, math.min(s + 499, #ids) do chunk[#chunk + 1] = ids[i] end
  local vals = redis.call('HMGET', 'stall:orders', unpack(chunk))
  for i = 1, #chunk do
    out[#out + 1] = chunk[i]
    out[#out + 1] = vals[i] or ''
  end
end
return out
`;

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!URL_ || !TOKEN) {
    return res.status(500).json({ error: "No database connected. In Vercel, add Upstash Redis to this project (Storage tab), then redeploy." });
  }
  let since = 0, ops = [];
  if (req.method === "GET") {
    since = Number(req.query.since) || 0;
  } else if (req.method === "POST") {
    let body = req.body || {};
    if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = {}; } }
    since = Number(body.since) || 0;
    ops = Array.isArray(body.ops) ? body.ops : [];
  } else {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (ops.length > 2000) return res.status(400).json({ error: "Too many changes in one request" });
  const args = [String(Math.max(0, Math.floor(since)))];
  for (const op of ops) {
    if (!Array.isArray(op) || typeof op[0] !== "string" || typeof op[1] !== "string" || !op[0] || op[0].length > 64 || op[1].length > 2000000) {
      return res.status(400).json({ error: "Bad change" });
    }
    try { JSON.parse(op[1]); } catch (e) { return res.status(400).json({ error: "Bad change" }); }
    args.push(op[0], op[1]);
  }
  try {
    const r = await fetch(URL_, {
      method: "POST",
      headers: { Authorization: "Bearer " + TOKEN, "Content-Type": "application/json" },
      body: JSON.stringify(["EVAL", SCRIPT, "0", ...args]),
    });
    const j = await r.json();
    if (!r.ok || j.error) return res.status(502).json({ error: "Database error: " + (j.error || r.status) });
    const a = j.result || [0, ""];
    const out = { rev: Number(a[0]) || 0, menu: a[1] || null, orders: [] };
    for (let i = 2; i < a.length; i += 2) if (a[i + 1]) out.orders.push([a[i], a[i + 1]]);
    return res.status(200).json(out);
  } catch (e) {
    return res.status(502).json({ error: "Could not reach the database" });
  }
};
