import React from 'react';
import { tickerItems } from '../data/aiData';

export default function NewsTicker() {
  const typeColors = {
    positive: 'text-terminal-green',
    negative: 'text-terminal-red',
    breaking: 'text-terminal-amber',
    alert: 'text-terminal-red',
    neutral: 'text-terminal-cyan',
  };

  const duplicatedItems = [...tickerItems, ...tickerItems];

  return (
    <div className="bg-[#080808] border-b border-terminal-border overflow-hidden flex-shrink-0 relative">
      {/* Breaking label */}
      <div className="absolute left-0 top-0 bottom-0 z-10 flex items-center bg-terminal-red px-3">
        <span className="font-mono text-[10px] font-bold text-white tracking-widest">LIVE</span>
      </div>

      {/* Scrolling ticker */}
      <div className="ml-14 overflow-hidden">
        <div className="flex animate-ticker whitespace-nowrap py-1.5">
          {duplicatedItems.map((item, i) => (
            <span key={i} className="inline-flex items-center mx-4 font-mono text-xs">
              <span className={`${typeColors[item.type]} font-medium`}>
                {item.text}
              </span>
              <span className="text-terminal-border mx-4">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#080808] to-transparent z-10"></div>
    </div>
  );
}
