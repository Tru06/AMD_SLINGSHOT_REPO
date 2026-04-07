import React from 'react';
import { AlertCircle, CheckCircle, Info } from 'lucide-react';
import { useHealthData } from '../hooks/useHealthData';

export default function AlertsPanel() {
  const { data } = useHealthData();
  
  const alerts = [];
  
  if (data.heartRate > 110) {
    alerts.push({ id: 1, type: 'danger', message: 'Elevated heart rate detected. Consider resting.' });
  }
  
  if (data.hydrationLevel < 65) {
    alerts.push({ id: 2, type: 'warning', message: 'Hydration is dropping. Drink water soon.' });
  }

  if (alerts.length === 0) {
    alerts.push({ id: 3, type: 'success', message: 'All vitals look great!' });
  }

  return (
    <div className="glass-panel p-6 flex flex-col flex-1 min-h-[200px]">
      <h2 className="text-xl font-bold mb-4">AI Alerts & Insights</h2>
      <div className="flex flex-col space-y-3">
        {alerts.map((alert) => (
          <div 
            key={alert.id} 
            className={`p-3 rounded-lg flex items-start border ${
              alert.type === 'danger' ? 'bg-danger/10 border-danger/20 text-danger' : 
              alert.type === 'warning' ? 'bg-warning/10 border-warning/20 text-warning' : 
              'bg-accent/10 border-accent/20 text-accent'
            }`}
          >
            <div className="mt-0.5 mr-3 flex-shrink-0">
              {alert.type === 'danger' ? <AlertCircle size={18} /> : 
               alert.type === 'warning' ? <Info size={18} /> : 
               <CheckCircle size={18} />}
            </div>
            <p className="text-sm font-medium leading-tight">{alert.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
