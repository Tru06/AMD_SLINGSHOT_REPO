import React from 'react';
import { Activity, Bell, FileText, HeartPulse, Settings, User } from 'lucide-react';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex bg-background h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-panel/50 border-r border-white/5 flex flex-col pt-6 hidden md:flex">
        <div className="flex items-center px-6 mb-12">
          <HeartPulse className="text-primary w-8 h-8 mr-3" />
          <span className="text-xl font-bold tracking-wider text-white">VITALITY</span>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <NavItem icon={<Activity />} label="Dashboard" active />
          <NavItem icon={<FileText />} label="History" />
          <NavItem icon={<Bell />} label="Alerts" badge={2} />
          <NavItem icon={<User />} label="Profile" />
          <NavItem icon={<Settings />} label="Settings" />
        </nav>
      </aside>

      {/* Main Content Area */}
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
