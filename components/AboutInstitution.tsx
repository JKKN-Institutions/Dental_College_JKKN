'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Check } from 'lucide-react';

export default function AboutInstitution() {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('academic-programs');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  return (
    <section className="px-4 sm:px-6 py-14 sm:py-[72px] lg:py-24 bg-[#f3f9f5]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-start">
          {/* Left - Text Content */}
          <div>
            <div>
              <h3 className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em] mb-3">About Our Institution</h3>
            </div>
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] mb-4 text-balance">
              A NDC-Approved Dental College in Tamil Nadu Since 1987
            </h2>
            <p className="text-[#0b6d41] text-sm sm:text-base md:text-lg font-semibold mb-4 sm:mb-6">
              Part of JKKN Institutions, founded in 1952
            </p>
            <p className="snippet-answer text-[#46564d] text-sm sm:text-base md:text-lg mb-4 sm:mb-6 leading-relaxed">
              JKKN Dental College and Hospital, established in 1987 in Komarapalayam, Namakkal District, is a National Dental Commission (formerly Dental Council of India) approved and NAAC A Grade accredited dental college in Tamil Nadu. Affiliated to Tamil Nadu Dr. M.G.R. Medical University, the college offers Bachelor of Dental Surgery and Master of Dental Surgery programs with over two hundred dental chairs, five hundred daily patients, and 93.9% of the 2024-25 batch placed or in higher studies.
            </p>
            {/* Voice Search Answer — hidden visually, accessible to crawlers and screen readers */}
            <div className="voice-answer sr-only" aria-hidden="false">
              JKKN Dental College and Hospital in Komarapalayam, Namakkal, is a National Dental Commission approved dental college in Tamil Nadu with NAAC A Grade accreditation established in nineteen eighty-seven.
            </div>

            <p className="text-[#46564d] text-sm sm:text-base md:text-lg mb-6 sm:mb-8 leading-relaxed">
              Founded on the vision of J.K.K. Nattraja Chettiar (1895–1995), JKKN Dental College is part of JKKN Institutions. Located on NH-544 in Komarapalayam, Namakkal District — about 18 km from <Link href="/erode/" className="text-[#0b6d41] hover:underline">Erode</Link> — the college provides an ideal environment for focused learning on an AI-integrated dental campus.
            </p>

            {/* Why Choose JKKN — Unique value propositions */}
            <ul className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8 list-none p-0 m-0">
              <li className="flex items-start gap-2 sm:gap-3">
                <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0" />
                <span className="text-[#46564d] font-medium text-sm sm:text-base">Clinical Training in Our Own 200+ Chair Hospital</span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0" />
                <Link href="/placements/" className="py-3 -my-3 lg:py-0 lg:my-0 text-[#46564d] font-medium text-sm sm:text-base hover:text-[#0b6d41] hover:underline">93 of 99 Placed or in Higher Studies (NIRF 2026)</Link>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0" />
                <span className="text-[#46564d] font-medium text-sm sm:text-base">Attached 100+ Bed Multi-Specialty Hospital</span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0" />
                <Link href="/research/publication/" className="py-3 -my-3 lg:py-0 lg:my-0 text-[#46564d] font-medium text-sm sm:text-base hover:text-[#0b6d41] hover:underline">Research Publications</Link>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0" />
                <span className="text-[#46564d] font-medium text-sm sm:text-base">Rural Healthcare Outreach Program</span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0" />
                <Link href="/admissions/scholarship/" className="py-3 -my-3 lg:py-0 lg:my-0 text-[#46564d] font-medium text-sm sm:text-base hover:text-[#0b6d41] hover:underline">Merit Scholarships Available</Link>
              </li>
            </ul>

            <Link
              href="#academic-programs"
              onClick={scrollToSection}
              className="inline-block bg-[#ffde59] hover:bg-[#e6c64d] active:bg-[#e6c64d] text-[#032816] font-bold py-3 sm:py-3.5 px-6 sm:px-8 rounded-[10px] transition-colors duration-300 text-sm sm:text-base min-h-[44px] touch-manipulation"
            >
              Explore Programs →
            </Link>
          </div>

          {/* Right - Image + Key Facts */}
          <div>
            <div className="relative rounded-[14px] overflow-hidden mb-5">
              <Image
                src="/images/JKKN-Dental-College-Building.webp"
                alt="JKKN Dental College & Hospital building exterior with signboard at Komarapalayam campus"
                width={1920}
                height={1280}
                className="w-full h-auto object-cover"
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={85}
              />
              {/* JKKN Group Legacy Badge */}
              <div className="absolute bottom-3 right-3 bg-[#ffde59] text-[#032816] rounded-xl p-3 shadow-lg">
                <div className="text-2xl font-bold text-center">74+</div>
                <div className="text-[11px] font-bold uppercase tracking-wide text-center">JKKN Group Legacy</div>
              </div>
            </div>

            {/* AI Overview Content Block — Key Facts for citation optimization */}
            <div className="ai-citation-block bg-white border border-[#d9e4dc] rounded-[14px] p-4 sm:p-6">
              <h3 className="text-xl leading-[1.3] font-bold text-[#0b6d41] mb-4">JKKN Dental College — Key Facts</h3>
              <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 sm:gap-3 text-sm sm:text-base">
                <div className="text-[#46564d]"><strong className="text-[#0b6d41]">Established:</strong> 1987</div>
                <div className="text-[#46564d]"><strong className="text-[#0b6d41]">Affiliation:</strong> TN Dr. M.G.R. Medical University</div>
                <div className="text-[#46564d]"><strong className="text-[#0b6d41]">Approval:</strong> National Dental Commission (NDC)</div>
                <div className="text-[#46564d]"><strong className="text-[#0b6d41]">Accreditation:</strong> NAAC A Grade</div>
                <div className="text-[#46564d]"><strong className="text-[#0b6d41]">BDS Seats:</strong> 100 (Annual Intake)</div>
                <div className="text-[#46564d]"><strong className="text-[#0b6d41]">MDS Seats:</strong> 18 (5 Specializations)</div>
                <div className="text-[#46564d]"><strong className="text-[#0b6d41]">Dental Chairs:</strong> 200+</div>
                <div className="text-[#46564d]"><strong className="text-[#0b6d41]">Daily Patients:</strong> 500+</div>
                <div className="text-[#46564d]"><strong className="text-[#0b6d41]">Hospital Beds:</strong> 100+</div>
                <div className="text-[#46564d]"><strong className="text-[#0b6d41]">Placement:</strong> 93.9% placed or in higher studies (2024-25)</div>
                <div className="text-[#46564d]"><strong className="text-[#0b6d41]">Location:</strong> NH-544, Komarapalayam, Namakkal</div>
                <div className="text-[#46564d]"><strong className="text-[#0b6d41]">Unique:</strong> AI-Integrated Dental Campus</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
