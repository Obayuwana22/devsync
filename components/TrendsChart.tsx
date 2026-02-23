import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { fetchDevTrends } from '../services/geminiService';
import { TrendData } from '../types';
import { Loader2 } from 'lucide-react';

export const TrendsChart: React.FC = () => {
  const [data, setData] = useState<TrendData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getTrends = async () => {
      setLoading(true);
      const trends = await fetchDevTrends();
      setData(trends);
      setLoading(false);
    };
    getTrends();
  }, []);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface border border-border p-4 rounded-lg shadow-xl">
          <p className="font-bold text-white mb-1">{label}</p>
          <p className="text-sm text-secondary">
            Hype Score: <span className="text-primary font-mono font-bold">{payload[0].value}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-full overflow-y-auto p-8 bg-background flex flex-col items-center justify-center relative">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
      
      <div className="w-full max-w-5xl z-10">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-400 to-secondary mb-4">
            Framework Wars
            </h1>
            <p className="text-secondary max-w-2xl mx-auto">
                Live "Hype Score" estimated by Gemini analysis of recent forum discussions, GitHub activity, and news mentions.
            </p>
        </div>

        <div className="h-[400px] w-full bg-surface/30 border border-border/50 rounded-3xl p-6 lg:p-10 backdrop-blur-xl shadow-2xl relative">
            {loading ? (
                <div className="absolute inset-0 flex items-center justify-center">
                    <Loader2 className="w-10 h-10 text-primary animate-spin" />
                </div>
            ) : (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis 
                        dataKey="name" 
                        stroke="#94a3b8" 
                        tick={{ fill: '#94a3b8' }} 
                        axisLine={false} 
                        tickLine={false} 
                    />
                    <YAxis 
                        stroke="#94a3b8" 
                        tick={{ fill: '#94a3b8' }} 
                        axisLine={false} 
                        tickLine={false} 
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
                    <Bar dataKey="score" radius={[8, 8, 0, 0]} animationDuration={1500}>
                        {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill || '#8b5cf6'} />
                        ))}
                    </Bar>
                    </BarChart>
                </ResponsiveContainer>
            )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="p-6 bg-surface/40 rounded-xl border border-border">
                <div className="text-4xl font-bold text-white mb-2">98%</div>
                <div className="text-sm text-secondary">AI Integration Growth</div>
            </div>
            <div className="p-6 bg-surface/40 rounded-xl border border-border">
                <div className="text-4xl font-bold text-white mb-2">TS</div>
                <div className="text-sm text-secondary">Dominant Language</div>
            </div>
            <div className="p-6 bg-surface/40 rounded-xl border border-border">
                <div className="text-4xl font-bold text-white mb-2">RSC</div>
                <div className="text-sm text-secondary">Architecture Shift</div>
            </div>
        </div>
      </div>
    </div>
  );
};