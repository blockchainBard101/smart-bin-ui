import { NextResponse } from 'next/server';
import { seedBin } from '@/lib/sample';
import { inferStatus } from '@/lib/status';

let current = { ...seedBin };

export async function GET() {
  // Return current bin snapshot
  current.status = inferStatus(current.fillLevel, current.lastUpdated);
  return NextResponse.json(current, { status: 200 });
}


