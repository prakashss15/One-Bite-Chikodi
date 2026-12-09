import { cardsA } from "./cardsA";
import { cardsB } from "./cardsB";
export const menu = [...cardsA, ...cardsB];
export const itemCount = menu.reduce(
  (sum, category) => sum + category.items.length,
  0,
);
