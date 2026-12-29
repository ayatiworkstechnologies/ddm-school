'use client';

import { Children, useEffect, useRef, useState } from 'react';
import ArrowButton from '@/components/ui/ArrowButton';
import Container from '@/components/ui/Container';
import Icon from '@/components/ui/Icon';

const slideTime = 4000;

/** Distance from the start of one slide to the next. */
function slideStep({ children }: HTMLElement) {
  const [first, second] = children as unknown as Iterable<HTMLElement>;
  return first && second ? second.offsetLeft - first.offsetLeft : 0;
}

type Props = {
  label: string;
  children: React.ReactNode;
  /** Classes for a grid shown from tablets up. With this set, only phones get the slider. */
  grid?: string;
  /** Entrance animation, see ScrollReveal. */
  reveal?: 'slide' | 'photos' | 'cards';
};

/**
 * Row that moves by itself, and by touch, trackpad, keyboard or the arrow buttons. Children are <li> slides.
 * It waits until it is on screen, and while the visitor points at a slide, uses the keyboard in it, or has a pop-up or menu open.
 */
export default function Carousel({ label, children, grid, reveal = grid ? 'photos' : 'slide' }: Props) {
  const list = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const lastMoved = useRef(0);
  const drag = useRef<{ active: boolean; startX: number; startScroll: number }>({
    active: false,
    startX: 0,
    startScroll: 0,
  });

  function update() {
    const el = list.current;
    if (!el) return;
    lastMoved.current = Date.now();
    setAtStart(el.scrollLeft < 8);
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    setAtEnd(end);
    setCurrent(end ? el.children.length - 1 : Math.round(el.scrollLeft / (slideStep(el) || 1)));
  }

  useEffect(() => {
    const el = list.current;
    update();
    window.addEventListener('resize', update);
    const observer = el ? new ResizeObserver(update) : null;
    if (el && observer) observer.observe(el);
    return () => {
      window.removeEventListener('resize', update);
      observer?.disconnect();
    };
  }, []);

  // Lets the stylesheet bring the current slide forward on phones
  useEffect(() => {
    [...(list.current?.children ?? [])].forEach((slide, index) => slide.toggleAttribute('data-active', index === current));
  }, [current]);

  // Visitors who ask for less motion start with it paused
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    lastMoved.current = Date.now();
    const timer = setInterval(() => {
      const el = list.current;
      if (!el) return;
      const { top, bottom } = el.getBoundingClientRect();
      if (bottom < 0 || top > window.innerHeight * 0.75) {
        // Off screen: start the wait afresh, so visitors see the first slide when they arrive
        lastMoved.current = Date.now();
        return;
      }
      if (Date.now() - lastMoved.current < slideTime) return;
      const pointing = window.matchMedia('(hover: hover)').matches && el.matches(':hover');
      const keyboard = el.matches(':focus-visible') || el.querySelector(':focus-visible');
      if (drag.current.active || pointing || keyboard || document.hidden || document.querySelector('dialog[open]')) return;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) el.scrollTo({ left: 0, behavior: 'smooth' });
      else move(1);
    }, 500);
    return () => clearInterval(timer);
  }, [playing]);

  function move(direction: 1 | -1) {
    const el = list.current;
    if (!el) return;
    const step = slideStep(el);
    if (!step) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const currentIndex = Math.round(el.scrollLeft / step);
    const target = Math.min(maxScroll, Math.max(0, (currentIndex + direction) * step));
    el.scrollTo({ left: target, behavior: calm ? 'auto' : 'smooth' });
  }

  function onPointerDown(event: React.PointerEvent<HTMLUListElement>) {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    if ((event.target as HTMLElement).closest('a, button')) return;
    const el = list.current;
    if (!el || el.scrollWidth <= el.clientWidth + 1) return;
    drag.current = { active: true, startX: event.clientX, startScroll: el.scrollLeft };
    el.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: React.PointerEvent<HTMLUListElement>) {
    if (!drag.current.active) return;
    const el = list.current;
    if (!el) return;
    el.scrollLeft = drag.current.startScroll - (event.clientX - drag.current.startX);
  }

  function onPointerUp(event: React.PointerEvent<HTMLUListElement>) {
    if (!drag.current.active) return;
    drag.current.active = false;
    const el = list.current;
    if (el?.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
    update();
  }

  return (
    <section aria-label={label}>
      {/* From laptops up the row stays inside the page margins; on smaller screens it runs to the edge */}
      <div className={grid ? 'sm:page-gutter' : 'lg:page-gutter'}>
        <Container>
          <ul
            ref={list}
            data-reveal={reveal}
            tabIndex={atStart && atEnd ? undefined : 0}
            onScroll={update}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className={`carousel-track [scrollbar-width:none] ${
              grid
                ? `max-sm:page-gutter max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:gap-4 max-sm:overflow-x-auto ${grid}`
                : 'flex max-lg:page-gutter cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto select-none active:cursor-grabbing'
            }`}
          >
            {children}
          </ul>
        </Container>
      </div>
      <div data-keep-clear className={`page-gutter mt-4 ${grid ? 'sm:hidden' : ''}`}>
        <Container className="flex items-center justify-end gap-2">
          {grid && (
            <div aria-hidden="true" className="mr-auto flex gap-1.5">
              {Children.map(children, (_, index) => (
                <span
                  className={`h-1 transition-all duration-300 ${index === current ? 'w-7 bg-accent' : 'w-3.5 bg-brand/25'}`}
                />
              ))}
            </div>
          )}
          <button
            type="button"
            aria-label={playing ? 'Pause automatic scrolling' : 'Start automatic scrolling'}
            onClick={() => setPlaying(!playing)}
            className="grid size-12 cursor-pointer place-items-center border border-brand bg-white text-brand hover:bg-gold"
          >
            <Icon name={playing ? 'pause' : 'play'} />
          </button>
          <ArrowButton
            direction="left"
            label="Previous"
            onClick={() => move(-1)}
            disabled={atStart}
            className="border border-brand"
          />
          <ArrowButton
            direction="right"
            label="Next"
            onClick={() => move(1)}
            disabled={atEnd}
            className="border border-brand"
          />
        </Container>
      </div>
    </section>
  );
}
