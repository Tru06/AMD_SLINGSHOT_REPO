import { useState, useEffect } from 'react';

export type AgentData = {
  activeAgents: number;
  cpuLoad: number; // percentage
  memoryUsage: number; // percentage
  networkLatency: number; // ms
  status: 'Online' | 'Degraded' | 'Offline';
  timestamp: string;
};

export function useAgentData() {
  const [data, setData] = useState<AgentData>({
    activeAgents: 124,
    cpuLoad: 45,
    memoryUsage: 60,
    networkLatency: 24,
    status: 'Online',
    timestamp: new Date().toLocaleTimeString()
  });

  const [history, setHistory] = useState<AgentData[]>([data]);

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        const cpuVar = Math.floor(Math.random() * 11) - 5; 
        const newCpu = Math.max(10, Math.min(100, prev.cpuLoad + cpuVar));
        const newLatency = Math.max(5, prev.networkLatency + (Math.floor(Math.random() * 9) - 4));
        const statusVar = newCpu > 85 ? 'Degraded' : 'Online';
        
        const newData = {
          ...prev,
          cpuLoad: newCpu,
          networkLatency: newLatency,
          memoryUsage: Math.min(100, prev.memoryUsage + (Math.random() > 0.7 ? 1 : 0)),
          status: statusVar as AgentData['status'],
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
        };
        
        setHistory(h => {
          const newHistory = [...h, newData];
          if (newHistory.length > 30) newHistory.shift();
          return newHistory;
        });

        return newData;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return { data, history };
}
