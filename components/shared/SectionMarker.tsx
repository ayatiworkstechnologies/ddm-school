/** Lettered line that opens each home page section. */
export default function SectionMarker({ letter, label, light = false }: { letter: string; label: string; light?: boolean }) {
  return (
    <div data-reveal="line" className="mb-10 flex items-start gap-5">
      <span
        aria-hidden="true"
        className={`grid size-9 shrink-0 place-items-center rounded-full border ${light ? 'border-white/60' : 'border-brand/60'}`}
      >
        {letter}
      </span>
      <p className={`mt-4.5 grow border-t pt-2 text-sm ${light ? 'border-white/30' : 'border-brand/25'}`}>{label}</p>
    </div>
  );
}
