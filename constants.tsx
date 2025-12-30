
import React from 'react';

export const CHIP_VALUES = [1, 5, 10, 50];

export const CHIP_COLORS: Record<number, string> = {
  1: 'bg-white text-gray-800 border-gray-300',
  5: 'bg-red-600 text-white border-red-800',
  10: 'bg-blue-600 text-white border-blue-800',
  50: 'bg-green-600 text-white border-green-800'
};

export const Icons = {
  Dealer: () => (
    <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center font-bold text-xs border border-gray-400 shadow-sm">
      D
    </div>
  ),
  SmallBlind: () => (
    <div className="w-6 h-6 rounded-full bg-yellow-400 text-black flex items-center justify-center font-bold text-xs border border-yellow-600 shadow-sm">
      SB
    </div>
  ),
  BigBlind: () => (
    <div className="w-6 h-6 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-xs border border-orange-700 shadow-sm">
      BB
    </div>
  )
};
