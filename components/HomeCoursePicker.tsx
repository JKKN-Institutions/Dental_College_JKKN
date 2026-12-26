'use client';

import Link from 'next/link';
import { HOME_COURSES } from '@/lib/home-courses';
import { sendGaEvent } from '@/lib/ga-event';

// Course buttons right under the homepage H1 (lib/home-courses.ts says why). Plain links, so they work
// without JavaScript; the tap is counted in GA4 as course_pick (no name, no phone).
export default function HomeCoursePicker() {
  return (
    <nav aria-label="Choose your course">
      <p className="mb-2.5 text-sm sm:text-base font-semibold text-white">Which course are you looking for?</p>
      <ul className="grid grid-cols-2 gap-3 sm:max-w-md">
        {HOME_COURSES.map((course) => (
          <li key={course.href}>
            <Link
              href={course.href}
              onClick={() => sendGaEvent('course_pick', { program: course.label, button_text: course.label, event_label: 'home' })}
              className="flex min-h-[52px] flex-col items-center justify-center rounded-xl bg-white px-3 py-2 text-center text-[#0b6d41] shadow-md transition-colors hover:bg-[#ffde59] hover:text-[#032816] active:bg-[#ffde59] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffde59] touch-manipulation"
            >
              <span className="text-base sm:text-lg font-bold leading-tight">{course.label}</span>
              <span className="text-xs text-gray-600">{course.hint}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
