import type { StaticImageData } from 'next/image';
import p1 from '@/public/images/about-us/faculty-and-staff/faculty-01.webp';
import p2 from '@/public/images/about-us/faculty-and-staff/faculty-02.webp';
import p3 from '@/public/images/about-us/faculty-and-staff/faculty-03.webp';
import p4 from '@/public/images/about-us/faculty-and-staff/faculty-04.webp';
import p5 from '@/public/images/about-us/faculty-and-staff/faculty-05.webp';
import p6 from '@/public/images/about-us/faculty-and-staff/faculty-06.webp';
import p7 from '@/public/images/about-us/faculty-and-staff/faculty-07.webp';
import p8 from '@/public/images/about-us/faculty-and-staff/faculty-08.webp';
import p9 from '@/public/images/about-us/faculty-and-staff/faculty-09.webp';
import p10 from '@/public/images/about-us/faculty-and-staff/faculty-10.webp';

export type Person = { name: string; role: string; detail?: string; photo?: StaticImageData };

/** Teaching staff as listed on ddmgroup.in/faculty. Subjects are not given there yet. */
export const teachers: Person[] = [
  { name: 'Mr. Krishna Kumar Dwivedi', role: 'PGT', detail: 'M.P.Ed', photo: p2 },
  { name: 'Mr. Bharat Soni', role: 'PGT', detail: 'B.Ed', photo: p4 },
  { name: 'Mrs. G.K. Dhanjal', role: 'PGT', detail: 'M.Ed', photo: p6 },
  { name: 'Mrs. Kiran Tiwari', role: 'PGT', detail: 'B.Ed', photo: p1 },
  { name: 'Mr. O.P. Tiwari', role: 'PGT', detail: 'B.Ed', photo: p3 },
  { name: 'Mr. B. Bhatia', role: 'PGT', detail: 'B.Ed', photo: p5 },
  { name: 'Mr. Utpal Sarkar', role: 'PGT', detail: 'B.Ed', photo: p9 },
  { name: 'Mrs. Namita John', role: 'PGT', detail: 'B.Ed', photo: p7 },
  { name: 'Mrs. Jyoti Shrivas', role: 'PGT', detail: 'B.Ed', photo: p10 },
  { name: 'Mr. R.K. Tripathi', role: 'PGT', detail: 'B.Ed', photo: p8 },
];

/** Waiting for names and photos from the school. */
export const management: Person[] = [
  { name: 'Name to be confirmed', role: 'Chairman' },
  { name: 'Name to be confirmed', role: 'Director' },
  { name: 'Name to be confirmed', role: 'Secretary' },
  { name: 'Mr. Ashok Kumar Dogra', role: 'Principal', detail: 'M.Phil (Chemistry), M.Ed' },
];

/** What the letters in the staff list stand for. `code` must match a teacher's role or a qualification in `detail`. */
export const credentials = [
  { code: 'PGT', name: 'Post Graduate Teacher', meaning: 'The CBSE teaching grade for senior classes. It calls for a master’s degree in the subject taught.' },
  { code: 'B.Ed', name: 'Bachelor of Education', meaning: 'Professional training in how children learn, how to plan lessons and how to assess fairly.' },
  { code: 'M.Ed', name: 'Master of Education', meaning: 'Advanced study of education, taken after a B.Ed.' },
  { code: 'M.P.Ed', name: 'Master of Physical Education', meaning: 'Postgraduate training in sport, fitness and coaching.' },
];

/** Support roles described on the facilities page. Add names here when the school provides them. */
export const supportRoles = [
  { title: 'On the bus', text: 'Verified, experienced drivers, with a female attendant on every route.', href: '/facilities#transport', link: 'About school transport' },
  { title: 'In the labs', text: 'Full-time certified demonstrators in Physics, Chemistry and Biology.', href: '/facilities#science-lab', link: 'About the science labs' },
  { title: 'In the first-aid room', text: 'A trained healthcare attendant, with tie-ups to leading hospitals in Korba.' },
];
