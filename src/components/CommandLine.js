import React, { useState, useRef, useEffect } from 'react';
import { commandSuggestions, aiCompanies, aiModels } from '../data/aiData';

export default function CommandLine() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [history, setHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const inputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '/' && !e.ctrlKey && !e.metaKey) {
        const active = document.activeElement;
        if (active.tagName !== 'INPUT' && active.tagName !== 'TEXTAREA') {
          e.preventDefault();
          inputRef.current?.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const processCommand = (cmd) => {
    const parts = cmd.trim().toUpperCase().split(' ');
    const command = parts[0];
    const arg = parts.slice(1).join(' ');

    switch (command) {
      case 'HELP':
        return commandSuggestions.join('\n');
      case 'QUOTE': {
        const company = aiCompanies.find(c => c.ticker === arg);
        if (company) {
          const sign = company.change >= 0 ? '+' : '';
          return `${company.ticker} | ${company.name} | $${company.price.toFixed(2)} | ${sign}${company.changePct.toFixed(2)}% | Vol: ${company.volume} | MCap: ${company.marketCap} | Signal: ${company.signal}`;
        }
        return `ERROR: Ticker "${arg}" not found. Try: NVDA, MSFT, GOOG, META, AMZN, AMD, PLTR`;
      }
      case 'MODEL': {
        const model = aiModels.find(m => m.name.toUpperCase().includes(arg));
        if (model) {
          return `${model.name} by ${model.org} | MMLU: ${model.mmlu} | HumanEval: ${model.humaneval} | MATH: ${model.math} | Reasoning: ${model.reasoning} | Context: ${model.context} | License: ${model.license}`;
        }
        return `ERROR: Model "${arg}" not found. Try: GPT-5, GEMINI, CLAUDE, LLAMA, GROK`;
      }
      case 'SECTOR':
        return 'AI SECTOR INDEX: 4,892.34 (+1.82%) | Top Gainer: PLTR +8.61% | Top Loser: GOOG -0.77% | Total MCap: $14.8T | 24h Volume: $312B';
      case 'CLEAR':
        setOutput('');
        return '';
      case 'TIME':
        return new Date().toISOString();
      case 'STATUS':
        return 'SYSTEM: ONLINE | FEEDS: 847 ACTIVE | LATENCY: 12ms | UPTIME: 99.97% | SOURCES: 142 | ARTICLES/DAY: 2.4M';
      default:
        return `UNKNOWN COMMAND: "${cmd}". Type HELP for available commands.`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const result = processCommand(input);
    if (result) {
      setOutput(result);
    }
    setHistory(prev => [input, ...prev].slice(0, 20));
    setHistoryIdx(-1);
    setInput('');
    setShowSuggestions(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const newIdx = Math.min(historyIdx + 1, history.length - 1);
        setHistoryIdx(newIdx);
        setInput(history[newIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const newIdx = historyIdx - 1;
        setHistoryIdx(newIdx);
        setInput(history[newIdx]);
      } else {
        setHistoryIdx(-1);
        setInput('');
      }
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
      inputRef.current?.blur();
    }
  };

  return (
    <div className="bg-[#050505] border-t-2 border-terminal-amber flex-shrink-0 relative">
      {/* Suggestions popup */}
      {showSuggestions && (
        <div className="absolute bottom-full left-0 right-0 bg-[#111] border border-terminal-border max-h-48 overflow-y-auto z-50">
          {commandSuggestions.map((s, i) => (
            <div
              key={i}
              className="px-4 py-1.5 font-mono text-[11px] text-terminal-muted hover:bg-terminal-highlight hover:text-terminal-green cursor-pointer"
              onClick={() => {
                setInput(s.split(' — ')[0] + ' ');
                setShowSuggestions(false);
                inputRef.current?.focus();
              }}
            >
              {s}
            </div>
          ))}
        </div>
      )}

      {/* Output line */}
      {output && (
        <div className="px-4 py-1.5 font-mono text-[11px] text-terminal-cyan border-b border-terminal-border bg-[#080808] overflow-x-auto whitespace-nowrap">
          <span className="text-terminal-muted mr-2">{'>'}</span>
          {output}
        </div>
      )}

      {/* Input */}
      <form onSubmit={handleSubmit} className="flex items-center px-4 py-2">
        <span className="font-mono text-terminal-amber text-sm font-bold mr-2">AI{'>'}</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onFocus={() => setShowSuggestions(true)}
          onKeyDown={handleKeyDown}
          placeholder="Type command... (HELP for list, / to focus)"
          className="flex-1 bg-transparent font-mono text-sm text-terminal-green outline-none placeholder-terminal-muted caret-terminal-amber"
          autoComplete="off"
          spellCheck="false"
        />
        <span className="font-mono text-[10px] text-terminal-muted ml-2 hidden sm:block">
          PRESS ENTER TO EXECUTE
        </span>
      </form>
    </div>
  );
}
