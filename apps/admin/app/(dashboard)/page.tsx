import { MetricCard } from '@/components/cards/MetricCard';
import { VoiceMixChart } from '@/components/charts/VoiceMixChart';
import { ExperimentTable } from '@/components/tables/ExperimentTable';

const metrics = [
  { title: 'DAU', value: '182k', delta: '+12%' },
  { title: 'D30 Retention', value: '42%', delta: '+3%' },
  { title: 'Diamond Penetration', value: '18%', delta: '+1.1%' }
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-3">
        {metrics.map((metric) => (
          <MetricCard key={metric.title} {...metric} />
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <VoiceMixChart />
        <ExperimentTable />
      </div>
    </div>
  );
}
