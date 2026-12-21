import type { StaticImageData } from 'next/image';
import houseTeams from '@/public/images/house-teams.jpg';
import smartClassroom from '@/public/images/facilities/smart-classroom.jpg';
import transport from '@/public/images/facilities/transport.jpg';
import library from '@/public/images/library.jpg';
import scienceLab from '@/public/images/science-lab.jpg';
import sports from '@/public/images/sports.jpg';

/**
 * Campus facilities, adapted from ddmgroup.in/facilities, in the order the page follows them through a school day.
 * A facility without a photo shows its points in a panel instead. The bus, smart board, sports and house photos
 * are small files: replace them with larger ones when the school supplies them.
 */
export type Facility = {
  id: string;
  title: string;
  /** Where it fits in a child's day */
  moment: string;
  text: string;
  points: string[];
  photo?: { src: StaticImageData; alt: string };
};

export const facilities: Facility[] = [
  {
    id: 'transport',
    title: 'Transport',
    moment: 'The day begins on the school bus.',
    text: 'Our buses pick up and drop children across Korba, NTPC, Balco, Kusmunda, Darri and nearby areas.',
    points: [
      'Live GPS tracking, with mobile notifications for parents',
      'Verified, experienced drivers and a female attendant on every route',
      'Speed governor, first-aid kit and fire extinguisher on every bus',
      'Follows Supreme Court and CBSE school transport guidelines',
    ],
    photo: { src: transport, alt: 'Yellow D.D.M Public School buses lined up with their drivers' },
  },
  {
    id: 'smart-classrooms',
    title: 'Smart classrooms',
    moment: 'Lessons come alive on the smart board.',
    text: 'Teachers use simulations, videos and presentations to explain science, maths and history.',
    points: [
      'Interactive smart boards with digital lessons',
      'Spacious, airy rooms with natural light and comfortable seating',
      'Updates for parents through the NIIT Quick College ERP',
    ],
    photo: { src: smartClassroom, alt: 'A teacher explaining algebra terms on an interactive smart board' },
  },
  {
    id: 'science-lab',
    title: 'Science labs',
    moment: 'Then they try it for themselves.',
    text: 'Physics, Chemistry and Biology each have their own lab, with workbenches, microscopes and fume hoods.',
    points: [
      'Full-time certified lab demonstrators',
      'Precision measuring apparatus and digital balances',
      'Strict emergency safety rules',
    ],
    photo: { src: scienceLab, alt: 'Senior students measuring liquids together at a chemistry lab bench' },
  },
  {
    id: 'computer-lab',
    title: 'Computer lab',
    moment: 'Ideas turn into code, robots and media.',
    text: 'The lab is air-conditioned, with fast networked computers and up-to-date software.',
    points: ['Coding and the basics of AI', 'Multimedia skills', 'Robotics and STEM project kits for middle and high school'],
  },
  {
    id: 'library',
    title: 'Library',
    moment: 'Time to slow down with a good book.',
    text: 'More than 8,500 titles: world literature, encyclopedias, science journals, biographies and magazines.',
    points: [
      'Silent reading hall with study desks',
      'Guides for CBSE Boards, JEE, NEET, NDA, NTSE and Olympiads',
      '“Drop Everything And Read” (DEAR) programme',
    ],
    photo: { src: library, alt: 'Students reading at a long table in front of library shelves labelled Class IX to XII' },
  },
  {
    id: 'sports',
    title: 'Sports & athletics',
    moment: 'Out to the field to run, play and breathe.',
    text: 'Cricket, football, basketball, volleyball, badminton, table tennis, karate, yoga and track athletics.',
    points: [
      'Daily coaching by qualified coaches (M.P.Ed)',
      'Inter-house leagues and training for CBSE cluster championships',
      'Yoga and meditation pavilion',
    ],
    photo: { src: sports, alt: 'A student in mid-throw on the school ground while classmates watch' },
  },
  {
    id: 'house-system',
    title: 'House system',
    moment: 'Everyone has a team to cheer for.',
    text: 'Every student belongs to a house, such as Sparklers, Masters or Block Buster.',
    points: ['Inter-house sports and cultural competitions', 'Leadership roles for students in each house'],
    photo: { src: houseTeams, alt: 'Students seated in their house teams behind Sparklers, Masters and Block Buster house banners' },
  },
];

export const amenities = [
  { title: 'CCTV surveillance', text: 'More than 120 HD cameras watch corridors, gates, play areas and common spaces around the clock.' },
  { title: 'RO drinking water', text: 'Multi-stage RO drinking water stations with UV sterilisation on every floor.' },
  { title: 'Power backup', text: 'Diesel generators keep smart boards, fans and computer labs running without interruption.' },
  { title: 'Health clinic', text: 'A first-aid room with a trained healthcare attendant, and tie-ups with leading hospitals in Korba.' },
  { title: 'Auditorium', text: 'An acoustically treated hall for debates, music, drama and award ceremonies.' },
  { title: 'Green campus', text: 'Landscaped grounds, rainwater harvesting pits and herbal gardens.' },
];
