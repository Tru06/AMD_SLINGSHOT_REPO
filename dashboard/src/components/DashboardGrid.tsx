import React from 'react';
import HealthMetricsOverview from './HealthMetricsOverview';
import RealTimeChart from './RealTimeChart';
import NutritionPanel from './NutritionPanel';
import AlertsPanel from './AlertsPanel';

export default function DashboardGrid() {
  return (
    <div className="flex flex-col w-full">
      <HealthMetricsOverview />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RealTimeChart />
        </div>
        <div className="lg:col-span-1 flex flex-col space-y-6">
          <AlertsPanel />
          <NutritionPanel />
        </div>
      </div>
    </div>
  );
}
