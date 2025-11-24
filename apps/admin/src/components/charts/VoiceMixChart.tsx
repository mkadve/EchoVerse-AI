'use client';

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const data = [
  { mode: 'Romantic', usage: 32 },
  { mode: 'Therapist', usage: 21 },
  { mode: 'Anime', usage: 18 },
  { mode: 'Mystery', usage: 14 },
  { mode: 'Roast me', usage: 9 }
];

export const VoiceMixChart = () => (
  <div className="card h-80">
    <p className="mb-4 font-display text-lg">Roleplay Mode Mix</p>
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#5C6CFF" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#FF4FD8" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="mode" stroke="#8087ad" />
        <YAxis stroke="#8087ad" hide />
        <Tooltip cursor={{ stroke: '#5C6CFF', strokeWidth: 1 }} contentStyle={{ background: '#050915', borderRadius: 16, borderColor: '#5C6CFF' }} />
        <Area type="monotone" dataKey="usage" stroke="#20E3B2" fillOpacity={1} fill="url(#colorUsage)" />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);
