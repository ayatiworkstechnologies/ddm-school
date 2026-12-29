import assembly from '@/public/images/home/spiritual-moral.webp';
import classroom from '@/public/images/home/hero-3.webp';
import library from '@/public/images/home/library.webp';
import building from '@/public/images/home/about-school.webp';
import scienceLab from '@/public/images/home/cognitive.webp';
import { galleryPhotoItems } from './galleryPhotos';
import { galleryVideoItems } from './galleryVideos';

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

/**
 * Gallery categories and event sub-albums, matching the folder tree under public/images/gallery/.
 * To add photos for an event: place them in public/images/gallery/<category>/<event>/, import them above,
 * and add entries to `galleryPhotos` below with the matching `category` and `event` slug.
 */
export const galleryCategories = [
  {
    slug: 'sports',
    name: 'Sports',
    note: 'Matches, races, tournaments and house spirit on the field.',
    events: [
      { slug: '19-sports-day', name: '19th Sports Day', note: 'Highlights from the 19th Annual Sports Day.' },
      { slug: 'girls-cricket-tournament', name: 'Girls Cricket Tournament', note: 'Teamwork and competitive spirit on the cricket pitch.' },
      { slug: 'khelo-india-2025', name: 'Khelo India 2025', note: 'Students participating in Khelo India 2025.' },
      { slug: 'sports', name: 'Sports', note: 'Everyday athletics, training and school ground moments.' },
    ],
  },
  {
    slug: 'arts-activities',
    name: 'Arts & Activities',
    note: 'Hands-on creativity, craft and student-led activities.',
    events: [
      { slug: 'crown-making', name: 'Crown Making', note: 'Creative crown-making activity by our students.' },
      { slug: 'fireless-cooking-2026', name: 'Fireless Cooking 2026', note: 'Young chefs preparing healthy dishes without fire.' },
    ],
  },
  {
    slug: 'campus-life',
    name: 'Campus Life',
    note: 'Everyday moments, outings and life around the school.',
    events: [
      { slug: 'ddm-raw-images', name: 'DDM Campus', note: 'Our campus, assemblies, houses and daily school life.' },
      { slug: 'picnic-to-satrenga', name: 'Picnic to Satrenga', note: 'A fun-filled school picnic trip to Satrenga.' },
      { slug: 'summer-camp-2026', name: 'Summer Camp 2026', note: 'Games, workshops and learning during Summer Camp 2026.' },
    ],
  },
  {
    slug: 'classroom-learning',
    name: 'Classroom Learning',
    note: 'Where questions are asked, tested and answered.',
    events: [
      { slug: 'computer-lab', name: 'Computer Lab', note: 'Practical digital learning in the computer lab.' },
      { slug: 'extempore', name: 'Extempore', note: 'Confidence and quick thinking on the speaking stage.' },
      { slug: 'hindi-handwriting-competition', name: 'Hindi Handwriting Competition', note: 'Careful, expressive Hindi penmanship by students.' },
      { slug: 'spell-bee', name: 'Spell Bee', note: 'Vocabulary and spelling skills put to the test.' },
    ],
  },
  {
    slug: 'special-events-achievements',
    name: 'Special Events & Achievements',
    note: 'Milestones, ceremonies and proud school moments.',
    events: [
      { slug: 'graduation-day-2026', name: 'Graduation Day 2026', note: 'Celebrating our young graduates in 2026.' },
      { slug: 'investiture', name: 'Investiture', note: 'Student leaders receive their badges and take their oath.' },
    ],
  },
  {
    slug: 'celebrations',
    name: 'Celebrations',
    note: 'Festivals and national days we celebrate together at school.',
    events: [
      { slug: 'childrens-day-25-26', name: "Children's Day 25–26", note: "Joyful performances and activities on Children's Day." },
      { slug: 'deepawali-activity', name: 'Deepawali Activity', note: 'Festive crafts and celebrations for Deepawali.' },
      { slug: 'janmashtami', name: 'Janmashtami', note: 'Traditional celebrations marking Janmashtami.' },
      { slug: 'navratri', name: 'Navratri', note: 'Music, dance and colour during Navratri.' },
      { slug: 'republic-day', name: 'Republic Day', note: 'Flag hoisting and patriotic celebrations on Republic Day.' },
    ],
  },
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];
export type GalleryCategorySlug = GalleryCategory['slug'];
export type GalleryEventSlug = GalleryCategory['events'][number]['slug'];

export type GalleryPhoto = {
  /** Public URL path under /images/gallery/... */
  src: string;
  width: number;
  height: number;
  category: GalleryCategorySlug;
  /** Optional event folder slug; omit for general photos that belong to the category overall. */
  event?: GalleryEventSlug;
  /** Optional day subfolder slug (e.g. 'day-1', 'day-2'). */
  day?: string;
  title: string;
  /** Shown with the large photo */
  caption: string;
  alt: string;
};

/** Loaded from public/images/gallery/ (see data/galleryPhotos.ts). The pages arrange themselves. */
export const galleryPhotos: GalleryPhoto[] = galleryPhotoItems;

/** Video categories matching the folder tree under public/videos/. */
export const videoCategories = [
  { slug: 'campus-highlights', name: 'Campus Highlights' },
  { slug: 'cultural-moments', name: 'Cultural Moments' },
  { slug: 'learning-in-action', name: 'Learning in Action' },
  { slug: 'school-reels', name: 'Highlights' },
  { slug: 'sports-and-events', name: 'Sports & Events' },
] as const;

export type VideoCategorySlug = (typeof videoCategories)[number]['slug'];

export type GalleryVideo = {
  /** YouTube link (watch, share, shorts, live or embed) or a local file path like '/videos/campus-highlights/clip.mp4'. */
  url: string;
  title: string;
  category: VideoCategorySlug;
  orientation: 'landscape' | 'portrait';
  width?: number;
  height?: number;
  description: string;
  /** Optional poster image path (for local videos or custom YouTube thumbnails). */
  poster?: string;
  duration?: string;
};

/**
 * School videos shown in the Video gallery section on /gallery.
 * Loaded from public/videos/ (see data/galleryVideos.ts).
 */
export const galleryVideos: GalleryVideo[] = galleryVideoItems;
