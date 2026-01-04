
import { Shipment } from './types';

export const MOCK_SHIPMENTS: Shipment[] = [
  {
    id: "OL-7821",
    customer: "Global Retailers Inc.",
    origin: "Shanghai, CN",
    destination: "Los Angeles, US",
    status: "In Transit",
    priority: "High",
    lastUpdate: "2 mins ago",
    coords: [34.0522, -118.2437],
    path: [[31.2304, 121.4737], [25.0, 150.0], [34.0522, -118.2437]]
  },
  {
    id: "OL-9902",
    customer: "TechNexus Corp",
    origin: "Berlin, DE",
    destination: "New York, US",
    status: "In Transit",
    priority: "Medium",
    lastUpdate: "Just now",
    coords: [40.7128, -74.0060],
    path: [[52.5200, 13.4050], [45.0, -30.0], [40.7128, -74.0060]]
  },
  {
    id: "OL-1104",
    customer: "Alpine Logistics",
    origin: "Zurich, CH",
    destination: "Tokyo, JP",
    status: "Delayed",
    priority: "High",
    lastUpdate: "1 hour ago",
    coords: [35.6762, 139.6503],
    path: [[47.3769, 8.5417], [50.0, 60.0], [35.6762, 139.6503]]
  },
  {
    id: "OL-4456",
    customer: "Boutique Goods",
    origin: "Paris, FR",
    destination: "London, UK",
    status: "Delivered",
    priority: "Low",
    lastUpdate: "15 mins ago",
    coords: [51.5074, -0.1278],
    path: [[48.8566, 2.3522], [51.5074, -0.1278]]
  }
];
