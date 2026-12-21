import { admissionSteps } from '@/data/admissions';

/** How far the door stands open at each step: shut, ajar, wide open */
const angles = [0, -38, -68];

/** A school door with a lit room behind it */
function Door({ step }: { step: number }) {
  return (
    <div aria-hidden="true" className="h-52 w-36 border-x-8 border-t-8 border-brand bg-gold perspective-[38rem]">
      <div
        className="door-leaf relative h-full origin-left bg-accent"
        style={{ '--i': step, transform: `rotateY(${angles[step]}deg)` } as React.CSSProperties}
      >
        <span className="absolute inset-x-4 top-4 h-16 border-2 border-white/40 bg-shirt/90" />
        <span className="absolute inset-x-4 bottom-4 h-16 border-2 border-white/40" />
        <span className="absolute top-1/2 right-3 size-3 rounded-full bg-gold" />
      </div>
    </div>
  );
}

export default function AdmissionSteps() {
  return (
    <ol data-reveal="cards" className="doors mt-12 grid gap-12 md:grid-cols-3 md:gap-8 lg:gap-14">
      {admissionSteps.map(({ title, text, points }, index) => (
        <li key={title}>
          <div className="border-b-4 border-brand"><Door step={index} /></div>
          <h3 className="display mt-6 text-4xl text-balance text-brand"><span className="sr-only">Step {index + 1}. </span>{title}</h3>
          <p className="mt-3 text-lg leading-relaxed text-slate-800">{text}</p>
          <ul className="mt-3 space-y-2">
            {points.map((point) => (
              <li key={point} className="flex gap-3 text-lg leading-snug text-brand before:mt-2 before:size-2 before:shrink-0 before:bg-accent">
                {point}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
