import { NextResponse } from 'next/server';
import { seedBin } from '@/lib/sample';

export async function GET() {
  return NextResponse.json(seedBin.history, { status: 200 });
}


