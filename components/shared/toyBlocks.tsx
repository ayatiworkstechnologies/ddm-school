/** The toy blocks of DDM Kids, one per pre-school year: shapes, letters, words, numbers. */
export const toyBlocks = [
  {
    tone: 'bg-accent text-white',
    face: (
      <svg viewBox="0 0 60 60" className="size-3/5" fill="currentColor">
        <circle cx="16" cy="16" r="12" />
        <path d="M45 3 58 28H32z" />
        <path d="M18 34h24v24H18z" />
      </svg>
    ),
  },
  { tone: 'bg-gold text-brand', face: 'Aa' },
  { tone: 'bg-[#93a3d1] text-brand', face: 'Cat' },
  { tone: 'bg-brand text-white', face: '123' },
];

/** Shared look of a block. Add a size and a text size. */
export const toyBlock = 'display grid shrink-0 place-items-center pt-1 normal-case outline-2 -outline-offset-6 outline-current/35';
