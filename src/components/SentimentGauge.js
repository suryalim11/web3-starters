import React, { useState, useEffect } from 'react';

export default function SentimentGauge() {
  const [sentiment, setSentiment] = useState(72);
  const [fearGreed, setFearGreed] = useState('GREED');

  useEffect(() => {
    const interval = setInterval(() => {
      setSentiment(prev => {
        const delta = (Math.random() - 0.48) * 3;
        const newVal = Math.max(0, Math.min(100, prev + delta));
        if (newVal >= 75) setFearGreed('EXTREME GREED');
        else if (newVal >= 55) setFearGreed('GREED');
        else if (newVal >= 45) setFearGreed('NEUTRAL');
        else if (newVal >= 25) setFearGreed('FEAR');
        else setFearGreed('EXTREME FEAR');
        return newVal;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const getSentimentColor = () => {
    if (sentiment >= 75) return 'text-terminal-green';
    if (sentiment >= 55) return 'text-terminal-green';
    if (sentiment >= 45) return 'text-terminal-amber';
    if (sentiment >= 25) return 'text-terminal-red';
    return 'text-terminal-red';
  };

  const getBarColor = () => {
    if (sentiment >= 75) return 'bg-terminal-green';
    if (sentiment >= 55) return 'bg-terminal-green';
    if (sentiment >= 45) return 'bg-terminal-amber';
    if (sentiment >= 25) return 'bg-terminal-red';
    return 'bg-terminal-red';
  };

  const metrics = [
    { label: 'Social Buzz', value: 84, trend: '+12%' },
    { label: 'Dev Activity', value: 91, trend: '+8%' },
    { label: 'VC Confidence', value: 78, trend: '+5%' },
    { label: 'Hiring Index', value: 67, trend: '-3%' },
    { label: 'Patent Filings', value: 88, trend: '+15%' },
    { label: 'Research Papers', value: 95, trend: '+22%' },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Panel Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-terminal-border bg-[#0d0d0d]">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-terminal-green rounded-full animate-pulse"></div>
          <span className="font-mono text-xs font-bold text-terminal-amber tracking-wider">AI SENTIMENT</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-3">
        {/* Main Gauge */}
        <div className="text-center mb-3">
          <div className={`font-mono text-3xl font-bold ${getSentimentColor()} transition-colors duration-500`}>
            {Math.round(sentiment)}
          </div>
          <div className={`font-mono text-xs font-bold ${getSentimentColor()} tracking-wider`}>
            {fearGreed}
          </div>
          <div className="mt-2 h-2 bg-terminal-border rounded-full overflow-hidden">
            <div
              className={`h-full ${getBarColor()} rounded-full transition-all duration-1000`}
              style={{ width: `${sentiment}%` }}
            ></div>
          </div>
          <div className="flex justify-between mt-1 font-mono text-[8px] text-terminal-muted">
            <span>FEAR</span>
            <span>NEUTRAL</span>
            <span>GREED</span>
          </div>
        </div>

        {/* Sub-metrics */}
        <div className="space-y-2">
          {metrics.map((metric) => (
            <div key={metric.label} className="flex items-center gap-2">
              <span className="font-mono text-[9px] text-terminal-muted w-24 truncate">{metric.label}</span>
              <div className="flex-1 h-1 bg-terminal-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-terminal-cyan rounded-full transition-all duration-500"
                  style={{ width: `${metric.value}%` }}
                ></div>
              </div>
              <span className="font-mono text-[9px] text-terminal-text w-6 text-right">{metric.value}</span>
              <span className={`font-mono text-[8px] w-8 text-right ${
                metric.trend.startsWith('+') ? 'text-terminal-green' : 'text-terminal-red'
              }`}>
                {metric.trend}
              </span>
            </div>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="mt-3 pt-3 border-t border-terminal-border grid grid-cols-2 gap-2">
          <div className="text-center">
            <div className="font-mono text-[9px] text-terminal-muted">AI PAPERS/DAY</div>
            <div className="font-mono text-sm text-terminal-cyan font-bold">847</div>
          </div>
          <div className="text-center">
            <div className="font-mono text-[9px] text-terminal-muted">NEW MODELS/WK</div>
            <div className="font-mono text-sm text-terminal-green font-bold">23</div>
          </div>
          <div className="text-center">
            <div className="font-mono text-[9px] text-terminal-muted">ACTIVE STARTUPS</div>
            <div className="font-mono text-sm text-terminal-amber font-bold">4,892</div>
          </div>
          <div className="text-center">
            <div className="font-mono text-[9px] text-terminal-muted">JOBS POSTED</div>
            <div className="font-mono text-sm text-terminal-text font-bold">128K</div>
          </div>
        </div>
      </div>
    </div>
  );
}
