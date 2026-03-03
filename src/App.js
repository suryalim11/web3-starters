import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import NewsTicker from './components/NewsTicker';
import NewsFeed from './components/NewsFeed';
import MarketPanel from './components/MarketPanel';
import ModelLeaderboard from './components/ModelLeaderboard';
import FundingPanel from './components/FundingPanel';
import ChartPanel from './components/ChartPanel';
import SentimentGauge from './components/SentimentGauge';
import CommandLine from './components/CommandLine';

function BootScreen({ onComplete }) {
  const [lines, setLines] = useState([]);
  const [done, setDone] = useState(false);

  const bootMessages = [
    { text: 'AI TERMINAL v3.2.1 — Intelligence Feed System', delay: 0 },
    { text: 'Initializing secure connection...', delay: 200 },
    { text: 'Loading market data feeds [847 sources]...', delay: 400 },
    { text: 'Connecting to AI research databases...', delay: 600 },
    { text: 'Syncing model benchmarks...', delay: 800 },
    { text: 'Loading NLP sentiment analyzers...', delay: 1000 },
    { text: 'Establishing funding tracker connections...', delay: 1200 },
    { text: 'Calibrating real-time news aggregation...', delay: 1400 },
    { text: 'System check: ALL SYSTEMS OPERATIONAL', delay: 1600 },
    { text: '═══════════════════════════════════════════', delay: 1800 },
    { text: 'READY. Welcome to AI Terminal.', delay: 2000 },
  ];

  useEffect(() => {
    bootMessages.forEach(({ text, delay }) => {
      setTimeout(() => {
        setLines(prev => [...prev, text]);
      }, delay);
    });

    setTimeout(() => {
      setDone(true);
      setTimeout(onComplete, 600);
    }, 2600);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      <div className={`max-w-lg w-full px-8 transition-opacity duration-500 ${done ? 'opacity-0' : 'opacity-100'}`}>
        <div className="mb-6">
          <div className="text-terminal-amber font-mono text-2xl font-bold tracking-wider mb-1">AI TERMINAL</div>
          <div className="text-terminal-muted font-mono text-xs">Bloomberg-Style AI Intelligence Feed</div>
        </div>
        <div className="space-y-1">
          {lines.map((line, i) => (
            <div
              key={i}
              className={`font-mono text-xs animate-fade-in ${
                i === lines.length - 1 && i === bootMessages.length - 1
                  ? 'text-terminal-green font-bold'
                  : i === bootMessages.length - 2
                  ? 'text-terminal-amber'
                  : 'text-terminal-muted'
              }`}
            >
              <span className="text-terminal-green mr-2">{i === lines.length - 1 ? '▶' : '✓'}</span>
              {line}
            </div>
          ))}
        </div>
        {/* Loading bar */}
        <div className="mt-6 h-1 bg-terminal-border rounded-full overflow-hidden">
          <div
            className="h-full bg-terminal-amber rounded-full transition-all duration-[2600ms] ease-linear"
            style={{ width: done ? '100%' : `${(lines.length / bootMessages.length) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [booted, setBooted] = useState(false);
  const [showScanlines, setShowScanlines] = useState(true);

  return (
    <div className="h-screen w-screen bg-terminal-bg text-terminal-text font-mono overflow-hidden flex flex-col">
      {/* Boot Screen */}
      {!booted && <BootScreen onComplete={() => setBooted(true)} />}

      {/* Scanline overlay */}
      {showScanlines && <div className="scanline-overlay" />}

      {/* Header */}
      <Header />

      {/* News Ticker */}
      <NewsTicker />

      {/* Main Content Grid */}
      <div className="flex-1 min-h-0 grid grid-cols-12 grid-rows-6 gap-px bg-terminal-border p-px">
        {/* Left: News Feed - takes 5 cols, full height */}
        <div className="col-span-12 lg:col-span-5 row-span-6 panel">
          <NewsFeed />
        </div>

        {/* Center-Top: Charts - 4 cols, 3 rows */}
        <div className="col-span-12 lg:col-span-4 row-span-3 panel hidden lg:flex">
          <ChartPanel />
        </div>

        {/* Right-Top: Sentiment - 3 cols, 3 rows */}
        <div className="col-span-12 lg:col-span-3 row-span-3 panel hidden lg:flex">
          <SentimentGauge />
        </div>

        {/* Center-Bottom: Market Panel - 4 cols, 3 rows */}
        <div className="col-span-12 lg:col-span-4 row-span-3 panel hidden lg:flex">
          <MarketPanel />
        </div>

        {/* Right-Bottom: Split between Model Leaderboard and Funding */}
        <div className="col-span-12 lg:col-span-3 row-span-3 panel hidden lg:flex flex-col">
          <div className="flex border-b border-terminal-border bg-[#0d0d0d]">
            <TabPanel />
          </div>
        </div>
      </div>

      {/* Command Line */}
      <CommandLine />

      {/* Scanline toggle (tiny button) */}
      <button
        onClick={() => setShowScanlines(!showScanlines)}
        className="fixed bottom-12 right-2 font-mono text-[8px] text-terminal-muted hover:text-terminal-amber z-50 opacity-30 hover:opacity-100 transition-opacity"
        title="Toggle CRT effect"
      >
        CRT
      </button>
    </div>
  );
}

// Tab panel for bottom-right that switches between Model Leaderboard and Funding
function TabPanel() {
  const [activeTab, setActiveTab] = useState('models');

  return (
    <div className="flex flex-col h-full w-full">
      <div className="flex border-b border-terminal-border bg-[#0a0a0a] flex-shrink-0">
        <button
          onClick={() => setActiveTab('models')}
          className={`flex-1 font-mono text-[10px] py-1.5 transition-all ${
            activeTab === 'models'
              ? 'bg-terminal-amber text-black font-bold'
              : 'text-terminal-muted hover:text-terminal-text'
          }`}
        >
          MODELS
        </button>
        <button
          onClick={() => setActiveTab('funding')}
          className={`flex-1 font-mono text-[10px] py-1.5 transition-all ${
            activeTab === 'funding'
              ? 'bg-terminal-amber text-black font-bold'
              : 'text-terminal-muted hover:text-terminal-text'
          }`}
        >
          FUNDING
        </button>
      </div>
      <div className="flex-1 min-h-0">
        {activeTab === 'models' ? <ModelLeaderboard /> : <FundingPanel />}
      </div>
    </div>
  );
}

export default App;
