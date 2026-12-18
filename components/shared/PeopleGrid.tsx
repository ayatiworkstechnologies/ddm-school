import Image from 'next/image';
import type { Person } from '@/data/faculty';

/** Photo cards for staff or management. A person without a photo gets a marked empty frame. */
export default function PeopleGrid({ people }: { people: Person[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {people.map(({ name, role, detail, photo }, index) => (
        <li key={`${name}-${role}-${index}`}>
          {photo ? (
            <Image
              src={photo}
              alt={name}
              placeholder="blur"
              sizes="(min-width: 1280px) 260px, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="aspect-square w-full object-cover object-top"
            />
          ) : (
            <PhotoToCome label={`Photo of the ${role}`} className="aspect-square" />
          )}
          <p className="mt-3 text-lg font-semibold leading-snug">{name}</p>
          <p className="text-slate-700">
            {role}
            {detail && <span className="text-slate-600"> · {detail}</span>}
          </p>
        </li>
      ))}
    </ul>
  );
}

/** Stands in for a photo the school has not sent yet. */
export function PhotoToCome({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`${label} (coming soon)`}
      className={`flex w-full items-center justify-center border border-dashed border-brand/40 bg-shirt p-4 text-center text-sm text-slate-600 ${className}`}
    >
      {label}
      <br />
      coming soon
    </div>
  );
}
