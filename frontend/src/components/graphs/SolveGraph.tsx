'use client';

import { useMemo } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { Solve } from '@/types';
import { calculateRollingAoN } from '@/lib/stats';

interface SolveGraphProps {
  solves: Solve[];
}

export function SolveGraph({ solves }: SolveGraphProps) {
  const data = useMemo(() => {
    if (solves.length === 0) return [];

    const ao5s = calculateRollingAoN(solves, 5);
    const ao12s = calculateRollingAoN(solves, 12);

    return solves.map((solve, i) => {
      const time = solve.status === 'DNF' ? null : solve.effectiveTime / 1000;
      const ao5 = ao5s[i] !== null && ao5s[i] !== Infinity ? (ao5s[i] as number) / 1000 : null;
      const ao12 = ao12s[i] !== null && ao12s[i] !== Infinity ? (ao12s[i] as number) / 1000 : null;

      return {
        solve: i + 1,
        time,
        ao5,
        ao12,
      };
    });
  }, [solves]);

  if (solves.length < 2) {
    return (
      <div className="flex items-center justify-center h-64 text-text-tertiary text-sm">
        Need at least 2 solves to show graph
      </div>
    );
  }

  return (
    <div className="w-full h-80" role="img" aria-label="Solve time trends chart">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#222222" />
          <XAxis
            dataKey="solve"
            stroke="#555555"
            tick={{ fill: '#888888', fontSize: 11 }}
            label={{ value: 'Solve #', position: 'insideBottom', offset: -2, fill: '#555555', fontSize: 11 }}
          />
          <YAxis
            stroke="#555555"
            tick={{ fill: '#888888', fontSize: 11 }}
            label={{ value: 'Time (s)', angle: -90, position: 'insideLeft', fill: '#555555', fontSize: 11 }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#111111',
              border: '1px solid #222222',
              borderRadius: '8px',
              color: '#ffffff',
              fontSize: '12px',
            }}
            labelFormatter={(v) => `Solve #${v}`}
            formatter={(value: number) => [`${value.toFixed(3)}s`]}
          />
          <Legend
            wrapperStyle={{ fontSize: '11px', color: '#888888' }}
          />
          <Line
            type="monotone"
            dataKey="time"
            stroke="#ffffff"
            strokeWidth={1.5}
            dot={{ r: 2, fill: '#ffffff' }}
            activeDot={{ r: 4 }}
            connectNulls
            name="Time"
          />
          <Line
            type="monotone"
            dataKey="ao5"
            stroke="#00ff88"
            strokeWidth={2}
            dot={false}
            connectNulls
            name="ao5"
          />
          <Line
            type="monotone"
            dataKey="ao12"
            stroke="#4488ff"
            strokeWidth={2}
            dot={false}
            connectNulls
            name="ao12"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
