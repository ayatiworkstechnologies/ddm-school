import type { StaticImageData } from 'next/image';
import p1 from '@/public/images/faculty/1.jpg';
import p2 from '@/public/images/faculty/2.jpg';
import p3 from '@/public/images/faculty/3.jpg';
import p4 from '@/public/images/faculty/4.jpg';
import p5 from '@/public/images/faculty/5.jpg';
import p6 from '@/public/images/faculty/6.jpg';
import p7 from '@/public/images/faculty/7.jpg';
import p8 from '@/public/images/faculty/8.jpg';
import p9 from '@/public/images/faculty/9.jpg';
import p10 from '@/public/images/faculty/10.jpg';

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
