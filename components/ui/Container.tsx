export default function Container({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl wide:max-w-none ${className}`}>{children}</div>;
}
