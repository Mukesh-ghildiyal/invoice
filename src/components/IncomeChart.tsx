import React from 'react';
import { ComposedChart, Bar, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const data = [
  { month: 'Jan', income: 45000, growth: 85 },
  { month: 'Feb', income: 52000, growth: 75 },
  { month: 'Mar', income: 48000, growth: 65 },
  { month: 'Apr', income: 61000, growth: 85 },
  { month: 'May', income: 55000, growth: 70 },
  { month: 'Jun', income: 67000, growth: 90 },
];

export const IncomeChart = () => {
  return (
    <div className="w-full h-48">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <XAxis 
            dataKey="month" 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
          />
          <YAxis 
            yAxisId="left"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
            tickFormatter={(value) => `$${value/1000}k`}
          />
          <YAxis 
            yAxisId="right"
            orientation="right"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
            tickFormatter={(value) => `${value}%`}
          />
          <Bar 
            yAxisId="left"
            dataKey="income" 
            fill="hsl(var(--primary))"
            radius={[4, 4, 0, 0]}
            maxBarSize={40}
          />
          <Line 
            yAxisId="right"
            type="monotone" 
            dataKey="growth" 
            stroke="hsl(var(--danger))"
            strokeWidth={2}
            dot={{ fill: 'hsl(var(--danger))', strokeWidth: 2, r: 3 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
      
      <div className="flex items-center gap-4 mt-3 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-primary"></div>
          <span className="text-muted-foreground">Income</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-1 bg-danger rounded"></div>
          <span className="text-muted-foreground">momGrowth</span>
        </div>
      </div>
    </div>
  );
};