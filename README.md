# Green Bean Campus Cafe

CSI-513 Mobile Application Development - Assignment 1.
An Expo Router app for the university cafe (Part A) plus written answers on
where the cafe should keep its data (Part B).

## Run it

```bash
npm install
npx expo start
```

## What it does

- **Q1 Menu List:** `app/index.js` shows the cafe name and 5 items in a
  `FlatList`, the line "5 items on the menu" (from the array length), and
  "No items found" when the array is empty.
- **Q2 Menu Card:** `components/MenuCard.js` shows name, price ("Rs. 120") and
  details in a card; "No details yet" when details is missing.
- **Q3 Order Total:** tapping a card adds it to the order; "Items: N" and
  "Total: Rs. X" update after each tap; **Clear Order** (`handleClear`) resets both.
- **Part B:** see `PART-B.md`.

## Menu

| Item | Price |
| --- | --- |
| Karak Chai | Rs. 80 |
| Aloo Samosa | Rs. 40 |
| Chicken Karahi Rice | Rs. 320 |
| Club Sandwich | Rs. 280 |
| Cold Coffee | Rs. 220 |
