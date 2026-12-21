import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { site } from '@/lib/site';
import logo from '@/public/images/logo.png';
import MobileMenu from './MobileMenu';
import Navigation from './Navigation';
import TopBar from './TopBar';

/** The negative top offset lets the contact strip scroll away, then the white bar stays in view. Zero height keeps it over the banner.
    Glass contact strip and white bar laid over the top of every page's banner. Banners leave room for them with `pt-header`. */
export default function Header() {
  return (
    <header className="pointer-events-none sticky -top-9.5 z-40 h-0 text-brand lg:-top-13">
      <TopBar />
      <div className="page-gutter pt-3 lg:pt-5">
        {/* The bar reaches past the page margin so the logo lines up with the content below */}
        <div className="pointer-events-auto -mx-3 flex h-16 items-center justify-between gap-4 whitespace-nowrap bg-white px-3 shadow-lg shadow-brand-deep/15 wide:-mx-5 wide:px-5">
          <Link href="/" className="flex items-center gap-3">
            <Image src={logo} alt="" sizes="52px" loading="eager" className="size-13" />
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
              <span className="sr-only wide:not-sr-only wide:whitespace-nowrap">Student Portal</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <Link href="/admissions" className="btn btn-sm btn-primary">Apply Now</Link>
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
