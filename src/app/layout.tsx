import type { Metadata } from 'next';
import './globals.css';
import { AppProviders } from '@/app/providers/AppProviders';

export const metadata: Metadata = {
  metadataBase: new URL('https://hidmona.com'),
  title: {
    default: 'Hidmona — Global Money Transfer',
    template: '%s | Hidmona',
  },
  description: 'Fast, secure international money transfers with transparent FX rates and low fees.',
  applicationName: 'Hidmona',
  keywords: ['Hidmona', 'money transfer', 'international remittance', 'SEK to BDT', 'bKash'],
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Hidmona — Global Money Transfer',
    description: 'Fast, secure international money transfers.',
    type: 'website',
    url: 'https://hidmona.com',
    siteName: 'Hidmona',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
