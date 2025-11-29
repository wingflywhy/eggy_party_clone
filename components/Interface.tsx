import React, { useEffect, useRef } from 'react';
import { useKeyboardControls } from '@react-three/drei';
import { useGame } from '../stores/useGame';

export default function Interface() {
  const time = useRef<HTMLDivElement>(null!);
  
  const restart = useGame((state) => state.restart);
  const start = useGame((state) => state.start);
  const phase = useGame((state) => state.phase);
  
  const forward = useKeyboardControls((state) => state.forward);
  const backward = useKeyboardControls((state) => state.backward);
  const left = useKeyboardControls((state) => state.left);
  const right = useKeyboardControls((state) => state.right);
  const jump = useKeyboardControls((state) => state.jump);

  useEffect(() => {
    const unsubscribeEffect = useGame.subscribe(
      (state) => state.phase,
      (value) => {
        if (value === 'ended') {
            // Stop timer logic handled visually below, or store exact time
        }
      }
    )

    let reqId: number;
    const tick = () => {
        const state = useGame.getState();
        if (state.phase === 'playing') {
            const elapsedTime = Date.now() - state.startTime;
            if (time.current) {
                time.current.innerText = (elapsedTime / 1000).toFixed(2);
            }
        } else if (state.phase === 'ended') {
             if (time.current) {
                 const elapsedTime = state.endTime - state.startTime;
                time.current.innerText = (elapsedTime / 1000).toFixed(2);
            }
        } else {
             if (time.current) {
                time.current.innerText = '0.00';
            }
        }
        reqId = requestAnimationFrame(tick);
    }
    
    tick();

    return () => {
      cancelAnimationFrame(reqId);
      unsubscribeEffect();
    };
  }, []);

  return (
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none font-fredoka">
      {/* Time */}
      <div ref={time} className="absolute top-[15%] left-0 w-full text-center text-white text-4xl font-bold pt-12 bg-transparent z-10" />

      {/* Start / Ready Screen */}
      {phase === 'ready' && (
        <div 
          className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm pointer-events-auto cursor-pointer z-50"
          onClick={start}
        >
          <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-yellow-300 to-orange-500 mb-4 tracking-wider drop-shadow-lg transform hover:scale-105 transition-transform duration-300">
            EGGY PARTY
          </h1>
          <div className="px-8 py-3 bg-white text-black rounded-full text-2xl font-bold animate-pulse shadow-[0_0_20px_rgba(255,255,255,0.5)]">
            CLICK TO START
          </div>
          <div className="mt-8 text-white/80 text-sm md:text-base font-semibold tracking-widest bg-black/30 px-4 py-2 rounded-lg">
            WASD to Move • SPACE to Jump
          </div>
        </div>
      )}

      {/* Restart */}
      {phase === 'ended' && (
        <div className="absolute top-[40%] left-0 w-full flex justify-center pointer-events-auto z-50">
          <div 
            onClick={restart}
            className="px-8 py-4 bg-white text-black text-2xl font-bold rounded-xl cursor-pointer hover:bg-gray-200 hover:scale-105 transition-all shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
          >
            Play Again
          </div>
        </div>
      )}

      {/* Controls Help (Visible during play) */}
      {phase !== 'ready' && (
        <div className="absolute bottom-[5%] md:bottom-[10%] left-0 w-full flex flex-col items-center gap-4 opacity-50 hover:opacity-100 transition-opacity">
          {/* WASD */}
          <div className="flex gap-2">
              <div className={`w-12 h-12 border-4 border-white rounded-lg flex justify-center items-center text-white text-xl font-bold transition-colors ${forward ? 'bg-white text-black' : 'bg-transparent'}`}>W</div>
          </div>
          <div className="flex gap-2">
              <div className={`w-12 h-12 border-4 border-white rounded-lg flex justify-center items-center text-white text-xl font-bold transition-colors ${left ? 'bg-white text-black' : 'bg-transparent'}`}>A</div>
              <div className={`w-12 h-12 border-4 border-white rounded-lg flex justify-center items-center text-white text-xl font-bold transition-colors ${backward ? 'bg-white text-black' : 'bg-transparent'}`}>S</div>
              <div className={`w-12 h-12 border-4 border-white rounded-lg flex justify-center items-center text-white text-xl font-bold transition-colors ${right ? 'bg-white text-black' : 'bg-transparent'}`}>D</div>
          </div>
          {/* Space */}
          <div className={`w-44 h-12 border-4 border-white rounded-lg flex justify-center items-center text-white text-xl font-bold mt-2 transition-colors ${jump ? 'bg-white text-black' : 'bg-transparent'}`}>JUMP</div>
        </div>
      )}
    </div>
  );
}