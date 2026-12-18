import type { StaticImageData } from 'next/image';
import houseTeams from '@/public/images/house-teams.jpg';
import smartClassroom from '@/public/images/facilities/smart-classroom.jpg';
import transport from '@/public/images/facilities/transport.jpg';
import library from '@/public/images/library.jpg';
import scienceLab from '@/public/images/science-lab.jpg';
import sports from '@/public/images/sports.jpg';

/**
 * Campus facilities, adapted from ddmgroup.in/facilities. Photos marked "coming soon"
 * (and the low-resolution ones) are to be replaced with images the school supplies.
 */
export type Facility = {
  id: string;
  title: string;
  text: string;
  points: string[];
  photo?: { src: StaticImageData; alt: string };
};

export const facilityHighlights = ['CBSE affiliated campus', '100% CCTV monitored', 'GPS-enabled bus fleet', '24/7 power backup & RO water'];

export const facilities: Facility[] = [
  {
    id: 'smart-classrooms',
    title: 'Smart classrooms',
    text: 'Classrooms are equipped with interactive display panels, multimedia projectors and high-speed campus networking, so teachers can bring scientific, mathematical and historical concepts to life with simulations, presentations and audio-visual material.',
    points: [
      'Interactive smart boards with cloud-synced digital courseware',
      'Ergonomic seating designed for posture and comfort',
      'Spacious, naturally lit rooms with good cross-ventilation',
      'NIIT Quick College ERP for real-time parent–school updates',
    ],
    photo: { src: smartClassroom, alt: 'A teacher explaining algebra terms on an interactive smart board' },
  },
  {
    id: 'library',
    title: 'Library',
    text: 'The central library holds more than 8,500 titles: world literature, encyclopedias, guides for competitive exams (JEE, NEET, NDA, NTSE and Olympiads), science journals, biographies and national periodicals.',
    points: [
      'Silent reading hall with study carrels',
      'Digital catalogue and barcode issue and return',
      '“Drop Everything And Read” (DEAR) reading programme',
      'Reference section for CBSE Board and competitive exams',
    ],
    photo: { src: library, alt: 'Students reading at a long table in front of library shelves labelled Class IX to XII' },
  },
  {
    id: 'computer-lab',
    title: 'Computer lab',
    text: 'The air-conditioned computer lab has high-speed networked systems with up-to-date software, where students learn coding, AI fundamentals and multimedia skills.',
    points: [
      'Networked systems with the latest software',
      'Coding and AI fundamentals',
      'Robotics and hands-on STEM project kits for middle and high school',
    ],
  },
  {
    id: 'science-lab',
    title: 'Science labs',
    text: 'Science is learned through hands-on enquiry. Separate Physics, Chemistry and Biology labs have individual workbenches, precision measuring apparatus, digital balances, binocular microscopes and fume hoods that meet national safety standards.',
    points: [
      'Independent Physics, Chemistry and Biology labs',
      'Full-time certified lab demonstrators',
      'Strict emergency safety protocols',
    ],
    photo: { src: scienceLab, alt: 'Senior students measuring liquids together at a chemistry lab bench' },
  },
  {
    id: 'sports',
    title: 'Sports & athletics',
    text: 'Open fields and courts for cricket, football, basketball, volleyball, badminton, table tennis, karate and yoga. Daily coaching helps every student build team spirit, agility and stamina.',
    points: [
      'Qualified physical education coaches (M.P.Ed)',
      'Inter-house leagues and coaching for CBSE cluster championships',
      'Yoga and meditation pavilion for daily wellness',
      'Training in martial arts, self-defence and track athletics',
    ],
    photo: { src: sports, alt: 'A student in mid-throw on the school ground while classmates watch' },
  },
  {
    id: 'transport',
    title: 'Transport',
    text: 'A fleet of GPS-monitored school buses offers pick-up and drop across Korba, NTPC, Balco, Kusmunda, Darri and nearby areas. Student safety comes first on every route.',
    points: [
      'Verified, experienced drivers and female attendants on all routes',
      'Live GPS tracking with mobile notifications for parents',
      'Speed governors, first-aid kits and fire extinguishers on every bus',
      'Follows Supreme Court and CBSE school transport guidelines',
    ],
    photo: { src: transport, alt: 'Yellow D.D.M Public School buses lined up with their drivers' },
  },
  {
    id: 'house-system',
    title: 'House system',
    text: 'Every student belongs to a house, such as Sparklers, Masters or Block Buster. Houses compete in sports, cultural events and inter-house leagues through the year, teaching students to lead, share responsibility and cheer for one another.',
    points: ['Inter-house sports and cultural competitions', 'Leadership roles for students within each house'],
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
