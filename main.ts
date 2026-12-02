import { mkdirSync as makeDir, writeFileSync as writeText } from "node:fs";
const LINES = [
  "Cheddar Brûlée Toast",
  "1 thick slice sourdough; 40 g grated sharp cheddar; 1 tsp Dijon mustard; 2 tsp brown sugar; a pinch of black pepper.",
  "Toast until deeply golden, with crisp, lacy edges.",
  "Spread the mustard in the thinnest glossy layer; pile the cheddar right to the crust.",
  "Scatter the sugar and pepper evenly over the cheese.",
  "Grill on high for 1-2 minutes, watching closely, until the cheddar bubbles and the sugar melts into an amber, glassy shell.",
  "Rest 30 seconds so it crackles, then bite: molten salty cheddar, a shattering caramel crust, warm mustard tang beneath.",
];
makeDir("/output", { recursive: true });
writeText("/output/entry.txt", LINES.join("\n") + "\n", "utf8");
