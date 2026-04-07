import React from 'react';
import { useAgentData } from '../hooks/useAgentData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function RealTimeChart() {
  const { history } = useAgentData();

  return (
    <div className="glass-panel p-6 h-[400px] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold">Network Latency (ms)</h2>
          <p className="text-sm text-textMuted mt-1">Agent swarm real-time monitoring updated every 2s</p>
        </div>
        <div className="flex items-center">
          <span className="w-3 h-3 rounded-full bg-primary animate-pulse mr-2 border border-primary/50" />
          <span className="text-sm font-medium text-primary">Live Tracking</span>
        </div>
      </div>
      
      <div className="flex-1 w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={history} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.5}/>
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
            <XAxis dataKey="timestamp" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} minTickGap={20} />
            <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} domain={['dataMin - 5', 'dataMax + 5']} />
            <Tooltip contentStyle={{ backgroundColor: '#1A1F2E', borderColor: '#ffffff20', borderRadius: '8px' }} itemStyle={{ color: '#F8FAFC' }} />
            <Area type="monotone" dataKey="networkLatency" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorLatency)" isAnimationActive={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
