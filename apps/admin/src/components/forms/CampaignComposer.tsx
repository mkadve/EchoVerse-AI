'use client';

import { useState } from 'react';

export const CampaignComposer = () => {
  const [payload, setPayload] = useState({ title: 'Nightfall Reminder', body: 'Nova is ready for tonight’s reflection ritual.', segment: 'diamond_streak_3+' });

  return (
    <div className="card space-y-4">
      <p className="font-display text-xl">Push Notification Campaign</p>
      <label className="text-sm text-white/70">
        Title
        <input
          className="mt-1 w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2"
          value={payload.title}
          onChange={(e) => setPayload({ ...payload, title: e.target.value })}
        />
      </label>
      <label className="text-sm text-white/70">
        Body
        <textarea
          className="mt-1 w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2"
          rows={3}
          value={payload.body}
          onChange={(e) => setPayload({ ...payload, body: e.target.value })}
        />
      </label>
      <label className="text-sm text-white/70">
        Segment
        <input
          className="mt-1 w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2"
          value={payload.segment}
          onChange={(e) => setPayload({ ...payload, segment: e.target.value })}
        />
      </label>
      <button className="w-full rounded-2xl bg-sonic/40 py-3 font-medium">Schedule Campaign</button>
    </div>
  );
};
