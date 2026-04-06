export type TileCategory = 'number' | 'dragon' | 'wind';

export interface BaseTile {
  id: string;
  category: TileCategory;
  name: string;
}

export interface NumberTile extends BaseTile {
  category: 'number';
  faceValue: number; 
  suit: 'bamboo' | 'character' | 'dot';
}

export interface NonNumberTile extends BaseTile {
  category: 'dragon' | 'wind';
}

export type Tile = NumberTile | NonNumberTile;

export interface GameState {
  status: 'landing' | 'playing' | 'gameover';
  score: number;
  drawPile: Tile[];
  discardPile: Tile[];
  currentHand: Tile[];
  previousHand: Tile[] | null;
  reshuffleCount: number;
  dynamicValues: Record<string, number>; 
  leaderboard: number[];
  gameOverReason: string;
}