
export type Position = 'bottom' | 'top' | 'left' | 'right';

export interface Player {
  id: number;
  name: string;
  stack: number;
  currentBet: number;
  isFolded: boolean;
  isDealer: boolean;
  isSmallBlind: boolean;
  isBigBlind: boolean;
  position: Position;
}

export enum GameStatus {
  SETUP = 'SETUP',
  PLAYING = 'PLAYING',
  WINNER_SELECTION = 'WINNER_SELECTION'
}

export enum BettingStage {
  PRE_FLOP = '翻牌前 (Pre-Flop)',
  FLOP = '翻牌 (Flop)',
  TURN = '轉牌 (Turn)',
  RIVER = '河牌 (River)',
  SHOWDOWN = '攤牌 (Showdown)'
}

export interface GameState {
  players: Player[];
  pot: number;
  currentTurn: number; // Index of player
  dealerIndex: number;
  smallBlindAmount: number;
  bigBlindAmount: number;
  status: GameStatus;
  stage: BettingStage;
  lastRaise: number;
}
