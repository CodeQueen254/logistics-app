
import React from 'react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange, isOpen = true, onClose }) => {
  return (
    <>
      {/* Mobile Overlay - Darker for better focus on menu */}
      <div 
        className={`fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-40 transition-opacity duration-300 md:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      <aside className={`
        fixed inset-y-0 left-0 w-[280px] sm:w-72 h-full z-50 transform transition-all duration-300 ease-in-out flex flex-col gap-6 p-5 sm:p-6
        ${isOpen ? 'translate-x-0 shadow-2xl shadow-indigo-500/10' : '-translate-x-full'}
        /* Mobile: Ultra-transparent glassmorphism for a modern aesthetic */
        bg-slate-900/60 backdrop-blur-2xl border-r border-white/5 text-slate-300
        /* Desktop: Solid, stable background and layout integration */
        md:relative md:translate-x-0 md:bg-slate-900 md:border-slate-800 md:w-64 md:backdrop-blur-none md:shadow-none
      `}>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => { onTabChange('dashboard'); if (onClose) onClose(); }}>
            <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-500/40 group-hover:scale-105 transition-transform">
              O
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">Odimelinks</h1>
          </div>
          
          {/* Mobile Close Button */}
          <button 
            onClick={onClose}
            className="md:hidden p-2 text-slate-400 hover:text-white transition-all active:scale-90"
            aria-label="Close menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 space-y-1.5 mt-4">
          <NavItem 
            active={activeTab === 'dashboard'} 
            icon={<DashboardIcon />} 
            label="Dashboard" 
            onClick={() => { onTabChange('dashboard'); if (onClose) onClose(); }} 
          />
          <NavItem 
            active={activeTab === 'tracking'} 
            icon={<MapIcon />} 
            label="Live Tracking" 
            onClick={() => { onTabChange('tracking'); if (onClose) onClose(); }} 
          />
          <NavItem 
            active={activeTab === 'shipments'} 
            icon={<ShipmentsIcon />} 
            label="Shipments" 
            onClick={() => { onTabChange('shipments'); if (onClose) onClose(); }} 
          />
          <NavItem 
            active={activeTab === 'analytics'} 
            icon={<AnalyticsIcon />} 
            label="Analytics" 
            onClick={() => { onTabChange('analytics'); if (onClose) onClose(); }} 
          />
          <NavItem 
            active={activeTab === 'settings'} 
            icon={<SettingsIcon />} 
            label="Settings" 
            onClick={() => { onTabChange('settings'); if (onClose) onClose(); }} 
          />
        </nav>

        <div className="pt-6 border-t border-white/5">
          <div className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/5">
            <p className="text-[10px] uppercase tracking-widest font-black text-slate-500 mb-2">Network Hub</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-bold text-slate-200">Active Node</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

const NavItem = ({ icon, label, active = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 ${active ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/40 scale-[1.02]' : 'hover:bg-white/5 hover:text-white'}`}
  >
    <div className={`${active ? 'text-white' : 'text-slate-400'} transition-colors`}>{icon}</div>
    <span className="font-semibold text-sm tracking-tight">{label}</span>
  </button>
);

const DashboardIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
);

const MapIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L16 4m0 13V4m0 0L9 7" /></svg>
);

const ShipmentsIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
);

const AnalyticsIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
);

const SettingsIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
);

export default Sidebar;
