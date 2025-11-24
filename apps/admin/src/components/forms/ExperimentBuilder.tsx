'use client';

import { useState } from 'react';

export const ExperimentBuilder = () => {
  const [step, setStep] = useState(1);
  const steps = ['Hypothesis', 'Variants', 'Targeting', 'Launch'];

  return (
    <div className="card space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-white/60">Experiment Wizard</p>
        <p className="font-display text-2xl">{steps[step - 1]}</p>
      </div>
      <div className="flex gap-2">
        {steps.map((label, idx) => (
          <div key={label} className={`h-2 flex-1 rounded-full ${idx < step ? 'bg-sonic' : 'bg-white/10'}`}></div>
        ))}
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        {step === 1 && <p>Hypothesis: "Diamond tier voice preview increases upgrade conversions"</p>}
        {step === 2 && <p>Variant config editor placeholder…</p>}
        {step === 3 && <p>Targeting rules for Pro tier, high XP.</p>}
        {step === 4 && <p>QA checklist + launch summary.</p>}
      </div>
      <div className="flex justify-between">
        <button className="rounded-2xl border border-white/15 px-4 py-2" onClick={() => setStep(Math.max(1, step - 1))}>
          Back
        </button>
        <button className="rounded-2xl bg-nebula/60 px-4 py-2" onClick={() => setStep(Math.min(4, step + 1))}>
          Next
        </button>
      </div>
    </div>
  );
};
