# Stall Till

A point-of-sale app for a one-person drinks and snacks stall, made for a phone. It is a single HTML file with no server, no build step and no internet needed once it's open.

## Getting started

1. Open `Stall Till App.html` in a phone browser (Chrome on Android or Safari on iPhone).
2. Optional: use **Add to Home Screen** so it opens full screen like an app.
3. Always use the **same phone and the same browser**. Your sales are saved in that browser only.

## How it works

The app has four tabs.

### Sell
- Items are shown as tiles, filtered by category chips (Natural Vibes, Ocean Dreams, Cloud Nine, Hot Sips, Sweet & Savory).
- Tap a tile to add one; tap again to add more. Use **−** on the tile to remove one.
- Tap **Confirm order** in the bottom bar to review the order, add a note, and send it to the queue.
- Customers pay when the order is served, not when it is placed.
- Offers are added automatically (see [Offers](#offers)). Free items and reminders such as "Add 1 more mocktail to get one free" appear just above the Confirm order bar, and tiles show a "+1 free" tag.

### Orders
- **To make** lists the orders waiting, oldest first. An order waiting more than 5 minutes is marked as late.
- **Served · Collect payment** opens the payment screen. Pick a quick cash amount (Exact, 500, 1,000, 2,000, 5,000) or type one in. The app shows the change to give, or how much is still owed.
- **Cancel order** removes an order (it can be undone).
- Free items are marked on each ticket and on the payment screen, along with the discount.
- Orders served today are listed below the queue, with cash taken and change given.

### Reports
- Choose a period: Today, 7 days, 30 days or All time. Only served and paid orders count.
- Shows profit, revenue, items sold, number of orders and the average order value, plus how many items were given free through offers and what they were worth.
- **Items**: best sellers, ranked by number sold or by profit, and a list of items with no sales.
- **Busy hours**: items sold per hour, with the busiest hour called out.
- **By day**: orders, items, revenue and profit for each day (not shown for Today).
- **Export to Excel**: downloads `stall-sales_<date>_<time>.xlsx` with four sheets: Summary, Items, By Day and Every Sale. Every Sale has a **Free** column, and free items count towards cost but not revenue. The file is built inside the page, so this works offline. If the download is blocked, you can copy the data as text instead.

### Menu
- Edit each item's name, price, cost and category, or delete it.
- **Cost** is what one item costs you to make; it is used to work out profit.
- **Add photo** uses your own picture for an item (cropped to a square and shrunk to keep storage small). Without a photo, a built-in picture or drawing is used.
- **+ Add item** adds a new item to the current category.
- **Offers**: tick or untick each offer to turn it on or off.
- **Delete all sales** clears sales history, for use after testing. Menu items are kept.

## Offers

These match the price board and are on by default. You can turn either one off in the Menu tab.

| Offer | How it works in the app |
|---|---|
| **Buy 2 mocktails, get 1 free** | For every 2 mocktails, a free mocktail is added automatically. It starts as the same drink as the cheaper of the two, and **Change** lets the customer pick any mocktail up to that price. Mocktails are all items in Natural Vibes, Ocean Dreams and Cloud Nine. |
| **Buy 3 chicken tacos, get 1 free** | For every 3 tacos, a 4th taco is added free automatically, so 4 tacos cost Rs 450. |

You only tap the items the customer pays for; the free ones are added for you.

**Example:** a customer buys Mystic Clouds (Rs 400) and Emerald Crush (Rs 250) and pays Rs 650. The free mocktail is capped at Rs 250, the price of the cheaper drink. A free Emerald Crush is added, and **Change** lets them swap it for Crystal Lemonade, Punchi Mango, Kandy Kiss, Sunset Dreams or Mermaid Lagoon. Dearer drinks such as Blue Moon or Mystic Clouds aren't offered.

If an order has more than 2 mocktails, they are paired from most to least expensive, and each pair gets one free drink capped at the cheaper one in that pair.

Free items are recorded with each order. Their cost still counts in profit, but they add nothing to revenue.

## Other features
- **Undo** (top of the screen) reverses the last 40 changes: orders, payments, cancellations and menu edits.
- Today's takings and the number of paid and waiting orders are always shown in the header.
- The screen is kept awake while the app is open (where the browser supports it).
- Light vibration on taps, where the phone supports it.
- Prices are in Sri Lankan rupees (Rs).

## Default menu

| Code | Item | Price (Rs) | Cost (Rs) | Category |
|---|---|---:|---:|---|
| M1 | Crystal Lemonade | 150 | 105 | Natural Vibes |
| M2 | Punchi Mango | 250 | 115 | Natural Vibes |
| M3 | Kandy Kiss | 250 | 115 | Natural Vibes |
| M4 | Sunset Dreams | 250 | 115 | Natural Vibes |
| M5 | Emerald Crush | 250 | 115 | Ocean Dreams |
| M6 | Blue Moon | 350 | 175 | Ocean Dreams |
| M7 | Mermaid Lagoon | 250 | 185 | Ocean Dreams |
| M8 | Love Spell | 350 | 180 | Cloud Nine |
| M9 | Mystic Clouds | 400 | 195 | Cloud Nine |
| M10 | Rainbow Potion | 350 | 165 | Cloud Nine |
| M11 | Goldfish Ocean | 350 | 170 | Cloud Nine |
| H1 | Milk Tea | 100 | 50 | Hot Sips |
| H2 | Nescafe Coffee | 150 | 80 | Hot Sips |
| H3 | Hot Chocolate | 200 | 100 | Hot Sips |
| D1 | Pineapple Biscuit Pudding | 300 | 110 | Sweet & Savory |
| S1 | Chicken Taco (one taco) | 150 | 45 | Sweet & Savory |

Prices match the December 2026 price board. Phones that already have the app update to these prices the next time it opens. Costs, photos and any items you added yourself stay as they were. All of these can be changed in the Menu tab.

## Your data
- Everything (menu, orders, photos) is stored in the browser's `localStorage` under the key `stall_v3`.
- Nothing is sent anywhere. Clearing the browser's site data, switching browsers or changing phones will lose it.
- **Back up often** by downloading the Excel file from Reports.
- Data from older versions (`stall_menu_v2`, `stall_day`) is moved over automatically the first time the app opens.
- On phones already using the app, the old "Chicken Taco (Pack of 4)" becomes a single "Chicken Taco", and its cost is divided by 4.

## Project files

| File | What it is |
|---|---|
| `Stall Till App.html` | The whole app: markup, styles, script and built-in item pictures |
| `README.md` | This file |
