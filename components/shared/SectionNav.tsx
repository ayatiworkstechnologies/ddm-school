'use client';

import { useEffect, useRef, useState } from 'react';

type Props = {
  links: { id: string; label: string }[];
  /** Extra item at the end of the bar, such as a download button. */
  action?: React.ReactNode;
};

/**
 * Bar of in-page links that sticks under the site header while its sections scroll past.
 * The link for the section in view is highlighted. On phones the links scroll sideways in one row.
 */
export default function SectionNav({ links, action }: Props) {
  const [current, setCurrent] = useState(links[0]?.id);
  const items = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const sections = links.map(({ id }) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    // A section counts as "in view" while it crosses a line a third of the way down the screen.
    // Pinned (stacked) sections can overlap there, so the latest one in page order wins.
    const crossing = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => (entry.isIntersecting ? crossing.add(entry.target.id) : crossing.delete(entry.target.id)));
        const latest = sections.findLast((section) => crossing.has(section.id));
        if (latest) setCurrent(latest.id);
      },
      { rootMargin: '-33% 0px -66% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [links]);

  // Keep the highlighted link visible in the sideways-scrolling row on phones
  useEffect(() => {
    const link = current ? items.current[current] : null;
    const row = link?.parentElement;
    if (link && row && row.scrollWidth > row.clientWidth) {
      row.scrollTo({ left: link.offsetLeft - 24, behavior: 'smooth' });
    }
  }, [current]);

  /**
   * Browsers scroll to where a pinned (sticky) section is drawn, not where it sits in the page,
   * so jumping back up to a stacked section would land in the wrong place. Measure it unpinned instead.
   */
  const jump = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const restore = target.style.position;
    if (getComputedStyle(target).position === 'sticky') target.style.position = 'static';
    const top = target.getBoundingClientRect().top + window.scrollY;
    target.style.position = restore;
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + parseFloat(getComputedStyle(target).scrollMarginTop);
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: top - (offset || 0), behavior: calm ? 'auto' : 'smooth' });
    history.pushState(null, '', `#${id}`);
    setCurrent(id);
  };

  return (
    <div className="sticky top-[4.5rem] z-30 border-b border-slate-200 bg-white/95 backdrop-blur lg:top-[4.75rem]">
      <div className="page-gutter">
        <div className="mx-auto flex max-w-7xl items-center gap-4 pt-7 pb-5 wide:max-w-none">
          <nav aria-label="On this page" className="-mx-6 flex min-w-0 flex-1 gap-2 overflow-x-auto px-6 [scrollbar-width:none] lg:mx-0 lg:px-0">
            {links.map(({ id, label }) => {
              const active = id === current;
              return (
                <a
                  key={id}
                  ref={(el) => { items.current[id] = el; }}
                  href={`#${id}`}
                  onClick={(event) => jump(event, id)}
                  aria-current={active ? 'location' : undefined}
                  className={`shrink-0 whitespace-nowrap border px-4 py-2 text-sm font-medium transition-colors ${
                    active ? 'border-brand bg-brand text-white' : 'border-brand/20 bg-shirt text-brand hover:border-brand'
                  }`}
                >
                  {label}
                </a>
              );
            })}
          </nav>
          {action && <div className="shrink-0 max-md:hidden">{action}</div>}
        </div>
      </div>
    </div>
  );
}
