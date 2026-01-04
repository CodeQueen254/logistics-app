
export interface Shipment {
  id: string;
  customer: string;
  origin: string;
  destination: string;
  status: 'In Transit' | 'Delivered' | 'Pending' | 'Delayed';
  priority: 'High' | 'Medium' | 'Low';
  lastUpdate: string;
  coords: [number, number]; // [lat, lng]
  path: [number, number][]; // History of coordinates
}

export interface LogisticsStats {
  activeShipments: number;
  deliveredToday: number;
  delayedShipments: number;
  onTimeRate: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
