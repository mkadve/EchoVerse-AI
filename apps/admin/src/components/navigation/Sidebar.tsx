'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';
import { Activity, AudioWaveform, Bot, FlaskConical, Megaphone } from 'lucide-react';

const NAV = [
  { href: '/', label: 'Dashboard', icon: Activity },
  { href: '/voices', label: 'Voices', icon: AudioWaveform },
  { href: '/experiments', label: 'Experiments', icon: FlaskConical },
  { href: '/campaigns', label: 'Campaigns', icon: Megaphone },
  { href: '/audit', label: 'Audit Logs', icon: Bot }
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-white/5 bg-white/5/20 p-6">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.4em] text-white/60">EchoVerse</p>
        <p className="font-display text-2xl">Control Tower</p>
      </div>
      <nav className="space-y-2">
        {NAV.map((item) => (
          <Link key={item.href} href={item.href} className={cn('flex items-center gap-3 rounded-2xl px-4 py-3 transition', pathname === item.href ? 'bg-nebula/30 text-white' : 'text-white/70 hover:bg-white/10')}>
            <item.icon size={18} />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
};
