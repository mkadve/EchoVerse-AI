import type { Metadata } from 'next';
import './globals.css';
import { Sidebar } from '@/components/navigation/Sidebar';

export const metadata: Metadata = {
  title: 'EchoVerse AI Admin',
  description: 'Operate the EchoVerse AI voice universe.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-aurora text-white">
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 overflow-y-auto p-10">{children}</main>
        </div>
      </body>
    </html>
  );
}
