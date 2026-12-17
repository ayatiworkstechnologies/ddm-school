'use client';

import { useEffect, useRef } from 'react';
import Popup from '@/components/shared/Popup';
import ButtonLink from '@/components/ui/ButtonLink';
import { openOnce } from '@/lib/popup';
import { site } from '@/lib/site';
import pledge from '@/public/images/pledge.jpg';

/** Opens shortly after the home page loads, once per page load. */
export default function AdmissionPopup() {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => openOnce(dialog.current, 'admission-popup'), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Popup ref={dialog} title="Admissions are open" image={pledge} imagePosition="object-[70%_30%]">
      <p className="mt-4 text-lg leading-relaxed">
        We are welcoming students from Nursery to Class XII. Seats in each section are limited so every child gets
        individual attention.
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
