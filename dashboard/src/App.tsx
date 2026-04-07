import React from 'react';
import MainLayout from './components/MainLayout';
import DashboardGrid from './components/DashboardGrid';

function App() {
  return (
    <div className="min-h-screen bg-background text-textMain">
      <MainLayout>
        <div className="p-6">
          <header className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Health Dashboard</h1>
            <p className="text-textMuted mt-1">Real-time health monitoring & insights</p>
          </header>
          
          <main>
            <DashboardGrid />
          </main>
        </div>
      </MainLayout>
    </div>
  );
}

export default App;
