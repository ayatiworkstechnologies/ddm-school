import Image from 'next/image';
import Link from 'next/link';
import { footerGroups, legalLinks } from '@/data/footer';
import { site } from '@/lib/site';
import Icon from '@/components/ui/Icon';
import Socials from './Socials';
import logo from '@/public/images/logo.png';
import ayatiLogo from '@/public/images/ayati-logo-web-no-bg.png';

const heading = 'mb-5 border-b-2 border-accent pb-4 text-lg font-bold text-white';

/** Gold, lined up with the first line of text beside it */
const contactIcon = 'mt-0.5 size-5 shrink-0 text-gold';

export default function Footer() {
  return (
    <footer className="bg-brand-deep page-gutter py-14 text-slate-300">
      <div className="mx-auto grid max-w-7xl wide:max-w-none gap-10 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.35fr] lg:gap-8 xl:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
        <section className="sm:max-xl:col-span-full">
          <Link href="/" className="flex items-center gap-3 text-white">
            <Image src={logo} alt="" sizes="64px" className="size-16 rounded-full bg-white p-1" />
            <span>
              <span className="display block text-3xl">{site.name}</span>
              <span className="block text-sm text-gold">{site.tagline}</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm leading-relaxed">{site.description}</p>
          <Socials className="mt-6" circle="size-11" icon="size-4.5" />
        </section>
        {footerGroups.map((group) => (
          <section key={group.title}>
            <h2 className={heading}>{group.title}</h2>
            {group.links.map((link) => (
              <Link key={link.href} href={link.href} className="block py-2.5 hover:text-white">{link.label}</Link>
            ))}
          </section>
        ))}
        <section>
          <h2 className={heading}>Campus Office</h2>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <Icon name="map" className={contactIcon} />
              <span>{site.address}</span>
            </li>
            <li className="flex gap-3">
              <Icon name="mail" className={contactIcon} />
              <a className="-my-2.5 block break-all py-2.5 hover:text-white" href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li className="flex gap-3">
              <Icon name="phone" className={contactIcon} />
              <span className="-my-2.5">
                <a className="block py-2.5 hover:text-white" href={site.phone.href}>{site.phone.label}</a>
                <a className="block py-2.5 hover:text-white" href={site.phone2.href}>{site.phone2.label}</a>
              </span>
            </li>
            <li className="flex gap-3">
              <Icon name="clock" className={contactIcon} />
              <span>{site.hours}</span>
            </li>
          </ul>
        </section>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl wide:max-w-none flex-wrap items-center gap-x-5 gap-y-6 border-t border-white/15 pt-6 text-sm">
        <div className="mr-auto flex flex-wrap items-center gap-x-4 gap-y-3 max-sm:w-full">
          <p>© {new Date().getFullYear()} {site.name}. All Rights Reserved. Affiliated to CBSE New Delhi</p>
          <p className="flex items-center gap-3 sm:border-l sm:border-white/30 sm:pl-4">
            Design &amp; Developed by
            {/* White version of the blue logo, for the dark footer. The crop trims the empty space in the file. */}
            <Image src={ayatiLogo} alt="Ayati Works" sizes="80px" className="aspect-2/1 w-20 object-cover brightness-0 invert" />
          </p>
        </div>
        <div data-keep-clear className="flex flex-wrap gap-x-5 gap-y-6">
          {legalLinks.map(({ label, href }) =>
            href.startsWith('/') ? (
              <Link key={href} href={href} className="tap">{label}</Link>
            ) : (
              <a key={href} href={href} target="_blank" rel="noopener" className="tap">
                {label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ),
          )}
        </div>
      </div>
    </footer>
  );
}
