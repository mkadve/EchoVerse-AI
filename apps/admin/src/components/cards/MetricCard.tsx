interface Props {
  title: string;
  value: string;
  delta?: string;
}

export const MetricCard = ({ title, value, delta }: Props) => (
  <div className="card">
    <p className="text-xs uppercase tracking-[0.3em] text-white/60">{title}</p>
    <p className="mt-4 font-display text-4xl">{value}</p>
    {delta && <p className="mt-2 text-sm text-sonic">{delta} vs last week</p>}
  </div>
);
