const audits = [
  { user: 'user_819', action: 'Flagged AI reply', detail: 'Sarcasm escalated', status: 'review' },
  { user: 'user_120', action: 'Ban lifted', detail: 'Manual review complete', status: 'resolved' },
  { user: 'user_552', action: 'Abuse report created', detail: 'Hate speech detection', status: 'escalated' }
];

export const AuditTable = () => (
  <div className="card">
    <p className="font-display text-lg">Conversation Audit Logs</p>
    <table className="mt-4 w-full text-sm">
      <thead>
        <tr className="text-left text-white/60">
          <th className="pb-2">User</th>
          <th className="pb-2">Action</th>
          <th className="pb-2">Detail</th>
          <th className="pb-2">Status</th>
        </tr>
      </thead>
      <tbody>
        {audits.map((row) => (
          <tr key={row.user} className="border-t border-white/5">
            <td className="py-3">{row.user}</td>
            <td className="py-3">{row.action}</td>
            <td className="py-3">{row.detail}</td>
            <td className="py-3 text-pulse">{row.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
