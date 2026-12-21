'use client';

import { useEffect, useState } from 'react';

/** Set to false to keep the bar solid white all the time */
const clearAtTop = true;

/**
 * The white header bar. At the top of a page it is see-through over the banner, with white text;
 * once the page scrolls and the bar sticks over the content, it turns solid white. Styles: "Header: see-through" in globals.css.
 */
export default function HeaderBar({ className, children }: { className: string; children: React.ReactNode }) {
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const update = () => setAtTop(window.scrollY < 40);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <div data-bar data-clear={(clearAtTop && atTop) || undefined} className={className}>
      {children}
    </div>
  );
}
