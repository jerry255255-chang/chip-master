
import React from 'react';
import { GameState, Player, Position } from '../types';
import { Icons, CHIP_COLORS } from '../constants';

interface PokerTableProps {
  gameState: GameState;
}

const PokerTable: React.FC<PokerTableProps> = ({ gameState }) => {
  return (
    <div className="relative w-full max-w-5xl h-[500px] flex items-center justify-center">
      {/* 牌桌表面 */}
      <div className="poker-felt w-full h-full rounded-[250px] border-[14px] border-slate-800 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] relative flex flex-col items-center justify-center">
        
        {/* 中央底池顯示區 */}
        <div className="flex flex-col items-center z-10 pointer-events-none">
          <div className="bg-slate-900/60 backdrop-blur-md px-10 py-5 rounded-[40px] border border-yellow-500/30 shadow-2xl text-center">
            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] block mb-1">總底池 (Total Pot)</span>
            <div className="flex items-center justify-center gap-2">
              <span className="text-5xl font-black text-yellow-400 drop-shadow-lg">${gameState.pot}</span>
            </div>
          </div>
          
          <div className="mt-4 px-6 py-1.5 bg-black/40 rounded-full border border-white/10">
             <span className="text-xs font-black text-white/80 uppercase tracking-widest">{gameState.stage}</span>
          </div>
        </div>

        {/* 裝飾文字 */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <span className="text-[120px] font-black text-white/[0.03] select-none tracking-tighter rotate-[-5deg]">TEXAS HOLD'EM</span>
        </div>
      </div>

      {/* 渲染所有玩家 */}
      {gameState.players.map((player) => (
        <PlayerUI 
          key={player.id} 
          player={player} 
          isCurrent={gameState.currentTurn === player.id}
        />
      ))}
    </div>
  );
};

interface PlayerUIProps {
  player: Player;
  isCurrent: boolean;
}

const PlayerUI: React.FC<PlayerUIProps> = ({ player, isCurrent }) => {
  const getPositionStyles = (pos: Position) => {
    switch (pos) {
      // 玩家 1 UI 往下調整剛剛調整量的一半：(50 + (-40)) / 2 = 5
      case 'bottom': return 'bottom-[5px] left-1/2 -translate-x-1/2';
      case 'top': return 'top-[-40px] left-1/2 -translate-x-1/2';
      case 'left': return 'left-[-40px] top-1/2 -translate-y-1/2';
      case 'right': return 'right-[-40px] top-1/2 -translate-y-1/2';
    }
  };

  const getBetStyles = (pos: Position) => {
    switch (pos) {
      // 同步調整下注位置：210 - 45 = 165
      case 'bottom': return 'bottom-[165px] left-1/2 -translate-x-1/2';
      case 'top': return 'top-[120px] left-1/2 -translate-x-1/2';
      case 'left': return 'left-[160px] top-1/2 -translate-y-1/2';
      case 'right': return 'right-[160px] top-1/2 -translate-y-1/2';
    }
  };

  return (
    <>
      {/* 玩家資訊卡 */}
      <div className={`absolute ${getPositionStyles(player.position)} transition-all duration-300 z-30`}>
        <div className={`w-48 bg-slate-800 rounded-3xl overflow-hidden border-2 shadow-2xl transition-all ${
          isCurrent ? 'border-yellow-400 scale-105 ring-4 ring-yellow-400/20' : 'border-slate-700'
        } ${player.isFolded ? 'opacity-40 grayscale' : ''}`}>
          
          <div className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-bold truncate text-base">{player.name}</span>
              <div className="flex gap-1 scale-90">
                {player.isDealer && <Icons.Dealer />}
                {player.isSmallBlind && <Icons.SmallBlind />}
                {player.isBigBlind && <Icons.BigBlind />}
              </div>
            </div>
            <div className="bg-slate-950/80 rounded-2xl py-3 text-center border border-slate-700/50">
              <span className="text-yellow-400 font-black text-2xl tracking-tight">${player.stack}</span>
            </div>
          </div>
          
          {isCurrent && !player.isFolded && (
            <div className="bg-yellow-400 text-slate-950 text-[11px] font-black text-center py-1 uppercase tracking-wider">
              思考中...
            </div>
          )}
        </div>
      </div>

      {/* 下注金額顯示區 */}
      {player.currentBet > 0 && (
        <div className={`absolute ${getBetStyles(player.position)} flex flex-col items-center gap-1.5 z-20`}>
          <div className="flex -space-x-3 mb-0.5">
            {Array.from({ length: Math.min(5, Math.ceil(player.currentBet / 10)) }).map((_, i) => (
              <div key={i} className={`w-10 h-10 rounded-full border-2 border-white/30 shadow-xl ${CHIP_COLORS[10]} flex items-center justify-center animate-bounce`} style={{ animationDelay: `${i * 0.1}s`, animationDuration: '3s' }}>
                <div className="w-7 h-7 rounded-full border border-dashed border-white/40" />
              </div>
            ))}
          </div>
          <div className="bg-slate-900/90 backdrop-blur-md px-5 py-1.5 rounded-full border border-white/20 shadow-2xl">
            <span className="text-white font-black text-base drop-shadow-sm">${player.currentBet}</span>
          </div>
        </div>
      )}
    </>
  );
};

export default PokerTable;
