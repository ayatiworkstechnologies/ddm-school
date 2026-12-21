import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { site } from '@/lib/site';
import logo from '@/public/images/logo.png';
import logoWhite from '@/public/images/logo-white.png';
import MobileMenu from './MobileMenu';
import HeaderBar from './HeaderBar';
import Navigation from './Navigation';
import TopBar from './TopBar';

/** The negative top offset lets the contact strip scroll away, then the white bar stays in view. Zero height keeps it over the banner.
    Glass contact strip and white bar laid over the top of every page's banner. Banners leave room for them with `pt-header`. */
export default function Header() {
  return (
    <header className="pointer-events-none sticky -top-9.5 z-40 h-0 text-brand lg:-top-13">
      <TopBar />
      <div className="page-gutter pt-3 pb-3 lg:pt-5">
        {/* The bar reaches past the page margin so the logo lines up with the content below */}
        <HeaderBar className="pointer-events-auto -mx-3 flex h-22 items-center justify-between gap-4 whitespace-nowrap bg-white px-3 shadow-lg shadow-brand-deep/15 wide:-mx-5 wide:px-5">
          <Link href="/" className="flex items-center gap-3">
            {/* White crest while the bar is clear over the banner, the coloured one once it turns white (see globals.css) */}
            <span className="relative size-20 shrink-0">
              <Image src={logo} alt="" sizes="80px" loading="eager" className="logo-colour size-20" />
              <Image src={logoWhite} alt="" sizes="80px" loading="eager" className="logo-white absolute inset-0 size-20 opacity-0" />
            </span>
            <span>
              <span className="display block text-2xl leading-none">{site.name}</span>
              <span className="mt-1 block text-xs leading-none font-medium text-accent">{site.tagline}</span>
            </span>
          </Link>
          <Navigation />
          <div className="hidden items-center gap-2 xl:flex">
            <a
              href={site.studentPortalUrl}
              target="_blank"
              rel="noopener"
              title="Student Portal (opens in a new tab)"
              className="flex h-11 min-w-11 shrink-0 items-center justify-center gap-2 px-2.5 text-sm font-semibold hover:text-accent"
            >
              <Icon name="student" className="size-5" />
              <span className="sr-only min-[100rem]:not-sr-only min-[100rem]:whitespace-nowrap">Student Portal</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <Link href="/admissions" className="btn btn-sm btn-primary">Apply Now</Link>
          </div>
          <MobileMenu />
        </HeaderBar>
      </div>
    </header>
  );
}
