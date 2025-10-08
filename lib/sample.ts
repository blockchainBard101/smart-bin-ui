import type { SmartBin } from '@/types/smartbin';
import { inferStatus } from '@/lib/status';

function generateHistory(): Array<{ ts: string; fill: number }> {
  const points: Array<{ ts: string; fill: number }> = [];
  const now = Date.now();
  let fill = 38; // start yesterday
  for (let i = 24; i >= 1; i--) {
    fill = Math.max(0, Math.min(100, fill + (Math.random() * 8 - 2)));
    points.push({ ts: new Date(now - i * 60 * 60 * 1000).toISOString(), fill: Math.round(fill) });
  }
  return points;
}

const coords = { lat: 9.529316, lng: 6.441968 };

const lastUpdated = new Date('2025-10-07T16:30:00.000Z').toISOString();

const fillLevel = 62;

export const seedBin: SmartBin = {
  id: 'bin-001',
  name: 'Smart Bin – Admin Block',
  coords,
  fillLevel,
  status: inferStatus(fillLevel, lastUpdated),
  lastUpdated,
  history: generateHistory(),
};


