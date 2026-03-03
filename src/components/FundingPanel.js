import React from 'react';
import { recentFunding, privateAICompanies } from '../data/aiData';

export default function FundingPanel() {
  return (
    <div className="flex flex-col h-full">
      {/* Panel Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-terminal-border bg-[#0d0d0d]">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-terminal-green rounded-full animate-pulse"></div>
          <span className="font-mono text-xs font-bold text-terminal-amber tracking-wider">FUNDING & DEALS</span>
        </div>
        <span className="font-mono text-[10px] text-terminal-muted">Q1 2026</span>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {/* Recent Funding Rounds */}
        <div className="px-3 py-2 border-b border-terminal-border">
          <span className="font-mono text-[10px] text-terminal-cyan font-bold tracking-wider">RECENT ROUNDS</span>
        </div>

        {recentFunding.map((deal, idx) => (
          <div
            key={idx}
            className="px-3 py-2 border-b border-terminal-border hover:bg-terminal-highlight transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between mb-0.5">
              <span className="font-mono text-xs text-terminal-text font-bold">{deal.company}</span>
              <span className="font-mono text-xs text-terminal-green font-bold">{deal.amount}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-terminal-muted">
                {deal.round} · {deal.date}
              </span>
              <span className="font-mono text-[10px] text-terminal-amber">
                Val: {deal.valuation}
              </span>
            </div>
            <div className="font-mono text-[9px] text-terminal-muted mt-0.5">
              Lead: {deal.lead}
            </div>
          </div>
        ))}

        {/* Private Companies */}
        <div className="px-3 py-2 border-b border-terminal-border mt-1">
          <span className="font-mono text-[10px] text-terminal-cyan font-bold tracking-wider">PRIVATE AI UNICORNS</span>
        </div>

        {privateAICompanies.map((company, idx) => (
          <div
            key={idx}
            className="px-3 py-2 border-b border-terminal-border hover:bg-terminal-highlight transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between mb-0.5">
              <span className="font-mono text-xs text-terminal-text font-bold">{company.name}</span>
              <span className="font-mono text-xs text-terminal-amber font-bold">{company.valuation}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-terminal-muted">{company.focus}</span>
              <span className="font-mono text-[9px] text-terminal-green">{company.status}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="px-3 py-2 border-t border-terminal-border bg-[#0a0a0a] flex justify-between">
        <span className="font-mono text-[9px] text-terminal-muted">TOTAL AI FUNDING Q1 2026</span>
        <span className="font-mono text-[9px] text-terminal-green font-bold">$62.7B+</span>
      </div>
    </div>
  );
}
