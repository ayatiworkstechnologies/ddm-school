import type { Metadata } from 'next';
import { Anek_Latin, Cormorant_Garamond, Jost, League_Gothic } from 'next/font/google';
import BackToTop from '@/components/layout/BackToTop';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import './globals.css';

const anek = Anek_Latin({ subsets: ['latin'], axes: ['wdth'], variable: '--font-anek' });
const league = League_Gothic({ subsets: ['latin'], variable: '--font-league' });
// Font trial (see the "type-serif" block at the end of globals.css). Remove `type-serif` below to go back to Anek + League Gothic.
const jost = Jost({ subsets: ['latin'], variable: '--font-jost' });
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-cormorant' });

export const metadata: Metadata = {
  title: { default: 'D.D.M Public School', template: '%s | D.D.M Public School' },
  description: 'CBSE-affiliated school in Korba, Chhattisgarh, for Nursery to Class XII.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anek.variable} ${league.variable} ${jost.variable} ${cormorant.variable} type-serif`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <BackToTop />
      </body>
    </html>
  );
}
