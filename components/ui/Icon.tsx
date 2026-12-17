const solid = { fill: 'currentColor', stroke: 'none' };

const paths = {
  mail: <path {...solid} d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5z" />,
  phone: <path {...solid} d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02z" />,
  map: <path {...solid} d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />,
  facebook: <path {...solid} d="M14 21v-8h3l.5-3.5H14V7.5C14 6.5 14.5 6 15.5 6H18V3h-3c-2.8 0-4.5 1.7-4.5 4.5v2H8V13h2.5v8z" />,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.2 6.8h.01" /></>,
  youtube: <path {...solid} fillRule="evenodd" d="M6 5h12a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4zm4 4v6l5-3z" />,
  twitter: <path {...solid} d="M23.95 4.57a10 10 0 0 1-2.82.77 4.96 4.96 0 0 0 2.16-2.72c-.95.55-2 .95-3.13 1.18a4.92 4.92 0 0 0-8.38 4.48C7.69 8.1 4.07 6.13 1.64 3.16a4.92 4.92 0 0 0 1.52 6.57 4.9 4.9 0 0 1-2.23-.61v.06a4.92 4.92 0 0 0 3.95 4.83 5 5 0 0 1-2.21.08 4.94 4.94 0 0 0 4.6 3.42A9.87 9.87 0 0 1 0 19.54a13.99 13.99 0 0 0 7.55 2.21c9.05 0 14-7.5 14-13.98 0-.21 0-.42-.02-.63a9.94 9.94 0 0 0 2.42-2.57z" />,
  graduation: <path {...solid} d="M5 13.18v4L12 21l7-3.82v-4L12 17zM12 3 1 9l11 6 9-4.91V17h2V9z" />,
  student: <path {...solid} d="M12 1 3 4.5 12 8l9-3.5zM7.5 7.7V10a4.5 4.5 0 0 0 9 0V7.7L12 9.5zM4 22c0-4 3.5-6 8-6s8 2 8 6z" />,
  menu: <path d="M3 6h18M8 12h13M5 18h16" />,
  calendar: <><path d="M4 6h16v14H4zM4 10.5h16M8 3v4M16 3v4" /><path d="m9 15.5 2 2 4-4" /></>,
  check: <path d="m4 12.5 5 5L20 6.5" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  arrowLeft: <path d="M20 12H4m6-6-6 6 6 6" />,
  arrowRight: <path d="M4 12h16m-6-6 6 6-6 6" />,
  arrowUp: <path d="M12 20V4m-6 6 6-6 6 6" />,
  arrowUpRight: <path d="M6 18 18 6M8 6h10v10" />,
  pause: <path {...solid} d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />,
  play: <path {...solid} d="M8 5v14l11-7z" />,
  chevron: <path d="m6 9 6 6 6-6" />,
};

export type IconName = keyof typeof paths;

export default function Icon({ name, className = 'size-5' }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}
