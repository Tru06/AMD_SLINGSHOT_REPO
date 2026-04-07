import React from 'react';
import { AlertCircle, CheckCircle, Info } from 'lucide-react';
import { useAgentData } from '../hooks/useAgentData';

export default function AlertsPanel() {
  const { data } = useAgentData();
  const alerts = [];
  
  if (data.cpuLoad > 85) {
    alerts.push({ id: 1, type: 'danger', message: 'Critical high CPU usage detected on primary agent cluster.' });
  }
  if (data.networkLatency > 100) {
    alerts.push({ id: 2, type: 'warning', message: 'Network latency spike. Degradation in API responses possible.' });
  }
  if (alerts.length === 0) {
    alerts.push({ id: 3, type: 'success', message: 'All agents operational. System 100% stable.' });
  }

  return (
    <div className="glass-panel p-6 flex flex-col flex-1 min-h-[200px]">
      <h2 className="text-xl font-bold mb-4">System Alerts</h2>
      <div className="flex flex-col space-y-3">
        {alerts.map((alert) => (
          <div key={alert.id} className={`p-3 rounded-lg flex items-start border ${
            alert.type === 'danger' ? 'bg-danger/10 border-danger/20 text-danger' : 
            alert.type === 'warning' ? 'bg-warning/10 border-warning/20 text-warning' : 
            'bg-accent/10 border-accent/20 text-accent'
          }`}>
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
