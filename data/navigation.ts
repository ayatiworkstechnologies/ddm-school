import type { NavItem } from '@/types';

export const navigation: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About Us',
    href: '/about-us',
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
      { label: 'DDM Kidzee Pre-School', href: '/academics/ddm-kidzee-pre-school' },
      { label: 'Assessment & Evaluation Calendar', href: '/academics/assessment-and-evaluation-calendar' },
    ],
  },
  { label: 'Public Mandatory Disclosure', href: '/mandatory-disclosure' },
  {
    label: 'Facilities',
    href: '/facilities',
    children: [
      { label: 'Infrastructure Overview', href: '/facilities/infrastructure-overview' },
      { label: 'Smart Classrooms', href: '/facilities/smart-classrooms' },
      { label: 'Library & Resource Center', href: '/facilities/library-and-resource-center' },
      { label: 'Science & Computer Labs', href: '/facilities/science-and-computer-labs' },
      { label: 'Sports & Athletics', href: '/facilities/sports-and-athletics' },
      { label: 'Safe Transport Fleet', href: '/facilities/safe-transport-fleet' },
    ],
  },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact Us', href: '/contact-us' },
];

/** Sub-pages of a section, used by the section landing pages. */
export function childLinks(href: string) {
  return navigation.find((item) => item.href === href)?.children ?? [];
}
