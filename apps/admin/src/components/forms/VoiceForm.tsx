'use client';

import { useState } from 'react';

const defaultVoice = {
  name: 'Nova — Therapist',
  tier: 'Diamond',
  traits: 'Calm, Empathetic',
  pitch: 0.1,
  tempo: -0.05
};

export const VoiceForm = () => {
  const [form, setForm] = useState(defaultVoice);

  return (
    <div className="card space-y-4">
      <p className="font-display text-xl">Edit Voice</p>
      <label className="flex flex-col text-sm text-white/70">
        Display Name
        <input
          className="mt-1 rounded-2xl border border-white/10 bg-white/5 px-3 py-2"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </label>
      <label className="flex flex-col text-sm text-white/70">
        Tier
        <select
          className="mt-1 rounded-2xl border border-white/10 bg-white/5 px-3 py-2"
          value={form.tier}
          onChange={(e) => setForm({ ...form, tier: e.target.value })}
        >
          <option>Free</option>
          <option>Pro</option>
          <option>Diamond</option>
        </select>
      </label>
      <label className="flex flex-col text-sm text-white/70">
        Traits
        <input
          className="mt-1 rounded-2xl border border-white/10 bg-white/5 px-3 py-2"
          value={form.traits}
          onChange={(e) => setForm({ ...form, traits: e.target.value })}
        />
      </label>
      <button className="w-full rounded-2xl bg-nebula/60 py-3 font-medium">Save Voice</button>
    </div>
  );
};
