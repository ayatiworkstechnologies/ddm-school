import type { Metadata } from 'next';
import { Anek_Latin, League_Gothic } from 'next/font/google';
import BackToTop from '@/components/layout/BackToTop';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import './globals.css';

const anek = Anek_Latin({ subsets: ['latin'], axes: ['wdth'], variable: '--font-anek' });
const league = League_Gothic({ subsets: ['latin'], variable: '--font-league' });

export const metadata: Metadata = {
  title: { default: 'D.D.M Public School', template: '%s | D.D.M Public School' },
  description: 'CBSE-affiliated school in Korba, Chhattisgarh, for Nursery to Class XII.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anek.variable} ${league.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
