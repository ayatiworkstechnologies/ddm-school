import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';
import logo from '@/public/images/logo.png';
import logoWhite from '@/public/images/logo-white.png';
import { ApplyButton, ApplyDialog } from './ApplyPopup';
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
          <Link href="/" className="flex items-center gap-3.5">
            {/* Official coloured crest on a crisp white badge so every detail reads clearly over bright photos and the navy bar */}
            <span className="relative grid size-16 shrink-0 place-items-center rounded-full bg-white p-1.5 shadow-md shadow-brand-deep/25 ring-2 ring-gold/60 sm:size-20 lg:size-22">
              <Image src={logo} alt="" sizes="88px" loading="eager" className="logo-colour size-full object-contain" />
              <Image src={logoWhite} alt="" sizes="88px" loading="eager" className="logo-white hidden" />
            </span>
            <span>
              <span className="display block text-2xl leading-none sm:text-[1.75rem]">{site.name}</span>
              <span className="mt-1 block text-xs leading-none font-medium tracking-wide text-accent">{site.tagline}</span>
            </span>
          </Link>
          <Navigation />
          <div className="hidden items-center xl:flex">
            <ApplyButton className="btn btn-sm btn-primary" />
          </div>
          <MobileMenu />
        </HeaderBar>
      </div>
      <ApplyDialog />
    </header>
  );
}
