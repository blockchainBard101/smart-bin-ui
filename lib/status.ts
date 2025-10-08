import type { BinStatus } from '@/types/smartbin';

export function inferStatus(fill: number, lastUpdatedISO: string): BinStatus {
  const last = Date.parse(lastUpdatedISO);
  const thirtyMinMs = 30 * 60 * 1000;
  if (Number.isFinite(last)) {
    const delta = Date.now() - last;
    if (delta > thirtyMinMs) return 'Offline';
  }

  if (fill <= 20) return 'Empty';
  if (fill <= 60) return 'Getting Full';
  return 'Full';
}

export function statusToColor(status: BinStatus): string {
  switch (status) {
    case 'Empty':
      return 'text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-900/30 border-green-200 dark:border-green-700';
    case 'Getting Full':
      return 'text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-900/30 border-amber-200 dark:border-amber-700';
    case 'Full':
      return 'text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/30 border-red-200 dark:border-red-700';
    case 'Offline':
    default:
      return 'text-gray-600 bg-gray-50 dark:text-gray-300 dark:bg-gray-800 border-gray-200 dark:border-gray-700';
  }
}


