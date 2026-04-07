import React from 'react';
import { Server, Activity, Terminal, Database, Bell, Settings } from 'lucide-react';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex bg-background h-screen overflow-hidden">
      <aside className="w-64 bg-panel/50 border-r border-white/5 flex flex-col pt-6 hidden md:flex">
        <div className="flex items-center px-6 mb-12">
          <Server className="text-primary w-8 h-8 mr-3" />
          <span className="text-xl font-bold tracking-wider text-white">AGENT OS</span>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <NavItem icon={<Activity />} label="Live Dashboard" active />
          <NavItem icon={<Terminal />} label="Agent Logs" />
          <NavItem icon={<Database />} label="Datastores" />
          <NavItem icon={<Bell />} label="Alerts" badge={5} />
          <NavItem icon={<Settings />} label="Settings" />
        </nav>
      </aside>
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, badge }: { icon: React.ReactNode; label: string; active?: boolean; badge?: number }) {
  return (
    <button className={`w-full flex items-center px-4 py-3 rounded-xl transition-all ${active ? 'bg-primary/20 text-primary' : 'text-textMuted hover:bg-white/5 hover:text-white'}`}>
      <span className="w-5 h-5 mr-4">{icon}</span>
      <span className="font-medium text-sm">{label}</span>
      {badge && (
        <span className="ml-auto bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">
          {badge}
        </span>
      )}
    </button>
  );
}
