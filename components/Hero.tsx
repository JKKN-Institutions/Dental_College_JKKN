'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Trophy } from 'lucide-react';
import EnquiryButton from '@/components/lead/EnquiryButton';
import DentalEnquiryForm from '@/components/lead/DentalEnquiryForm';
import HomeCoursePicker from '@/components/HomeCoursePicker';

// Fix D2 of the 2026-10-12 homepage form audit: an action inside the first screen.
// Phones: the photo moves below the text, so heading + the call button sit in the first screen
// (renamed "Get a Call Back" -> "Call Counsellor" 2026-11-04: it is now a call gate, form then dialer)
// (mock-up: button at y=654 of an 812 px screen; before, the photo pushed it to y=879).
// md and up: the photo's column becomes the 3-box enquiry card (mock-up: button bottom y=680 of 768).
//
// Design 1 "Clean White" (user's pick of 3, 2026-12-28; design only, no text change). From md up the left
// column is display: contents, so its parts sit in the outer grid: the numbers and the batch table share
// one row under the form and nothing hangs in empty space. On phones the numbers and the table move under
// the buttons with `order`, which keeps "Call Counsellor" above the bottom bar. The HTML order is unchanged.

export default function Hero() {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('academic-programs');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  return (
    <section className="bg-white text-[#10231a] px-4 sm:px-6 pt-5 pb-10 md:py-12 lg:pt-16 lg:pb-14">
      <div className="max-w-7xl mx-auto">
        <div className="grid gap-7 md:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] md:grid-rows-[auto_auto_auto_auto_1fr_auto] md:items-start md:gap-x-10 md:gap-y-[22px] lg:gap-x-16 lg:gap-y-7">
          {/* Left Content */}
          <div className="flex flex-col gap-4 md:contents">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 self-start bg-[#e4f3ea] px-3.5 py-2 rounded-full md:col-start-1 md:row-start-1 md:justify-self-start">
              <Trophy className="w-[18px] h-[18px] flex-none text-[#0b6d41]" />
              <span className="text-[#032816] text-xs sm:text-sm font-semibold">NAAC Accredited (A) · NDC (formerly DCI) Approved</span>
            </div>

            {/* Main Heading — user's choice 2026-10-21: lead with the NIRF-filed outcome, keep "Tamil Nadu" */}
            <h1 className="text-[#032816] text-[clamp(24px,7vw,32px)] md:text-[34px] lg:text-[46px] font-semibold leading-[1.2] tracking-[-0.02em] text-pretty md:col-start-1 md:row-start-2">
              JKKN Dental College & Hospital, Tamil Nadu —{' '}
              <span className="text-[#0b6d41]">93 of 99 BDS graduates placed or in higher studies</span>
              <span className="block text-sm font-medium leading-[1.4] tracking-normal text-[#46564d] mt-2.5">2024-25 batch, from JKKN&apos;s NIRF 2026 filing</span>
            </h1>

            {/* Course buttons, 2026-12-26: straight under the H1 so BDS / MDS sit in the first phone screen */}
            <div className="md:col-start-1 md:row-start-3">
              <HomeCoursePicker />
            </div>

            {/* Description */}
            <p className="hero-description text-[#46564d] text-sm sm:text-base lg:text-lg leading-normal md:leading-relaxed text-pretty md:col-start-1 md:row-start-4">
              Established in 1987 at Komarapalayam, Namakkal, JKKN Dental College & Hospital is a NDC-approved, NAAC A Grade dental college in Tamil Nadu, teaching in a 200+ chair hospital that sees around 500 patients a day.
            </p>

            {/* Stats */}
            <div className="order-1 mt-2 grid grid-cols-3 divide-x divide-[#d9e4dc] rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] md:col-start-1 md:row-start-6 md:mt-0 md:self-stretch">
              <div className="flex flex-col justify-center px-2 py-[18px] text-center">
                <div className="text-[28px] lg:text-[42px] font-semibold leading-[1.1] tracking-[-0.018em] text-[#0b6d41]">500+</div>
                <div className="text-xs text-[#46564d] uppercase mt-1.5">Learners</div>
              </div>
              <div className="flex flex-col justify-center px-2 py-[18px] text-center">
                <div className="text-[28px] lg:text-[42px] font-semibold leading-[1.1] tracking-[-0.018em] text-[#0b6d41]">200+</div>
                <div className="text-xs text-[#46564d] uppercase mt-1.5">Dental Chairs</div>
              </div>
              <div className="flex flex-col justify-center px-2 py-[18px] text-center">
                <div className="text-[28px] lg:text-[42px] font-semibold leading-[1.1] tracking-[-0.018em] text-[#0b6d41]">500+</div>
                <div className="text-xs text-[#46564d] uppercase mt-1.5">Patients a Day</div>
              </div>
            </div>

            {/* Buttons — the call-back button is for phones; md and up has the card on the right */}
            <p className="md:hidden -mb-1.5 text-[#46564d] text-sm sm:text-base">
              Fill 3 details, then talk to our admission counsellor right away.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:col-start-1 md:row-start-5">
              {/* Call gate (user's choice 2026-11-04): form, then the dialer opens in the same tap. */}
              <EnquiryButton
                sourcePage="call-gate-home-hero"
                intent="call"
                fallbackHref="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=components-hero"
                fallbackLabel="Start Your Application →"
                className="md:hidden bg-[#ffde59] hover:bg-[#e6c64d] active:bg-[#e6c64d] text-[#032816] font-bold py-3 sm:py-3.5 px-6 sm:px-8 rounded-[10px] transition-colors duration-300 text-center text-sm sm:text-base min-h-[44px] flex items-center justify-center touch-manipulation"
              >
                Call Counsellor
              </EnquiryButton>
              <Link
                href="#academic-programs"
                onClick={scrollToSection}
                className="border-[1.5px] border-[#0b6d41] hover:bg-[#0b6d41] hover:text-white active:bg-[#085032] text-[#0b6d41] font-bold py-3 sm:py-3.5 px-6 sm:px-8 rounded-[10px] transition-colors duration-300 text-center text-sm sm:text-base min-h-[44px] flex items-center justify-center touch-manipulation"
              >
                Explore Programs
              </Link>
            </div>

            {/* BDS outcome by batch (user's choice 2026-11-13, perception audit): the H1 shows the
                2024-25 batch; this strip shows all three years from the same NIRF 2026 filing.
                Placed below the buttons so the phone call button stays in the first screen. */}
            <div className="order-1 mt-2 rounded-[14px] border border-[#d9e4dc] bg-white p-5 text-sm md:col-start-2 md:row-start-6 md:mt-0 md:self-stretch">
              <p className="font-semibold text-[#032816] mb-2">BDS graduates placed or in higher studies, by batch</p>
              <table className="w-full table-fixed text-left align-top text-[#46564d]">
                <thead>
                  <tr className="text-xs uppercase">
                    <th className="w-[4.625rem] sm:w-24 py-1 pr-3 font-semibold">Batch</th>
                    <th className="py-1 font-semibold">Placed + higher studies</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[#d9e4dc] align-top"><td className="py-1 pr-3 whitespace-nowrap">2022-23</td><td className="py-1">47 of 88 (9 placed, 38 higher studies)</td></tr>
                  <tr className="border-t border-[#d9e4dc] align-top"><td className="py-1 pr-3 whitespace-nowrap">2023-24</td><td className="py-1">62 of 97 (22 placed, 40 higher studies)</td></tr>
                  <tr className="border-t border-[#d9e4dc] align-top"><td className="py-1 pr-3 whitespace-nowrap font-semibold text-[#0b6d41]">2024-25</td><td className="py-1 font-semibold text-[#0b6d41]">93 of 99 (75 placed, 18 higher studies)</td></tr>
                </tbody>
              </table>
              <p className="mt-2 text-xs text-[#46564d]">
                Source: <a href="/pdf/NIRF-2026-Dental.pdf" className="underline hover:text-[#0b6d41]">JKKN&apos;s NIRF 2026 data submission (PDF)</a>
              </p>
            </div>
          </div>

          {/* Right: photo on phones (below the text), enquiry card from md up */}
          <div className="relative md:hidden">
            <div className="rounded-[14px] overflow-hidden bg-gray-100 aspect-[4/3]">
              <Image
                src="/images/JKKN-Dental-Clinical-Training.webp"
                alt="JKKN Dental College clinical training with dental chairs and faculty treating patients"
                width={1920}
                height={1440}
                className="w-full h-full object-cover"
                sizes="100vw"
                quality={85}
              />
            </div>
          </div>
          {/* White card, mockup #7 (user's pick 2026-10-22): the form's own 3-step strip replaces the
              old sub-line, so the heading sits straight above it. */}
          <div className="hidden md:block md:col-start-2 md:row-start-1 md:row-span-5 md:self-start rounded-[20px] border border-[#d9e4dc] bg-white shadow-[0_20px_48px_-24px_rgba(3,40,22,0.28)] p-6 lg:p-7">
            <h2 className="mb-4 text-xl lg:text-2xl font-bold text-[#032816] leading-snug">Get BDS / MDS fee and admission details</h2>
            <DentalEnquiryForm sourcePage="home-hero" compact bare />
          </div>
        </div>

        {/* Recognized & Approved By Section */}
        <div className="mt-9 border-t border-[#d9e4dc] pt-6 md:flex md:items-center md:gap-10">
          <div className="text-center mb-6 md:mb-0">
            <h3 className="text-xs text-[#46564d] uppercase tracking-wider">Recognized & Approved By</h3>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-8 md:gap-10 lg:gap-12 opacity-70">
            <Image
              src="/images/Dental_Council_of_India_logo.webp"
              alt="National Dental Commission (formerly Dental Council of India)"
              width={120}
              height={64}
              className="h-10 xs:h-12 sm:h-14 md:h-16 w-auto grayscale hover:grayscale-0 transition-all duration-300"
              style={{ width: "auto" }}
              loading="lazy"
              sizes="(max-width: 768px) 64px, 80px"
            />
            <Image
              src="/images/NAAC_LOGO.webp"
              alt="NAAC Accreditation"
              width={120}
              height={64}
              className="h-10 xs:h-12 sm:h-14 md:h-16 w-auto grayscale hover:grayscale-0 transition-all duration-300"
              style={{ width: "auto" }}
              loading="lazy"
              sizes="(max-width: 768px) 64px, 80px"
            />
            <Image
              src="/images/Dr.M.G.R.Medical-University-logo.webp"
              alt="Tamil Nadu Dr. MGR Medical University"
              width={120}
              height={64}
              className="h-10 xs:h-12 sm:h-14 md:h-16 w-auto grayscale hover:grayscale-0 transition-all duration-300"
              style={{ width: "auto" }}
              loading="lazy"
              sizes="(max-width: 768px) 64px, 80px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
