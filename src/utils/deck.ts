import type { Tile } from "../types";

const SUITS = ['bamboo', 'character', 'dot'] as const;
const WINDS = ['East', 'South', 'West', 'North'];
const DRAGONS = ['Red', 'Green', 'White'];

export const generateDeck = (): Tile[] => {
  const deck: Tile[] = [];
  let idCounter = 0;

  for (let copy = 0; copy < 4; copy++) {
  
    SUITS.forEach(suit => {
      for (let i = 1; i <= 9; i++) {
        deck.push({ id: `num-${suit}-${i}-${idCounter++}`, category: 'number', suit, faceValue: i, name: `${i} ${suit}` });
      }
    });

    WINDS.forEach(wind => {
      deck.push({ id: `wind-${wind}-${idCounter++}`, category: 'wind', name: `${wind} Wind` });
    });

    DRAGONS.forEach(dragon => {
      deck.push({ id: `dragon-${dragon}-${idCounter++}`, category: 'dragon', name: `${dragon} Dragon` });
    });
  }
  return shuffle(deck);
};

export const shuffle = (array: any[]) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export const initialDynamicValues = (): Record<string, number> => {
  const values: Record<string, number> = {};
  WINDS.forEach(w => values[`${w} Wind`] = 5);
  DRAGONS.forEach(d => values[`${d} Dragon`] = 5);
  return values;
};