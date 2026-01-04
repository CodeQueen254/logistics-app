
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const REGIONAL_DATA = [
  { region: 'N. America', volume: 4200, color: '#6366f1' },
  { region: 'Europe', volume: 3800, color: '#8b5cf6' },
  { region: 'Asia-Pacific', volume: 5100, color: '#ec4899' },
  { region: 'Mid-East', volume: 1500, color: '#f43f5e' },
  { region: 'S. America', volume: 900, color: '#f59e0b' },
];

const RELIABILITY_DATA = [
  { name: 'On-Time', value: 94, color: '#10b981' },
  { name: 'Slight Delay', value: 4, color: '#f59e0b' },
  { name: 'Signif. Delay', value: 2, color: '#f43f5e' },
];

const AnalyticsView: React.FC = () => {
  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        
        {/* Regional Volume */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-5 md:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6 md:mb-8">
            <h3 className="text-lg md:text-xl font-bold text-slate-900">Regional Distribution</h3>
            <select className="text-[10px] font-bold text-slate-500 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 outline-none">
              <option>Last 30 Days</option>
              <option>Last Quarter</option>
            </select>
          </div>
          <div className="h-[250px] sm:h-[350px] md:h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REGIONAL_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="region" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `${val/1000}k`} />
                <Tooltip 
                   cursor={{fill: '#f8fafc'}}
                   contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', fontSize: '12px' }}
                />
                <Bar dataKey="volume" radius={[4, 4, 0, 0]} fill="#6366f1" barSize={30}>
                  {REGIONAL_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Reliability Score */}
        <div className="bg-white rounded-3xl border border-slate-200 p-5 md:p-8 shadow-sm flex flex-col">
          <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-6 md:mb-8">Reliability Index</h3>
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="relative w-full h-[180px] sm:h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={RELIABILITY_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={6}
                    dataKey="value"
                  >
                    {RELIABILITY_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl md:text-3xl font-bold text-slate-900">97%</span>
                <span className="text-[9px] font-bold text-slate-400 uppercase">Avg Rating</span>
              </div>
            </div>
            <div className="w-full mt-6 space-y-2">
              {RELIABILITY_DATA.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs font-medium text-slate-600">{item.name}</span>
                  </div>
                  <span className="text-xs font-bold text-slate-900">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
        <MetricBox label="Compliance" value="99.2%" trend="+1.4%" />
        <MetricBox label="Efficiency" value="14.2 km/L" trend="-2.1%" />
        <MetricBox label="Avg Lead Time" value="4.2 Days" trend="Stable" />
      </div>
    </div>
  );
};

const MetricBox = ({ label, value, trend }: any) => (
  <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm">
    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">{label}</p>
    <div className="flex items-baseline justify-between">
      <p className="text-xl font-bold text-slate-900">{value}</p>
      <span className={`text-[10px] font-bold ${trend.includes('+') ? 'text-emerald-500' : 'text-slate-400'}`}>{trend}</span>
    </div>
  </div>
);

export default AnalyticsView;
