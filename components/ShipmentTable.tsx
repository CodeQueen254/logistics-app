
import React from 'react';
import { Shipment } from '../types';

interface ShipmentTableProps {
  shipments: Shipment[];
}

const ShipmentTable: React.FC<ShipmentTableProps> = ({ shipments }) => {
  return (
    <div className="w-full">
      {/* Desktop View Table */}
      <div className="hidden md:block overflow-x-auto bg-white rounded-3xl border border-slate-200 shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100">
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Shipment ID</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Client</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Destination</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Priority</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Last Update</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {shipments.map((s) => (
              <tr key={s.id} className="hover:bg-slate-50/80 transition-colors group cursor-pointer">
                <td className="px-6 py-4">
                  <span className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{s.id}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-slate-600">{s.customer}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-900">{s.destination}</span>
                    <span className="text-xs text-slate-400">from {s.origin}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={s.status} />
                </td>
                <td className="px-6 py-4">
                  <PriorityBadge priority={s.priority} />
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-md">{s.lastUpdate}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {shipments.map((s) => (
          <div key={s.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-bold text-indigo-600 block mb-1 uppercase tracking-tight">{s.id}</span>
                <h4 className="text-base font-bold text-slate-900">{s.customer}</h4>
              </div>
              <StatusBadge status={s.status} />
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-50">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">From</p>
                <p className="text-xs font-medium text-slate-600">{s.origin}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">To</p>
                <p className="text-xs font-bold text-slate-900">{s.destination}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Priority</p>
                <PriorityBadge priority={s.priority} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Updated</p>
                <p className="text-xs font-medium text-slate-500">{s.lastUpdate}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const StatusBadge = ({ status }: { status: Shipment['status'] }) => {
  const styles = {
    'In Transit': 'bg-blue-50 text-blue-600 ring-1 ring-blue-500/20',
    'Delivered': 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-500/20',
    'Pending': 'bg-slate-50 text-slate-600 ring-1 ring-slate-500/20',
    'Delayed': 'bg-rose-50 text-rose-600 ring-1 ring-rose-500/20',
  };

  return (
    <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shrink-0 whitespace-nowrap ${styles[status]}`}>
      {status}
    </span>
  );
};

const PriorityBadge = ({ priority }: { priority: Shipment['priority'] }) => {
  const dots = {
    'High': 'bg-rose-500',
    'Medium': 'bg-amber-500',
    'Low': 'bg-slate-400',
  };

  return (
    <div className="flex items-center gap-2">
      <div className={`w-1.5 h-1.5 rounded-full ${dots[priority]}`} />
      <span className="text-xs font-medium text-slate-700">{priority}</span>
    </div>
  );
};

export default ShipmentTable;
