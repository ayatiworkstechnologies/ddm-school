import About from '@/components/home/About';
import AdmissionBanner from '@/components/home/AdmissionBanner';
import AdmissionPopup from '@/components/home/AdmissionPopup';
import Admissions from '@/components/home/Admissions';
import BrochurePopup from '@/components/home/BrochurePopup';
import CampusLife from '@/components/home/CampusLife';
import Development from '@/components/home/Development';
import Hero from '@/components/home/Hero';
import Notices from '@/components/home/Notices';
import Programs from '@/components/home/Programs';
import ScrollReveal from '@/components/home/ScrollReveal';
import Testimonials from '@/components/home/Testimonials';
import Toppers from '@/components/home/Toppers';
import WhyDdm from '@/components/home/WhyDdm';

export default function Home() {
  return (
    // Soft colours trial: remove this wrapper (or see design-backups/) to return to the earlier colours
    <div className="home-soft contents">
      <Hero />
      <About />
      <Development />
      <Programs />
      <BrochurePopup />
      <WhyDdm />
      <Toppers />
      <CampusLife />
      <Testimonials />
      <AdmissionBanner />
      <Notices />
      <Admissions />
      <AdmissionPopup />
      <ScrollReveal />
    </div>
  );
}
