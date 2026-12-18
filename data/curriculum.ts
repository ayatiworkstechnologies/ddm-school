/** Curriculum stages, worded as on ddmgroup.in/academics. */
export type Stage = {
  name: string;
  classes: string;
  summary: string;
  focus: string;
};

export const stages: Stage[] = [
  {
    name: 'Pre-Primary',
    classes: 'Nursery – KG',
    summary:
      'Under the DDM Kids methodology, our foundation years focus on tactile sensory learning, linguistic phonics, music, fine motor control, and social adaptability.',
    focus: 'Play-way pedagogy & joyful discovery',
  },
  {
    name: 'Primary School',
    classes: 'Classes I – V',
    summary:
      'Strengthening core literacy, numeracy, environmental studies, and computer basics. Introduction of activity-based science projects and sports.',
    focus: 'Conceptual understanding & smart classrooms',
  },
  {
    name: 'Middle School',
    classes: 'Classes VI – VIII',
    summary:
      'Subject-specialized instruction with hands-on lab experiments in Physics, Chemistry, and Biology. Introduction of third language and personality development.',
    focus: 'Science labs & STEM foundation',
  },
  {
    name: 'Secondary',
    classes: 'Classes IX – X',
    summary:
      'Comprehensive CBSE Board examination preparation. Regular mock testing, remedial coaching, and focused mentorship leading to 100% board success.',
    focus: 'CBSE AISSE examination & career guidance',
  },
  {
    name: 'Senior Secondary',
    classes: 'Classes XI – XII',
    summary:
      'Two premier academic streams offering comprehensive CBSE AISSCE Board preparation alongside foundation modules for competitive examinations.',
    focus: 'Foundation for JEE, NEET, CUET & CA Foundation',
  },
];

export const streams = [
  {
    name: 'Science',
    note: 'PCM / PCB',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'Computer Science', 'Physical Education', 'English Core'],
  },
  {
    name: 'Commerce',
    note: 'With Applied Maths or IP',
    subjects: ['Accountancy', 'Business Studies', 'Economics', 'Applied Mathematics / Informatics Practices', 'English Core'],
  },
];
