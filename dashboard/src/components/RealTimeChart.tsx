import React from 'react';
import { useHealthData } from '../hooks/useHealthData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function RealTimeChart() {
  const { history } = useHealthData();

  return (
    <div className="glass-panel p-6 h-[400px] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold">Live Heart Rate</h2>
          <p className="text-sm text-textMuted mt-1">Real-time monitoring updated every 2s</p>
        </div>
        <div className="flex items-center">
          <span className="w-3 h-3 rounded-full bg-danger animate-pulse mr-2 border border-danger/50" />
          <span className="text-sm font-medium text-danger">Live Tracking</span>
        </div>
      </div>
      
      <div className="flex-1 w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={history} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorHeartRate" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.5}/>
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
            <XAxis 
              dataKey="timestamp" 
              stroke="#94A3B8" 
              fontSize={12} 
              tickLine={false}
              axisLine={false}
              minTickGap={20}
            />
            <YAxis 
              stroke="#94A3B8" 
              fontSize={12} 
              tickLine={false}
              axisLine={false}
              domain={['dataMin - 10', 'dataMax + 10']}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1A1F2E', borderColor: '#ffffff20', borderRadius: '8px' }}
              itemStyle={{ color: '#F8FAFC' }}
            />
            <Area 
              type="monotone" 
              dataKey="heartRate" 
              stroke="#3B82F6" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorHeartRate)" 
              isAnimationActive={false} // Disable Recharts animation for natural flow of our simulated data
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
