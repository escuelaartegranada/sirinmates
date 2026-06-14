import React from 'react';
import { VisualContent } from './types';

const Suitcase = ({ color }: { color: string }) => (
  <svg width="60" height="80" viewBox="0 0 100 100" className="inline-block drop-shadow-md overflow-visible">
    <rect x="35" y="10" width="30" height="15" rx="5" fill="none" stroke="#475569" strokeWidth="6" />
    <rect x="15" y="25" width="70" height="60" rx="10" fill={color} />
    <path d="M 15 40 L 85 40" stroke="rgba(0,0,0,0.15)" strokeWidth="4" />
    <path d="M 25 25 L 25 85" stroke="rgba(0,0,0,0.15)" strokeWidth="4" />
    <path d="M 75 25 L 75 85" stroke="rgba(0,0,0,0.15)" strokeWidth="4" />
    <circle cx="25" cy="85" r="8" fill="#334155" />
    <circle cx="75" cy="85" r="8" fill="#334155" />
  </svg>
);

export function VisualRenderer({ visual }: { visual: VisualContent }) {
  if (visual.type === 'money') {
    return (
      <div className="flex flex-wrap items-center justify-center gap-2">
        {visual.items.map((item, idx) => {
          if (item === 20) {
            return (
              <div key={idx} className="bg-blue-100 border border-blue-400 text-blue-900 rounded-sm shadow-md flex items-center justify-center font-bold w-16 h-10 text-sm relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-4 h-full bg-blue-200 opacity-50"></div>
                 <span className="z-10">20€</span>
              </div>
            );
          }
          if (item === 10) {
            return (
              <div key={idx} className="bg-red-100 border border-red-400 text-red-900 rounded-sm shadow-md flex items-center justify-center font-bold w-16 h-10 text-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-4 h-full bg-red-200 opacity-50"></div>
                <span className="z-10">10€</span>
              </div>
            );
          }
          if (item === 5) {
            return (
              <div key={idx} className="bg-slate-100 border border-green-400 text-green-900 rounded-sm shadow-md flex items-center justify-center font-bold w-16 h-10 text-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-4 h-full bg-green-100 opacity-50"></div>
                <span className="z-10">5€</span>
              </div>
            );
          }
          if (item === 2) {
            return (
              <div key={idx} className="relative rounded-full w-10 h-10 border-[3px] border-slate-300 bg-yellow-300 text-yellow-900 flex items-center justify-center font-bold text-sm shadow-md">
                <div className="absolute inset-[2px] rounded-full border border-yellow-400"></div>
                2€
              </div>
            );
          }
          if (item === 1) {
            return (
              <div key={idx} className="relative rounded-full w-10 h-10 border-[3px] border-yellow-400 bg-slate-200 text-slate-800 flex items-center justify-center font-bold text-sm shadow-md">
                 <div className="absolute inset-[2px] rounded-full border border-slate-300"></div>
                1€
              </div>
            );
          }
          return null;
        })}
      </div>
    );
  }

  if (visual.type === 'base10') {
    return (
      <div className="flex items-end justify-center gap-4">
        <div className="flex gap-1.5">
          {Array.from({ length: visual.tens }).map((_, i) => (
            <div key={`ten-${i}`} className="w-4 h-20 bg-red-500 rounded-sm shadow-md border border-red-600 flex flex-col justify-between overflow-hidden">
               {Array.from({length: 9}).map((_, j) => (
                  <div key={`line-${j}`} className="w-full h-[1px] bg-red-700 opacity-50"></div>
               ))}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5 max-w-[60px] items-end pb-1">
          {Array.from({ length: visual.units }).map((_, i) => (
            <div key={`unit-${i}`} className="w-4 h-4 bg-blue-500 border border-blue-600 rounded-sm shadow-md"></div>
          ))}
        </div>
      </div>
    );
  }

  if (visual.type === 'emoji') {
    return (
      <div className="text-5xl flex gap-3 justify-center flex-wrap">
        {Array.from({ length: visual.count }).map((_, i) => (
          <span key={i} className="drop-shadow-md">{visual.symbol}</span>
        ))}
      </div>
    );
  }

  if (visual.type === 'chart100') {
    return (
      <div className="flex flex-col items-center justify-center p-2">
        <div className="grid grid-cols-3 grid-rows-3 gap-1 bg-blue-200 p-2 rounded-lg shadow-inner">
           {/* Top Row */}
           <div className="w-12 h-12"></div>
           <div className="w-12 h-12 bg-white/80 border-2 border-blue-300 rounded flex items-center justify-center font-bold text-slate-700 shadow-sm">
             {visual.neighbors.top || '?'}
           </div>
           <div className="w-12 h-12"></div>

           {/* Middle Row */}
           <div className="w-12 h-12 bg-white/80 border-2 border-blue-300 rounded flex items-center justify-center font-bold text-slate-700 shadow-sm">
             {visual.neighbors.left || '?'}
           </div>
           <div className="w-12 h-12 bg-yellow-200 border-4 border-yellow-400 rounded-lg flex items-center justify-center font-extrabold text-2xl text-yellow-800 shadow-md transform scale-110">
             ?
           </div>
           <div className="w-12 h-12 bg-white/80 border-2 border-blue-300 rounded flex items-center justify-center font-bold text-slate-700 shadow-sm">
             {visual.neighbors.right || '?'}
           </div>

           {/* Bottom Row */}
           <div className="w-12 h-12"></div>
           <div className="w-12 h-12 bg-white/80 border-2 border-blue-300 rounded flex items-center justify-center font-bold text-slate-700 shadow-sm">
             {visual.neighbors.bottom || '?'}
           </div>
           <div className="w-12 h-12"></div>
        </div>
      </div>
    );
  }

  if (visual.type === 'boy-ball') {
    const isFront = visual.direction === 'front';
    const isLeftHand = visual.hand === 'left';
    
    // In Front view: Left hand is on the right side of the screen.
    const ballOnLeftScreen = isFront ? !isLeftHand : isLeftHand;
    const skin = "#fcd34d";
    const hair = "#92400e";
    const shirt = "#3b82f6";
    const pants = "#1e40af";

    return (
      <div className="flex flex-col items-center justify-center p-4">
         <svg width="240" height="240" viewBox="0 0 240 240" className="overflow-visible">
           <g transform="translate(120, 120)">
             {/* Head */}
             {!isFront && <circle cx="0" cy="-60" r="35" fill={hair} />}
             <circle cx="0" cy="-60" r="35" fill={isFront ? skin : hair} />
             {isFront && (
               <g>
                 <path d="M -30 -75 Q 0 -100 30 -75 Q 35 -50 0 -50 Q -35 -50 -30 -75 Z" fill={hair} />
                 <circle cx="-12" cy="-65" r="4" fill="#1e3a8a" />
                 <circle cx="12" cy="-65" r="4" fill="#1e3a8a" />
                 <path d="M -10 -50 Q 0 -40 10 -50" fill="none" stroke="#1e3a8a" strokeWidth="3" strokeLinecap="round" />
               </g>
             )}
             
             {/* Arms */}
             {ballOnLeftScreen ? (
               <g>
                 {/* Right arm DOWN (screen right) */}
                 <path d="M 35 -15 L 45 30" stroke={skin} strokeWidth="14" strokeLinecap="round" />
                 <path d="M 35 -15 L 40 5" stroke={shirt} strokeWidth="16" strokeLinecap="round" />
                 
                 {/* Left arm UP (screen left) */}
                 <path d="M -30 -15 L -60 -55" stroke={skin} strokeWidth="14" strokeLinecap="round" />
                 <path d="M -30 -15 L -45 -30" stroke={shirt} strokeWidth="16" strokeLinecap="round" />
                 
                 {/* Ball */}
                 <circle cx="-70" cy="-75" r="22" fill="#ea580c" />
                 <path d="M -90 -75 Q -70 -95 -50 -75" fill="none" stroke="#9a3412" strokeWidth="2" />
                 <path d="M -90 -75 Q -70 -55 -50 -75" fill="none" stroke="#9a3412" strokeWidth="2" />
                 <path d="M -70 -97 L -70 -53" fill="none" stroke="#9a3412" strokeWidth="2" />
                 <path d="M -92 -75 L -48 -75" fill="none" stroke="#9a3412" strokeWidth="2" />
                 
                 {/* Hands */}
                 <circle cx="45" cy="30" r="8" fill={skin} />
                 <circle cx="-60" cy="-55" r="8" fill={skin} />
               </g>
             ) : (
               <g>
                 {/* Left arm DOWN (screen left) */}
                 <path d="M -35 -15 L -45 30" stroke={skin} strokeWidth="14" strokeLinecap="round" />
                 <path d="M -35 -15 L -40 5" stroke={shirt} strokeWidth="16" strokeLinecap="round" />

                 {/* Right arm UP (screen right) */}
                 <path d="M 30 -15 L 60 -55" stroke={skin} strokeWidth="14" strokeLinecap="round" />
                 <path d="M 30 -15 L 45 -30" stroke={shirt} strokeWidth="16" strokeLinecap="round" />

                 {/* Ball */}
                 <circle cx="70" cy="-75" r="22" fill="#ea580c" />
                 <path d="M 50 -75 Q 70 -95 90 -75" fill="none" stroke="#9a3412" strokeWidth="2" />
                 <path d="M 50 -75 Q 70 -55 90 -75" fill="none" stroke="#9a3412" strokeWidth="2" />
                 <path d="M 70 -97 L 70 -53" fill="none" stroke="#9a3412" strokeWidth="2" />
                 <path d="M 48 -75 L 92 -75" fill="none" stroke="#9a3412" strokeWidth="2" />

                 {/* Hands */}
                 <circle cx="-45" cy="30" r="8" fill={skin} />
                 <circle cx="60" cy="-55" r="8" fill={skin} />
               </g>
             )}

             {/* Body */}
             <rect x="-35" y="-20" width="70" height="80" rx="15" fill={shirt} />
             {isFront && (
                <g>
                  <circle cx="0" cy="10" r="15" fill="#60a5fa" />
                  <path d="M -15 -20 Q 0 -5 15 -20" fill="none" stroke={skin} strokeWidth="6" strokeLinecap="round" />
                </g>
             )}
             
             {/* Legs */}
             <rect x="-25" y="50" width="20" height="50" rx="6" fill={pants} />
             <rect x="5" y="50" width="20" height="50" rx="6" fill={pants} />
             
             {/* Shoes */}
             <ellipse cx="-15" cy="100" rx="16" ry="10" fill="#475569" />
             <ellipse cx="15" cy="100" rx="16" ry="10" fill="#475569" />
           </g>
         </svg>
      </div>
    );
  }

  if (visual.type === 'suitcase') {
    return <Suitcase color={visual.color} />;
  }

  if (visual.type === 'suitcase-series') {
     return (
        <div className="flex gap-2 sm:gap-4 items-center justify-center bg-slate-50 p-4 sm:p-6 rounded-2xl border-2 border-slate-200 shadow-inner overflow-x-auto w-full">
           {visual.colors.map((c, i) => (
               <div key={i} className="flex items-center shrink-0">
                   {c === '?' ? (
                      <div className="w-[60px] h-[80px] flex items-center justify-center font-bold text-4xl text-slate-400 border-4 border-dashed border-slate-300 rounded-xl bg-slate-100">?</div>
                   ) : (
                      <Suitcase color={c} />
                   )}
                   {i < visual.colors.length - 1 && <span className="mx-2 text-slate-300 font-bold tracking-widest leading-none mt-2">...</span>}
               </div>
           ))}
        </div>
     );
  }

  return null;
}
