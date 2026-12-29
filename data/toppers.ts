import type { StaticImageData } from 'next/image';
import t1 from '@/public/images/about-us/school-toppers/topper-01.webp';
import t2 from '@/public/images/about-us/school-toppers/topper-02.webp';
import t3 from '@/public/images/about-us/school-toppers/topper-03.webp';
import t4 from '@/public/images/about-us/school-toppers/topper-04.webp';
import t5 from '@/public/images/about-us/school-toppers/topper-05.webp';
import t6 from '@/public/images/about-us/school-toppers/topper-06.webp';
import t7 from '@/public/images/about-us/school-toppers/topper-07.webp';
import t8 from '@/public/images/about-us/school-toppers/topper-08.webp';
import t9 from '@/public/images/about-us/school-toppers/topper-09.webp';
import t10 from '@/public/images/about-us/school-toppers/topper-10.webp';
import t11 from '@/public/images/about-us/school-toppers/topper-11.webp';
import t12 from '@/public/images/about-us/school-toppers/topper-12.webp';
import t13 from '@/public/images/about-us/school-toppers/topper-13.webp';
import t14 from '@/public/images/about-us/school-toppers/topper-14.webp';
import t15 from '@/public/images/about-us/school-toppers/topper-15.webp';

export type Topper = { name: string; score: number; photo: StaticImageData };

/**
 * CBSE board toppers, in the order shown on ddmgroup.in/toppers.
 * That page gives no class (X or XII) or year: add them here when the school confirms.
 */
export const toppers: Topper[] = [
  { name: 'Adarsh Dwivedi', score: 95.4, photo: t1 },
  { name: 'Aditya Jaiswal', score: 94.4, photo: t2 },
  { name: 'Mohit Malghani', score: 94.0, photo: t3 },
  { name: 'Saket Mishra', score: 93.6, photo: t4 },
  { name: 'Vartika Malik', score: 90.0, photo: t5 },
  { name: 'Pragya Richhariya', score: 90.0, photo: t6 },
  { name: 'Aryan Sundrani', score: 96.2, photo: t7 },
  { name: 'Debangana Das', score: 94.2, photo: t8 },
  { name: 'Khushi Singh Banafer', score: 93.4, photo: t9 },
  { name: 'Yash Kushwaha', score: 93.0, photo: t10 },
  { name: 'Aakash Pandey', score: 91.0, photo: t11 },
  { name: 'Harsh Singh Rathore', score: 90.6, photo: t12 },
  { name: 'Sejal Jaiswal', score: 90.6, photo: t13 },
  { name: 'Siddhant Singh', score: 90.4, photo: t14 },
  { name: 'Ayush Namdev', score: 90.2, photo: t15 },
];
