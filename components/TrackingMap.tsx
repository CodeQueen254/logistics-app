
import React, { useEffect, useState } from 'react';
import { Shipment } from '../types';

interface TrackingMapProps {
  shipments: Shipment[];
}

const TrackingMap: React.FC<TrackingMapProps> = ({ shipments }) => {
  // progress goes from 0 to 1
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => (p + 0.001) % 1);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Simple Mercator projection approximation for SVG [0, 100] coordinates
  const project = (lat: number, lng: number): [number, number] => {
    const x = ((lng + 180) / 360) * 100;
    const y = ((90 - lat) / 180) * 100;
    return [x, y];
  };

  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  return (
    <div className="relative w-full h-full bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
      {/* Map Grid Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#475569 1px, transparent 1px), linear-gradient(90deg, #475569 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
      
      {/* preserveAspectRatio="xMidYMid slice" prevents distortion while filling the container */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        {shipments.map(shipment => {
          const startCoords = shipment.path[0];
          const endCoords = shipment.coords;
          
          const start = project(startCoords[0], startCoords[1]);
          const end = project(endCoords[0], endCoords[1]);
          
          // Current animated position
          const currentPos: [number, number] = [
            lerp(start[0], end[0], progress),
            lerp(start[1], end[1], progress)
          ];
          
          return (
            <g key={shipment.id}>
              {/* Animated Path */}
              <line 
                x1={start[0]} y1={start[1]} 
                x2={end[0]} y2={end[1]} 
                stroke="#334155" 
                strokeWidth="0.2" 
                strokeDasharray="0.5,0.5"
              />
              
              {/* Dynamic Marker */}
              <g transform={`translate(${currentPos[0]}, ${currentPos[1]})`}>
                 <circle r="1.2" fill="#6366f1" className="animate-pulse opacity-40" />
                 <circle r="0.4" fill="#6366f1" stroke="#fff" strokeWidth="0.1" />
                 
                 {/* ID Label - Hidden on small view unless zoomed, but here we'll keep it legible */}
                 <text y="-1.5" textAnchor="middle" fontSize="1.2" className="font-bold fill-white pointer-events-none drop-shadow-md">
                    {shipment.id.split('-')[1]}
                 </text>
              </g>
            </g>
          );
        })}
      </svg>

      <div className="absolute top-3 left-3 flex flex-col gap-2">
        <div className="bg-slate-900/60 backdrop-blur px-3 py-1.5 rounded-full border border-slate-700/50 shadow-sm flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping" />
          <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest">Live Network</span>
        </div>
      </div>

      <div className="absolute bottom-3 right-3">
        <div className="bg-slate-900/60 backdrop-blur px-2 py-1 rounded-lg border border-slate-700/50">
          <span className="text-[9px] font-medium text-slate-500 uppercase tracking-tighter">Mercator Projection (v2.1)</span>
        </div>
      </div>
    </div>
  );
};

export default TrackingMap;
