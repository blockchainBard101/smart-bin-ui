export function toHistoryCsv(rows: Array<{ ts: string; fill: number }>): string {
  const header = 'timestamp,fill';
  const body = rows
    .map(r => `${new Date(r.ts).toISOString()},${r.fill}`)
    .join('\n');
  return `${header}\n${body}\n`;
}

export function downloadCsv(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}


