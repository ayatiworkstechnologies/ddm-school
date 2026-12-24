'use client';

import Link from 'next/link';
import { useRef } from 'react';
import Icon from '@/components/ui/Icon';
import { menuLinks, navigation } from '@/data/navigation';
import { site } from '@/lib/site';

const iconButton = 'grid size-11 cursor-pointer place-items-center';

/** Phone and tablet menu button with its side panel. The native dialog handles focus and the Escape key. */
export default function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className={`${iconButton} hover:text-accent xl:hidden`}
      >
        <Icon name="menu" className="size-6" />
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        onClick={(event) => event.target === event.currentTarget && close()}
        className="side-menu m-0 ml-auto h-dvh max-h-none w-full max-w-sm bg-white text-brand backdrop:bg-brand-deep/60"
      >
        <div className="flex min-h-full flex-col px-6 py-5">
          <button type="button" aria-label="Close menu" onClick={close} className={`${iconButton} -mr-2.5 self-end`}>
            <Icon name="close" className="size-6" />
          </button>
          <nav aria-label="All pages" className="mt-2 divide-y divide-slate-200 text-lg">
            {navigation.map((item) =>
              item.children ? (
                <details key={item.href} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-3 [&::-webkit-details-marker]:hidden">
                    {item.label}
                    <Icon name="chevron" className="size-5 group-open:rotate-180" />
                  </summary>
                  <div className="mb-3 rounded-lg bg-shirt p-2 text-base">
                    {menuLinks(item).map((child) => (
                      <Link key={child.href} href={child.href} onClick={close} className="block rounded-md p-3 hover:bg-white">
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </details>
              ) : (
                <Link key={item.href} href={item.href} onClick={close} className="block py-3">{item.label}</Link>
              ),
            )}
          </nav>
          <div className="mt-auto grid gap-3 min-[22.5rem]:grid-cols-2 pt-8 text-center">
            <a href={site.studentPortalUrl} target="_blank" rel="noopener" onClick={close} className="btn btn-sm btn-outline">
              Student Portal
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <Link href="/admissions" onClick={close} className="btn btn-sm btn-primary">Apply Now</Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
