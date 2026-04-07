import React from 'react';
import { useHealthData } from '../hooks/useHealthData';
import { Heart, Droplets, Moon, Footprints } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HealthMetricsOverview() {
  const { data } = useHealthData();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <MetricCard 
        title="Heart Rate" 
        value={data.heartRate} 
        unit="bpm" 
        icon={<Heart 
        className={data.heartRate > 100 ? "text-danger" : "text-primary"} />} 
        trend={data.heartRate > 80 ? '+2%' : '-1%'} 
        status={data.heartRate > 100 ? "danger" : "normal"}
      />
      <MetricCard 
        title="Hydration" 
        value={Math.round(data.hydrationLevel)} 
        unit="%" 
        icon={<Droplets className="text-primary" />} 
        trend="-0.1%" 
        status={data.hydrationLevel < 60 ? "warning" : "normal"}
      />
      <MetricCard 
        title="Sleep Quality" 
        value={data.sleepQuality} 
        unit="/100" 
        icon={<Moon className="text-accent" />} 
        trend="+5%" 
        status="normal"
      />
      <MetricCard 
        title="Steps" 
        value={data.steps} 
        unit="" 
        icon={<Footprints className="text-primary" />} 
        trend={`+${data.activityLevel === 'High' ? 10 : 0}`} 
        status="normal"
      />
    </div>
  );
}

function MetricCard({ title, value, unit, icon, trend, status }: { title: string, value: number, unit: string, icon: React.ReactNode, trend: string, status: "normal" | "warning" | "danger" }) {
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
      
      <div className="mt-4 flex items-center text-sm">
        <span className={`font-medium ${trend.startsWith('+') ? 'text-accent' : 'text-danger'}`}>
          {trend}
        </span>
        <span className="text-textMuted ml-2">vs yesterday</span>
      </div>
    </motion.div>
  );
}
