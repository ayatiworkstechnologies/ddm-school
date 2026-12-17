import type { FooterGroup, NavLink } from '@/types';

export const footerGroups: FooterGroup[] = [
  {
    title: 'About & Governance',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About DDM School', href: '/about-us/about-ddm-school' },
      { label: 'CBSE Mandatory Disclosure', href: '/mandatory-disclosure' },
      { label: 'Faculty & Staff', href: '/about-us/faculty-and-staff' },
      { label: 'School Toppers & Merits', href: '/about-us/school-toppers' },
      { label: 'Student Alumni', href: '/about-us/student-alumni' },
      { label: 'Contact Us', href: '/contact-us' },
    ],
  },
  {
    title: 'Academics & Campus',
    links: [
      { label: 'Academic Curriculum', href: '/academics/curriculum-overview' },
      { label: 'DDM Kidzee Pre-School', href: '/academics/ddm-kidzee-pre-school' },
      { label: 'Campus Facilities & Labs', href: '/facilities' },
      { label: 'Admissions Guidelines', href: '/admissions' },
      { label: 'Campus Photo Gallery', href: '/gallery' },
      { label: 'Educational Insights & News', href: '/blog' },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms-and-conditions' },
  { label: 'Staff Portal', href: '/staff-portal' },
];
