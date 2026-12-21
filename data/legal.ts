import { admissionPolicies } from '@/data/admissions';

/**
 * Wording of the Privacy Policy and the Terms & Conditions. The school must approve any change.
 * The privacy text describes what the site does today. Update it before adding a form that saves
 * answers, visitor statistics, a portal login or online payment. Change `legalUpdated` with every edit.
 */
export const legalUpdated = '18 December 2026';

export type LegalSection = {
  id: string;
  /** Short name in the bar of links */
  label: string;
  title: string;
  text?: string;
  points?: string[];
  /** Paragraph after the points */
  note?: string;
  /** Pairs shown as a two-column list */
  rows?: { name: string; text: string }[];
  link?: { label: string; href: string };
};

export const privacySummary = [
  'This website does not save what you type into it.',
  'Our forms open your own email app. Nothing reaches us until you press send.',
  'We do not sell your details, and this website shows no advertising.',
];

export const privacySections: LegalSection[] = [
  {
    id: 'what-you-share',
    label: 'What you share',
    title: 'What happens to what you enter',
    rows: [
      {
        name: 'Inquiry form',
        text: 'Asks for a name and mobile number, and if you wish an email address, class and message. It opens your email app with these filled in, and you choose whether to send it.',
      },
      {
        name: 'Brochure request',
        text: 'Opens an email for you to add your name, mobile number and class of interest.',
      },
      {
        name: 'Alumni story',
        text: 'Opens an email where you can tell us your name, leaving year, work and memories, and attach a photo. We may publish what you send on the Student Alumni page.',
      },
      {
        name: 'DDM Kids class finder',
        text: 'Uses your child’s date of birth to suggest a class. This happens on your own device. The date is not sent to us or saved.',
      },
    ],
  },
  {
    id: 'how-we-use-it',
    label: 'How we use it',
    title: 'How we use your details',
    text: 'We use what you send us to:',
    points: [
      'answer your question, send you information or call you back',
      'guide you through admission, if that is what you asked about',
      'keep school records, if your child joins the school',
    ],
    note: 'Emails you send us arrive in the school’s Gmail inbox, so Google also handles them. Within the school, they are for the staff who need them to help you. We may share details with CBSE or a government authority when the law or school rules require it.',
  },
  {
    id: 'children',
    label: 'Children',
    title: 'Children’s information',
    points: [
      'If you are under 18, please ask a parent or guardian to write to us for you.',
      'Please do not email Aadhaar cards or birth certificates with an inquiry. Bring admission documents to the school office.',
      'This website shows some students’ names, photos and marks to celebrate their work. A parent can ask us to change or remove their child’s details at any time.',
    ],
  },
  {
    id: 'cookies-and-maps',
    label: 'Cookies & maps',
    title: 'Cookies, maps and other services',
    points: [
      'This website does not set cookies of its own or use visitor-tracking tools.',
      'The map on our Contact page comes from Google. When it loads, Google may receive details such as your IP address and may set its own cookies.',
      'The Student Portal and Staff Portal open the login page of the school’s ddmgroup.in website, which sets its own cookies.',
      'The company that hosts this website may keep basic technical records, such as IP addresses and visit times, to keep it running safely.',
    ],
    link: { label: 'Read Google’s privacy policy', href: 'https://policies.google.com/privacy' },
  },
  {
    id: 'your-choices',
    label: 'Your choices',
    title: 'Your choices',
    text: 'Write to the school office and you can ask us to:',
    points: [
      'tell you what details we hold about you or your child',
      'correct anything that is wrong',
      'delete details we no longer need, or stop contacting you',
      'take down a photo, name or quote from this website',
    ],
  },
  {
    id: 'keeping-details',
    label: 'Keeping details',
    title: 'How long we keep details',
    text: 'We keep an inquiry only as long as we need it to help you. If your child joins the school, we keep their records for as long as school and CBSE rules require. If this policy changes, we will update this page and the date at the top.',
  },
];

export const termsSummary = [
  'You are welcome to read, print and share our pages for personal use.',
  'An inquiry or a registration does not guarantee admission.',
  'Dates and fees can change. Please confirm with the school office.',
];

export const termsSections: LegalSection[] = [
  {
    id: 'using-the-website',
    label: 'Using the website',
    title: 'Using this website',
    text: 'By using this website you agree to these terms. Please use it fairly:',
    points: [
      'Give correct details when you write to us.',
      'Do not send messages that are false, abusive or meant as spam.',
      'Do not try to break into, copy in bulk or disturb the website.',
      'Do not pretend to be the school, its staff or another person.',
    ],
  },
  {
    id: 'information',
    label: 'Our information',
    title: 'Information on this website',
    text: 'We try to keep every page correct and up to date, but mistakes can happen, and the website may sometimes be unavailable. Exam dates, fees, timings and facilities can change. If a page differs from a notice issued by the school office, follow the school’s notice.',
    link: { label: 'See the mandatory public disclosure', href: '/mandatory-disclosure' },
  },
  {
    id: 'admissions-and-fees',
    label: 'Admissions & fees',
    title: 'Admissions and fees',
    points: [
      'Sending an inquiry or registering does not guarantee admission.',
      'After selection, submit the documents and deposit the admission fee within 5 working days.',
      ...admissionPolicies,
    ],
    link: { label: 'See how to apply', href: '/admissions' },
  },
  {
    id: 'photos-and-content',
    label: 'Photos & content',
    title: 'Photos, logo and writing',
    text: 'The school’s name, logo, photos and writing belong to the school or to the people who allowed us to use them.',
    points: [
      'You may print or share a page for personal, non-commercial use.',
      'Ask us in writing before using our logo, photos or text anywhere else.',
      'Do not copy, edit or repost photos of students or staff.',
      'If you send us a story or photo to publish, make sure it is yours to share. You can ask us to remove it later.',
    ],
  },
  {
    id: 'other-websites',
    label: 'Other websites',
    title: 'Links to other websites',
    text: 'Some links and services, such as Google Maps, belong to others. We do not control them, and their own terms and privacy policies apply.',
  },
  {
    id: 'changes-and-law',
    label: 'Changes & law',
    title: 'Changes and the law',
    text: 'We may update these terms. The date at the top shows the latest version. These terms follow the laws of India, and any dispute will be handled by the courts in Korba, Chhattisgarh.',
  },
];
