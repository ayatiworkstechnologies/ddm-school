import Icon, { type IconName } from '@/components/ui/Icon';
import { site } from '@/lib/site';

const socials: { icon: IconName; label: string; href: string }[] = [
  { icon: 'facebook', label: 'Facebook', href: site.socials.facebook },
  { icon: 'instagram', label: 'Instagram', href: site.socials.instagram },
  { icon: 'youtube', label: 'YouTube', href: site.socials.youtube },
  { icon: 'twitter', label: 'X (formerly Twitter)', href: site.socials.twitter },
];

/** Round social icons. Each becomes a link once its URL is set in lib/site.ts. */
export default function Socials({ className = '', circle = 'size-7', icon = 'size-3.5' }: { className?: string; circle?: string; icon?: string }) {
  const style = `grid ${circle} place-items-center rounded-full bg-white/15`;
  return (
    <ul className={`flex gap-3 ${className}`}>
      {socials.map(({ icon: name, label, href }) => (
        <li key={name}>
          {href ? (
            <a href={href} aria-label={label} className={`${style} hover:bg-accent hover:text-white`}>
              <Icon name={name} className={icon} />
            </a>
          ) : (
            <span className={style}><Icon name={name} className={icon} /></span>
          )}
        </li>
      ))}
    </ul>
  );
}
