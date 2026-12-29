'use client';

import { useEffect, useRef } from 'react';
import Popup from '@/components/shared/Popup';
import { openOnce, openPopup } from '@/lib/popup';
import { site } from '@/lib/site';
import building from '@/public/images/home/about-school.webp';

const popupId = 'brochure-popup';
/** Set to true to automatically open the brochure pop-up when scrolling past the marker. */
const autoOpen = false;
const request = `mailto:${site.email}?subject=${encodeURIComponent('School brochure request')}&body=${encodeURIComponent('Please send me the school brochure.\r\n\r\nName:\r\nMobile:\r\nClass of interest:')}`;

/** Opens once per page load when the visitor scrolls to the spot where this is placed on the page. */
export default function BrochurePopup() {
  const dialog = useRef<HTMLDialogElement>(null);
  const marker = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!autoOpen) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && openOnce(dialog.current, popupId)) observer.disconnect();
    });
    if (marker.current) observer.observe(marker.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={marker} className="h-px" />
      <Popup ref={dialog} id={popupId} title="Get the school brochure" image={building} imagePosition="object-[52%_50%]">
        <p className="mt-4 text-lg leading-relaxed">
          Read about our classes, facilities and admission process at home, with your family.
        </p>
        {site.brochureUrl ? (
          <a href={site.brochureUrl} download className="btn btn-primary mt-6">Download the brochure</a>
        ) : (
          <>
            <a href={request} className="btn btn-primary mt-6">Request the brochure</a>
            <p className="mt-4 text-slate-700">This opens your email app with a message to the school office.</p>
          </>
        )}
      </Popup>
    </>
  );
}

export function BrochureButton({ className = '' }: { className?: string }) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => {
        const dialog = document.getElementById(popupId);
        if (dialog instanceof HTMLDialogElement) openPopup(dialog);
      }}
      className={`btn btn-primary ${className}`}
    >
      School brochure
    </button>
  );
}
