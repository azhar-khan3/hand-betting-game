import { motion } from 'framer-motion';
import { LogOut, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { TileCard } from './Tile';

export const GameBoard = ({ engine }: any) => {
  const { state, placeBet, quitGame, getHandValue } = engine;
  const currentTotal = getHandValue(state.currentHand, state.dynamicValues);

  return (
    <div className="p-6 max-w-4xl mx-auto flex flex-col h-screen">
      <div className="flex justify-between items-center mb-8 bg-slate-800 p-4 rounded-xl">
        <button onClick={quitGame} className="flex items-center gap-2 text-rose-400 hover:text-rose-300 transition">
          <LogOut size={20} /> Exit Game
        </button> 
        <div className="text-xl font-bold">Score: {state.score}</div>
        <div className="flex gap-4 text-sm text-slate-400">
          <div>Draw: {state.drawPile.length}</div> 
          <div>Discard: {state.discardPile.length}</div>
          <div>Deck Refills: {state.reshuffleCount}/3</div>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center space-y-12">
        
        {state.previousHand && (
          <div className="opacity-60 flex flex-col items-center">
            <p className="mb-2 text-sm uppercase tracking-widest">Previous Hand (Val: {getHandValue(state.previousHand, state.dynamicValues)})</p>
            <div className="flex gap-2">
              {state.previousHand.map((t: any) => (
                <TileCard key={t.id} tile={t} dynamicValue={state.dynamicValues[t.name]} small />
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col items-center">
          <motion.div key={state.currentHand[0]?.id} className="flex gap-4 mb-6">
             {state.currentHand.map((t: any) => (
                <TileCard key={t.id} tile={t} dynamicValue={state.dynamicValues[t.name]} />
              ))}
          </motion.div>
          <div className="text-3xl font-bold mb-8">Hand Value: {currentTotal}</div>

          <div className="flex gap-6">
            <button onClick={() => placeBet('higher')} className="bg-emerald-600 hover:bg-emerald-500 px-8 py-4 rounded-xl font-bold text-xl flex items-center gap-3 transition transform hover:scale-105 shadow-lg shadow-emerald-900/50">
              <ArrowUpCircle /> Bet Higher
            </button>
            <button onClick={() => placeBet('lower')} className="bg-rose-600 hover:bg-rose-500 px-8 py-4 rounded-xl font-bold text-xl flex items-center gap-3 transition transform hover:scale-105 shadow-lg shadow-rose-900/50">
              <ArrowDownCircle /> Bet Lower
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};