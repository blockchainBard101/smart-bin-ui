"use client";
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { SmartBin } from '@/types/smartbin';
import StatusPill from '@/components/StatusPill';
import MiniSparkline from '@/components/MiniSparkline';
import FillGauge from '@/components/FillGauge';
import MapView from '@/components/MapView';
import { inferStatus } from '@/lib/status';
import { downloadCsv, toHistoryCsv } from '@/lib/csv';

const GOOGLE_MAPS_URL = 'https://maps.google.com/?q=9.529316,6.441968';

function colorForFill(fill: number, lastUpdated: string) {
  const status = inferStatus(fill, lastUpdated);
  if (status === 'Empty') return 'text-green-600';
  if (status === 'Getting Full') return 'text-amber-500';
  if (status === 'Full') return 'text-red-600';
  return 'text-gray-500';
}

export default function BinCard({ bin }: { bin: SmartBin }) {
  const [data, setData] = useState<SmartBin>(bin);
  const [live, setLive] = useState(true);
  const liveRef = useRef(true);
  liveRef.current = live;

  // aria-live region text
  const [ariaFill, setAriaFill] = useState(`${bin.fillLevel}%`);

  const refresh = useCallback(async () => {
    const [res, hist] = await Promise.all([
      fetch('/api/bin', { cache: 'no-store' }),
      fetch('/api/bin/history', { cache: 'no-store' }),
    ]);
    const snap = (await res.json()) as SmartBin;
    const history = (await hist.json()) as SmartBin['history'];
    setData({ ...snap, history });
    setAriaFill(`${Math.round(snap.fillLevel)}%`);
  }, []);

  // polling every 10s, client-side drift
  useEffect(() => {
    let cancelled = false;
    const id = setInterval(async () => {
      if (!liveRef.current) return;
      try {
        const res = await fetch('/api/bin', { cache: 'no-store' });
        const snap = (await res.json()) as SmartBin;
        // Drift fill level +/-2 and clamp
        const drift = Math.round(Math.random() * 4 - 2);
        const nextFill = Math.max(0, Math.min(100, snap.fillLevel + drift));
        const lastUpdated = new Date().toISOString();
        const status = inferStatus(nextFill, lastUpdated);
        const next = { ...snap, fillLevel: nextFill, lastUpdated, status };
        if (!cancelled) {
          setData(prev => ({ ...next, history: prev.history }));
          setAriaFill(`${Math.round(nextFill)}%`);
        }
      } catch {
        // ignore network errors in mock
      }
    }, 10000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  const status = useMemo(() => inferStatus(data.fillLevel, data.lastUpdated), [data.fillLevel, data.lastUpdated]);
  const gaugeColor = useMemo(() => colorForFill(data.fillLevel, data.lastUpdated), [data.fillLevel, data.lastUpdated]);

  const copyCoords = async () => {
    const text = `${data.coords.lat}, ${data.coords.lng}`;
    await navigator.clipboard.writeText(text);
    // basic toast
    setToast({ type: 'success', text: 'Copied!' });
  };

  // simple toast
  const [toast, setToast] = useState<{ type: 'success' | 'info' | 'error'; text: string } | null>(null);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 1500);
    return () => clearTimeout(t);
  }, [toast]);

  const updatedRel = useMemo(() => {
    const d = new Date(data.lastUpdated);
    const delta = Date.now() - d.getTime();
    const mins = Math.floor(delta / 60000);
    if (mins < 1) return 'just now';
    if (mins === 1) return '1 minute ago';
    if (mins < 60) return `${mins} minutes ago`;
    const hours = Math.floor(mins / 60);
    return `${hours}h ago`;
  }, [data.lastUpdated]);

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
      <div className="p-4 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold">{data.name}</h2>
            <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">ID: {data.id}</div>
          </div>
          <div className="flex items-center gap-2">
            <StatusPill status={status} />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="mx-auto w-40">
              <FillGauge value={data.fillLevel} color={gaugeColor} />
            </div>
            <div className="mt-3 text-sm text-gray-600 dark:text-gray-300">
              <span aria-label="Last updated" title={new Date(data.lastUpdated).toISOString()}>
                Updated {updatedRel}
              </span>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                className="focus-ring inline-flex items-center rounded-md bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900 px-3 py-1.5 text-sm hover:opacity-90"
                onClick={refresh}
              >
                Refresh
              </button>
              <a
                className="focus-ring inline-flex items-center rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps
              </a>
              <button
                className="focus-ring inline-flex items-center rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
                onClick={copyCoords}
              >
                Copy coords
              </button>
              <button
                className="focus-ring inline-flex items-center rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
                onClick={() => {
                  downloadCsv('smart-bin-history.csv', toHistoryCsv(data.history));
                  setToast({ type: 'info', text: 'CSV downloading…' });
                }}
              >
                Download CSV
              </button>
              <button
                className="focus-ring inline-flex items-center rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
                onClick={() => setLive(v => !v)}
                aria-pressed={live}
              >
                {live ? 'Pause Live' : 'Resume Live'}
              </button>
            </div>
            <div className="sr-only" aria-live="polite">Fill level {ariaFill}</div>
            <div className="mt-6 text-sm text-gray-500">Last 24h</div>
            <div className="text-indigo-600 dark:text-indigo-400">
              <MiniSparkline data={data.history} />
            </div>
          </div>
          <div>
            <MapView
              center={data.coords}
              name={data.name}
              status={status}
              fillLevel={data.fillLevel}
            />
            <div className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              {data.coords.lat}, {data.coords.lng}
            </div>
          </div>
        </div>
      </div>
      {toast && (
        <div className="fixed inset-x-0 bottom-4 flex justify-center px-4">
          <div className="rounded-lg bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900 px-3 py-2 text-sm shadow">
            {toast.text}
          </div>
        </div>
      )}
    </div>
  );
}


