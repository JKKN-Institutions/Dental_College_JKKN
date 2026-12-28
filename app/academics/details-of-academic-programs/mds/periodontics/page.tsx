'use client';

import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DentalEnquiryForm from "@/components/lead/DentalEnquiryForm";
import EnquiryButton from "@/components/lead/EnquiryButton";
import { DEFAULT_PROGRAMME_BY_PAGE } from "@/lib/dental-programmes";
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import Breadcrumb from '@/components/Breadcrumb';
import MdsSpecialityNav from '@/components/mds/MdsSpecialityNav';
import { generateSpeakableWebPageSchema } from '@/lib/metadata';

export default function MDSPeriodontics() {
  // Course Schema for MDS Periodontics
  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": "https://dental.jkkn.ac.in/academics/details-of-academic-programs/mds/periodontics/#course",
    "url": "https://dental.jkkn.ac.in/academics/details-of-academic-programs/mds/periodontics/",
    "name": "MDS Periodontics",
    "description": "Advance your dental career with our comprehensive 3-year postgraduate program. Master periodontal surgery, dental implantology, regenerative therapy, and gum disease management at JKKN Dental College & Hospital, Komarapalayam.",
    "provider": {
      "@type": "CollegeOrUniversity",
      "@id": "https://dental.jkkn.ac.in/#organization",
      "name": "JKKN Dental College & Hospital",
      "url": "https://dental.jkkn.ac.in/"
    },
    "courseCode": "MDS-PERIO",
    "educationalCredentialAwarded": "Master of Dental Surgery in Periodontics",
    "timeRequired": "P3Y",
    "hasCourseInstance": {
      "@type": "CourseInstance",
      "courseMode": "Full-time",
      "duration": "P3Y"
    }
  };

  // FAQ Schema for MDS Periodontics
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the duration of the MDS Periodontics program?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The MDS in Periodontics is a 3-year full-time postgraduate program. It includes theoretical coursework, clinical training in periodontal surgeries and implant placement, and a mandatory dissertation that Learners must complete before graduation."
        }
      },
      {
        "@type": "Question",
        "name": "What is the admission process for MDS Periodontics?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Admission is based on NEET MDS scores. Candidates must qualify the national entrance exam and participate in state/institutional counseling. The selection is merit-based according to the marks obtained and seat availability."
        }
      },
      {
        "@type": "Question",
        "name": "Does the program include dental implant training?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, comprehensive dental implant training is a core component of the MDS Periodontics curriculum. Learners receive hands-on training in implant planning, surgical placement, bone grafting, and prosthetic integration under expert supervision."
        }
      },
      {
        "@type": "Question",
        "name": "Is hostel accommodation available for postgraduate Learners?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we provide separate hostel facilities for male and female postgraduate Learners. Hostel fees are the same for boys and girls and are separate from tuition: room ₹27,500 to ₹72,500 a year by room type, mess ₹42,500 or ₹62,500 a year. The hostels are equipped with modern amenities including Wi-Fi, 24/7 security, and recreational areas."
        }
      },
      {
        "@type": "Question",
        "name": "What are the career prospects after completing MDS Periodontics?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Graduates can pursue private practice specializing in periodontics and implants, academic positions in dental colleges, hospital consultancy, research careers, or join the armed forces dental corps. The growing demand for implant dentistry offers excellent career opportunities."
        }
      },
      {
        "@type": "Question",
        "name": "Does the college provide placement assistance?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, our dedicated placement cell provides comprehensive career guidance and placement assistance. We maintain strong relationships with dental hospitals, implant companies, corporate chains, and academic institutions for employment opportunities."
        }
      },
      {
        "@type": "Question",
        "name": "What clinical exposure will I get during the program?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our dental hospital has 200+ dental chairs and gives extensive clinical exposure. You'll handle diverse cases including scaling and root planing, flap surgeries, bone grafting, implant placement, periodontal plastic surgeries, and management of peri-implant diseases under expert supervision."
        }
      }
    ]
  };

  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'MDS Periodontics | Gum Disease Specialist Course | JKKN Dental',
    description: 'MDS in Periodontics at JKKN Dental College. 3-year postgraduate program in gum disease treatment, dental implants, and periodontal surgery. NDC permitted, expert faculty, modern facilities.',
    url: 'https://dental.jkkn.ac.in/academics/details-of-academic-programs/mds/periodontics/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main className="overflow-x-hidden">
      <StructuredData data={courseSchema} />
      <StructuredData data={faqSchema} />
      <StructuredData data={speakableSchema} />
      <Header />
      <Breadcrumb items={[
        { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
        { name: 'Academics', url: 'https://dental.jkkn.ac.in/academics/' },
        { name: 'MDS Programs', url: 'https://dental.jkkn.ac.in/academics/details-of-academic-programs/mds/' },
        { name: 'Periodontics', url: 'https://dental.jkkn.ac.in/academics/details-of-academic-programs/mds/periodontics/' },
      ]} />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 sm:px-6 pt-8 pb-12 md:pt-12 lg:pb-16 bg-white">
        {/* Background Pattern */}
        

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              {/* NDC Badge */}
              <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 bg-[#e4f3ea] text-[#032816]">
                <svg className="w-5 h-5 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-[#032816] font-semibold text-sm">NAAC Accredited (A) · NDC (formerly DCI) Approved</span>
              </div>

              {/* Heading */}
              <h1 className="text-[#032816] text-[clamp(24px,7vw,32px)] md:text-[34px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4 lg:text-[46px]">
                MDS <span className="text-[#0b6d41]">Periodontics</span>
              </h1>

              {/* Description */}
              <p className="text-lg text-[#46564d] mb-8 leading-relaxed">
                Advance your dental career with our comprehensive 3-year postgraduate program. Master periodontal surgery, dental implantology, regenerative therapy, and gum disease management at JKKN Dental College & Hospital, Komarapalayam.
              </p>

              {/* MDS proof, above the fold (marketing audit M3, 2026-10-21). Placement: JKKN's NIRF 2026
                  filing. Tuition: the site's published management-quota fee, the same for every
                  speciality (/fees-structure/); 3 x 8,50,000 = 25,50,000. */}
              <div className="mb-8 p-4 text-sm sm:text-base text-[#46564d] space-y-2 bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px]">
                <p><strong className="text-[#0b6d41]">7 of 7 MDS graduates placed</strong> in each of the last three years, median salary Rs 6.0 lakh (JKKN&apos;s NIRF 2026 filing).</p>
                <p><strong className="text-[#0b6d41]">Management quota tuition:</strong> Rs 8,50,000 a year &mdash; Rs 25,50,000 for the 3 years (tuition only; hostel and university fees are separate).</p>
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4">
                <EnquiryButton
                  sourcePage="mds-periodontics-hero-btn"
                  programmeId={DEFAULT_PROGRAMME_BY_PAGE["mds-periodontics"]}
                  fallbackHref="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=academics-details-of-academic-programs-mds-periodontics"
                  fallbackLabel="Apply Now"
                  className="bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] text-base transition-colors inline-block text-center font-bold"
                >
                  Get Fee &amp; Seat Details
                </EnquiryButton>
                <button
                  onClick={() => document.getElementById('curriculum')?.scrollIntoView({ behavior: 'smooth' })}
                  className="font-bold px-6 sm:px-8 py-3.5 rounded-[10px] text-base transition-colors border-[1.5px] border-[#0b6d41] text-[#0b6d41] hover:bg-[#0b6d41] hover:text-white"
                >
                  Explore Learning Framework
                </button>
              </div>
            </div>

            {/* Right Content - Periodontics Lab Card */}
            <div className="relative">
              <div className="relative rounded-2xl border-4 border-[#d9e4dc] overflow-hidden">
                <Image
                  src="/images/MDS-Periodontics-dept.webp"
                  alt="Periodontics Lab"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  quality={85}
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex flex-col justify-end p-4 sm:p-6">
                  <h2 className="text-white font-semibold text-2xl lg:text-[32px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Periodontics Learning Lab</h2>

                  {/* Stats Badges */}
                  <div className="flex flex-wrap justify-center gap-2">
                    <span className="text-white text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-full bg-[#032816]/70">
                      3 Years
                    </span>
                    <span className="text-white text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-full bg-[#032816]/70">
                      2 Seats
                    </span>
                    <span className="text-white text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-full bg-[#032816]/70">
                      100% MDS Placement (2024-25)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info Bar Section */}
      <section className="px-4 sm:px-6 py-6 sm:py-8 bg-white border-y border-[#d9e4dc]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {/* Duration */}
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <div className="text-xs text-[#46564d] uppercase font-semibold mb-1">Duration</div>
                <div className="text-lg font-bold text-[#032816]">3 Years Full-Time</div>
              </div>
            </div>

            {/* University */}
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                </svg>
              </div>
              <div>
                <div className="text-xs text-[#46564d] uppercase font-semibold mb-1">University</div>
                <div className="text-lg font-bold text-[#032816]">TN Dr. MGR Medical University</div>
              </div>
            </div>

            {/* Admission */}
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                  <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <div className="text-xs text-[#46564d] uppercase font-semibold mb-1">Admission</div>
                <div className="text-lg font-bold text-[#032816]">NEET MDS Qualified</div>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <div className="text-xs text-[#46564d] uppercase font-semibold mb-1">Location</div>
                <div className="text-lg font-bold text-[#032816]">Komarapalayam, Tamil Nadu</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Overview Section */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em] mb-3">PROGRAM OVERVIEW</p>
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance">About MDS Periodontics</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Left Content */}
            <div>
              <p className="text-lg text-[#46564d] mb-6 leading-relaxed">
                The Master of Dental Surgery (MDS) in Periodontics is a comprehensive three-year postgraduate program designed to develop specialists in diagnosing and treating diseases of the gums, periodontal ligament, alveolar bone, and dental implant placement.
              </p>

              <p className="text-lg text-[#46564d] mb-8 leading-relaxed">
                Our program emphasizes advanced surgical techniques, implant dentistry, regenerative procedures, and evidence-based practice, preparing Learners to become leaders in the field of periodontology and oral implantology.
              </p>

              {/* Features Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 text-[#032816]">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d] font-medium">Implant Training</span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 text-[#032816]">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d] font-medium">Laser Therapy</span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 text-[#032816]">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d] font-medium">Research Training</span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 text-[#032816]">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d] font-medium">Expert Learning Facilitators</span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 text-[#032816]">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d] font-medium">Surgical Excellence</span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 text-[#032816]">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d] font-medium">International Exposure</span>
                </div>
              </div>
            </div>

            {/* Right Content - Image/Graphic */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden min-h-[400px]">
                <Image
                  src="/images/lab-3.webp"
                  alt="Clinical teaching at the JKKN dental hospital"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  quality={80}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-center pb-12">
                  <h3 className="text-2xl md:text-4xl font-bold text-white text-center">Periodontal Surgery</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Structure Section */}
      <section id="curriculum" className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em] mb-3">COURSE STRUCTURE</p>
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">3-Year Learning Framework</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              A comprehensive learning framework designed to build expertise progressively from foundational periodontal science to advanced surgical and implant mastery.
            </p>
          </div>

          {/* Curriculum Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Year 1 */}
            <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="p-8">
                <div className="inline-block rounded-full px-4 py-2 mb-6 bg-[#e4f3ea] text-[#032816]">
                  <span className="text-[#032816] font-semibold">Year 1</span>
                </div>
                <h3 className="text-xl md:text-xl font-bold text-[#032816] mb-8">Foundation</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0 text-[#032816]">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-[#46564d]">Periodontal Anatomy & Histology</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0 text-[#032816]">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-[#46564d]">Microbiology & Immunology</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0 text-[#032816]">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-[#46564d]">Etiology of Periodontal Diseases</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0 text-[#032816]">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-[#46564d]">Research Methodology</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0 text-[#032816]">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-[#46564d]">Non-Surgical Periodontal Therapy</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Year 2 */}
            <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="p-8">
                <div className="inline-block rounded-full px-4 py-2 mb-6 bg-[#e4f3ea] text-[#032816]">
                  <span className="text-[#032816] font-semibold">Year 2</span>
                </div>
                <h3 className="text-xl md:text-xl font-bold text-[#032816] mb-8">Advanced Clinical</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-[#46564d]">Periodontal Surgical Techniques</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-[#46564d]">Osseous Surgery & Grafting</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-[#46564d]">Periodontal Plastic Surgery</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-[#46564d]">Implant Dentistry Basics</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-[#46564d]">Laser Periodontal Therapy</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Year 3 */}
            <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="p-8">
                <div className="inline-block rounded-full px-4 py-2 mb-6 bg-[#e4f3ea] text-[#032816]">
                  <span className="text-[#032816] font-semibold">Year 3</span>
                </div>
                <h3 className="text-xl md:text-xl font-bold text-[#032816] mb-8">Specialization</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-[#46564d]">Advanced Implant Surgery</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-[#46564d]">Regenerative Periodontics</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-[#46564d]">Thesis & Dissertation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-[#46564d]">Peri-implant Disease Management</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-[#46564d]">Practice Management</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Outcomes Section */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em] mb-3">WHAT YOU'LL ACHIEVE</p>
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Learning Outcomes</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Our graduates are equipped with comprehensive skills to excel in periodontal practice, implant dentistry, research, and academic leadership.
            </p>
          </div>

          {/* Outcomes Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Clinical Competencies */}
            <div className="p-5 sm:p-7 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                  <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#032816] mb-6">Clinical Competencies</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span className="text-[#46564d]">Advanced periodontal surgeries</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span className="text-[#46564d]">Dental implant placement</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span className="text-[#46564d]">Bone grafting procedures</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span className="text-[#46564d]">Gingival recession treatment</span>
                </li>
              </ul>
            </div>

            {/* Diagnostic Skills */}
            <div className="p-5 sm:p-7 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 9a2 2 0 114 0 2 2 0 01-4 0z" />
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a4 4 0 00-3.446 6.032l-2.261 2.26a1 1 0 101.414 1.415l2.261-2.261A4 4 0 1011 5z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#032816] mb-6">Diagnostic Skills</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span className="text-[#46564d]">Periodontal disease classification</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span className="text-[#46564d]">Radiographic interpretation</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span className="text-[#46564d]">Treatment planning expertise</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span className="text-[#46564d]">Risk assessment proficiency</span>
                </li>
              </ul>
            </div>

            {/* Professional Development */}
            <div className="p-5 sm:p-7 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#032816] mb-6">Professional Development</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span className="text-[#46564d]">Research methodology</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span className="text-[#46564d]">Academic writing & publishing</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span className="text-[#46564d]">Practice management skills</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span className="text-[#46564d]">Ethical decision making</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility Criteria Section */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em] mb-3">ADMISSION REQUIREMENTS</p>
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Eligibility Criteria</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Review the qualifications and documents required for admission to the MDS Periodontics program.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Eligibility Requirements */}
            <div className="p-5 sm:p-7 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                  <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#032816]">Eligibility Requirements</h3>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold bg-[#0b6d41] text-white">1</div>
                  <div className="flex-1">
                    <p className="text-[#46564d]">BDS degree from a NDC-recognized dental college</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold bg-[#0b6d41] text-white">2</div>
                  <div className="flex-1">
                    <p className="text-[#46564d]">Completion of 1-year compulsory rotating internship</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold bg-[#0b6d41] text-white">3</div>
                  <div className="flex-1">
                    <p className="text-[#46564d]">Valid registration with State Dental Council or NDC</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold bg-[#0b6d41] text-white">4</div>
                  <div className="flex-1">
                    <p className="text-[#46564d]">Qualified NEET MDS entrance examination</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold bg-[#0b6d41] text-white">5</div>
                  <div className="flex-1">
                    <p className="text-[#46564d]">No upper age limit for admission</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Required Documents */}
            <div className="p-5 sm:p-7 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                  <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#032816]">Required Documents</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-3 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <svg className="w-5 h-5 text-[#0b6d41] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-[#46564d]">BDS Degree Certificate</span>
                </div>

                <div className="flex items-start gap-3 p-3 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <svg className="w-5 h-5 text-[#0b6d41] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-[#46564d]">NEET MDS Score Card</span>
                </div>

                <div className="flex items-start gap-3 p-3 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <svg className="w-5 h-5 text-[#0b6d41] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-[#46564d]">Internship Certificate</span>
                </div>

                <div className="flex items-start gap-3 p-3 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <svg className="w-5 h-5 text-[#0b6d41] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-[#46564d]">NDC/State Registration</span>
                </div>

                <div className="flex items-start gap-3 p-3 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <svg className="w-5 h-5 text-[#0b6d41] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-[#46564d]">Migration Certificate</span>
                </div>

                <div className="flex items-start gap-3 p-3 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <svg className="w-5 h-5 text-[#0b6d41] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-[#46564d]">Transfer Certificate</span>
                </div>

                <div className="flex items-start gap-3 p-3 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <svg className="w-5 h-5 text-[#0b6d41] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-[#46564d]">ID Proof (Aadhar/Passport)</span>
                </div>

                <div className="flex items-start gap-3 p-3 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <svg className="w-5 h-5 text-[#0b6d41] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-[#46564d]">Passport Size Photos</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure Section */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em] mb-3">INFRASTRUCTURE</p>
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">World-Class Facilities</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Train with cutting-edge equipment and technology in our state-of-the-art periodontics and implantology facilities.
            </p>
          </div>

          {/* Facilities Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Implant Suite */}
            <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center px-6 py-3 bg-[#e4f3ea]">
                <h3 className="font-semibold text-[#0b6d41] text-sm">Implant Suite</h3>
              </div>
              <div className="bg-white p-6">
                <h4 className="text-xl font-bold text-[#032816] mb-3">Implant Surgical Suite</h4>
                <p className="text-[#46564d]">
                  Dedicated implant surgery room with advanced surgical motors, implant kits from leading manufacturers, and guided surgery systems.
                </p>
              </div>
            </div>

            {/* CBCT Scanner */}
            <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center px-6 py-3 bg-[#e4f3ea]">
                <h3 className="font-semibold text-[#0b6d41] text-sm">CBCT Scanner</h3>
              </div>
              <div className="bg-white p-6">
                <h4 className="text-xl font-bold text-[#032816] mb-3">CBCT Imaging Center</h4>
                <p className="text-[#46564d]">
                  3D Cone Beam Computed Tomography for precise implant planning, bone assessment, and anatomical evaluation.
                </p>
              </div>
            </div>

            {/* Laser Unit */}
            <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center px-6 py-3 bg-[#e4f3ea]">
                <h3 className="font-semibold text-[#0b6d41] text-sm">Laser Unit</h3>
              </div>
              <div className="bg-white p-6">
                <h4 className="text-xl font-bold text-[#032816] mb-3">Laser Therapy Unit</h4>
                <p className="text-[#46564d]">
                  Diode and Er:YAG laser systems for minimally invasive periodontal treatment and soft tissue management.
                </p>
              </div>
            </div>
          </div>

          {/* Additional Facilities */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Perio Clinic */}
            <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center px-6 py-3 bg-[#e4f3ea]">
                <h3 className="font-semibold text-[#0b6d41] text-sm">Perio Clinic</h3>
              </div>
              <div className="bg-white p-6">
                <h4 className="text-xl font-bold text-[#032816] mb-3">Periodontics Clinical Area</h4>
                <p className="text-[#46564d]">
                  Fully equipped clinical chairs with ultrasonic scalers, piezo surgery units, and advanced diagnostic tools.
                </p>
              </div>
            </div>

            {/* Simulation Lab */}
            <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center px-6 py-3 bg-[#e4f3ea]">
                <h3 className="font-semibold text-[#0b6d41] text-sm">Simulation Learning Lab</h3>
              </div>
              <div className="bg-white p-6">
                <h4 className="text-xl font-bold text-[#032816] mb-3">Simulation Learning Lab</h4>
                <p className="text-[#46564d]">
                  Phantom heads and surgical simulators for practicing flap surgeries, grafting, and implant placement.
                </p>
              </div>
            </div>

            {/* Research Lab */}
            <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center px-6 py-3 bg-[#e4f3ea]">
                <h3 className="font-semibold text-[#0b6d41] text-sm">Research Learning Lab</h3>
              </div>
              <div className="bg-white p-6">
                <h4 className="text-xl font-bold text-[#032816] mb-3">Research Learning Lab</h4>
                <p className="text-[#46564d]">
                  Well-equipped learning lab for microbiological analysis, cell culture studies, and biomaterial research.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em] mb-3">CAMPUS LIFE</p>
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Photo Gallery</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Experience the vibrant academic environment at J.K.K. Nattraja Dental College.
            </p>
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            <div className="rounded-[10px] flex items-center min-h-[56px] px-5 py-3 bg-[#e4f3ea]">
              <h3 className="text-[#032816] font-semibold text-sm sm:text-base">Campus</h3>
            </div>
            <div className="rounded-[10px] flex items-center min-h-[56px] px-5 py-3 bg-[#e4f3ea]">
              <h3 className="text-[#032816] font-semibold text-sm sm:text-base">Clinic</h3>
            </div>
            <div className="rounded-[10px] flex items-center min-h-[56px] px-5 py-3 bg-[#e4f3ea]">
              <h3 className="text-[#032816] font-semibold text-sm sm:text-base">Learning Commons</h3>
            </div>
            <div className="rounded-[10px] flex items-center min-h-[56px] px-5 py-3 bg-[#e4f3ea]">
              <h3 className="text-[#032816] font-semibold text-sm sm:text-base">Conference</h3>
            </div>
            <div className="rounded-[10px] flex items-center min-h-[56px] px-5 py-3 bg-[#e4f3ea]">
              <h3 className="text-[#032816] font-semibold text-sm sm:text-base">Hostel</h3>
            </div>
            <div className="rounded-[10px] flex items-center min-h-[56px] px-5 py-3 bg-[#e4f3ea]">
              <h3 className="text-[#032816] font-semibold text-sm sm:text-base">Sports</h3>
            </div>
            <div className="rounded-[10px] flex items-center min-h-[56px] px-5 py-3 bg-[#e4f3ea]">
              <h3 className="text-[#032816] font-semibold text-sm sm:text-base">Surgery</h3>
            </div>
            <div className="rounded-[10px] flex items-center min-h-[56px] px-5 py-3 bg-[#e4f3ea]">
              <h3 className="text-[#032816] font-semibold text-sm sm:text-base">Cafeteria</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Career Opportunities Section */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em] mb-3">YOUR FUTURE</p>
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Career Opportunities</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              An MDS in Periodontics opens diverse career pathways in clinical practice, implantology, academia, and research.
            </p>
          </div>

          {/* Career Cards Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Private Practice */}
            <div className="p-8 transition-all duration-300 bg-white border border-[#d9e4dc] rounded-[14px] hover:border-[#0b6d41]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#032816] mb-4">Private Practice</h3>
              <p className="text-[#46564d]">
                Establish your own periodontics and implant specialty clinic or join established dental practices.
              </p>
            </div>

            {/* Academic Career */}
            <div className="p-8 transition-all duration-300 bg-white border border-[#d9e4dc] rounded-[14px] hover:border-[#0b6d41]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#032816] mb-4">Academic Career</h3>
              <p className="text-[#46564d]">
                Join dental colleges as Learning Facilitator and shape future periodontists and implantologists.
              </p>
            </div>

            {/* Research Scientist */}
            <div className="p-8 transition-all duration-300 bg-white border border-[#d9e4dc] rounded-[14px] hover:border-[#0b6d41]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7 2a1 1 0 00-.707 1.707L7 4.414v3.758a1 1 0 01-.293.707l-4 4C.817 14.769 2.156 18 4.828 18h10.343c2.673 0 4.012-3.231 2.122-5.121l-4-4A1 1 0 0113 8.172V4.414l.707-.707A1 1 0 0013 2H7zm2 6.172V4h2v4.172a3 3 0 00.879 2.12l1.027 1.028a4 4 0 00-2.171.102l-.47.156a4 4 0 01-2.53 0l-.563-.187a1.993 1.993 0 00-.114-.035l1.063-1.063A3 3 0 009 8.172z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#032816] mb-4">Research Scientist</h3>
              <p className="text-[#46564d]">
                Contribute to periodontal science through research in regeneration, biomaterials, and implantology.
              </p>
            </div>

            {/* Hospital Consultant */}
            <div className="p-8 transition-all duration-300 bg-white border border-[#d9e4dc] rounded-[14px] hover:border-[#0b6d41]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#032816] mb-4">Hospital Consultant</h3>
              <p className="text-[#46564d]">
                Work as specialist consultant in multi-specialty hospitals and dental implant centers.
              </p>
            </div>

            {/* Global Opportunities */}
            <div className="p-8 transition-all duration-300 bg-white border border-[#d9e4dc] rounded-[14px] hover:border-[#0b6d41]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#032816] mb-4">Global Opportunities</h3>
              <p className="text-[#46564d]">
                Practice internationally with globally recognized MDS qualification from India.
              </p>
            </div>

            {/* Armed Forces */}
            <div className="p-8 transition-all duration-300 bg-white border border-[#d9e4dc] rounded-[14px] hover:border-[#0b6d41]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#032816] mb-4">Armed Forces</h3>
              <p className="text-[#46564d]">
                Join Indian Armed Forces dental corps as specialist officer with prestigious career.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fee Structure Section - TEMPORARILY HIDDEN */}
      {false && (
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em] mb-3">INVESTMENT</p>
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Fee Structure</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Transparent fee details for different admission categories.
            </p>
          </div>

          {/* Fee Table */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-xs sm:text-base">
                <thead>
                  <tr className="bg-[#e4f3ea] text-[#032816]">
                    <th className="px-2.5 sm:px-4 md:px-6 py-4 text-left text-[#032816] font-bold text-xs sm:text-sm md:text-lg">FEE COMPONENT</th>
                    <th className="px-2.5 sm:px-4 md:px-6 py-4 text-left text-[#032816] font-bold text-xs sm:text-sm md:text-lg">GOVERNMENT QUOTA</th>
                    <th className="px-2.5 sm:px-4 md:px-6 py-4 text-left text-[#032816] font-bold text-xs sm:text-sm md:text-lg">MANAGEMENT QUOTA</th>
                    <th className="px-2.5 sm:px-4 md:px-6 py-4 text-left text-[#032816] font-bold text-xs sm:text-sm md:text-lg">NRI QUOTA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#d9e4dc]">
                  <tr className="bg-white hover:bg-[#f3f9f5]">
                    <td className="px-2.5 sm:px-4 md:px-6 py-4 text-[#46564d] font-medium text-xs sm:text-sm md:text-base">Tuition Fee (Per Annum)</td>
                    <td className="px-2.5 sm:px-4 md:px-6 py-4 text-[#032816] font-bold text-xs sm:text-sm md:text-base">As Per Government Norm</td>
                    <td className="px-2.5 sm:px-4 md:px-6 py-4 text-[#032816] font-bold text-xs sm:text-sm md:text-base">₹8,50,000</td>
                    <td className="px-2.5 sm:px-4 md:px-6 py-4 text-[#032816] font-bold text-xs sm:text-sm md:text-base">$15,000</td>
                  </tr>
                  <tr className="bg-[#f3f9f5] hover:bg-[#f3f9f5]">
                    <td className="px-2.5 sm:px-4 md:px-6 py-4 text-[#46564d] font-medium text-xs sm:text-sm md:text-base">Admission Fee (One-time)</td>
                    <td className="px-2.5 sm:px-4 md:px-6 py-4 text-[#032816] font-bold text-xs sm:text-sm md:text-base">As Per Government Norm</td>
                    <td className="px-2.5 sm:px-4 md:px-6 py-4 text-[#032816] font-bold text-xs sm:text-sm md:text-base">₹1,00,000</td>
                    <td className="px-2.5 sm:px-4 md:px-6 py-4 text-[#032816] font-bold text-xs sm:text-sm md:text-base">$2,000</td>
                  </tr>
                  <tr className="bg-white hover:bg-[#f3f9f5]">
                    <td className="px-2.5 sm:px-4 md:px-6 py-4 text-[#46564d] font-medium text-xs sm:text-sm md:text-base">Caution Deposit (Refundable)</td>
                    <td className="px-2.5 sm:px-4 md:px-6 py-4 text-[#032816] font-bold text-xs sm:text-sm md:text-base">As Per Government Norm</td>
                    <td className="px-2.5 sm:px-4 md:px-6 py-4 text-[#032816] font-bold text-xs sm:text-sm md:text-base">₹25,000</td>
                    <td className="px-2.5 sm:px-4 md:px-6 py-4 text-[#032816] font-bold text-xs sm:text-sm md:text-base">$500</td>
                  </tr>
                  <tr className="bg-[#f3f9f5] hover:bg-[#f3f9f5]">
                    <td className="px-2.5 sm:px-4 md:px-6 py-4 text-[#46564d] font-medium text-xs sm:text-sm md:text-base">Hostel Fee (Boys &amp; Girls, Per Annum)</td>
                    <td className="px-2.5 sm:px-4 md:px-6 py-4 text-[#032816] font-bold text-xs sm:text-sm md:text-base">Contact office</td>
                    <td className="px-2.5 sm:px-4 md:px-6 py-4 text-[#032816] font-bold text-xs sm:text-sm md:text-base">Contact office</td>
                    <td className="px-2.5 sm:px-4 md:px-6 py-4 text-[#032816] font-bold text-xs sm:text-sm md:text-base">Contact office</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Fee Note */}
          <div className="mt-8 bg-[#f3f9f5] border-l-4 border-[#d9e4dc] p-6 rounded-r-lg">
            <div className="flex gap-3">
              <svg className="w-6 h-6 text-[#0b6d41] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <p className="text-[#46564d]">
                Fees are subject to revision as per university and government norms. Hostel is extra and costs the same for boys and girls: room ₹27,500 to ₹72,500 a year by room type, mess ₹42,500 or ₹62,500 a year. Government scholarships (PMSS, Naan Mudhalvan, First Graduate, etc.) and education loans are available for eligible Learners. Contact the admissions office for the latest fee structure.
              </p>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* FAQ Section */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em] mb-3">QUESTIONS?</p>
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Frequently Asked Questions</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Find answers to common queries about the MDS Periodontics program.
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="grid gap-3 lg:grid-cols-2 lg:items-start lg:gap-x-6 lg:[&>*:last-child:nth-child(odd)]:col-span-2">
            {/* FAQ 1 */}
            <details className="group overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
              <summary className="flex items-center justify-between cursor-pointer hover:bg-[#f3f9f5] px-5 py-4 gap-4 min-h-[56px]">
                <h3 className="font-bold text-[#032816] text-base">What is the duration of the MDS Periodontics program?</h3>
                <svg className="w-6 h-6 text-[#0b6d41] group-open:rotate-180 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </summary>
              <div className="px-6 pb-5">
                <p className="text-[#46564d]">
                  The MDS in Periodontics is a 3-year full-time postgraduate program. It includes theoretical coursework, clinical training in periodontal surgeries and implant placement, and a mandatory dissertation that Learners must complete before graduation.
                </p>
              </div>
            </details>

            {/* FAQ 2 */}
            <details className="group overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
              <summary className="flex items-center justify-between cursor-pointer hover:bg-[#f3f9f5] px-5 py-4 gap-4 min-h-[56px]">
                <h3 className="font-bold text-[#032816] text-base">What is the admission process for MDS Periodontics?</h3>
                <svg className="w-6 h-6 text-[#0b6d41] group-open:rotate-180 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </summary>
              <div className="px-6 pb-5">
                <p className="text-[#46564d]">
                  Admission is based on NEET MDS scores. Candidates must qualify the national entrance exam and participate in state/institutional counseling. The selection is merit-based according to the marks obtained and seat availability.
                </p>
              </div>
            </details>

            {/* FAQ 3 */}
            <details className="group overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
              <summary className="flex items-center justify-between cursor-pointer hover:bg-[#f3f9f5] px-5 py-4 gap-4 min-h-[56px]">
                <h3 className="font-bold text-[#032816] text-base">Does the program include dental implant training?</h3>
                <svg className="w-6 h-6 text-[#0b6d41] group-open:rotate-180 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </summary>
              <div className="px-6 pb-5">
                <p className="text-[#46564d]">
                  Yes, comprehensive dental implant training is a core component of the MDS Periodontics learning framework. Learners receive hands-on training in implant planning, surgical placement, bone grafting, and prosthetic integration under expert supervision.
                </p>
              </div>
            </details>

            {/* FAQ 4 */}
            <details className="group overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
              <summary className="flex items-center justify-between cursor-pointer hover:bg-[#f3f9f5] px-5 py-4 gap-4 min-h-[56px]">
                <h3 className="font-bold text-[#032816] text-base">Is hostel accommodation available for postgraduate Learners?</h3>
                <svg className="w-6 h-6 text-[#0b6d41] group-open:rotate-180 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </summary>
              <div className="px-6 pb-5">
                <p className="text-[#46564d]">
                  Yes, we provide separate hostel facilities for male and female postgraduate Learners. Hostel fees are the same for boys and girls and are separate from tuition: room ₹27,500 to ₹72,500 a year by room type, mess ₹42,500 or ₹62,500 a year. The hostels are equipped with modern amenities including Wi-Fi, 24/7 security, and recreational areas.
                </p>
              </div>
            </details>

            {/* FAQ 5 */}
            <details className="group overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
              <summary className="flex items-center justify-between cursor-pointer hover:bg-[#f3f9f5] px-5 py-4 gap-4 min-h-[56px]">
                <h3 className="font-bold text-[#032816] text-base">What are the career prospects after completing MDS Periodontics?</h3>
                <svg className="w-6 h-6 text-[#0b6d41] group-open:rotate-180 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </summary>
              <div className="px-6 pb-5">
                <p className="text-[#46564d]">
                  Graduates can pursue private practice specializing in periodontics and implants, academic positions in dental colleges, hospital consultancy, research careers, or join the armed forces dental corps. The growing demand for implant dentistry offers excellent career opportunities.
                </p>
              </div>
            </details>

            {/* FAQ 6 */}
            <details className="group overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
              <summary className="flex items-center justify-between cursor-pointer hover:bg-[#f3f9f5] px-5 py-4 gap-4 min-h-[56px]">
                <h3 className="font-bold text-[#032816] text-base">Does the college provide placement assistance?</h3>
                <svg className="w-6 h-6 text-[#0b6d41] group-open:rotate-180 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </summary>
              <div className="px-6 pb-5">
                <p className="text-[#46564d]">
                  Yes, our dedicated placement cell provides comprehensive career guidance and placement assistance. We maintain strong relationships with dental hospitals, implant companies, corporate chains, and academic institutions for employment opportunities.
                </p>
              </div>
            </details>

            {/* FAQ 7 */}
            <details className="group overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
              <summary className="flex items-center justify-between cursor-pointer hover:bg-[#f3f9f5] px-5 py-4 gap-4 min-h-[56px]">
                <h3 className="font-bold text-[#032816] text-base">What clinical exposure will I get during the program?</h3>
                <svg className="w-6 h-6 text-[#0b6d41] group-open:rotate-180 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </summary>
              <div className="px-6 pb-5">
                <p className="text-[#46564d]">
                  Our dental hospital has 200+ dental chairs and gives extensive clinical exposure. You'll handle diverse cases including scaling and root planing, flap surgeries, bone grafting, implant placement, periodontal plastic surgeries, and management of peri-implant diseases under expert supervision.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* Accreditations & Affiliations Section */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em] mb-3">RECOGNITION</p>
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Accreditations & Affiliations</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Our programs are recognized by leading regulatory bodies ensuring quality education.
            </p>
          </div>

          {/* Accreditation Cards */}
          <div className="grid sm:grid-cols-2 gap-4 md:grid-cols-3">
            {/* NDC */}
            <div className="flex items-center gap-4 p-5 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex h-16 w-16 flex-none items-center justify-center rounded-[10px] bg-[#0b6d41] text-white">
                <span className="text-base font-bold text-white">NDC</span>
              </div>
              <h3 className="font-bold text-[#032816] text-sm sm:text-base leading-snug">National Dental Commission (formerly Dental Council of India)</h3>
            </div>

            {/* NAAC */}
            <div className="flex items-center gap-4 p-5 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex h-16 w-16 flex-none items-center justify-center rounded-[10px] bg-[#0b6d41] text-white">
                <span className="text-base font-bold text-white">NAAC</span>
              </div>
              <h3 className="font-bold text-[#032816] text-sm sm:text-base leading-snug">NAAC Accredited (A)</h3>
            </div>

            {/* MGR */}
            <div className="flex items-center gap-4 p-5 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex h-16 w-16 flex-none items-center justify-center rounded-[10px] bg-[#0b6d41] text-white">
                <span className="text-base font-bold text-white">MGR</span>
              </div>
              <h3 className="font-bold text-[#032816] text-sm sm:text-base leading-snug">TN Dr. MGR Medical University</h3>
            </div>

          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#e4f3ea]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Begin Your Journey to Becoming a Periodontist
          </h2>
          <p className="text-[#032816] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Join our prestigious MDS Periodontics program and transform your career with world-class training in periodontal surgery and dental implantology at J.K.K. Nattraja Dental College.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=academics-details-of-academic-programs-mds-periodontics" target="_blank" rel="noopener noreferrer" className="px-6 sm:px-8 py-3.5 rounded-[10px] text-base transition-colors text-center bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] font-bold">
              Apply Online
            </a>
          </div>
        </div>
      </section>

      {/* Enquiry form with this speciality pre-selected (marketing audit L3, 2026-10-21). Until then
          the speciality pages had no form, no phone number and no WhatsApp link - only jkkn.ai. */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto rounded-[20px] bg-[#0b6d41] p-4 sm:p-8 lg:p-12 lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-center lg:gap-x-14">
          <div>
<h2 className="text-white font-semibold text-2xl lg:text-[38px] leading-[1.18] tracking-[-0.018em] text-balance mb-2 lg:mb-4">Get MDS Periodontics Fee &amp; Seat Details</h2>
          <p className="text-white/80 text-sm sm:text-base lg:text-lg leading-[1.65] text-pretty mb-6 lg:mb-0">Fill your details, then call or WhatsApp our admission team right away.</p>
</div>
          <DentalEnquiryForm sourcePage="mds-periodontics" defaultProgrammeId={DEFAULT_PROGRAMME_BY_PAGE["mds-periodontics"]} />
        </div>
      </section>

      <MdsSpecialityNav current="periodontics" />

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
