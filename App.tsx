
import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import TrackingMap from './components/TrackingMap';
import ShipmentTable from './components/ShipmentTable';
import AIChatAssistant from './components/AIChatAssistant';
import SettingsView from './components/SettingsView';
import AnalyticsView from './components/AnalyticsView';
import { MOCK_SHIPMENTS } from './constants';
import { LogisticsStats } from './types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const DASHBOARD_DATA = [
  { name: '08:00', shipments: 40 },
  { name: '10:00', shipments: 65 },
  { name: '12:00', shipments: 82 },
  { name: '14:00', shipments: 95 },
  { name: '16:00', shipments: 120 },
  { name: '18:00', shipments: 110 },
  { name: '20:00', shipments: 85 },
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [stats] = useState<LogisticsStats>({
    activeShipments: 142,
    deliveredToday: 89,
    delayedShipments: 3,
    onTimeRate: 97.4,
  });

  const filteredShipments = useMemo(() => {
    return MOCK_SHIPMENTS.filter(s => 
      s.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
      s.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.destination.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6 md:space-y-10">
            {/* Improved grid for smaller screens (375px+) */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-6">
              <StatCard label="Active" value={stats.activeShipments.toString()} icon={<TransitIcon />} trend="+5%" color="blue" />
              <StatCard label="Delivered" value={stats.deliveredToday.toString()} icon={<DeliveredIcon />} trend="+12%" color="emerald" />
              <StatCard label="On-Time" value={`${stats.onTimeRate}%`} icon={<ClockIcon />} trend="-0.4%" color="indigo" />
              <StatCard label="Delays" value={stats.delayedShipments.toString()} icon={<WarningIcon />} trend="Alert" color="rose" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
              <section className="lg:col-span-2 flex flex-col gap-3 md:gap-6">
                <div className="flex justify-between items-center px-1">
                  <h3 className="text-base md:text-xl font-bold text-slate-800 tracking-tight">Live Network Traffic</h3>
                  <button onClick={() => setActiveTab('tracking')} className="text-[10px] md:text-xs font-black text-indigo-600 uppercase tracking-widest hover:text-indigo-700">Expand →</button>
                </div>
                <div className="h-[260px] xs:h-[300px] md:h-[400px]">
                  <TrackingMap shipments={MOCK_SHIPMENTS} />
                </div>
              </section>

              <section className="flex flex-col gap-3 md:gap-6">
                <h3 className="text-base md:text-xl font-bold text-slate-800 tracking-tight">Network Performance</h3>
                <div className="flex-1 bg-white rounded-[2rem] border border-slate-200 p-5 md:p-6 shadow-sm">
                  <div className="mb-4">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Hourly Volume</p>
                    <p className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tighter">1,244</p>
                  </div>
                  <div className="h-[160px] sm:h-[220px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={DASHBOARD_DATA}>
                        <defs>
                          <linearGradient id="colorShip" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15}/>
                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                        <YAxis hide />
                        <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                        <Area type="monotone" dataKey="shipments" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorShip)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </section>
            </div>

            <section className="flex flex-col gap-4 md:gap-6 pb-24">
              <div className="flex justify-between items-center px-1">
                <h3 className="text-base md:text-xl font-bold text-slate-800 tracking-tight">Recent Logs</h3>
                <button onClick={() => setActiveTab('shipments')} className="text-[10px] md:text-xs font-black text-indigo-600 uppercase tracking-widest hover:text-indigo-700">All Shipments →</button>
              </div>
              <ShipmentTable shipments={MOCK_SHIPMENTS.slice(0, 5)} />
            </section>
          </div>
        );
      case 'tracking':
        return (
          <div className="h-[calc(100vh-160px)] min-h-[450px] mb-10">
            <div className="flex justify-between items-center mb-4 px-1">
               <h3 className="text-base md:text-xl font-bold text-slate-800 tracking-tight">Global Network</h3>
               <button onClick={() => setActiveTab('dashboard')} className="text-xs font-bold text-slate-500 hover:text-slate-700 bg-slate-100 px-3 py-1 rounded-full">Back</button>
            </div>
            <TrackingMap shipments={MOCK_SHIPMENTS} />
          </div>
        );
      case 'shipments':
        return (
          <section className="flex flex-col gap-4 md:gap-6 mb-24">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 px-1">
              <h3 className="text-base md:text-xl font-bold text-slate-800 tracking-tight">Active Inventory</h3>
              <div className="relative w-full sm:w-80">
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filter network IDs..." 
                  className="pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:ring-4 focus:ring-indigo-500/5 transition-all outline-none w-full shadow-sm"
                />
                <svg className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </div>
            </div>
            <ShipmentTable shipments={filteredShipments} />
          </section>
        );
      case 'analytics':
        return <AnalyticsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400">
            <p className="text-lg font-medium tracking-tight">Protocol Not Implemented</p>
            <button onClick={() => setActiveTab('dashboard')} className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-xl text-sm font-bold shadow-lg shadow-indigo-500/20">Return Home</button>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 overflow-x-hidden selection:bg-indigo-100 font-sans">
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />
      
      <main className="flex-1 w-full min-w-0 p-4 sm:p-6 md:p-8 lg:p-12 overflow-y-auto">
        <header className="flex justify-between items-center mb-8 md:mb-12 gap-4">
          <div className="flex items-center gap-3 md:gap-5 animate-in fade-in slide-in-from-left-4 duration-700 overflow-hidden">
            {/* Mobile Hamburger Button - High Contrast & Large Touch Target */}
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-3 bg-white border border-slate-200 rounded-2xl text-slate-900 hover:text-indigo-600 shadow-sm shrink-0 active:scale-90 transition-all focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
              aria-label="Toggle Navigation"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="min-w-0">
              <h2 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tighter capitalize truncate leading-none">{activeTab}</h2>
              <div className="flex items-center gap-2 mt-1.5 md:mt-2">
                <div className="md:hidden w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <p className="text-slate-400 text-[10px] md:text-xs font-black uppercase tracking-[0.2em] truncate">Operational OS v4.2</p>
              </div>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-4 shrink-0">
            <div className="flex items-center gap-2.5 bg-emerald-50/50 backdrop-blur px-4 py-2 rounded-2xl border border-emerald-100 shadow-sm">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-[10px] font-black text-emerald-800 uppercase tracking-[0.1em]">Network Secure</p>
            </div>
          </div>
        </header>

        <div className="max-w-[1400px] mx-auto">
          {renderContent()}
        </div>
      </main>

      <AIChatAssistant shipments={MOCK_SHIPMENTS} />
    </div>
  );
};

const StatCard = ({ label, value, icon, trend, color }: any) => {
  const colorMap: Record<string, string> = {
    blue: 'bg-blue-600 shadow-blue-600/20',
    emerald: 'bg-emerald-600 shadow-emerald-600/20',
    indigo: 'bg-indigo-600 shadow-indigo-600/20',
    rose: 'bg-rose-600 shadow-rose-600/20',
  };

  return (
    <div className="bg-white p-3.5 sm:p-5 md:p-6 rounded-[1.75rem] border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all duration-300 hover:-translate-y-1.5 group">
      <div className="flex justify-between items-start mb-3 md:mb-5">
        <div className={`p-2 md:p-3 rounded-xl md:rounded-2xl text-white shadow-lg group-hover:scale-110 transition-transform ${colorMap[color]}`}>
          {React.cloneElement(icon as React.ReactElement, { className: 'w-4 h-4 md:w-6 md:h-6' })}
        </div>
        <span className={`text-[9px] md:text-xs font-black px-2 py-1 rounded-full shrink-0 ${trend.includes('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-500'}`}>
          {trend}
        </span>
      </div>
      <div className="min-w-0">
        <p className="text-slate-500 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-1 truncate">{label}</p>
        <p className="text-xl md:text-3xl font-black text-slate-900 tracking-tighter truncate leading-none">{value}</p>
      </div>
    </div>
  );
};

const TransitIcon = ({ className }: any) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
);

const DeliveredIcon = ({ className }: any) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
);

const ClockIcon = ({ className }: any) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
);

const WarningIcon = ({ className }: any) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
);

export default App;
