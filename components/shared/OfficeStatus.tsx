'use client';

import { useEffect, useState } from 'react';
import { officeHours } from '@/data/contact';

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const time = (minutes: number) =>
  `${((Math.floor(minutes / 60) + 11) % 12) + 1}:${String(minutes % 60).padStart(2, '0')} ${minutes < 720 ? 'AM' : 'PM'}`;

/** "Open now, until 2:30 PM" or when it opens next, in India time. Shown only in the browser, where the time is known. */
function status(now: Date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
      .formatToParts(now)
      .map(({ type, value }) => [type, value]),
  );
  const day = days.indexOf(parts.weekday);
  const minutes = Number(parts.hour) * 60 + Number(parts.minute);
  const { open, close } = officeHours;
  const isOpenDay = (d: number) => officeHours.days.includes(d % 7);

  if (isOpenDay(day) && minutes >= open && minutes < close) return { open: true, text: `Office open now, until ${time(close)}` };
  if (isOpenDay(day) && minutes < open) return { open: false, text: `Office closed now. Opens today at ${time(open)}` };
  const next = [1, 2, 3, 4, 5, 6, 7].find((step) => isOpenDay(day + step)) ?? 1;
  const when = next === 1 ? 'tomorrow' : days[(day + next) % 7];
  return { open: false, text: `Office closed now. Opens ${when} at ${time(open)}` };
}

export default function OfficeStatus({ className = '' }: { className?: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);

  if (!now) return null;
  const { open, text } = status(now);
  return (
    <p className={`flex items-center gap-2.5 ${className}`}>
      <span aria-hidden="true" className={`size-2.5 rounded-full ${open ? 'bg-green-400' : 'bg-gold'}`} />
      {text}
    </p>
  );
}
