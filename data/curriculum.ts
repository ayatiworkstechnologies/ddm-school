/** Curriculum stages, worded as on ddmgroup.in/academics. */
export type Stage = {
  name: string;
  classes: string;
  summary: string;
  focus: string;
  link: { label: string; href: string };
};

export const stages: Stage[] = [
  {
    name: 'Pre-Primary',
    classes: 'Nursery – KG',
    summary:
      'Under the DDM Kids methodology, our foundation years focus on tactile sensory learning, linguistic phonics, music, fine motor control, and social adaptability.',
    focus: 'Play-way pedagogy & joyful discovery',
    link: { label: 'About DDM Kids', href: '/academics/ddm-kids-pre-school' },
  },
  {
    name: 'Primary School',
    classes: 'Classes I – V',
    summary:
      'Strengthening core literacy, numeracy, environmental studies, and computer basics. Introduction of activity-based science projects and sports.',
    focus: 'Conceptual understanding & smart classrooms',
    link: { label: 'See exam dates', href: '/academics/assessment-and-evaluation-calendar#primary' },
  },
  {
    name: 'Middle School',
    classes: 'Classes VI – VIII',
    summary:
      'Subject-specialized instruction with hands-on lab experiments in Physics, Chemistry, and Biology. Introduction of third language and personality development.',
    focus: 'Science labs & STEM foundation',
    link: { label: 'See exam dates', href: '/academics/assessment-and-evaluation-calendar#middle' },
  },
  {
    name: 'Secondary',
    classes: 'Classes IX – X',
    summary:
      'Comprehensive CBSE Board examination preparation. Regular mock testing, remedial coaching, and focused mentorship.',
    focus: 'CBSE AISSE examination & career guidance',
    link: { label: 'See exam dates', href: '/academics/assessment-and-evaluation-calendar#secondary' },
  },
  {
    name: 'Senior Secondary',
    classes: 'Classes XI – XII',
    summary:
      'Two premier academic streams offering comprehensive CBSE AISSCE Board preparation alongside foundation modules for competitive examinations.',
    focus: 'Foundation for JEE, NEET, CUET & CA Foundation',
    link: { label: 'See exam dates', href: '/academics/assessment-and-evaluation-calendar#secondary' },
  },
];

/** Every class in order. `stage` is its position in `stages`. */
export const classes = [
  ['Nursery', 'LKG', 'UKG'],
  ['I', 'II', 'III', 'IV', 'V'],
  ['VI', 'VII', 'VIII'],
  ['IX', 'X'],
  ['XI', 'XII'],
].flatMap((names, stage) => names.map((name) => ({ name, stage })));

/** Class XI–XII streams. Students take the core subjects and one of the two in `choice`. */
export const streams = [
  {
    name: 'Science',
    core: ['Physics', 'Chemistry'],
    choice: ['Mathematics', 'Biology'],
    also: 'English Core, Computer Science, Physical Education',
    exams: 'JEE (with Mathematics), NEET (with Biology), CUET',
  },
  {
    name: 'Commerce',
    core: ['Accountancy', 'Business Studies', 'Economics'],
    choice: ['Applied Maths', 'Informatics Practices'],
    also: 'English Core',
    exams: 'CA Foundation, CUET',
  },
];

/** One colour per stage for the class staircase, deepening as the child moves up. */
export const stageTones = ['bg-[#dbe4f5] text-brand', 'bg-[#bccae8] text-brand', 'bg-[#93a3d1] text-brand', 'bg-[#3d4788] text-white', 'bg-brand text-white'];
