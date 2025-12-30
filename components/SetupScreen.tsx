
import React, { useState } from 'react';

interface SetupScreenProps {
  onStart: (playerCount: number, initialStack: number, sbAmount: number) => void;
}

const SetupScreen: React.FC<SetupScreenProps> = ({ onStart }) => {
  const [playerCount, setPlayerCount] = useState(2);
  const [stack, setStack] = useState(100);
  const [sb, setSb] = useState(1);

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-slate-950 p-6">
      <div className="max-w-md w-full bg-slate-900 border border-slate-700 rounded-3xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-white mb-2">德州撲克籌碼大師</h1>
          <p className="text-slate-400">居家遊戲的數位籌碼管理員</p>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 uppercase tracking-wider">玩家人數</label>
            <div className="grid grid-cols-3 gap-3">
              {[2, 3, 4].map(n => (
                <button
                  key={n}
                  onClick={() => setPlayerCount(n)}
                  className={`py-3 rounded-xl font-bold transition-all ${
                    playerCount === n 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40 ring-2 ring-blue-400' 
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                  }`}
                >
                  {n} 人
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 uppercase tracking-wider">初始籌碼 ($)</label>
            <input 
              type="number" 
              value={stack}
              onChange={(e) => setStack(Number(e.target.value))}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white font-bold focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 uppercase tracking-wider">小盲注 ($)</label>
            <input 
              type="number" 
              value={sb}
              onChange={(e) => setSb(Number(e.target.value))}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white font-bold focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <p className="text-xs text-slate-500 italic">大盲注將會是 ${sb * 2}</p>
          </div>

          <button
            onClick={() => onStart(playerCount, stack, sb)}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-xl shadow-xl shadow-blue-900/20 transition-all active:scale-95"
          >
            開始遊戲
          </button>
        </div>
      </div>
    </div>
  );
};

export default SetupScreen;
