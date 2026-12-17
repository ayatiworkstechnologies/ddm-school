import Image from 'next/image';
import Link from 'next/link';
import { footerGroups, legalLinks } from '@/data/footer';
import { site } from '@/lib/site';
import Socials from './Socials';
import logo from '@/public/images/logo.png';
import ayatiLogo from '@/public/images/ayati-logo-web-no-bg.png';

const heading = 'mb-5 border-b-2 border-accent pb-4 text-lg font-bold text-white';

export default function Footer() {
  return (
    <footer className="bg-brand-deep page-gutter py-14 text-slate-300">
      <div className="mx-auto grid max-w-7xl wide:max-w-none gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-8 xl:gap-12">
        <section>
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
          <p>{site.address}</p>
          <a className="block break-all py-4" href={`mailto:${site.email}`}>{site.email}</a>
          <a className="block py-2.5" href={site.phone.href}>{site.phone.label}</a>
          <a className="-mt-2.5 mb-2.5 block py-2.5" href={site.phone2.href}>{site.phone2.label}</a>
          <p>{site.hours}</p>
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
          {legalLinks.map((link) => <Link key={link.href} href={link.href} className="tap">{link.label}</Link>)}
        </div>
      </div>
    </footer>
  );
}
