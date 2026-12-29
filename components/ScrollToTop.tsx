'use client';

import { useEffect, useRef, useState } from 'react';
import { useOverForm } from '@/hooks/use-over-form';

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const overForm = useOverForm(button, visible);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      ref={button}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className={`fixed bottom-24 right-4 md:right-1.5 lg:bottom-8 min-[1440px]:right-4 2xl:right-8 z-50 flex h-9 w-9 md:h-11 md:w-11 min-[1440px]:h-14 min-[1440px]:w-14 items-center justify-center rounded-full bg-[#0b6d41] text-white shadow-lg hover:bg-[#085032] transition-colors${overForm ? ' invisible opacity-0' : ''}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
}
