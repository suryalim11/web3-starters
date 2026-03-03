import React, { useState } from 'react';
import { aiNews } from '../data/aiData';

const categoryColors = {
  BREAKING: 'bg-terminal-red text-white',
  MARKETS: 'bg-terminal-green text-black',
  RESEARCH: 'bg-terminal-blue text-white',
  FUNDING: 'bg-terminal-amber text-black',
  POLICY: 'bg-purple-600 text-white',
  PRODUCT: 'bg-terminal-cyan text-black',
  INDUSTRY: 'bg-gray-600 text-white',
  STARTUP: 'bg-emerald-600 text-white',
  HARDWARE: 'bg-orange-700 text-white',
  ROBOTICS: 'bg-pink-600 text-white',
  AUTONOMOUS: 'bg-indigo-600 text-white',
};

const impactColors = {
  HIGH: 'text-terminal-red',
  MEDIUM: 'text-terminal-amber',
  LOW: 'text-terminal-muted',
};

export default function NewsFeed() {
  const [selectedNews, setSelectedNews] = useState(null);
  const [filter, setFilter] = useState('ALL');

  const categories = ['ALL', ...new Set(aiNews.map(n => n.category))];
  const filteredNews = filter === 'ALL' ? aiNews : aiNews.filter(n => n.category === filter);

  return (
    <div className="flex flex-col h-full">
      {/* Panel Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-terminal-border bg-[#0d0d0d]">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-terminal-green rounded-full animate-pulse"></div>
          <span className="font-mono text-xs font-bold text-terminal-amber tracking-wider">NEWS FEED</span>
          <span className="font-mono text-[10px] text-terminal-muted">({filteredNews.length})</span>
        </div>
        <span className="font-mono text-[10px] text-terminal-muted">AUTO-REFRESH 30s</span>
      </div>

      {/* Category Filters */}
      <div className="flex gap-1 px-3 py-1.5 border-b border-terminal-border overflow-x-auto scrollbar-hide">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`font-mono text-[10px] px-2 py-0.5 whitespace-nowrap transition-all ${
              filter === cat
                ? 'bg-terminal-amber text-black font-bold'
                : 'text-terminal-muted hover:text-terminal-text hover:bg-terminal-highlight'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* News List */}
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {filteredNews.map((news, idx) => (
          <div
            key={news.id}
            onClick={() => setSelectedNews(selectedNews === news.id ? null : news.id)}
            className={`px-3 py-2.5 border-b border-terminal-border cursor-pointer transition-all duration-200 ${
              selectedNews === news.id
                ? 'bg-terminal-highlight'
                : idx === 0
                ? 'bg-[#1a1000]'
                : 'hover:bg-[#111]'
            }`}
            style={{ animationDelay: `${idx * 50}ms` }}
          >
            {/* Top row: time, category, impact */}
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-[10px] text-terminal-muted">{news.time}</span>
              <span className={`font-mono text-[9px] px-1.5 py-0.5 font-bold ${categoryColors[news.category] || 'bg-gray-700 text-white'}`}>
                {news.category}
              </span>
              <span className="font-mono text-[10px] text-terminal-muted">{news.source}</span>
              <span className="ml-auto flex items-center gap-1">
                <span className={`font-mono text-[9px] font-bold ${impactColors[news.impact]}`}>
                  {news.impact === 'HIGH' ? '▲▲▲' : news.impact === 'MEDIUM' ? '▲▲' : '▲'}
                </span>
              </span>
            </div>

            {/* Headline */}
            <h3 className={`font-mono text-xs leading-relaxed ${
              idx === 0 ? 'text-terminal-amber font-bold' : 'text-terminal-text font-medium'
            }`}>
              {news.headline}
            </h3>

            {/* Expanded content */}
            {selectedNews === news.id && (
              <div className="mt-2 animate-fade-in">
                <p className="font-mono text-[11px] text-terminal-muted leading-relaxed mb-2">
                  {news.summary}
                </p>
                <div className="flex flex-wrap gap-1">
                  {news.tags.map(tag => (
                    <span key={tag} className="font-mono text-[9px] px-1.5 py-0.5 bg-terminal-border text-terminal-cyan">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
