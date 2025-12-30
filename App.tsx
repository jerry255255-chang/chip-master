
import React, { useState, useEffect, useCallback } from 'react';
import { Player, GameStatus, GameState, BettingStage, Position } from './types';
import { CHIP_VALUES, CHIP_COLORS, Icons } from './constants';
import SetupScreen from './components/SetupScreen';
import PokerTable from './components/PokerTable';
import PlayerControls from './components/PlayerControls';
import WinnerModal from './components/WinnerModal';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState | null>(null);

  const initializeGame = (playerCount: number, initialStack: number, sbAmount: number) => {
    const positions: Position[] = [];
    if (playerCount === 2) {
      positions.push('bottom', 'top');
    } else if (playerCount === 3) {
      positions.push('bottom', 'left', 'right');
    } else if (playerCount === 4) {
      positions.push('bottom', 'left', 'top', 'right');
    }

    const players: Player[] = Array.from({ length: playerCount }).map((_, i) => ({
      id: i,
      name: `玩家 ${i + 1}`,
      stack: initialStack,
      currentBet: 0,
      isFolded: false,
      isDealer: i === 0,
      isSmallBlind: false,
      isBigBlind: false,
      position: positions[i]
    }));

    const newState: GameState = {
      players,
      pot: 0,
      currentTurn: 0,
      dealerIndex: 0,
      smallBlindAmount: sbAmount,
      bigBlindAmount: sbAmount * 2,
      status: GameStatus.PLAYING,
      stage: BettingStage.PRE_FLOP,
      lastRaise: sbAmount * 2
    };

    startHand(newState);
  };

  const startHand = (state: GameState) => {
    const { dealerIndex, players, smallBlindAmount, bigBlindAmount } = state;
    const playerCount = players.length;

    const updatedPlayers = players.map(p => ({
      ...p,
      currentBet: 0,
      isFolded: false,
      isDealer: false,
      isSmallBlind: false,
      isBigBlind: false
    }));

    let sbIndex: number, bbIndex: number, firstActIndex: number;

    if (playerCount === 2) {
      sbIndex = dealerIndex;
      bbIndex = (dealerIndex + 1) % playerCount;
      firstActIndex = sbIndex;
    } else {
      sbIndex = (dealerIndex + 1) % playerCount;
      bbIndex = (dealerIndex + 2) % playerCount;
      firstActIndex = (dealerIndex + 3) % playerCount;
    }

    updatedPlayers[dealerIndex].isDealer = true;
    updatedPlayers[sbIndex].isSmallBlind = true;
    updatedPlayers[bbIndex].isBigBlind = true;

    updatedPlayers[sbIndex].stack -= smallBlindAmount;
    updatedPlayers[sbIndex].currentBet = smallBlindAmount;
    updatedPlayers[bbIndex].stack -= bigBlindAmount;
    updatedPlayers[bbIndex].currentBet = bigBlindAmount;

    setGameState({
      ...state,
      players: updatedPlayers,
      pot: 0,
      currentTurn: firstActIndex,
      stage: BettingStage.PRE_FLOP,
      lastRaise: bigBlindAmount,
      status: GameStatus.PLAYING
    });
  };

  const handleAction = (type: 'fold' | 'check' | 'call' | 'raise' | 'allin', amount?: number) => {
    if (!gameState) return;

    const currentP = gameState.players[gameState.currentTurn];
    const maxBet = Math.max(...gameState.players.map(p => p.currentBet));
    let updatedPlayers = [...gameState.players];

    if (type === 'fold') {
      updatedPlayers[gameState.currentTurn].isFolded = true;
    } else if (type === 'call') {
      const callAmount = Math.min(currentP.stack, maxBet - currentP.currentBet);
      updatedPlayers[gameState.currentTurn].stack -= callAmount;
      updatedPlayers[gameState.currentTurn].currentBet += callAmount;
    } else if (type === 'raise' && amount) {
      const additional = amount - currentP.currentBet;
      updatedPlayers[gameState.currentTurn].stack -= additional;
      updatedPlayers[gameState.currentTurn].currentBet = amount;
    } else if (type === 'allin') {
      const allInAmount = currentP.stack;
      updatedPlayers[gameState.currentTurn].currentBet += allInAmount;
      updatedPlayers[gameState.currentTurn].stack = 0;
    }

    let nextTurn = (gameState.currentTurn + 1) % gameState.players.length;
    while (updatedPlayers[nextTurn].isFolded && updatedPlayers.filter(p => !p.isFolded).length > 1) {
      nextTurn = (nextTurn + 1) % gameState.players.length;
    }

    setGameState({
      ...gameState,
      players: updatedPlayers,
      currentTurn: nextTurn
    });
  };

  const nextStage = () => {
    if (!gameState) return;
    const roundBets = gameState.players.reduce((sum, p) => sum + p.currentBet, 0);
    const updatedPlayers = gameState.players.map(p => ({ ...p, currentBet: 0 }));
    
    let nextS: BettingStage = gameState.stage;
    if (gameState.stage === BettingStage.PRE_FLOP) nextS = BettingStage.FLOP;
    else if (gameState.stage === BettingStage.FLOP) nextS = BettingStage.TURN;
    else if (gameState.stage === BettingStage.TURN) nextS = BettingStage.RIVER;
    else if (gameState.stage === BettingStage.RIVER) nextS = BettingStage.SHOWDOWN;

    setGameState({
      ...gameState,
      players: updatedPlayers,
      pot: gameState.pot + roundBets,
      stage: nextS,
      currentTurn: (gameState.dealerIndex + 1) % gameState.players.length
    });
  };

  const selectWinner = (winnerId: number) => {
    if (!gameState) return;
    const totalPot = gameState.pot + gameState.players.reduce((sum, p) => sum + p.currentBet, 0);
    const updatedPlayers = gameState.players.map(p => ({
      ...p,
      stack: p.id === winnerId ? p.stack + totalPot : p.stack,
      currentBet: 0,
      isFolded: false
    }));

    const nextDealer = (gameState.dealerIndex + 1) % gameState.players.length;
    
    startHand({
      ...gameState,
      players: updatedPlayers,
      dealerIndex: nextDealer,
      pot: 0
    });
  };

  if (!gameState) {
    return <SetupScreen onStart={initializeGame} />;
  }

  return (
    <div className="h-screen w-screen flex flex-col bg-slate-900 overflow-hidden relative">
      {/* 重設按鈕 - 右上角 */}
      <div className="absolute top-4 right-4 z-50">
         <button 
          onClick={() => setGameState(null)}
          className="bg-red-500/10 hover:bg-red-500/20 text-red-400 px-3 py-1.5 rounded-lg border border-red-500/30 transition-colors text-xs font-bold"
        >
          重設遊戲
        </button>
      </div>

      {/* 牌桌區域 - 使用靈活的比例，不再強制 pt-48 */}
      <div className="flex-1 flex flex-col items-center justify-center relative overflow-hidden transition-all duration-500 p-8 pb-72">
        <PokerTable gameState={gameState} />
      </div>

      {/* 投注操作面板 */}
      <PlayerControls 
        currentPlayer={gameState.players[gameState.currentTurn]}
        maxBet={Math.max(...gameState.players.map(p => p.currentBet))}
        onAction={handleAction}
        onNextStage={nextStage}
        onSelectWinner={() => setGameState({ ...gameState, status: GameStatus.WINNER_SELECTION })}
      />

      {/* 獲勝者選擇彈窗 */}
      {gameState.status === GameStatus.WINNER_SELECTION && (
        <WinnerModal 
          players={gameState.players} 
          onSelect={selectWinner} 
          onClose={() => setGameState({ ...gameState, status: GameStatus.PLAYING })} 
        />
      )}
    </div>
  );
};

export default App;
