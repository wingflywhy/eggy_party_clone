import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';

interface GameState {
  blocksCount: number;
  blocksSeed: number;
  phase: 'ready' | 'playing' | 'ended';
  startTime: number;
  endTime: number;
  
  start: () => void;
  restart: () => void;
  end: () => void;
}

export const useGame = create<GameState>()(
  subscribeWithSelector((set) => ({
    blocksCount: 5,
    blocksSeed: 0,
    phase: 'ready',
    startTime: 0,
    endTime: 0,

    start: () => {
      set((state) => {
        if (state.phase === 'ready') return { phase: 'playing', startTime: Date.now() };
        return {};
      });
    },

    restart: () => {
      set((state) => {
        if (state.phase === 'playing' || state.phase === 'ended')
          return { phase: 'ready', startTime: 0, endTime: 0, blocksSeed: Math.random() };
        return {};
      });
    },

    end: () => {
      set((state) => {
        if (state.phase === 'playing') return { phase: 'ended', endTime: Date.now() };
        return {};
      });
    },
  }))
);