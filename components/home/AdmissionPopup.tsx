'use client';

import { useEffect, useRef } from 'react';
import Popup from '@/components/shared/Popup';
import ButtonLink from '@/components/ui/ButtonLink';
import { openPopup } from '@/lib/popup';
import { site } from '@/lib/site';
import pledge from '@/public/images/home/emotional.webp';

/** Opens immediately when the visitor enters the home page. */
export default function AdmissionPopup() {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = dialog.current;
    if (!el || el.open || document.querySelector('dialog[open]')) return;
    openPopup(el);
  }, []);

  return (
    <Popup ref={dialog} title="Admissions Open 2027–28" image={pledge} imagePosition="object-[70%_30%]">
      <p className="mt-4 text-lg leading-relaxed">
        We are welcoming students for the <strong>2027–28</strong> academic session from Nursery to Class XII. Seats in each section are limited so every child gets individual attention.
      </p>
      <ButtonLink href="/admissions" className="mt-6">Apply Now</ButtonLink>
      <p className="mt-5">
        Questions? Call{' '}
        <a href={site.phone.href} className="whitespace-nowrap font-semibold underline underline-offset-4 hover:text-accent">
          {site.phone.label}
        </a>
      </p>
    </Popup>
  );
}
