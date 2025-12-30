
import React, { useState, useEffect } from 'react';
import { Player } from '../types';

interface PlayerControlsProps {
  currentPlayer: Player;
  maxBet: number;
  onAction: (type: 'fold' | 'check' | 'call' | 'raise' | 'allin', amount?: number) => void;
  onNextStage: () => void;
  onSelectWinner: () => void;
}

const PlayerControls: React.FC<PlayerControlsProps> = ({ 
  currentPlayer, 
  maxBet, 
  onAction, 
  onNextStage, 
  onSelectWinner 
}) => {
  const [raiseAmount, setRaiseAmount] = useState(maxBet + 1);
  const minRaise = maxBet > 0 ? maxBet + 1 : 2;
  const maxAllowed = currentPlayer.stack + currentPlayer.currentBet;
  
  useEffect(() => {
    setRaiseAmount(Math.min(maxAllowed, Math.max(minRaise, maxBet + 1)));
  }, [maxBet, minRaise, maxAllowed]);

  if (currentPlayer.isFolded) {
    // 即使棄牌了也顯示管理按鈕
    return (
      <div className="fixed bottom-0 left-0 right-0 p-6 z-40 flex justify-center">
        <div className="flex gap-4 bg-slate-900/90 backdrop-blur-xl p-4 rounded-3xl border border-white/10 shadow-2xl">
          <button 
            onClick={onNextStage}
            className="bg-slate-800 hover:bg-slate-700 text-blue-400 px-8 py-3 rounded-2xl font-bold shadow-lg border border-blue-500/30 transition-all active:scale-95"
          >
            下一階段 (Next Stage)
          </button>
          <button 
            onClick={onSelectWinner}
            className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 px-8 py-3 rounded-2xl font-bold shadow-lg transition-all active:scale-95"
          >
            選擇獲勝者 (Winner)
          </button>
        </div>
      </div>
    );
  }

  const canCheck = currentPlayer.currentBet === maxBet;
  const callAmount = Math.min(currentPlayer.stack, maxBet - currentPlayer.currentBet);

  const adjustRaise = (delta: number) => {
    setRaiseAmount(prev => Math.min(maxAllowed, Math.max(minRaise, prev + delta)));
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-2xl border-t border-white/10 p-6 z-40 flex flex-col items-center gap-6 shadow-[0_-30px_60px_rgba(0,0,0,0.6)]">
      
      {/* 頂部管理按鈕列 */}
      <div className="flex gap-4 w-full max-w-3xl justify-center">
        <button 
          onClick={onNextStage}
          className="flex-1 max-w-[200px] bg-slate-800 hover:bg-slate-700 text-blue-400 px-6 py-2.5 rounded-xl font-bold text-sm shadow-md border border-blue-500/20 transition-all active:scale-95"
        >
          下一階段 (Next Stage)
        </button>
        <button 
          onClick={onSelectWinner}
          className="flex-1 max-w-[200px] bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-500 px-6 py-2.5 rounded-xl font-bold text-sm shadow-md border border-yellow-500/30 transition-all active:scale-95"
        >
          選擇獲勝者 (Winner)
        </button>
      </div>

      <div className="w-full max-w-3xl flex flex-col gap-4">
        {/* 加注滑塊列 */}
        <div className="flex items-center gap-4 bg-slate-950/50 p-4 rounded-2xl border border-white/5">
           <span className="text-slate-500 font-bold w-16 whitespace-nowrap text-sm">加注至</span>
           
           <button 
             onClick={() => adjustRaise(-1)}
             className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center font-black text-xl border border-white/10 transition-colors"
           >
             −
           </button>

           <input 
              type="range" 
              min={minRaise} 
              max={maxAllowed} 
              step={1}
              value={raiseAmount}
              onChange={(e) => setRaiseAmount(Number(e.target.value))}
              className="flex-1 h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
           />

           <button 
             onClick={() => adjustRaise(1)}
             className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center font-black text-xl border border-white/10 transition-colors"
           >
             +
           </button>

           <div className="bg-slate-900 px-5 py-2 rounded-xl border border-blue-500/40 min-w-[110px] text-center shadow-inner">
              <span className="text-blue-400 font-black text-2xl tracking-tighter">${raiseAmount}</span>
           </div>
        </div>

        {/* 主要動作按鈕 */}
        <div className="grid grid-cols-4 gap-4 h-20">
          <button 
            onClick={() => onAction('fold')}
            className="bg-red-600 hover:bg-red-500 text-white font-bold rounded-2xl shadow-xl border-b-[6px] border-red-800 active:border-b-0 active:translate-y-[6px] transition-all text-lg"
          >
            棄牌 (FOLD)
          </button>
          
          {canCheck ? (
            <button 
              onClick={() => onAction('check')}
              className="bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-2xl shadow-xl border-b-[6px] border-slate-900 active:border-b-0 active:translate-y-[6px] transition-all text-lg"
            >
              過牌 (CHECK)
            </button>
          ) : (
            <button 
              onClick={() => onAction('call')}
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl shadow-xl border-b-[6px] border-blue-800 active:border-b-0 active:translate-y-[6px] transition-all flex flex-col items-center justify-center"
            >
              <span className="text-lg">跟注 (CALL)</span>
              <span className="text-sm font-black opacity-90 tracking-widest">${callAmount}</span>
            </button>
          )}

          <button 
            onClick={() => onAction('raise', raiseAmount)}
            disabled={currentPlayer.stack < (raiseAmount - currentPlayer.currentBet)}
            className="bg-green-600 hover:bg-green-500 disabled:bg-green-900/50 disabled:opacity-40 text-white font-bold rounded-2xl shadow-xl border-b-[6px] border-green-800 active:border-b-0 active:translate-y-[6px] transition-all flex flex-col items-center justify-center"
          >
            <span className="text-lg">加注 (RAISE)</span>
            <span className="text-sm font-black opacity-90 tracking-widest">${raiseAmount}</span>
          </button>

          <button 
            onClick={() => onAction('allin')}
            className="bg-orange-600 hover:bg-orange-500 text-white font-black rounded-2xl shadow-xl border-b-[6px] border-orange-800 active:border-b-0 active:translate-y-[6px] transition-all flex flex-col items-center justify-center"
          >
            <span className="text-lg tracking-tight">全下 (ALL IN)</span>
            <span className="text-sm font-black opacity-90 tracking-widest">${currentPlayer.stack}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerControls;
