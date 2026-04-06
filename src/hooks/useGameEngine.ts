import { useState, useCallback } from 'react';
import { type GameState, type Tile } from '../types';
import { generateDeck, initialDynamicValues, shuffle } from '../utils/deck';

const HAND_SIZE = 3; 

export const useGameEngine = () => {
  const [state, setState] = useState<GameState>({
    status: 'landing',
    score: 0,
    drawPile: [],
    discardPile: [],
    currentHand: [],
    previousHand: null,
    reshuffleCount: 0,
    dynamicValues: initialDynamicValues(),
    leaderboard: [1500, 1200, 950, 800, 500], 
    gameOverReason: ''
  });

  const getHandValue = (hand: Tile[], values: Record<string, number>) => {
    return hand.reduce((total, tile) => {
      if (tile.category === 'number') return total + tile.faceValue;
      return total + values[tile.name];
    }, 0);
  };

  const dealHand = (currentDrawPile: Tile[], currentDiscard: Tile[], reshuffles: number) => {
    let draw = [...currentDrawPile];
    let discard = [...currentDiscard];
    let newReshuffles = reshuffles;

    if (draw.length < HAND_SIZE) {
      newReshuffles += 1;
      if (newReshuffles >= 3) return { newHand: [], remainingDraw: draw, newDiscard: discard, newReshuffles, gameOver: true, reason: "Draw pile empty for the 3rd time." }; // [cite: 33]
      
      const freshDeck = generateDeck();
      draw = shuffle([...draw, ...discard, ...freshDeck]);
      discard = [];
    }

    const newHand = draw.splice(0, HAND_SIZE);
    return { newHand, remainingDraw: draw, newDiscard: discard, newReshuffles, gameOver: false, reason: "" };
  };

  const startGame = useCallback(() => {
    const deck = generateDeck();
    const { newHand, remainingDraw } = dealHand(deck, [], 0);
    
    setState(prev => ({
      ...prev,
      status: 'playing',
      score: 0,
      drawPile: remainingDraw,
      discardPile: [],
      currentHand: newHand,
      previousHand: null,
      reshuffleCount: 0,
      dynamicValues: initialDynamicValues(),
      gameOverReason: ''
    }));
  }, []);

  const placeBet = (betType: 'higher' | 'lower') => {
    const currentVal = getHandValue(state.currentHand, state.dynamicValues);
    
    const { newHand, remainingDraw, newDiscard, newReshuffles, gameOver, reason } = dealHand(
      state.drawPile, 
      [...state.discardPile, ...state.currentHand], 
      state.reshuffleCount
    );

    if (gameOver) {
      endGame(reason);
      return;
    }

    const nextVal = getHandValue(newHand, state.dynamicValues);
    const isWin = (betType === 'higher' && nextVal > currentVal) || (betType === 'lower' && nextVal < currentVal);
    
    const newValues = { ...state.dynamicValues };
    let valueHitZeroOrTen = false;
    let failingTile = "";

    state.currentHand.forEach(tile => {
      if (tile.category !== 'number') {
        newValues[tile.name] += isWin ? 1 : -1;
        if (newValues[tile.name] <= 0 || newValues[tile.name] >= 10) { 
          valueHitZeroOrTen = true;
          failingTile = tile.name;
        }
      }
    });

    if (valueHitZeroOrTen) {
      endGame(`${failingTile} reached ${newValues[failingTile]}!`);
      return;
    }

    setState(prev => ({
      ...prev,
      score: isWin ? prev.score + 100 : Math.max(0, prev.score - 50),
      previousHand: prev.currentHand,
      currentHand: newHand,
      drawPile: remainingDraw,
      discardPile: newDiscard,
      dynamicValues: newValues,
      reshuffleCount: newReshuffles
    }));
  };

  const endGame = (reason: string) => {
    setState(prev => {
      const newLeaderboard = [...prev.leaderboard, prev.score].sort((a, b) => b - a).slice(0, 5); // [cite: 16]
      return { ...prev, status: 'gameover', gameOverReason: reason, leaderboard: newLeaderboard };
    });
  };

  const quitGame = () => setState(prev => ({ ...prev, status: 'landing' }));

  return { state, startGame, placeBet, quitGame, getHandValue };
};