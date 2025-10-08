"use client";
import React from 'react';

export default function ThemeToggle() {
  return (
    <button
      className="focus-ring inline-flex items-center rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
      onClick={() => {
        const root = document.documentElement;
        if (root.classList.contains('dark')) root.classList.remove('dark');
        else root.classList.add('dark');
      }}
    >
      Toggle theme
    </button>
  );
}


