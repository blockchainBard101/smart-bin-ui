export type BinStatus = 'Empty' | 'Getting Full' | 'Full' | 'Offline';

export interface SmartBin {
  id: string;
  name: string;
  fillLevel: number; // 0..100
  status: BinStatus;
  coords: { lat: number; lng: number };
  lastUpdated: string; // ISO string
  history: Array<{ ts: string; fill: number }>; // last 24h hourly points
}


