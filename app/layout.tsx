// app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LearnOS — Student Dashboard',
  description: 'Next-generation learning dashboard powered by AI and real-time data',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen" style={{ backgroundColor: 'var(--bg-void)' }}>
        {children}
      </body>
    </html>
  );
}
