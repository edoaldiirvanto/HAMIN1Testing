import type { Metadata } from 'next';
import '@fontsource/alata/400.css';
import '@fontsource/instrument-sans/400.css';
import '@fontsource/instrument-sans/500.css';
import '@fontsource/instrument-sans/600.css';
import '@fontsource/source-code-pro/500.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'HPI Leave Management System',
  description: 'Sistem Pengelolaan Cuti PT Hutama Perdagangan Indonesia',
  manifest: '/manifest.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="bg-light-surface-container-low text-light-on-surface antialiased font-body">
        {children}
      </body>
    </html>
  );
}
