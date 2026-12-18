import type { NavItem, NavLink } from '@/types';

export const navigation: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About Us',
    href: '/about-us',
    overview: false,
    children: [
      { label: 'About DDM School', href: '/about-us/about-ddm-school' },
      { label: 'Faculty & Staff', href: '/about-us/faculty-and-staff' },
      { label: 'School Toppers', href: '/about-us/school-toppers' },
      { label: 'Student Alumni', href: '/about-us/student-alumni' },
    ],
  },
  {
    label: 'Academics',
    href: '/academics',
    children: [
      { label: 'Curriculum Overview', href: '/academics/curriculum-overview' },
      { label: 'DDM Kids Pre-School', href: '/academics/ddm-kids-pre-school' },
      { label: 'Assessment & Evaluation Calendar', href: '/academics/assessment-and-evaluation-calendar' },
    ],
  },
  { label: 'Public Mandatory Disclosure', href: '/mandatory-disclosure' },
  { label: 'Facilities', href: '/facilities' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact Us', href: '/contact-us' },
];

/** Links inside a menu: its overview page first (unless turned off), then its sub-pages. Used by the header, phone menu and footer. */
export const menuLinks = (item: NavItem): NavLink[] => [
  ...(item.overview === false ? [] : [{ label: `${item.label} overview`, href: item.href }]),
  ...(item.children ?? []),
];
