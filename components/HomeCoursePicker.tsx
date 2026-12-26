'use client';

import Link from 'next/link';
import { GraduationCap } from 'lucide-react';
import { HOME_COURSES } from '@/lib/home-courses';
import { sendGaEvent } from '@/lib/ga-event';

/** Lucide has no tooth, so this one is drawn on the same 24 px grid and stroke. */
function ToothIcon({ className }: { className?: string; 'aria-hidden'?: 'true' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 5.6C10.5 4 8.6 3.5 7 4.2 4.6 5.2 4 8 4.8 10.8c.5 1.8 1 2.6 1.3 4.6.3 2 .6 5.1 2.2 5.1 1.9 0 1.5-5.5 3.7-5.5s1.8 5.5 3.7 5.5c1.6 0 1.9-3.1 2.2-5.1.3-2 .8-2.8 1.3-4.6C20 8 19.4 5.2 17 4.2c-1.6-.7-3.5-.2-5 1.4z" />
    </svg>
  );
}

const ICONS = { tooth: ToothIcon, cap: GraduationCap };

// Course cards right under the homepage H1 (lib/home-courses.ts says why). White icon cards = the user's
// pick of 6 designs, 2026-12-26; the same card is on the www, Arts and Engineering homepages. Plain links,
// so they work without JavaScript; the tap is counted in GA4 as course_pick (no name, no phone).
export default function HomeCoursePicker() {
  return (
    <nav aria-label="Choose your course">
      <p className="mb-3 text-base font-semibold text-white">Which course are you looking for?</p>
      <ul className="grid grid-cols-2 gap-2.5 sm:max-w-md sm:gap-3">
        {HOME_COURSES.map(({ label, hint, href, icon }) => {
          const Icon = ICONS[icon];
          return (
            <li key={href} className="min-w-0">
              <Link
                href={href}
                onClick={() => sendGaEvent('course_pick', { program: label, button_text: label, event_label: 'home' })}
                className="group flex h-full flex-col gap-[7px] rounded-[14px] bg-white p-2.5 shadow-[0_1px_2px_rgba(3,40,22,0.08),0_6px_16px_rgba(3,40,22,0.07)] transition-colors hover:bg-[#0b6d41] active:bg-[#0b6d41] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffde59] touch-manipulation sm:flex-row sm:items-center sm:gap-3 sm:p-3.5"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-[#dff1e6] text-[#0b6d41] transition-colors group-hover:bg-[#ffde59] group-hover:text-[#032816] sm:h-11 sm:w-11">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[14px] font-bold leading-[1.2] text-[#032816] transition-colors group-hover:text-white group-active:text-white sm:text-base">{label}</span>
                  <span className="mt-0.5 block text-xs leading-[1.35] text-[#53625a] transition-colors group-hover:text-white group-active:text-white">{hint}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
