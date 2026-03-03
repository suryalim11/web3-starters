import React, { useState, useEffect } from 'react';

export default function Header() {
  const [time, setTime] = useState(new Date());
  const [blinkOn, setBlinkOn] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    const blinker = setInterval(() => setBlinkOn(prev => !prev), 500);
    return () => { clearInterval(timer); clearInterval(blinker); };
  }, []);

  const formatTime = (d) => {
    return d.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const formatDate = (d) => {
    return d.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <header className="bg-terminal-bg border-b-2 border-terminal-amber px-4 py-2 flex items-center justify-between select-none flex-shrink-0">
      {/* Left: Logo & Title */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-terminal-amber rounded-sm animate-pulse-slow"></div>
          <span className="text-terminal-amber font-mono font-bold text-lg tracking-wider">
            AI TERMINAL
          </span>
        </div>
        <div className="hidden md:flex items-center gap-1 text-terminal-muted font-mono text-xs">
          <span className="text-terminal-green">●</span>
          <span>LIVE</span>
          <span className="mx-2 text-terminal-border">|</span>
          <span>FEEDS: 847</span>
          <span className="mx-2 text-terminal-border">|</span>
          <span>SOURCES: 142</span>
        </div>
      </div>

      {/* Center: Navigation */}
      <nav className="hidden lg:flex items-center gap-1 font-mono text-xs">
        {['NEWS', 'MARKETS', 'MODELS', 'FUNDING', 'RESEARCH', 'POLICY'].map((item, i) => (
          <button
            key={item}
            className={`px-3 py-1 transition-all duration-200 ${
              i === 0
                ? 'bg-terminal-amber text-black font-bold'
                : 'text-terminal-text hover:bg-terminal-highlight hover:text-terminal-green'
            }`}
          >
            {item}
          </button>
        ))}
      </nav>

      {/* Right: Clock & Status */}
      <div className="flex items-center gap-4 font-mono">
        <div className="hidden sm:flex items-center gap-2 text-xs text-terminal-muted">
          <span className="text-terminal-green text-[10px]">▲</span>
          <span className="text-terminal-green">AI INDEX +1.82%</span>
        </div>
        <div className="text-right">
          <div className="text-terminal-amber text-sm font-bold tracking-wider">
            {formatTime(time)}
            <span className={`${blinkOn ? 'opacity-100' : 'opacity-0'} transition-opacity`}>_</span>
          </div>
          <div className="text-terminal-muted text-[10px] tracking-wide">
            {formatDate(time)} UTC
          </div>
        </div>
      </div>
    </header>
  );
}
