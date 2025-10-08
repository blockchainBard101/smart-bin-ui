import React from 'react';
import { seedBin } from '@/lib/sample';
import BinCard from '@/components/BinCard';
import ThemeToggle from '@/components/ThemeToggle';

export default async function Page() {
  const bin = seedBin; // static seed at build time; client will poll
  return (
    <main className="min-h-screen">
      <header className="border-b border-gray-200 dark:border-gray-800 bg-white/60 dark:bg-gray-900/60 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-xl font-bold">Smart Bin</div>
            <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500">
              <span className="inline-flex h-2 w-2 rounded-full bg-green-500 animate-pulse" aria-hidden />
              Live
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-6">
        <BinCard bin={bin} />
      </section>
    </main>
  );
}

// client theme toggle moved to components/ThemeToggle


