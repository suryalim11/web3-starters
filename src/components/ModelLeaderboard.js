import React, { useState } from 'react';
import { aiModels } from '../data/aiData';

export default function ModelLeaderboard() {
  const [selectedModel, setSelectedModel] = useState(null);
  const [sortMetric, setSortMetric] = useState('mmlu');

  const sorted = [...aiModels].sort((a, b) => b[sortMetric] - a[sortMetric]);

  const getScoreColor = (score) => {
    if (score >= 95) return 'text-terminal-green';
    if (score >= 90) return 'text-terminal-amber';
    if (score >= 85) return 'text-terminal-cyan';
    return 'text-terminal-text';
  };

  const getBarWidth = (score) => `${Math.max(score - 80, 0) * 5}%`;

  return (
    <div className="flex flex-col h-full">
      {/* Panel Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-terminal-border bg-[#0d0d0d]">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-terminal-cyan rounded-full animate-pulse"></div>
          <span className="font-mono text-xs font-bold text-terminal-amber tracking-wider">MODEL LEADERBOARD</span>
        </div>
        <div className="flex gap-1">
          {['mmlu', 'humaneval', 'math', 'reasoning'].map(m => (
            <button
              key={m}
              onClick={() => setSortMetric(m)}
              className={`font-mono text-[9px] px-1.5 py-0.5 ${
                sortMetric === m ? 'bg-terminal-cyan text-black font-bold' : 'text-terminal-muted hover:text-terminal-text'
              }`}
            >
              {m.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Models List */}
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {sorted.map((model, idx) => (
          <div
            key={model.name}
            onClick={() => setSelectedModel(selectedModel === model.name ? null : model.name)}
            className={`px-3 py-2 border-b border-terminal-border cursor-pointer transition-all hover:bg-terminal-highlight ${
              selectedModel === model.name ? 'bg-terminal-highlight' : ''
            }`}
          >
            {/* Model row */}
            <div className="flex items-center gap-2 mb-1">
              <span className={`font-mono text-[10px] font-bold w-5 ${
                idx === 0 ? 'text-terminal-green' : idx === 1 ? 'text-terminal-amber' : idx === 2 ? 'text-terminal-cyan' : 'text-terminal-muted'
              }`}>
                #{idx + 1}
              </span>
              <span className="font-mono text-xs text-terminal-text font-bold flex-1">{model.name}</span>
              <span className="font-mono text-[10px] text-terminal-muted">{model.org}</span>
            </div>

            {/* Score bar */}
            <div className="flex items-center gap-2 ml-7">
              <div className="flex-1 h-1.5 bg-terminal-border rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    idx === 0 ? 'bg-terminal-green' : idx === 1 ? 'bg-terminal-amber' : 'bg-terminal-cyan'
                  }`}
                  style={{ width: getBarWidth(model[sortMetric]) }}
                ></div>
              </div>
              <span className={`font-mono text-[11px] font-bold min-w-[40px] text-right ${getScoreColor(model[sortMetric])}`}>
                {model[sortMetric]}
              </span>
            </div>

            {/* Expanded details */}
            {selectedModel === model.name && (
              <div className="mt-2 ml-7 animate-fade-in">
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-[10px]">
                  <div className="flex justify-between">
                    <span className="text-terminal-muted">MMLU:</span>
                    <span className={getScoreColor(model.mmlu)}>{model.mmlu}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-terminal-muted">HumanEval:</span>
                    <span className={getScoreColor(model.humaneval)}>{model.humaneval}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-terminal-muted">MATH:</span>
                    <span className={getScoreColor(model.math)}>{model.math}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-terminal-muted">Reasoning:</span>
                    <span className={getScoreColor(model.reasoning)}>{model.reasoning}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-terminal-muted">Context:</span>
                    <span className="text-terminal-text">{model.context}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-terminal-muted">License:</span>
                    <span className={model.license === 'Open Source' || model.license === 'Open Weight' ? 'text-terminal-green' : 'text-terminal-amber'}>
                      {model.license}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
