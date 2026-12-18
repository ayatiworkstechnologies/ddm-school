'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/Icon';
import { navigation } from '@/data/navigation';

/** Desktop page links. Remounts on route change so open dropdowns close. */
export default function Navigation() {
  const pathname = usePathname();
  const itemStyle = (href: string) => {
    const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
    return `flex items-center gap-1 px-2 py-5 min-[100rem]:px-3 hover:text-accent ${active ? 'text-accent' : ''}`;
  };

  return (
    <nav
      key={pathname}
      aria-label="Main navigation"
      className="-mx-2 hidden text-sm font-medium xl:flex min-[100rem]:text-base"
    >
      {navigation.map((item) =>
        item.children ? (
          <details key={item.href} name="main-nav" className="group relative">
            <summary className={`cursor-pointer list-none [&::-webkit-details-marker]:hidden ${itemStyle(item.href)}`}>
              {item.label}
              <Icon name="chevron" className="size-4 group-open:rotate-180" />
            </summary>
            <div className="absolute left-0 top-full z-30 min-w-64 border-t border-slate-200 bg-white p-2 font-normal text-brand shadow-xl">
              {[...(item.overview === false ? [] : [{ label: `${item.label} overview`, href: item.href }]), ...item.children].map((child) => (
                <Link key={child.href} href={child.href} className="block p-3 hover:bg-shirt">
                  {child.label}
                </Link>
              ))}
            </div>
          </details>
        ) : (
          <Link
            key={item.href}
            href={item.href}
            aria-current={pathname === item.href ? 'page' : undefined}
            className={itemStyle(item.href)}
          >
            {item.label}
          </Link>
        ),
      )}
    </nav>
  );
}
