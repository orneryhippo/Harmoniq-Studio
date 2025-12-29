
import React from 'react';
import { PIANO_KEYS, NOTES } from '../constants';
import { MusicalKey } from '../types';

interface PianoProps {
  activeNotes: MusicalKey[];
}

const Piano: React.FC<PianoProps> = ({ activeNotes }) => {
  const isHighlighted = (note: string) => activeNotes.includes(note as MusicalKey);

  return (
    <div className="flex justify-center select-none bg-slate-900 p-8 rounded-2xl shadow-2xl border border-slate-800 overflow-x-auto">
      <div className="relative flex h-64 min-w-[600px]">
        {PIANO_KEYS.map((key, index) => {
          const highlighted = isHighlighted(key.note);
          if (key.type === 'white') {
            return (
              <div
                key={`${key.note}-${index}`}
                className={`w-12 h-full border border-slate-300 rounded-b-md transition-all duration-300 flex items-end justify-center pb-4 text-xs font-bold
                  ${highlighted ? 'bg-indigo-400 border-indigo-500 scale-y-105 z-10 text-white' : 'bg-white text-slate-400'}`}
              >
                {key.note}
              </div>
            );
          }
          return null;
        })}

        {/* Black keys layer */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none flex">
          {PIANO_KEYS.map((key, index) => {
            if (key.type === 'black') {
              // Calculate offset: each white key is 12 wide
              // Black keys are between white keys. 
              // This is a simple approximation for visualization
              const prevWhiteKeys = PIANO_KEYS.slice(0, index).filter(k => k.type === 'white').length;
              const offset = prevWhiteKeys * 48 - 14; 

              return (
                <div
                  key={`black-${key.note}-${index}`}
                  style={{ left: `${offset}px` }}
                  className={`absolute w-7 h-40 rounded-b-md transition-all duration-300 border border-slate-900 z-20 flex items-end justify-center pb-2 text-[10px] font-bold
                    ${isHighlighted(key.note) ? 'bg-indigo-600 border-indigo-700 h-44' : 'bg-slate-900 text-slate-500'}`}
                >
                  {key.note}
                </div>
              );
            }
            return null;
          })}
        </div>
      </div>
    </div>
  );
};

export default Piano;
