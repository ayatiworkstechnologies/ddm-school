import type { Metadata } from 'next';
import PageHero from '@/components/shared/PageHero';
import PageSection from '@/components/shared/PageSection';
import CtaBand from '@/components/shared/CtaBand';
import Icon from '@/components/ui/Icon';
import { stages, streams } from '@/data/curriculum';

export const metadata: Metadata = { title: 'Curriculum Overview' };

export default function CurriculumOverviewPage() {
  return (
    <>
      <PageHero
        title="Curriculum Overview"
        intro="Structured learning pathways aligned with CBSE New Delhi, designed to nurture analytical thinking, scientific curiosity and ethical leadership."
        parent={{ label: 'Academics', href: '/academics' }}
      />

      <PageSection title="Five stages, one pathway">
        <p className="max-w-2xl text-lg text-slate-700">
          From the first day of Nursery to the Class XII Board examinations, each stage builds on the one before it.
        </p>

        <ol className="mt-10">
          {stages.map((stage, index) => {
            const last = index === stages.length - 1;
            return (
              <li
                key={stage.name}
                className="relative grid grid-cols-[3rem_1fr] gap-x-5 pb-12 md:grid-cols-[3.5rem_15rem_1fr] md:gap-x-8 lg:grid-cols-[3.5rem_19rem_1fr]"
              >
                {/* The line joining one stage to the next */}
                {!last && <span aria-hidden="true" className="absolute top-14 bottom-2 left-6 w-px bg-brand/20 md:left-7" />}

                <span className="display grid size-12 place-items-center bg-brand pt-1 text-2xl text-gold md:size-14 md:text-3xl">
                  {index + 1}
                </span>

                <p className="display self-center text-3xl leading-none text-brand md:self-start md:pt-2 md:text-4xl lg:text-5xl">
                  {stage.classes}
                </p>

                <div className="col-start-2 mt-4 md:col-start-3 md:mt-0 md:pt-2">
                  <h3 className="text-xl font-semibold text-brand">{stage.name}</h3>
                  <p className="mt-2 max-w-2xl text-slate-700">{stage.summary}</p>
                  <p className="mt-4 flex items-start gap-2 font-medium text-brand">
                    <Icon name="check" className="mt-0.5 size-5 shrink-0 text-accent" />
                    {stage.focus}
                  </p>

                  {last && (
                    <div className="mt-8 grid gap-4 xl:grid-cols-2">
                      {streams.map((stream, i) => (
                        <section
                          key={stream.name}
                          aria-label={`${stream.name} stream`}
                          className={`p-6 sm:p-8 ${i === 0 ? 'bg-brand text-white' : 'bg-shirt text-brand'}`}
                        >
                          <h4 className="display text-3xl sm:text-4xl">
                            <span className={i === 0 ? 'text-gold' : 'text-brand'}>{stream.name}</span>
                          </h4>
                          <p className={`mt-1 text-sm ${i === 0 ? 'text-shirt' : 'text-slate-600'}`}>{stream.note}</p>
                          <ul className="mt-5 flex flex-wrap gap-2">
                            {stream.subjects.map((subject) => (
                              <li
                                key={subject}
                                className={`border px-3 py-1.5 text-sm ${i === 0 ? 'border-white/25' : 'border-brand/20 bg-white'}`}
                              >
                                {subject}
                              </li>
                            ))}
                          </ul>
                        </section>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </PageSection>

      <CtaBand
        title="Choosing a class for your child?"
        text="Our admissions team can walk you through each stage and help you find the right starting point."
      />
    </>
  );
}
