import type { Metadata } from 'next';
import Image from 'next/image';
import PageHero from '@/components/shared/PageHero';
import PageSection from '@/components/shared/PageSection';
import PeopleGrid, { PhotoToCome } from '@/components/shared/PeopleGrid';
import { management } from '@/data/faculty';
import { testimonials } from '@/data/home';
import assembly from '@/public/images/assembly.jpg';
import classroom from '@/public/images/classroom.jpg';
import building from '@/public/images/school-building.jpg';
import lab from '@/public/images/science-lab.jpg';
import sports from '@/public/images/sports.jpg';

export const metadata: Metadata = { title: 'About DDM School' };

const principles = [
  {
    title: 'Our vision',
    text: 'To help learners achieve intellectual distinction, emotional resilience and responsible global citizenship, ready to contribute to a changing world.',
  },
  {
    title: 'Our mission',
    text: 'To combine academic rigor with co-curricular opportunities, nurturing creativity, ethical integrity, scientific curiosity and leadership in a safe environment.',
  },
  {
    title: 'Our values',
    text: 'Integrity, inclusivity, excellence and compassion. We teach students to respect diversity, stand for truth and lead with empathy.',
  },
];

const pillars = [
  {
    title: 'CBSE curriculum',
    text: 'Continuous and comprehensive evaluation that puts real understanding ahead of learning by rote.',
    image: classroom,
    alt: 'A smiling DDM student in a navy sweater raises a hand in class',
  },
  {
    title: 'Digital classrooms and labs',
    text: 'Smart boards, interactive simulations, and computer and science labs for hands-on learning.',
    image: lab,
    alt: 'Senior students measuring liquids together at a chemistry lab bench',
  },
  {
    title: 'Sports and athletics',
    text: 'Grounds for cricket, football, basketball, yoga and athletics, with trained physical education coaches.',
    image: sports,
    alt: 'A student in mid-throw on the school ground while classmates watch',
  },
  {
    title: 'Safety and care',
    text: 'CCTV around the clock, fire-safety certified buildings, medical emergency response and a verified bus fleet.',
    image: assembly,
    alt: 'Students with folded hands and closed eyes at morning assembly',
  },
];

const parentWords = testimonials.filter(({ role }) => role.startsWith('Parent'));

export default function AboutDDMSchoolPage() {
  return (
    <>
      <PageHero title="About DDM School" />
      <PageSection title="Our story">
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-prose space-y-4 text-lg leading-relaxed">
            <p>
              D.D.M Public School was established in memory of Late Shri Dau Dayal Mohta, a philanthropist committed to
              education in Chhattisgarh.
            </p>
            <p>
              The school opened in 2001 under the guidance of its Founder Body. Their aim was to bring English-medium
              education of a high standard to the industrial city of Korba.
            </p>
            <p>
              Over the past two decades it has grown into a school for children from Nursery to Class XII, with academic
              labs, sports facilities and a dedicated faculty. It is affiliated with CBSE, New Delhi (affiliation number
              3330063).
            </p>
          </div>
          <Image
            src={building}
            alt="Front of the D.D.M Public School building in Korba, with a palm-lined driveway leading to the entrance"
            placeholder="blur"
            sizes="(min-width: 1024px) 700px, 100vw"
            className="w-full"
          />
        </div>
      </PageSection>
      <PageSection title="Our founder">
        <div className="grid items-start gap-8 md:grid-cols-[18rem_1fr] lg:gap-16">
          {/* Replace with the founder's photo when the school sends it */}
          <PhotoToCome label="Photo of Late Shri Dau Dayal Mohta" className="aspect-[4/5] max-w-72" />
          <div className="max-w-prose space-y-4 text-lg leading-relaxed">
            <p className="display text-4xl text-brand">Late Shri Dau Dayal Mohta</p>
            <p>
              The school was founded in loving memory of Late Shri Dau Dayal Mohta, a philanthropist committed to
              education in Chhattisgarh.
            </p>
            {/* Add a short biography when the school provides one */}
          </div>
        </div>
      </PageSection>
      <PageSection title="Vision, mission and values">
        <dl className="divide-y divide-brand/25 border-y border-brand/25">
          {principles.map(({ title, text }) => (
            <div key={title} className="grid gap-2 py-6 md:grid-cols-[16rem_1fr] md:py-8">
              <dt className="display text-4xl text-brand">{title}</dt>
              <dd className="max-w-prose text-lg leading-relaxed">{text}</dd>
            </div>
          ))}
        </dl>
      </PageSection>
      <PageSection title="Pillars of holistic schooling">
        <ul className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ title, text, image, alt }) => (
            <li key={title}>
              <Image
                src={image}
                alt={alt}
                placeholder="blur"
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="aspect-[4/3] w-full object-cover"
              />
              <h3 className="mt-4 text-xl font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate-700">{text}</p>
            </li>
          ))}
        </ul>
      </PageSection>
      <PageSection title="Management body">
        <PeopleGrid people={management} />
      </PageSection>
      <PageSection title="Principal’s message">
        <p className="text-slate-600">Sample content. Replace with approved school information.</p>
      </PageSection>
      <PageSection title="What parents say">
        <ul className="grid gap-4 md:grid-cols-2">
          {parentWords.map(({ quote, name, role }) => (
            <li key={name}>
              <figure className="flex h-full flex-col justify-between gap-8 bg-shirt p-6 md:p-8">
                <blockquote className="text-xl leading-relaxed">“{quote}”</blockquote>
                <figcaption>
                  <span className="display block text-3xl text-brand">{name}</span>
                  <span className="text-slate-700">{role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </PageSection>
    </>
  );
}
