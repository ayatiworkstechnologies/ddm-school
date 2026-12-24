'use client';

import Link from 'next/link';
import InquiryForm from '@/components/home/InquiryForm';
import Icon from '@/components/ui/Icon';
import { openPopup } from '@/lib/popup';
import { site } from '@/lib/site';

const id = 'apply-form';

/** The admission inquiry form in a navy pop-up. Rendered once, in the header; opened by any ApplyButton. */
export function ApplyDialog() {
  return (
    <dialog
      id={id}
      aria-labelledby={`${id}-title`}
      tabIndex={-1}
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      className="popup pointer-events-auto m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto bg-brand text-white outline-none backdrop:bg-brand-deep/70"
    >
      {/* Sticky and without height, so it stays in the corner when a small screen has to scroll */}
      <form method="dialog" className="sticky top-0 z-10 flex h-0 justify-end">
        <button aria-label="Close" className="mr-3 mt-3 grid size-11 shrink-0 cursor-pointer place-items-center text-white hover:text-gold">
          <Icon name="close" className="size-6" />
        </button>
      </form>
      <div className="border-t-4 border-gold p-6 md:p-10">
        <h2 id={`${id}-title`} className="display pr-12 text-5xl md:text-6xl">Apply for admission</h2>
        <p className="mt-3 mb-8 max-w-prose text-lg leading-relaxed text-shirt">
          Admissions are open from Nursery to Class XII. Fill in your details, or call{' '}
          <a href={site.phone.href} className="whitespace-nowrap font-semibold text-white underline underline-offset-4 hover:text-gold">
            {site.phone.label}
          </a>
          .
        </p>
        <InquiryForm />
      </div>
    </dialog>
  );
}

/**
 * Opens the admission form pop-up. Without JavaScript, or if the pop-up is missing, it is a plain link to the form
 * on the Admissions page. `onOpen` runs first, so the phone menu can close itself.
 */
export function ApplyButton({ className, onOpen }: { className: string; onOpen?: () => void }) {
  return (
    <Link
      href="/admissions#inquiry"
      aria-haspopup="dialog"
      onClick={(event) => {
        const dialog = document.getElementById(id);
        if (!(dialog instanceof HTMLDialogElement) || event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        onOpen?.();
        if (!dialog.open) openPopup(dialog);
      }}
      className={className}
    >
      Apply Now
    </Link>
  );
}
