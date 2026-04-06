import { useGameEngine } from './hooks/useGameEngine';
import { GameBoard } from './components/GameBoard';

function App() {
  const engine = useGameEngine();
  const { state, startGame } = engine;

  return (
    <main className="font-sans">
      {state.status === 'landing' && (
        <div className="min-h-screen flex flex-col items-center justify-center">
          <h1 className="text-5xl font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
            Mahjong Bet
          </h1>
          <button onClick={startGame} className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-full font-bold text-xl transition mb-12">
            New Game 
          </button>
          
          <div className="bg-slate-800 p-8 rounded-2xl w-80 text-center">
            <h2 className="text-2xl font-bold mb-4 border-b border-slate-700 pb-2">Leaderboard</h2>
            {state.leaderboard.map((score, i) => (
              <div key={i} className="flex justify-between py-2 text-lg">
                <span className="text-slate-400">#{i + 1}</span>
                <span className="font-mono font-bold text-emerald-400">{score}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {state.status === 'playing' && <GameBoard engine={engine} />}

      {state.status === 'gameover' && (
        <div className="min-h-screen flex flex-col items-center justify-center text-center">
          <h1 className="text-6xl font-bold text-rose-500 mb-4">Game Over</h1>
          <p className="text-xl text-slate-400 mb-8 max-w-md">{state.gameOverReason}</p>
          <div className="text-4xl font-bold mb-12">Final Score: {state.score}</div> {/* [cite: 40] */}
          <button onClick={() => engine.quitGame()} className="bg-slate-700 hover:bg-slate-600 px-8 py-3 rounded-lg font-bold">
            Back to Menu
          </button>
        </div>
      )}
    </main>
  );
}

export default App;