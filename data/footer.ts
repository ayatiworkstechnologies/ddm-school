import { menuLinks, navigation } from '@/data/navigation';
import { site } from '@/lib/site';
import type { FooterGroup, NavLink } from '@/types';

/**
 * Built from the header menu, so the two always match: one column per dropdown,
 * then one for the single links. To change a link, edit data/navigation.ts.
 */
export const footerGroups: FooterGroup[] = [
  ...navigation.filter(({ children }) => children).map((item) => ({ title: item.label, links: menuLinks(item) })),
  { title: 'Quick Links', links: navigation.filter(({ children }) => !children) },
];

export const legalLinks: NavLink[] = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms-and-conditions' },
  { label: 'Staff Portal', href: site.staffPortalUrl },
];
