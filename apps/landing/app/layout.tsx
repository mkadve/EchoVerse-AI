import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'EchoVerse AI — Emotional Voice Roleplay',
  description: 'Immersive AI voice companions with emotional memory and cinematic story worlds.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
