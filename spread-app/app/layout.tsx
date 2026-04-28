import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ToastProvider } from '@/components/ToastContext';

export const metadata: Metadata = {
  title: 'Spread — Potluck Planning',
  description: "The smarter way to organize what's coming to the table.",
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div id="app">
          <ToastProvider>{children}</ToastProvider>
        </div>
      </body>
    </html>
  );
}
