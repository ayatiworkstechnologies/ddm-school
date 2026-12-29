export default function SectionHeading({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <h2 data-reveal="title" className={`display text-balance text-[clamp(3rem,2.4rem+2.6vw,4.5rem)] lg:max-xl:text-6xl ${className}`}>{children}</h2>;
}
