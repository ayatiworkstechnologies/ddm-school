import Icon from './Icon';

type Props = { direction: 'left' | 'right'; label: string; onClick: () => void; disabled?: boolean; className?: string };

export default function ArrowButton({ direction, label, onClick, disabled, className = '' }: Props) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={`grid size-12 cursor-pointer place-items-center bg-white text-brand hover:bg-gold disabled:cursor-default disabled:opacity-50 disabled:hover:bg-white ${className}`}
    >
      <Icon name={direction === 'left' ? 'arrowLeft' : 'arrowRight'} />
    </button>
  );
}
