'use client';

import { useState } from 'react';
import Icon from '@/components/ui/Icon';
import { classOptions } from '@/data/home';
import { site } from '@/lib/site';

const field =
  'mt-2 block w-full border border-white/50 bg-white/10 px-4 text-base text-white outline-none transition-colors placeholder:text-white/60 hover:border-white focus:border-gold focus:bg-white/15 focus:ring-1 focus:ring-gold';
const line = `${field} h-13`;

/**
 * No backend yet: opens the visitor's email app with the inquiry filled in.
 * `general` also takes questions that aren't about admission: the class becomes optional and the message required.
 */
export default function InquiryForm({ general = false }: { general?: boolean }) {
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [
      `Name: ${data.get('name')}`,
      `Mobile: ${data.get('mobile')}`,
      `Email: ${data.get('email') || 'Not given'}`,
      `Class: ${data.get('class') || 'General query'}`,
      '',
      String(data.get('message') ?? ''),
    ].join('\r\n');
    const subject = data.get('class') ? `Admission inquiry: ${data.get('class')}` : 'General inquiry';
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <label>
        Student / parent name *
        <input name="name" required autoComplete="name" placeholder="Full name" className={line} />
      </label>
      <label>
        Mobile number *
        <input name="mobile" type="tel" required autoComplete="tel" inputMode="numeric" pattern="(\+91)? ?[0-9]{5} ?[0-9]{5}" title="10-digit mobile number" placeholder="10-digit mobile number" className={line} />
      </label>
      <label>
        Email address
        <input name="email" type="email" autoComplete="email" placeholder="email@example.com" className={line} />
      </label>
      <label>
        {general ? 'Class seeking admission' : 'Class seeking admission *'}
        <span className="relative block">
          <select name="class" required={!general} defaultValue="" className={`${line} cursor-pointer appearance-none pr-12 [&>option]:bg-white [&>option]:text-brand`}>
            <option value="" disabled={!general}>{general ? '-- General query / not applicable --' : '-- Select class --'}</option>
            {classOptions.map((option) => <option key={option}>{option}</option>)}
          </select>
          <Icon name="chevron" className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-gold" />
        </span>
      </label>
      <label className="sm:col-span-2">
        {general ? 'Your query / message *' : 'Your query / message'}
        <textarea name="message" rows={4} required={general} placeholder="Tell us about the student or ask any questions..." className={`${field} resize-y py-3`} />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary">Submit inquiry</button>
        <p role="status" className="mt-3 text-shirt">
          {opened
            ? `Press send in your email app to finish. If it did not open, write to ${site.email}.`
            : 'This opens your email app with the details filled in.'}
        </p>
      </div>
    </form>
  );
}
