import type { Metadata } from 'next';
import { Alata, Instrument_Sans, Source_Code_Pro } from 'next/font/google';
import './globals.css';

const alata = Alata({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-alata',
  display: 'swap',
});

const instrumentSans = Instrument_Sans({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-instrument-sans',
  display: 'swap',
});

const sourceCodePro = Source_Code_Pro({
  weight: ['500'],
  subsets: ['latin'],
  variable: '--font-source-code-pro',
  display: 'swap',
});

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
    <html
      lang="id"
      className={`${alata.variable} ${instrumentSans.variable} ${sourceCodePro.variable}`}
    >
      <body className="bg-light-surface-container-low text-light-on-surface antialiased font-body">
        {children}
      </body>
    </html>
  );
}
