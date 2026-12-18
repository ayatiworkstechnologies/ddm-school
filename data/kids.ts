/** DDM Kids pre-school, adapted from ddmgroup.in/kidzee (renamed DDM Kids at the client's request). */
export const kidsIntro = [
  'The initial years of a child’s life are pivotal for brain development, cognitive agility, and social emotional intelligence. At D.D.M Kids, we provide an enriching environment that sparks wonder, fosters self-expression, and nurtures healthy emotional bonds.',
  'Our child-friendly campus features vibrant, air-circulated activity zones, educational toys, sensory games, and phonics-based storytelling sessions led by specially trained pre-primary mentors.',
];

export const kidsValues = ['Loving & caring nurture', 'Sensory & play learning', 'Child-safe environment', 'Joyful socialization'];

/** fromMonths and toMonths repeat `age` in months, for the date of birth finder. Keep them in step. */
export const ageGroups: { name: string; alias?: string; age: string; fromMonths: number; toMonths: number; text: string }[] = [
  {
    name: 'Playgroup / Nuvo',
    age: '1.5 – 2.5 years',
    fromMonths: 18,
    toMonths: 30,
    text: 'Gentle separation from parents, sensory exploration, tactile toys, and rhythm play.',
  },
  {
    name: 'Nursery',
    age: '2.5 – 3.5 years',
    fromMonths: 30,
    toMonths: 42,
    text: 'Phonics initiation, color recognition, fine motor skill enhancement, and creative art.',
  },
  {
    name: 'Junior KG',
    alias: 'LKG',
    age: '3.5 – 4.5 years',
    fromMonths: 42,
    toMonths: 54,
    text: 'Sentence formation, basic numerical concepts, science curiosity, and group activities.',
  },
  {
    name: 'Senior KG',
    alias: 'UKG',
    age: '4.5 – 5.5 years',
    fromMonths: 54,
    toMonths: 66,
    text: 'Complete readiness for formal primary school (Class 1) with fluent reading & numeracy.',
  },
];
