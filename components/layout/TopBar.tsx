import Icon from '@/components/ui/Icon';
import { site } from '@/lib/site';
import Socials from './Socials';

const link = 'tap gap-2 hover:text-gold';
const contactIcon = 'size-4 shrink-0 text-gold';

/** See-through glass strip above the header, edge to edge: contact details, then social icons. */
export default function TopBar() {
  return (
    <div className="pointer-events-auto flex items-center justify-between border-b border-white/15 bg-brand-deep/55 px-6 py-2 text-[0.8125rem] text-white backdrop-blur-md sm:text-sm">
      <div className="flex gap-x-4 sm:gap-x-8">
        <a href={`mailto:${site.email}`} className={link}>
          <Icon name="mail" className={contactIcon} />
          {site.email}
        </a>
        <a href={site.phone.href} aria-label={`Call ${site.phone.label}`} className={link}>
          <Icon name="phone" className={contactIcon} />
          {/* The full number does not fit beside the email on the smallest phones */}
          <span className="min-[23rem]:hidden">Call</span>
          <span className="max-[23rem]:hidden">{site.phone.label}</span>
        </a>
        <a href={site.mapUrl} className={`${link} max-md:hidden`}>
          <Icon name="map" className={contactIcon} />
          {site.address}
        </a>
      </div>
      <Socials className="max-lg:hidden" />
    </div>
  );
}
