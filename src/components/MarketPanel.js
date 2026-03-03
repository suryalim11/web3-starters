import React, { useState, useEffect } from 'react';
import { aiCompanies } from '../data/aiData';

export default function MarketPanel() {
  const [companies, setCompanies] = useState(aiCompanies);
  const [sortBy, setSortBy] = useState('ticker');
  const [flashMap, setFlashMap] = useState({});

  // Simulate price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setCompanies(prev => {
        const idx = Math.floor(Math.random() * prev.length);
        const updated = [...prev];
        const delta = (Math.random() - 0.45) * 2;
        const newPrice = +(updated[idx].price + delta).toFixed(2);
        const newChange = +(updated[idx].change + delta).toFixed(2);
        const newChangePct = +((newChange / newPrice) * 100).toFixed(2);
        updated[idx] = { ...updated[idx], price: newPrice, change: newChange, changePct: newChangePct };
        setFlashMap(prev => ({ ...prev, [updated[idx].ticker]: delta > 0 ? 'green' : 'red' }));
        setTimeout(() => setFlashMap(prev => ({ ...prev, [updated[idx].ticker]: null })), 600);
        return updated;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const sorted = [...companies].sort((a, b) => {
    if (sortBy === 'ticker') return a.ticker.localeCompare(b.ticker);
    if (sortBy === 'change') return b.changePct - a.changePct;
    if (sortBy === 'price') return b.price - a.price;
    return 0;
  });

  const signalColors = {
    BUY: 'text-terminal-green',
    HOLD: 'text-terminal-amber',
    SELL: 'text-terminal-red',
    SPEC: 'text-terminal-cyan',
  };

  return (
    <div className="flex flex-col h-full">
      {/* Panel Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-terminal-border bg-[#0d0d0d]">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-terminal-amber rounded-full animate-pulse"></div>
          <span className="font-mono text-xs font-bold text-terminal-amber tracking-wider">AI STOCKS</span>
        </div>
        <div className="flex gap-1">
          {['ticker', 'change', 'price'].map(s => (
            <button
              key={s}
              onClick={() => setSortBy(s)}
              className={`font-mono text-[9px] px-1.5 py-0.5 ${
                sortBy === s ? 'bg-terminal-amber text-black font-bold' : 'text-terminal-muted hover:text-terminal-text'
              }`}
            >
              {s.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-12 gap-1 px-3 py-1 border-b border-terminal-border text-[9px] font-mono text-terminal-muted bg-[#0a0a0a]">
        <span className="col-span-2">TICKER</span>
        <span className="col-span-3 hidden xl:block">NAME</span>
        <span className="col-span-2 text-right">PRICE</span>
        <span className="col-span-2 text-right">CHG%</span>
        <span className="col-span-1 text-right hidden lg:block">VOL</span>
        <span className="col-span-2 text-center">SIGNAL</span>
      </div>

      {/* Stock Rows */}
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {sorted.map((company) => {
          const flash = flashMap[company.ticker];
          const isPositive = company.changePct >= 0;

          return (
            <div
              key={company.ticker}
              className={`grid grid-cols-12 gap-1 px-3 py-1.5 border-b border-terminal-border font-mono text-[11px] transition-all duration-300 hover:bg-terminal-highlight cursor-pointer ${
                flash === 'green' ? 'bg-green-900/30' : flash === 'red' ? 'bg-red-900/30' : ''
              }`}
            >
              <span className="col-span-2 text-terminal-cyan font-bold">{company.ticker}</span>
              <span className="col-span-3 text-terminal-muted truncate hidden xl:block">{company.name}</span>
              <span className="col-span-2 text-right text-terminal-text">${company.price.toFixed(2)}</span>
              <span className={`col-span-2 text-right font-bold ${isPositive ? 'text-terminal-green' : 'text-terminal-red'}`}>
                {isPositive ? '+' : ''}{company.changePct.toFixed(2)}%
              </span>
              <span className="col-span-1 text-right text-terminal-muted hidden lg:block">{company.volume}</span>
              <span className={`col-span-2 text-center font-bold ${signalColors[company.signal]}`}>
                {company.signal}
              </span>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="px-3 py-1.5 border-t border-terminal-border bg-[#0a0a0a] flex justify-between">
        <span className="font-mono text-[9px] text-terminal-muted">AI SECTOR INDEX</span>
        <span className="font-mono text-[9px] text-terminal-green font-bold">4,892.34 +1.82%</span>
      </div>
    </div>
  );
}
