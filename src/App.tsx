/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { AUDIO_TRACKS } from './constants';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen font-pixel selection:bg-[#ff00ff]/30 overflow-x-hidden flex flex-col p-4 relative text-white bg-[#020202]">
      {/* Background/CRT Overlays */}
      <div className="noise-bg"></div>
      <div className="crt"></div>

      <header className="w-full flex flex-col items-center justify-center p-4 relative z-10 border-b-4 border-dashed border-[#00ffff] mb-8">
         <div className="text-4xl sm:text-6xl font-bold uppercase tracking-[4px] text-white rgb-split glitch-anim mb-4 text-center">
            SYNTH_ORGANISM_V0.9
         </div>
         <div className="flex gap-8 text-[#ff00ff] bg-black px-6 py-2 border-2 border-[#00ffff]">
             <span className="text-xl">DATA_YIELD // <span className="text-[#00ffff]">{score.toString().padStart(6, '0')}</span></span>
         </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto flex flex-col lg:flex-row gap-8 relative z-10 px-2 sm:px-4 items-start">
        
        <div className="w-full lg:w-2/3 flex flex-col items-center justify-start border-4 border-[#ff00ff] bg-[#020202] p-4 shadow-[-8px_8px_0_#00ffff]">
          <SnakeGame onScoreChange={setScore} />
        </div>

        <div className="w-full lg:w-1/3 flex flex-col gap-8">
           <div className="border-4 border-[#00ffff] bg-[#020202] shadow-[8px_8px_0_#ff00ff] overflow-hidden">
              <div className="text-[#ff00ff] text-xl p-4 bg-black uppercase tracking-widest border-b-4 border-[#00ffff]">
                 [ AUDIO_SUBSYSTEM ]
              </div>
              <MusicPlayer tracks={AUDIO_TRACKS} />
           </div>

           <div className="border-4 border-white overflow-hidden bg-black p-4 relative hidden sm:block shadow-[-8px_8px_0_white]">
               <div className="text-white text-sm opacity-50 absolute right-2 top-2 animate-pulse">[ SCANNING ]</div>
               <div className="flex flex-col gap-2 mt-6">
                  <div className="h-4 bg-[#00ffff] w-3/4 opacity-80 backdrop-blur-sm mix-blend-screen"></div>
                  <div className="h-4 bg-[#ff00ff] w-1/2 opacity-80 backdrop-blur-sm mix-blend-screen"></div>
                  <div className="h-4 bg-[#00ffff] w-full opacity-80 backdrop-blur-sm mix-blend-screen"></div>
                  <div className="h-4 bg-[#ff00ff] w-5/6 opacity-80 backdrop-blur-sm mix-blend-screen"></div>
                  <div className="h-4 bg-[#00ffff] w-2/3 opacity-80 backdrop-blur-sm mix-blend-screen"></div>
               </div>
           </div>
        </div>
      </main>

      <footer className="py-8 mt-auto text-center text-[#ff00ff] font-pixel text-sm relative z-10 uppercase tracking-[5px]">
        <p className="shake-hover inline-block cursor-crosshair">/// SYSTEM.OP.READY /// END_OF_LINE ///</p>
      </footer>
    </div>
  );
}
