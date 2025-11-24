const rows = [
  { name: 'Diamond Paywall CTA', status: 'Running', metric: 'Conversion +5.2%' },
  { name: 'Anime Voice Pack', status: 'Draft', metric: 'n/a' },
  { name: 'AI Call Pricing', status: 'Completed', metric: 'ARPDAU +12%' }
];

export const ExperimentTable = () => (
  <div className="card">
    <p className="font-display text-lg">Active Experiments</p>
    <table className="mt-4 w-full text-sm">
      <thead>
        <tr className="text-left text-white/60">
          <th className="pb-2">Name</th>
          <th className="pb-2">Status</th>
          <th className="pb-2">Primary Metric</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.name} className="border-t border-white/5">
            <td className="py-3">{row.name}</td>
            <td className="py-3 text-sonic">{row.status}</td>
            <td className="py-3">{row.metric}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
