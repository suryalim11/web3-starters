import React, { useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import { sectorPerformance, investmentData } from '../data/aiData';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#111] border border-terminal-border p-2 font-mono text-[10px]">
        <p className="text-terminal-amber font-bold mb-1">{label}</p>
        {payload.map((entry, i) => (
          <p key={i} style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function ChartPanel() {
  const [chartType, setChartType] = useState('performance');

  return (
    <div className="flex flex-col h-full">
      {/* Panel Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-terminal-border bg-[#0d0d0d]">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-terminal-blue rounded-full animate-pulse"></div>
          <span className="font-mono text-xs font-bold text-terminal-amber tracking-wider">ANALYTICS</span>
        </div>
        <div className="flex gap-1">
          {['performance', 'investment'].map(t => (
            <button
              key={t}
              onClick={() => setChartType(t)}
              className={`font-mono text-[9px] px-2 py-0.5 ${
                chartType === t ? 'bg-terminal-blue text-white font-bold' : 'text-terminal-muted hover:text-terminal-text'
              }`}
            >
              {t.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Chart Area */}
      <div className="flex-1 p-3 min-h-0">
        {chartType === 'performance' ? (
          <div className="h-full flex flex-col">
            <div className="font-mono text-[10px] text-terminal-muted mb-2">
              AI SECTOR vs S&P 500 vs NASDAQ — 6 Month Performance (Indexed to 100)
            </div>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sectorPerformance} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
                  <XAxis dataKey="month" tick={{ fill: '#555', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={{ stroke: '#1a1a1a' }} />
                  <YAxis tick={{ fill: '#555', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={{ stroke: '#1a1a1a' }} domain={[95, 140]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="aiIndex" name="AI Index" stroke="#00ff41" fill="#00ff41" fillOpacity={0.1} strokeWidth={2} />
                  <Area type="monotone" dataKey="nasdaq" name="NASDAQ" stroke="#4488ff" fill="#4488ff" fillOpacity={0.05} strokeWidth={1.5} />
                  <Area type="monotone" dataKey="sp500" name="S&P 500" stroke="#ff8c00" fill="#ff8c00" fillOpacity={0.05} strokeWidth={1.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            {/* Legend */}
            <div className="flex gap-4 mt-1 font-mono text-[9px]">
              <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-terminal-green inline-block"></span> <span className="text-terminal-green">AI INDEX +34%</span></span>
              <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-terminal-blue inline-block"></span> <span className="text-terminal-blue">NASDAQ +15%</span></span>
              <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-terminal-amber inline-block"></span> <span className="text-terminal-amber">S&P 500 +9%</span></span>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col">
            <div className="font-mono text-[10px] text-terminal-muted mb-2">
              AI VENTURE FUNDING BY CATEGORY — 2026 YTD ($B)
            </div>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={investmentData} layout="vertical" margin={{ top: 5, right: 5, left: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" horizontal={false} />
                  <XAxis type="number" tick={{ fill: '#555', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={{ stroke: '#1a1a1a' }} />
                  <YAxis
                    type="category"
                    dataKey="category"
                    tick={{ fill: '#aaa', fontSize: 9, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#1a1a1a' }}
                    width={100}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="amount" name="Funding ($B)" radius={[0, 3, 3, 0]}>
                    {investmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="font-mono text-[9px] text-terminal-muted mt-1">
              TOTAL: $158.3B — Source: Crunchbase, PitchBook
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
