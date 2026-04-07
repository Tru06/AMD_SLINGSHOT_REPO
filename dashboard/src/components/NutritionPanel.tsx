import React from 'react';
import { useHealthData } from '../hooks/useHealthData';

export default function NutritionPanel() {
  const { data } = useHealthData();
  const goal = 2400;
  const progress = Math.min(100, Math.round((data.caloriesConsumed / goal) * 100));

  return (
    <div className="glass-panel p-6 flex flex-col h-full">
      <h2 className="text-xl font-bold mb-6">Nutrition Tracker</h2>
      
      <div className="flex-1 flex flex-col justify-center">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-textMuted">Calories Today</span>
          <span className="font-bold">{data.caloriesConsumed} / <span className="text-textMuted font-normal">{goal} kcal</span></span>
        </div>
        
        <div className="w-full bg-white/5 rounded-full h-4 relative overflow-hidden mb-8">
          <div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000 ease-out" 
            style={{ width: `${progress}%` }} 
          />
        </div>
        
        <h3 className="text-sm font-medium text-textMuted mb-3">Macronutrients Breakdown</h3>
        <div className="grid grid-cols-3 gap-4">
          <Macro label="Protein" val="85g" color="bg-primary" />
          <Macro label="Carbs" val="120g" color="bg-accent" />
          <Macro label="Fats" val="45g" color="bg-warning" />
        </div>
      </div>
    </div>
  );
}

function Macro({ label, val, color }: { label: string, val: string, color: string }) {
  return (
    <div className="bg-white/5 rounded-lg p-3 text-center">
      <div className={`w-2 h-2 rounded-full ${color} mx-auto mb-1`} />
      <div className="text-lg font-bold">{val}</div>
      <div className="text-xs text-textMuted">{label}</div>
    </div>
  );
}
