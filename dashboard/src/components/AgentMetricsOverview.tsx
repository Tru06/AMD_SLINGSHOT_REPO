import React from 'react';
import { useAgentData } from '../hooks/useAgentData';
import { Server, Cpu, Database, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AgentMetricsOverview() {
  const { data } = useAgentData();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <MetricCard 
        title="Active Agents" 
        value={data.activeAgents} 
        unit="nodes" 
        icon={<Server className="text-primary" />} 
        status="normal"
      />
      <MetricCard 
        title="CPU Load" 
        value={data.cpuLoad} 
        unit="%" 
        icon={<Cpu className={data.cpuLoad > 85 ? "text-danger" : "text-primary"} />} 
        status={data.cpuLoad > 85 ? "danger" : "normal"}
      />
      <MetricCard 
        title="Memory Usage" 
        value={data.memoryUsage} 
        unit="%" 
        icon={<Database className="text-accent" />} 
        status="normal"
      />
      <MetricCard 
        title="Network Latency" 
        value={data.networkLatency} 
        unit="ms" 
        icon={<Activity className="text-primary" />} 
        status={data.networkLatency > 100 ? "warning" : "normal"}
      />
    </div>
  );
}

function MetricCard({ title, value, unit, icon, status }: { title: string, value: number, unit: string, icon: React.ReactNode, status: "normal" | "warning" | "danger" }) {
  return (
    <motion.div 
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`glass-panel p-6 relative overflow-hidden group ${status === 'danger' ? 'border-danger/50 shadow-danger/10' : status === 'warning' ? 'border-warning/50' : ''}`}
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-textMuted font-medium">{title}</h3>
        <div className="p-2 bg-white/5 rounded-lg group-hover:scale-110 transition-transform">
          {icon}
        </div>
      </div>
      <div className="flex items-baseline space-x-2">
        <motion.span 
          key={value}
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-3xl font-bold tracking-tight text-white"
        >
          {value}
        </motion.span>
        <span className="text-textMuted text-sm font-medium">{unit}</span>
      </div>
    </motion.div>
  );
}
