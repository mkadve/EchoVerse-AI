import { VoiceForm } from '@/components/forms/VoiceForm';

const voices = [
  { name: 'Lumen — Romantic', tier: 'Pro', emotion: 'Warm', ctr: '12.4%' },
  { name: 'Nova — Therapist', tier: 'Diamond', emotion: 'Calm', ctr: '18.1%' },
  { name: 'Astra — Anime', tier: 'Diamond', emotion: 'Playful', ctr: '9.8%' }
];

export default function VoicesPage() {
  return (
    <div className="grid gap-6 md:grid-cols-[1.5fr_1fr]">
      <div className="card">
        <p className="font-display text-2xl">Voice Library</p>
        <table className="mt-4 w-full text-sm">
          <thead>
            <tr className="text-left text-white/60">
              <th className="pb-2">Voice</th>
              <th className="pb-2">Tier</th>
              <th className="pb-2">Emotion Bandwidth</th>
              <th className="pb-2">CTR</th>
            </tr>
          </thead>
          <tbody>
            {voices.map((voice) => (
              <tr key={voice.name} className="border-t border-white/5">
                <td className="py-3">{voice.name}</td>
                <td className="py-3">{voice.tier}</td>
                <td className="py-3">{voice.emotion}</td>
                <td className="py-3 text-sonic">{voice.ctr}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <VoiceForm />
    </div>
  );
}
