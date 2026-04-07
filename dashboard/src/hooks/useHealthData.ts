import { useState, useEffect } from 'react';

export type HealthData = {
  heartRate: number;
  caloriesConsumed: number;
  hydrationLevel: number; // percentage
  sleepQuality: number; // out of 100
  steps: number;
  activityLevel: 'Resting' | 'Light' | 'Moderate' | 'High';
  timestamp: string;
};

export function useHealthData() {
  const [data, setData] = useState<HealthData>({
    heartRate: 72,
    caloriesConsumed: 1200,
    hydrationLevel: 65,
    sleepQuality: 85,
    steps: 4500,
    activityLevel: 'Light',
    timestamp: new Date().toLocaleTimeString()
  });

  const [history, setHistory] = useState<HealthData[]>([data]);

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        // simulate nice smooth variations
        const heartRateVar = Math.floor(Math.random() * 5) - 2; 
        const newHeartRate = Math.max(60, Math.min(180, prev.heartRate + heartRateVar));
        
        const hrLevel = newHeartRate > 120 ? 'High' : newHeartRate > 90 ? 'Moderate' : newHeartRate > 75 ? 'Light' : 'Resting';
        
        const newData = {
          ...prev,
          heartRate: newHeartRate,
          hydrationLevel: Math.max(0, prev.hydrationLevel - 0.1), // slightly drops over time
          steps: prev.steps + (hrLevel === 'High' ? 10 : hrLevel === 'Moderate' ? 5 : 0),
          activityLevel: hrLevel as HealthData['activityLevel'],
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
        };
        
        setHistory(h => {
          const newHistory = [...h, newData];
          if (newHistory.length > 30) newHistory.shift(); // keep last 30 readings (1 min of data at 2s interval)
          return newHistory;
        });

        return newData;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return { data, history };
}
