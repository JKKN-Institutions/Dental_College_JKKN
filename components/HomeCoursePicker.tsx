'use client';

import Link from 'next/link';
import { GraduationCap } from 'lucide-react';
import ToothIcon from '@/components/ToothIcon';
import { HOME_COURSES } from '@/lib/home-courses';
import { sendGaEvent } from '@/lib/ga-event';

const ICONS = { tooth: ToothIcon, cap: GraduationCap };

// Course cards right under the homepage H1 (lib/home-courses.ts says why). White icon cards = the user's
// pick of 6 designs, 2026-12-26; the same card is on the www, Arts and Engineering homepages. Plain links,
// so they work without JavaScript; the tap is counted in GA4 as course_pick (no name, no phone).
export default function HomeCoursePicker() {
  return (
    <nav aria-label="Choose your course">
      <p className="mb-2.5 text-base font-semibold text-[#032816]">Which course are you looking for?</p>
      <ul className="grid grid-cols-2 gap-2.5 sm:max-w-md sm:gap-3">
        {HOME_COURSES.map(({ label, hint, href, icon }) => {
          const Icon = ICONS[icon];
          return (
            <li key={href} className="min-w-0">
              <Link
                href={href}
                onClick={() => sendGaEvent('course_pick', { program: label, button_text: label, event_label: 'home' })}
                className="group flex h-full flex-col gap-[7px] rounded-[14px] border border-[#d9e4dc] bg-white p-2.5 transition-colors hover:bg-[#0b6d41] active:bg-[#0b6d41] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b6d41] touch-manipulation sm:flex-row sm:items-center sm:gap-3 sm:p-3.5"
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
