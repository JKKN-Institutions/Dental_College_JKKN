'use client';

import { useState, useEffect, useRef } from 'react';
import { useOverForm } from '@/hooks/use-over-form';

export default function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const overForm = useOverForm(button, isVisible);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {isVisible && (
        <button
          ref={button}
          onClick={scrollToTop}
          className={`fixed bottom-24 right-4 md:right-1.5 lg:bottom-8 min-[1440px]:right-4 2xl:right-8 z-50 bg-[#0f8f56] hover:bg-[#0b6d41] text-white p-2 md:p-3 min-[1440px]:p-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110${overForm ? ' invisible opacity-0' : ''}`}
          aria-label="Scroll to top"
        >
          <svg
            className="w-5 h-5 min-[1440px]:w-6 min-[1440px]:h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
        </button>
      )}
    </>
  );
}
