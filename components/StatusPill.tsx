import React from 'react';
import type { BinStatus } from '@/types/smartbin';
import { statusToColor } from '@/lib/status';

interface Props {
  status: BinStatus;
}

export default function StatusPill({ status }: Props) {
  return (
    <span
      aria-label={`Status: ${status}`}
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-sm font-medium ${statusToColor(
        status
      )}`}
    >
      {status}
    </span>
  );
}


