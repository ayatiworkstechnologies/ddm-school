import type { StaticImageData } from 'next/image';
import assembly from '@/public/images/assembly.jpg';
import classroom from '@/public/images/classroom.jpg';
import smartClassroom from '@/public/images/facilities/smart-classroom.jpg';
import transport from '@/public/images/facilities/transport.jpg';
import houseTeams from '@/public/images/house-teams.jpg';
import library from '@/public/images/library.jpg';
import visitGreeting from '@/public/images/official-visit-greeting.jpg';
import visitGroup from '@/public/images/official-visit-group.jpg';
import pledge from '@/public/images/pledge.jpg';
import building from '@/public/images/school-building.jpg';
import scienceLab from '@/public/images/science-lab.jpg';
import sports from '@/public/images/sports.jpg';

/**
 * School tour video. Paste its YouTube link here, or put the file in public/videos and write '/videos/<file>.mp4'.
 * While it is empty, the tour plays the photos in `tourStops` instead.
 * YouTube sets its own cookies: when a YouTube link is used, mention it in data/legal.ts beside Google Maps.
 */
export const virtualTourVideo = '';

/** The photo tour, in walking order */
export const tourStops = [
  { src: building, title: 'Welcome to DDM', text: 'Come in through the front gate.', alt: 'The D.D.M Public School building in Korba' },
  { src: assembly, title: 'Morning assembly', text: 'The day begins together.', alt: 'Students with folded hands and closed eyes at morning assembly' },
  { src: classroom, title: 'In class', text: 'Questions are welcome here.', alt: 'DDM students in class, one smiling with a hand raised to answer' },
  { src: scienceLab, title: 'Science lab', text: 'Students test ideas for themselves.', alt: 'Senior students measuring liquids together at a chemistry lab bench' },
  { src: library, title: 'Library', text: 'More than 8,500 titles to choose from.', alt: 'Students reading at a long table in the school library' },
];

/** Albums the school asked for, in order. Those still waiting for photos move to the end of the book. */
export const galleryAlbums = [
  { name: 'Investiture ceremony', note: 'Student leaders receive their badges and take their oath.' },
  { name: 'Sports day', note: 'Races, games and house teams cheering each other on.' },
  { name: 'Annual show', note: 'Music, dance and drama on the school stage.' },
  { name: 'Classrooms & labs', note: 'Where questions are asked, tested and answered.' },
  { name: 'Festival celebrations', note: 'The festivals we celebrate together at school.' },
  { name: 'Campus life', note: 'Everyday moments around the school.' },
  { name: 'Official visit', note: 'A day our students will always remember.' },
] as const;

export type GalleryPhoto = {
  src: StaticImageData;
  album: (typeof galleryAlbums)[number]['name'];
  title: string;
  /** Shown with the large photo */
  caption: string;
  alt: string;
};

/** To add a photo: put it in public/images, import it above and add it here. The pages arrange themselves. */
export const galleryPhotos: GalleryPhoto[] = [
  {
    src: visitGroup,
    album: 'Official visit',
    title: 'A photo to remember',
    caption: 'Our students in their navy blazers at an official visit.',
    alt: 'Four DDM students in navy blazers and two adults standing beside a seated dignitary, with Indian flags behind them',
  },
  {
    src: classroom,
    album: 'Classrooms & labs',
    title: 'Hands up!',
    caption: 'Everyone wants to answer first.',
    alt: 'DDM students in class, one smiling with a hand raised to answer',
  },
  {
    src: assembly,
    album: 'Campus life',
    title: 'Morning assembly',
    caption: 'The day begins with folded hands and a quiet moment.',
    alt: 'Students with folded hands and closed eyes at morning assembly',
  },
  {
    src: scienceLab,
    album: 'Classrooms & labs',
    title: 'In the chemistry lab',
    caption: 'Senior students measure, mix and watch what happens.',
    alt: 'Senior students measuring liquids together at a chemistry lab bench',
  },
  {
    src: houseTeams,
    album: 'Campus life',
    title: 'House teams',
    caption: 'Sparklers, Masters and Block Buster take their seats behind their banners.',
    alt: 'Students seated in their house teams behind Sparklers, Masters and Block Buster house banners',
  },
  {
    src: building,
    album: 'Campus life',
    title: 'Our school',
    caption: 'The front of the school, framed by green trees.',
    alt: 'The D.D.M Public School building in Korba',
  },
  {
    src: visitGreeting,
    album: 'Official visit',
    title: 'Meeting a special guest',
    caption: 'Our students are introduced at an official visit.',
    alt: 'DDM students being introduced to a seated dignitary',
  },
  {
    src: library,
    album: 'Classrooms & labs',
    title: 'Quiet in the library',
    caption: 'Seniors read together while a classmate looks for the next book.',
    alt: 'Students reading at a long table in front of library shelves labelled Class IX to XII',
  },
  {
    src: sports,
    album: 'Campus life',
    title: 'On the field',
    caption: 'One throw, and the whole class watching.',
    alt: 'A student in mid-throw on the school ground while classmates watch',
  },
  {
    src: pledge,
    album: 'Campus life',
    title: 'Taking the pledge',
    caption: 'An arm held out, under a wide blue sky.',
    alt: 'A DDM student in school uniform holds out an arm while taking a pledge',
  },
  {
    src: transport,
    album: 'Campus life',
    title: 'The yellow buses',
    caption: 'Our school buses, lined up with their drivers.',
    alt: 'Yellow D.D.M Public School buses lined up with their drivers',
  },
  {
    src: smartClassroom,
    album: 'Classrooms & labs',
    title: 'Maths on the smart board',
    caption: 'A lesson on variables, terms and coefficients.',
    alt: 'A teacher explaining algebra terms on an interactive smart board',
  },
];
