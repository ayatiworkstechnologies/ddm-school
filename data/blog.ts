import type { BlogPost } from '@/types';
import assembly from '@/public/images/blog/yoga-mindfulness.webp';
import libraryStudy from '@/public/images/blog/board-exam-banner.webp';
import classroom from '@/public/images/blog/board-exam-preparation.webp';
import smartClassroom from '@/public/images/blog/smart-classroom.webp';
import transport from '@/public/images/blog/transport.webp';
import houseTeams from '@/public/images/blog/house-teams.webp';
import library from '@/public/images/blog/reading-habits.webp';
import schoolBuilding from '@/public/images/blog/school-building.webp';
import scienceLab from '@/public/images/blog/science-lab.webp';
import sports from '@/public/images/blog/sports-physical-education.webp';

/**
 * SAMPLE ARTICLES: placeholder content for the blog design. General advice only, so nothing here
 * states a school fact that is not published elsewhere on the site. Replace with approved articles.
 * Body text: each string is a paragraph; a string starting with "## " is a subheading.
 */
export const categories = ['Academics', 'Parenting', 'Wellbeing', 'Sports'] as const;

export const posts: BlogPost[] = [
  {
    slug: 'preparing-for-board-exams-without-stress',
    title: 'Preparing for Board exams without the stress',
    excerpt: 'A steady routine, regular revision and enough sleep do more for Board results than last-minute cramming.',
    category: 'Academics',
    date: '2026-12-10',
    image: classroom,
    alt: 'Students raising their hands in a classroom',
    banner: { src: libraryStudy, alt: 'Senior students studying at a long table in the school library' },
    featured: true,
    body: [
      'Board examinations are an important milestone, but they do not have to be a season of panic. Students who prepare steadily through the year usually walk into the exam hall calmer and better prepared than those who leave everything to the last few weeks.',
      '## Start with a timetable you can keep',
      'A good study plan is realistic. Break each subject into chapters, set aside time for revision every week, and leave room for rest. A plan that is too ambitious is quickly abandoned; a modest plan followed every day adds up.',
      '## Practise with past papers',
      'Solving previous years’ papers and sample papers under timed conditions helps students understand the paper pattern, manage time and spot weak areas early. Mock tests and pre-boards are a chance to learn, not a final verdict.',
      '## Look after the basics',
      'Sleep, regular meals, water and short breaks are not distractions from studying; they make studying work. A tired mind retains far less. A short walk or some stretching between sessions helps concentration.',
      '## How parents can help',
      'Parents help most by keeping the home calm, encouraging a routine and avoiding comparisons with other children. If your child seems anxious for a long time, talk to their class teacher or the school counsellor.',
    ],
  },
  {
    slug: 'importance-of-yoga-and-mindfulness-for-school-children',
    title: 'Importance of yoga and mindfulness for school children',
    excerpt: 'A few minutes of breathing and stillness each day can help children focus better and handle pressure calmly.',
    category: 'Wellbeing',
    date: '2026-12-03',
    image: assembly,
    alt: 'Students with folded hands and closed eyes at morning assembly',
    body: [
      'Children today juggle classes, homework, activities and screens. Yoga and mindfulness give them simple tools to slow down, notice how they feel and return to their work with a clearer mind.',
      '## Better focus in class',
      'Breathing exercises and short periods of quiet help children settle after a busy morning or an energetic break. Teachers often find that a calm start leads to a more attentive lesson.',
      '## Healthy bodies',
      'Yoga improves flexibility, balance and posture, which matters for children who spend long hours sitting at desks. It also suits children of every fitness level.',
      '## Practising at home',
      'Families can try a few minutes of deep breathing together before bed, or a simple stretching routine in the morning. The habit matters more than the length of the session.',
    ],
  },
  {
    slug: 'building-a-reading-habit-at-home',
    title: 'Building a reading habit at home',
    excerpt: 'Children who read for pleasure grow stronger in every subject. Here is how families can make reading part of everyday life.',
    category: 'Parenting',
    date: '2026-11-26',
    image: library,
    alt: 'Students reading at a long table in front of library shelves',
    body: [
      'Reading builds vocabulary, imagination and the ability to concentrate, and it supports learning in every subject, from science to social studies. The good news is that a reading habit is built at home as much as at school.',
      '## Let children choose',
      'Children read more when they read what interests them: stories, comics, books about animals, sport or space. The goal is enjoyment first; more challenging books follow naturally.',
      '## Make time for it',
      'Ten or fifteen minutes of reading every day, at the same time, becomes a routine. Many schools run “Drop Everything And Read” sessions for exactly this reason.',
      '## Read together',
      'Younger children love being read to, and older children enjoy talking about what they have read. Ask about the characters, what might happen next, or what they would have done differently.',
    ],
  },
  {
    slug: 'significance-of-sports-and-physical-education',
    title: 'Significance of sports and physical education in school',
    excerpt: 'Sport teaches teamwork, resilience and discipline, lessons that carry straight back into the classroom.',
    category: 'Sports',
    date: '2026-11-19',
    image: sports,
    alt: 'A student in mid-throw on the school ground while classmates watch',
    banner: { src: schoolBuilding, alt: 'The D.D.M Public School building' },
    body: [
      'Physical education is far more than a break from lessons. Regular exercise strengthens the body, improves mood and sleep, and helps children concentrate when they return to class.',
      '## Teamwork and leadership',
      'Team games teach children to communicate, trust one another and take responsibility. Captains learn to lead; every player learns that the team does better when everyone contributes.',
      '## Learning to win and lose',
      'Sport offers safe practice in handling both success and disappointment. Children who learn to shake hands after a loss and train harder next time are building resilience for life.',
      '## Encouraging an active family',
      'Parents can help by staying active themselves, cheering at matches and encouraging children to try different sports until they find one they love.',
    ],
  },
  {
    slug: 'why-hands-on-science-matters',
    title: 'Why hands-on science matters',
    excerpt: 'Experiments turn formulas into experiences. Lab work helps students understand, remember and question.',
    category: 'Academics',
    date: '2026-11-12',
    image: scienceLab,
    alt: 'Senior students measuring liquids together at a chemistry lab bench',
    body: [
      'Reading about a chemical reaction is one thing; watching it happen is another. Practical work in the laboratory helps students connect theory with the real world.',
      '## Learning by doing',
      'When students measure, observe and record results themselves, concepts stick. They also learn to work carefully, follow safety rules and work as a team.',
      '## Asking better questions',
      'Experiments do not always go to plan, and that is valuable. Working out why a result differs from what was expected is the heart of scientific thinking.',
    ],
  },
  {
    slug: 'screen-time-and-smart-learning',
    title: 'Screen time and smart learning: finding the balance',
    excerpt: 'Technology is a powerful learning tool. A few simple family rules keep it helpful rather than distracting.',
    category: 'Parenting',
    date: '2026-11-05',
    image: smartClassroom,
    alt: 'A teacher explaining algebra terms on an interactive smart board',
    banner: { src: library, alt: 'Students reading at a long table in front of library shelves' },
    body: [
      'Smart boards, educational videos and online practice can make difficult topics easier to understand. At the same time, too much unstructured screen time can affect sleep, attention and physical activity.',
      '## Set clear routines',
      'Agree on when and where devices are used, for example no screens at meals or in the hour before bed. Routines work better than repeated arguments.',
      '## Choose quality content',
      'Not all screen time is equal. Learning apps, documentaries and creative projects are very different from endless scrolling. Explore content together with younger children.',
      '## Stay safe online',
      'Talk to children about privacy, kindness online and what to do if something makes them uncomfortable. Keep devices in shared family spaces where possible.',
    ],
  },
  {
    slug: 'role-of-personality-development-in-shaping-young-minds',
    title: 'Role of personality development in shaping young minds',
    excerpt: 'Confidence, communication and empathy grow through everyday opportunities to speak, lead and work with others.',
    category: 'Wellbeing',
    date: '2026-10-29',
    image: houseTeams,
    alt: 'Students seated in their house teams behind house banners',
    banner: { src: assembly, alt: 'Students with folded hands and closed eyes at morning assembly' },
    body: [
      'Academic knowledge is only part of a good education. Children also need confidence, clear communication and the ability to work with others, qualities that grow with practice.',
      '## Opportunities to speak up',
      'Assemblies, debates, class presentations and house activities give children regular chances to express themselves in front of others.',
      '## Responsibility and empathy',
      'Roles such as class monitor or house captain teach responsibility. Group work teaches children to listen and to value different points of view.',
    ],
  },
  {
    slug: 'getting-ready-for-the-first-day-of-school',
    title: 'Getting ready for the first day of school',
    excerpt: 'A little preparation at home helps young children start school feeling safe, curious and excited.',
    category: 'Parenting',
    date: '2026-10-22',
    image: schoolBuilding,
    alt: 'The D.D.M Public School building',
    body: [
      'Starting school is a big step for a young child, and for parents too. Some preparation in the weeks before can make the change much smoother.',
      '## Talk about school positively',
      'Describe what happens at school: making friends, playing, singing and learning new things. Reading picture books about school can help children know what to expect.',
      '## Practise the routine',
      'In the week before school, move to school-day wake-up and bed times. Let your child practise opening their lunch box and water bottle on their own.',
      '## Keep goodbyes short',
      'A warm, confident goodbye helps children settle faster than a long, anxious one. Teachers are experienced in helping new children feel at home.',
    ],
  },
  {
    slug: 'school-bus-safety-tips-for-parents',
    title: 'School bus safety: tips for parents and children',
    excerpt: 'Simple habits at the bus stop and on board keep every journey to and from school safe.',
    category: 'Parenting',
    date: '2026-10-15',
    image: transport,
    alt: 'Yellow school buses lined up with their drivers',
    banner: { src: schoolBuilding, alt: 'The D.D.M Public School building' },
    body: [
      'Safe school travel is a shared responsibility between the school, drivers, attendants, parents and children themselves.',
      '## At the bus stop',
      'Arrive a few minutes early so children are not running for the bus. Teach them to wait well back from the road and to board only once the bus has stopped.',
      '## On the bus',
      'Children should stay seated, keep their heads and hands inside the window and follow the instructions of the driver and attendant.',
      '## Keep in touch',
      'Make sure the school has your current phone number and address, and inform the school in advance if someone else will collect your child.',
    ],
  },
];

export const postsByDate = [...posts].sort((a, b) => b.date.localeCompare(a.date));

/** Subheadings of an article, used as its contents list */
export const headings = (post: BlogPost) => post.body.filter((block) => block.startsWith('## ')).map((block) => block.slice(3));

/** Worked out from the text itself, at 200 words a minute */
export const readingMinutes = (post: BlogPost) => Math.max(1, Math.ceil(post.body.join(' ').split(/\s+/).length / 200));

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}
