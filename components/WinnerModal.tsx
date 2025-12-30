
import React from 'react';
import { Player } from '../types';

interface WinnerModalProps {
  players: Player[];
  onSelect: (id: number) => void;
  onClose: () => void;
}

const WinnerModal: React.FC<WinnerModalProps> = ({ players, onSelect, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-slate-900 rounded-3xl border border-slate-700 p-8 shadow-2xl">
        <h2 className="text-2xl font-black text-white text-center mb-6">選擇獲勝者 (Select Winner)</h2>
        <div className="space-y-3">
          {players.map(p => (
            <button
              key={p.id}
              disabled={p.isFolded}
              onClick={() => onSelect(p.id)}
              className={`w-full py-4 rounded-2xl font-bold flex items-center justify-between px-6 border-2 transition-all ${
                p.isFolded 
                  ? 'bg-slate-950 border-slate-800 text-slate-600 opacity-50 cursor-not-allowed' 
                  : 'bg-slate-800 border-slate-700 text-white hover:bg-yellow-500/10 hover:border-yellow-500'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${p.isFolded ? 'bg-slate-700' : 'bg-green-500'}`} />
                {p.name}
              </div>
              <span className="text-xs uppercase tracking-widest text-slate-400">
                {p.isFolded ? '已棄牌' : '進行中'}
              </span>
            </button>
          ))}
        </div>
        <button 
          onClick={onClose}
          className="w-full mt-6 py-3 text-slate-400 font-bold hover:text-white transition-colors"
        >
          取消 (Cancel)
        </button>
      </div>
    </div>
  );
};

export default WinnerModal;
