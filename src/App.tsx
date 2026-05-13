/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';

export default function App() {
  return (
    <div className="flex flex-col h-screen w-screen bg-[#050506] text-[#e0e0e0] font-mono select-none overflow-hidden">
      {/* Header */}
      <header className="h-12 border-b border-[#222] bg-[#0a0a0c] flex items-center justify-between px-6 shadow-[0_0_15px_rgba(0,243,255,0.1)] shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-3 h-3 rounded-full bg-[#39FF14] shadow-[0_0_8px_#39FF14]"></div>
          <h1 className="text-xs font-bold tracking-[0.2em] uppercase text-[#00F3FF]">Synth-Snake // OS v4.2.0</h1>
        </div>
        <div className="hidden sm:flex gap-8 text-[10px] text-gray-500">
          <span>CPU: 12%</span>
          <span>LATENCY: 14ms</span>
          <span className="text-[#FF00FF]">CONNECTION: STABLE</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden">
        {/* Sidebar: Library */}
        <aside className="hidden md:flex w-72 border-r border-[#222] bg-[#0a0a0c] flex-col p-4 gap-4 overflow-y-auto">
          <div className="flex justify-between items-center">
            <h2 className="text-[11px] uppercase tracking-widest text-gray-400">Neural Playlists</h2>
            <span className="text-[10px] text-[#39FF14]">3 TRACKS</span>
          </div>
          <div className="flex flex-col gap-2">
            <div className="p-3 bg-[#111] border border-[#39FF14]/30 rounded-sm flex flex-col gap-1 cursor-pointer">
              <span className="text-[10px] text-[#39FF14]">01 // NOW PLAYING</span>
              <span className="text-xs font-bold">AI Genesis</span>
              <span className="text-[10px] text-gray-500 italic">AI Composer // SynthGen-X</span>
            </div>
            <div className="p-3 bg-transparent border border-[#222] rounded-sm flex flex-col gap-1 opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
              <span className="text-[10px] text-gray-600">02 // QUEUED</span>
              <span className="text-xs font-bold">Neural Groove</span>
              <span className="text-[10px] text-gray-500 italic">Neural Audio // v2.0</span>
            </div>
            <div className="p-3 bg-transparent border border-[#222] rounded-sm flex flex-col gap-1 opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
              <span className="text-[10px] text-gray-600">03 // QUEUED</span>
              <span className="text-xs font-bold">Deep Learning Dream</span>
              <span className="text-[10px] text-gray-500 italic">Sub-Process // Alpha</span>
            </div>
          </div>

          <div className="mt-auto p-4 border border-dashed border-[#333] rounded-sm">
            <div className="text-[9px] text-gray-500 mb-2 uppercase">Audio Spectrum Analysis</div>
            <div className="flex items-end gap-1 h-12">
              <div className="w-1 h-[20%] bg-[#00F3FF]"></div>
              <div className="w-1 h-[60%] bg-[#00F3FF]"></div>
              <div className="w-1 h-[40%] bg-[#00F3FF]"></div>
              <div className="w-1 h-[90%] bg-[#FF00FF]"></div>
              <div className="w-1 h-[70%] bg-[#00F3FF]"></div>
              <div className="w-1 h-[30%] bg-[#00F3FF]"></div>
              <div className="w-1 h-[50%] bg-[#00F3FF]"></div>
              <div className="w-1 h-[20%] bg-[#00F3FF]"></div>
            </div>
          </div>
        </aside>

        {/* Game Engine Viewport */}
        <section className="flex-1 bg-black flex flex-col items-center justify-center relative p-4 sm:p-8 overflow-y-auto">
          <div className="absolute top-6 left-6 text-[10px] text-gray-600 hidden sm:block">
            COORD_SYSTEM: CARTESIAN<br/>
            REFRESH_RATE: 144Hz
          </div>
          <SnakeGame />
        </section>

        {/* Sidebar: Stats */}
        <aside className="hidden lg:flex w-64 border-l border-[#222] bg-[#0a0a0c] p-6 flex-col gap-6 overflow-y-auto">
          <div>
            <h3 className="text-[11px] uppercase text-[#FF00FF] mb-4">Telemetry</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-[10px]">
                <span className="text-gray-500">SYSTEM_STATUS</span>
                <span className="text-[#39FF14]">ONLINE</span>
              </div>
              <div className="w-full bg-[#111] h-1.5 rounded-full">
                <div className="bg-[#39FF14] h-full w-full rounded-full shadow-[0_0_5px_#39FF14]"></div>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-gray-500">MEMORY_ALLOC</span>
                <span>3.4 GB / 8 GB</span>
              </div>
              <div className="w-full bg-[#111] h-1.5 rounded-full">
                <div className="bg-[#00F3FF] h-full w-[40%] rounded-full shadow-[0_0_5px_#00F3FF]"></div>
              </div>
            </div>
          </div>

          <div className="p-4 border border-[#222] rounded bg-black/40 mt-auto">
            <h4 className="text-[9px] text-gray-500 uppercase mb-3">Controls Overlay</h4>
            <div className="grid grid-cols-3 gap-1">
              <div className="col-start-2 border border-[#333] p-2 text-center text-[10px]">W</div>
              <div className="border border-[#333] p-2 text-center text-[10px]">A</div>
              <div className="border border-[#333] p-2 text-center text-[10px]">S</div>
              <div className="border border-[#333] p-2 text-center text-[10px]">D</div>
            </div>
            <div className="mt-4 text-[9px] text-gray-600 text-center uppercase">
              [SPACE] PAUSE SYSTEM
            </div>
          </div>
        </aside>
      </main>

      <MusicPlayer />
    </div>
  );
}
