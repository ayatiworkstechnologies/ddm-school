import type { StaticImageData } from 'next/image';
import t1 from '@/public/images/toppers/1.jpg';
import t2 from '@/public/images/toppers/2.jpg';
import t3 from '@/public/images/toppers/3.jpg';
import t4 from '@/public/images/toppers/4.jpg';
import t5 from '@/public/images/toppers/5.jpg';
import t6 from '@/public/images/toppers/6.jpg';
import t7 from '@/public/images/toppers/7.jpg';
import t8 from '@/public/images/toppers/8.jpg';
import t9 from '@/public/images/toppers/9.jpg';
import t10 from '@/public/images/toppers/10.jpg';
import t11 from '@/public/images/toppers/11.jpg';
import t12 from '@/public/images/toppers/12.jpg';
import t13 from '@/public/images/toppers/13.jpg';
import t14 from '@/public/images/toppers/14.jpg';
import t15 from '@/public/images/toppers/15.jpg';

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
