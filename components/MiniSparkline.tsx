"use client";
import React, { memo } from 'react';
import { Line, LineChart, ResponsiveContainer } from 'recharts';

interface Point { ts: string; fill: number }
interface Props { data: Point[] }

function MiniSparklineImpl({ data }: Props) {
  return (
    <div className="h-20 w-full" aria-label="Fill level history sparkline">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
          <Line type="monotone" dataKey="fill" stroke="currentColor" strokeWidth={2} dot={false} isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default memo(MiniSparklineImpl);


