/** Splits a heading into words, so each can rise into view in turn (data-reveal="words", see globals.css). */
export function Words({ text }: { text: string }) {
  return text.split(' ').map((word, index) => (
    <span key={index}>
      {index > 0 && ' '}
      <span className="word">
        <span style={{ '--w': index } as React.CSSProperties}>{word}</span>
      </span>
    </span>
  ));
}

export default function SectionHeading({ children, className = '' }: { children: string; className?: string }) {
  return (
    <h2 data-reveal="words" className={`display text-balance text-[clamp(3rem,2.4rem+2.6vw,4.5rem)] lg:max-xl:text-6xl ${className}`}>
      <Words text={children} />
    </h2>
  );
}
