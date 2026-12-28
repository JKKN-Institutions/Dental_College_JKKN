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

export default function MDSOrthodontics() {
  // Course Schema for MDS Orthodontics
  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": "https://dental.jkkn.ac.in/academics/details-of-academic-programs/mds/orthodontics-and-dentofacial-orthopedics/#course",
    "url": "https://dental.jkkn.ac.in/academics/details-of-academic-programs/mds/orthodontics-and-dentofacial-orthopedics/",
    "name": "MDS Orthodontics and Dentofacial Orthopaedics",
    "description": "Comprehensive 3-year postgraduate program in Orthodontics and Dentofacial Orthopaedics. Master the art and science of teeth alignment, malocclusion correction, and facial aesthetics.",
    "provider": {
      "@type": "CollegeOrUniversity",
      "@id": "https://dental.jkkn.ac.in/#organization",
      "name": "JKKN Dental College & Hospital",
      "url": "https://dental.jkkn.ac.in/"
    },
    "courseCode": "MDS-ORTHO",
    "educationalCredentialAwarded": "Master of Dental Surgery in Orthodontics and Dentofacial Orthopaedics",
    "timeRequired": "P3Y",
    "hasCourseInstance": {
      "@type": "CourseInstance",
      "courseMode": "Full-time",
      "duration": "P3Y"
    }
  };

  // FAQ Schema for MDS Orthodontics
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the duration of the MDS Orthodontics program?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The MDS in Orthodontics and Dentofacial Orthopaedics is a 3-year full-time postgraduate program that includes theoretical coursework, extensive clinical training with live patients, and a mandatory dissertation that contributes to orthodontic research."
        }
      },
      {
        "@type": "Question",
        "name": "What is the admission process for MDS Orthodontics?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Admission is based on NEET MDS scores conducted by the National Board of Examinations. Candidates must qualify the national entrance examination and participate in state-level or institutional counseling. Seats are allocated based on merit ranking."
        }
      },
      {
        "@type": "Question",
        "name": "What clinical exposure will I receive during the program?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Learners receive extensive hands-on clinical training with a high patient volume. You will manage complete orthodontic cases from diagnosis to retention, work with various appliance systems including fixed braces, clear aligners, and functional appliances, and participate in interdisciplinary treatment planning."
        }
      },
      {
        "@type": "Question",
        "name": "What are the career prospects after completing MDS Orthodontics?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Graduates can establish private practice, join academic institutions as Learning Facilitators, work as hospital consultants, pursue research careers, or join armed forces dental corps. The specialty offers excellent earning potential with high demand for qualified orthodontists both in India and internationally."
        }
      },
      {
        "@type": "Question",
        "name": "Is clear aligner training included in the learning framework?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, our learning framework includes comprehensive training in clear aligner therapy including Invisalign and JKKN Align Studio. Learners gain hands-on experience in digital treatment planning, aligner case selection, and managing aligner patients from start to finish."
        }
      },
      {
        "@type": "Question",
        "name": "What research opportunities are available?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Learners are encouraged to publish research papers in indexed journals and present at national and international conferences. Our department provides mentorship for dissertation work, access to research facilities, and support for innovative research projects in orthodontics."
        }
      }
    ]
  };

  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Orthodontic Courses in India | JKKN Dental College',
    description: 'JKKN Dental College offers top orthodontic courses in India. NDC-permitted MDS in Orthodontics & Dentofacial Orthopaedics with advanced clinical training.',
    url: 'https://dental.jkkn.ac.in/academics/details-of-academic-programs/mds/orthodontics-and-dentofacial-orthopedics/',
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
        { name: 'Orthodontics & Dentofacial Orthopedics', url: 'https://dental.jkkn.ac.in/academics/details-of-academic-programs/mds/orthodontics-and-dentofacial-orthopedics/' },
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
                MDS Orthodontics & <span className="text-[#0b6d41]">Dentofacial Orthopaedics</span>
              </h1>

              {/* Description */}
              <p className="text-lg text-[#46564d] mb-8 leading-relaxed">
                Transform smiles and change lives with our comprehensive 3-year postgraduate program. Master the art and science of teeth alignment, malocclusion correction, and facial aesthetics under the guidance of experienced Learning Facilitators at J.K.K. Nattraja Dental College.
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
                  sourcePage="mds-orthodontics-hero-btn"
                  programmeId={DEFAULT_PROGRAMME_BY_PAGE["mds-orthodontics"]}
                  fallbackHref="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=academics-details-of-academic-programs-mds-orthodontics-and-dentofacial-orthopedics"
                  fallbackLabel="Apply Now"
                  className="bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] text-base transition-colors inline-block text-center font-bold"
                >
                  Get Fee &amp; Seat Details
                </EnquiryButton>
                <button
                  onClick={() => document.getElementById('curriculum')?.scrollIntoView({ behavior: 'smooth' })}
                  className="font-bold px-6 sm:px-8 py-3.5 rounded-[10px] text-base transition-colors border-[1.5px] border-[#0b6d41] text-[#0b6d41] hover:bg-[#0b6d41] hover:text-white"
                >
                  View Learning Framework
                </button>
              </div>
            </div>

            {/* Right Content - Orthodontics Excellence Card */}
            <div className="relative">
              <div className="relative rounded-2xl border-4 border-[#d9e4dc] overflow-hidden">
                <Image
                  src="/images/JKKN-Dental-Clinical-Training.webp"
                  alt="Clinical training in the JKKN dental hospital, Komarapalayam"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  quality={85}
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex flex-col justify-end p-4 sm:p-6">
                  <h2 className="text-white font-semibold text-2xl lg:text-[32px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Orthodontics Excellence</h2>

                  {/* Stats Badges */}
                  <div className="flex flex-wrap justify-center gap-2">
                    <span className="text-white text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-full bg-[#032816]/70">
                      3 Years
                    </span>
                    <span className="text-white text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-full bg-[#032816]/70">
                      100% MDS Placement (2024-25)
                    </span>
                    <span className="text-white text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-full bg-[#032816]/70">
                      39+ Years Legacy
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
                <div className="text-xs text-[#46564d] uppercase font-semibold mb-1">DURATION</div>
                <div className="text-lg font-bold text-[#032816]">3 Years Full-Time</div>
              </div>
            </div>

            {/* Intake */}
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <div className="text-xs text-[#46564d] uppercase font-semibold mb-1">INTAKE</div>
                <div className="text-lg font-bold text-[#032816]">5 Seats Per Year</div>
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
                <div className="text-xs text-[#46564d] uppercase font-semibold mb-1">ADMISSION</div>
                <div className="text-lg font-bold text-[#032816]">NEET MDS Based</div>
              </div>
            </div>

            {/* Affiliation */}
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                </svg>
              </div>
              <div>
                <div className="text-xs text-[#46564d] uppercase font-semibold mb-1">AFFILIATION</div>
                <div className="text-lg font-bold text-[#032816]">TN Dr. MGR University</div>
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
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Master the Art of Creating Perfect Smiles</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Left Content */}
            <div>
              <p className="text-lg text-[#46564d] mb-6 leading-relaxed">
                The MDS in Orthodontics and Dentofacial Orthopaedics at J.K.K. Nattraja Dental College is a rigorous 3-year postgraduate program designed to transform dental graduates into highly skilled orthodontic specialists. Our program combines cutting-edge technology with evidence-based clinical training to prepare Learners for excellence in dental practice, research, and academics.
              </p>

              <p className="text-lg text-[#46564d] mb-8 leading-relaxed">
                Orthodontics focuses on diagnosing, preventing, and correcting malpositioned teeth and jaws, including irregular dental development and facial growth patterns. Our comprehensive learning framework covers fixed and removable appliances, myofunctional and orthopedic appliances, clear aligners, lingual orthodontics, and orthognathic surgery coordination.
              </p>

              {/* Features Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 text-[#032816]">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d] font-medium">Digital Orthodontics Learning Lab</span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 text-[#032816]">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d] font-medium">3D Imaging & CBCT</span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 text-[#032816]">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d] font-medium">Clear Aligner Training</span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 text-[#032816]">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d] font-medium">Research Publications</span>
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
                  <span className="text-[#46564d] font-medium">High Patient Volume</span>
                </div>
              </div>
            </div>

            {/* Right Content - Image Box */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden aspect-square">
                <Image
                  src="/images/lab-3.webp"
                  alt="Clinical teaching at the JKKN dental hospital"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  quality={80}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-center pb-8">
                  <h3 className="text-4xl md:text-5xl font-bold text-white text-center">Clinical Training</h3>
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
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Comprehensive Learning Framework</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Our learning framework is designed to provide both theoretical knowledge and extensive clinical experience in orthodontic diagnosis and treatment.
            </p>
          </div>

          {/* Year Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Year 1 */}
            <div className="p-5 sm:p-7 text-[#032816] bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="rounded-full px-4 py-2 inline-block mb-6 bg-[#e4f3ea] text-[#032816]">
                <span className="font-semibold">Year 1</span>
              </div>
              <h3 className="text-xl font-bold mb-6">Foundation & Basic Sciences</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0 text-[#032816]">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d]">Applied Basic Sciences & Anatomy</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0 text-[#032816]">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d]">Growth & Development of Craniofacial Complex</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0 text-[#032816]">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d]">Biomechanics & Biomaterials</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0 text-[#032816]">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d]">Cephalometrics & Radiographic Analysis</span>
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
                  <span className="text-[#46564d]">Clinical Case Observation</span>
                </li>

                <li className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0 text-[#032816]">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d]">Dissertation Work Initiation</span>
                </li>
              </ul>
            </div>

            {/* Year 2 */}
            <div className="p-5 sm:p-7 text-[#032816] bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="rounded-full px-4 py-2 inline-block mb-6 bg-[#e4f3ea] text-[#032816]">
                <span className="font-semibold">Year 2</span>
              </div>
              <h3 className="text-xl font-bold mb-6">Clinical Training</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d]">Fixed Orthodontic Appliances & Techniques</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d]">Removable & Functional Appliances</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d]">Dentofacial Orthopaedics</span>
                </li>


                <li className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d]">Preventive and Interceptive Orthodontic Treatments</span>
                </li>


                <li className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d]">Treatment Planning & Case Selection</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d]">TMJ Disorders & Management</span>
                </li>
             
              </ul>
            </div>

            {/* Year 3 */}
            <div className="p-5 sm:p-7 text-[#032816] bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="rounded-full px-4 py-2 inline-block mb-6 bg-[#e4f3ea] text-[#032816]">
                <span className="font-semibold">Year 3</span>
              </div>
              <h3 className="text-xl font-bold mb-6">Advanced Practice</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0 text-[#032816]">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d]">Clear Aligner Therapy (Invisalign)</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0 text-[#032816]">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d]">Lingual Orthodontics</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0 text-[#032816]">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d]">Orthognathic Surgery Coordination</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0 text-[#032816]">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d]">Cleft Lip & Palate Management</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0 text-[#032816]">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-[#46564d]">Dissertation Completion</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#0b6d41] rounded-full p-1 mt-1 flex-shrink-0 text-[#032816]">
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
      </section>

      {/* Learning Outcomes Section */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em] mb-3">WHAT YOU'LL ACHIEVE</p>
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Learning Outcomes</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Our graduates are equipped with comprehensive skills to excel in clinical practice, research, and academic leadership in orthodontics.
            </p>
          </div>

          {/* Outcomes Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Clinical Competencies */}
            <div className="p-5 sm:p-7 transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                  <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#032816] mb-4">Clinical Competencies</h3>
              <ul className="space-y-3 text-[#46564d]">
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span>Advanced bracket bonding & wire bending</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span>Clear aligner case management</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span>Complex malocclusion treatment</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span>Surgical orthodontics coordination</span>
                </li>
              </ul>
            </div>

            {/* Diagnostic Skills */}
            <div className="p-5 sm:p-7 transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#032816] mb-4">Diagnostic Skills</h3>
              <ul className="space-y-3 text-[#46564d]">
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span>Cephalometric analysis mastery</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span>3D imaging interpretation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span>Growth prediction & assessment</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span>Comprehensive treatment planning</span>
                </li>
              </ul>
            </div>

            {/* Professional Development */}
            <div className="p-5 sm:p-7 transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#032816] mb-4">Professional Development</h3>
              <ul className="space-y-3 text-[#46564d]">
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span>Research methodology & publication</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span>Digital workflow management</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span>Practice setup & management</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0b6d41] mt-1">•</span>
                  <span>Ethical decision making</span>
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
              Review the qualifications and documents required for admission to the MDS Orthodontics program.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Eligibility Requirements */}
            <div className="p-5 sm:p-7 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                  <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                    <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#032816]">Eligibility Requirements</h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <div className="font-bold text-lg rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 bg-[#0b6d41] text-white">
                    1
                  </div>
                  <p className="text-[#46564d] pt-1">
                    BDS degree from a NDC-recognized dental college
                  </p>
                </div>

                <div className="flex items-start gap-4 p-4 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <div className="font-bold text-lg rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 bg-[#0b6d41] text-white">
                    2
                  </div>
                  <p className="text-[#46564d] pt-1">
                    Completion of 1-year compulsory rotating internship
                  </p>
                </div>

                <div className="flex items-start gap-4 p-4 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <div className="font-bold text-lg rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 bg-[#0b6d41] text-white">
                    3
                  </div>
                  <p className="text-[#46564d] pt-1">
                    Valid registration with State Dental Council or NDC
                  </p>
                </div>

                <div className="flex items-start gap-4 p-4 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <div className="font-bold text-lg rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 bg-[#0b6d41] text-white">
                    4
                  </div>
                  <p className="text-[#46564d] pt-1">
                    Qualified NEET MDS entrance examination
                  </p>
                </div>

                <div className="flex items-start gap-4 p-4 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <div className="font-bold text-lg rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 bg-[#0b6d41] text-white">
                    5
                  </div>
                  <p className="text-[#46564d] pt-1">
                    No upper age limit for admission
                  </p>
                </div>
              </div>
            </div>

            {/* Required Documents */}
            <div className="p-5 sm:p-7 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                  <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#032816]">Required Documents</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="p-4 flex items-start gap-3 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <svg className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-[#46564d] text-sm">BDS Degree Certificate</span>
                </div>

                <div className="p-4 flex items-start gap-3 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <svg className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-[#46564d] text-sm">NEET MDS Score Card</span>
                </div>

                <div className="p-4 flex items-start gap-3 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <svg className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-[#46564d] text-sm">Internship Certificate</span>
                </div>

                <div className="p-4 flex items-start gap-3 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <svg className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-[#46564d] text-sm">NDC/State Registration</span>
                </div>

                <div className="p-4 flex items-start gap-3 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <svg className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-[#46564d] text-sm">Migration Certificate</span>
                </div>

                <div className="p-4 flex items-start gap-3 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <svg className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-[#46564d] text-sm">Transfer Certificate</span>
                </div>

                <div className="p-4 flex items-start gap-3 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <svg className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-[#46564d] text-sm">ID Proof (Aadhar/Passport)</span>
                </div>

                <div className="p-4 flex items-start gap-3 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <svg className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-[#46564d] text-sm">Passport Size Photos</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Department Facilities Section */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em] mb-3">WORLD-CLASS INFRASTRUCTURE</p>
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Department Facilities</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Our state-of-the-art facilities provide Learners with hands-on experience using the latest orthodontic technology and equipment.
            </p>
          </div>

          {/* Facilities Grid */}
          <div className="grid md:grid-cols-2 gap-6 md:[&>*:last-child]:col-span-2">
            {/* Digital Orthodontics Lab */}
            <div className="p-5 sm:p-7 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                  <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.804A1 1 0 0113 18H7a1 1 0 01-.707-1.707l.804-.804L7.22 15H5a2 2 0 01-2-2V5zm5.771 7H5V5h10v7H8.771z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#032816]">Digital Orthodontics Learning Lab</h3>
              </div>
              <p className="text-[#46564d] leading-relaxed">
                Advanced digital workflow with CAD/CAM systems, 3D printing for aligners and models, and digital treatment planning software for precise orthodontic care.
              </p>
            </div>

            {/* CBCT & 3D Imaging Center */}
            <div className="p-5 sm:p-7 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                  <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#032816]">CBCT & 3D Imaging Center</h3>
              </div>
              <p className="text-[#46564d] leading-relaxed">
                Cone Beam Computed Tomography for detailed craniofacial imaging, digital cephalometric analysis, and comprehensive diagnostic imaging capabilities.
              </p>
            </div>

            {/* Wire Bending Laboratory */}
            <div className="p-5 sm:p-7 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                  <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                    <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#032816]">Wire Bending Learning Lab</h3>
              </div>
              <p className="text-[#46564d] leading-relaxed">
                Dedicated preclinical learning lab with typodont stations for mastering wire bending techniques, bracket positioning, and appliance fabrication skills.
              </p>
            </div>

            {/* Clinical Treatment Unit */}
            <div className="p-5 sm:p-7 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                  <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#032816]">Clinical Treatment Unit</h3>
              </div>
              <p className="text-[#46564d] leading-relaxed">
                Modern dental chairs with integrated orthodontic equipment, including light-cure units, bracket positioning guides, and patient management systems.
              </p>
            </div>

            {/* Research & Library */}
            <div className="p-5 sm:p-7 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                  <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#032816]">Research & Learning Commons</h3>
              </div>
              <p className="text-[#46564d] leading-relaxed">
                Comprehensive digital learning commons with access to international orthodontic journals, research databases, and latest publications for evidence-based practice.
              </p>
            </div>

            {/* Seminar & Conference Hall */}
            <div className="p-5 sm:p-7 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                  <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#032816]">Seminar & Conference Hall</h3>
              </div>
              <p className="text-[#46564d] leading-relaxed">
                State-of-the-art seminar hall equipped with AV facilities for case presentations, journal clubs, guest learning sessions, and continuing education programs.
              </p>
            </div>



             {/* Seminar & Conference Hall */}
             <div className="p-5 sm:p-7 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                  <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#032816]">JKKN Align Studio</h3>
              </div>
              <p className="text-[#46564d] leading-relaxed">
              JKKN Align Studio is an in-house clear aligner facility where treatment planning is aided by artificial intelligence for precise, personalized orthodontic care. It delivers efficient, cost-effective aligner therapy through advanced digital and AI-driven workflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Department Gallery Section */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em] mb-3">CAMPUS LIFE</p>
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Department Gallery</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Explore our modern facilities, clinical settings, and vibrant academic environment.
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 max-md:[&>*:last-child]:col-span-2">
            {/* Clinical Setup */}
            <div className="rounded-[10px] flex items-center min-h-[56px] px-5 py-3 bg-[#e4f3ea]">
              <h3 className="text-[#032816] font-semibold text-sm sm:text-base">Clinical Setup</h3>
            </div>

            {/* Digital Lab */}
            <div className="rounded-[10px] flex items-center min-h-[56px] px-5 py-3 bg-[#e4f3ea]">
              <h3 className="text-[#032816] font-semibold text-sm sm:text-base">Digital Learning Lab</h3>
            </div>

            {/* CBCT Center */}
            <div className="rounded-[10px] flex items-center min-h-[56px] px-5 py-3 bg-[#e4f3ea]">
              <h3 className="text-[#032816] font-semibold text-sm sm:text-base">CBCT Center</h3>
            </div>

            {/* Wire Lab */}
            <div className="rounded-[10px] flex items-center min-h-[56px] px-5 py-3 bg-[#e4f3ea]">
              <h3 className="text-[#032816] font-semibold text-sm sm:text-base">Wire Learning Lab</h3>
            </div>

            {/* Seminar Hall */}
            <div className="rounded-[10px] flex items-center min-h-[56px] px-5 py-3 bg-[#e4f3ea]">
              <h3 className="text-[#032816] font-semibold text-sm sm:text-base">Seminar Hall</h3>
            </div>

            {/* Patient Care */}
            <div className="rounded-[10px] flex items-center min-h-[56px] px-5 py-3 bg-[#e4f3ea]">
              <h3 className="text-[#032816] font-semibold text-sm sm:text-base">Patient Care</h3>
            </div>

            {/* Research Lab */}
            <div className="rounded-[10px] flex items-center min-h-[56px] px-5 py-3 bg-[#e4f3ea]">
              <h3 className="text-[#032816] font-semibold text-sm sm:text-base">Research Learning Lab</h3>
            </div>

            {/* Library */}
            <div className="rounded-[10px] flex items-center min-h-[56px] px-5 py-3 bg-[#e4f3ea]">
              <h3 className="text-[#032816] font-semibold text-sm sm:text-base">Learning Commons</h3>
            </div>

              {/* JKKN Align Studio */}
              <div className="rounded-[10px] flex items-center min-h-[56px] px-5 py-3 bg-[#e4f3ea]">
              <h3 className="text-[#032816] font-semibold text-sm sm:text-base">JKKN Align Studio</h3>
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
              MDS Orthodontics opens doors to diverse and rewarding career paths in dental healthcare.
            </p>
          </div>

          {/* Career Cards Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Private Practice */}
            <div className="p-8 transition-colors duration-300 bg-white border border-[#d9e4dc] rounded-[14px] hover:border-[#0b6d41]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#032816] mb-4">Private Practice</h3>
              <p className="text-[#46564d] leading-relaxed">
                Establish your own orthodontic clinic or join an established practice. High demand for orthodontic specialists with excellent earning potential.
              </p>
            </div>

            {/* Academic Career */}
            <div className="p-8 transition-colors duration-300 bg-white border border-[#d9e4dc] rounded-[14px] hover:border-[#0b6d41]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#032816] mb-4">Academic Career</h3>
              <p className="text-[#46564d] leading-relaxed">
                Join dental colleges as Learning Facilitator, pursue PhD/MOrtho/IBO, contribute to dental education and research, and shape future orthodontists.
              </p>
            </div>

            {/* Hospital Consultant */}
            <div className="p-8 transition-colors duration-300 bg-white border border-[#d9e4dc] rounded-[14px] hover:border-[#0b6d41]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#032816] mb-4">Hospital Consultant</h3>
              <p className="text-[#46564d] leading-relaxed">
              Serve as an Orthodontist or Aligner Consultant in multispecialty hospitals, corporate dental chains, and government healthcare institutions.              </p>
            </div>

            {/* International Practice */}
            <div className="p-8 transition-colors duration-300 bg-white border border-[#d9e4dc] rounded-[14px] hover:border-[#0b6d41]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#032816] mb-4">International Practice</h3>
              <p className="text-[#46564d] leading-relaxed">
                Pursue international licensing and practice opportunities in countries with high demand for qualified orthodontic specialists.
              </p>
            </div>

            {/* Research & Innovation */}
            <div className="p-8 transition-colors duration-300 bg-white border border-[#d9e4dc] rounded-[14px] hover:border-[#0b6d41]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7 2a1 1 0 00-.707 1.707L7 4.414v3.758a1 1 0 01-.293.707l-4 4C.817 14.769 2.156 18 4.828 18h10.343c2.673 0 4.012-3.231 2.122-5.121l-4-4A1 1 0 0113 8.172V4.414l.707-.707A1 1 0 0013 2H7zm2 6.172V4h2v4.172a3 3 0 00.879 2.12l1.027 1.028a4 4 0 00-2.171.102l-.47.156a4 4 0 01-2.53 0l-.563-.187a1.993 1.993 0 00-.114-.035l1.063-1.063A3 3 0 009 8.172z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#032816] mb-4">Research & Innovation</h3>
              <p className="text-[#46564d] leading-relaxed">
                Contribute to orthodontic research, develop new treatment techniques, and collaborate with aligner companies and dental product manufacturers.
              </p>
            </div>

            {/* Armed Forces Dental Corps */}
            <div className="p-8 transition-colors duration-300 bg-white border border-[#d9e4dc] rounded-[14px] hover:border-[#0b6d41]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#032816] mb-4">Armed Forces Dental Corps</h3>
              <p className="text-[#46564d] leading-relaxed">
                Join Indian Army, Navy, or Air Force Dental Corps as an orthodontic specialist with excellent career progression and benefits.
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
            <p className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em] mb-3">INVESTMENT IN YOUR FUTURE</p>
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Fee Structure</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Transparent and competitive fee structure with flexible payment options and scholarship opportunities.
            </p>
          </div>

          {/* Fee Table */}
          <div className="overflow-x-auto">
            <table className="w-full bg-[#f3f9f5] rounded-2xl overflow-hidden min-w-[640px] text-xs sm:text-base">
              <thead>
                <tr className="bg-[#e4f3ea] text-[#032816]">
                  <th className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-left text-xs sm:text-sm md:text-lg font-bold">FEE COMPONENT</th>
                  <th className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-xs sm:text-sm md:text-lg font-bold">YEAR 1</th>
                  <th className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-xs sm:text-sm md:text-lg font-bold">YEAR 2</th>
                  <th className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-xs sm:text-sm md:text-lg font-bold">YEAR 3</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d9e4dc]">
                <tr className="hover:bg-[#f3f9f5] transition-colors duration-200">
                  <td className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-[#46564d] font-medium text-xs sm:text-sm md:text-base">Tuition Fee</td>
                  <td className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-[#032816] font-semibold text-xs sm:text-sm md:text-base">₹8,00,000</td>
                  <td className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-[#032816] font-semibold text-xs sm:text-sm md:text-base">₹8,00,000</td>
                  <td className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-[#032816] font-semibold text-xs sm:text-sm md:text-base">₹8,00,000</td>
                </tr>
                <tr className="hover:bg-[#f3f9f5] transition-colors duration-200">
                  <td className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-[#46564d] font-medium text-xs sm:text-sm md:text-base">Admission Fee (One-time)</td>
                  <td className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-[#032816] font-semibold text-xs sm:text-sm md:text-base">₹50,000</td>
                  <td className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-[#46564d] text-xs sm:text-sm md:text-base">-</td>
                  <td className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-[#46564d] text-xs sm:text-sm md:text-base">-</td>
                </tr>
                <tr className="hover:bg-[#f3f9f5] transition-colors duration-200">
                  <td className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-[#46564d] font-medium text-xs sm:text-sm md:text-base">Laboratory & Clinical Fee</td>
                  <td className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-[#032816] font-semibold text-xs sm:text-sm md:text-base">₹75,000</td>
                  <td className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-[#032816] font-semibold text-xs sm:text-sm md:text-base">₹75,000</td>
                  <td className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-[#032816] font-semibold text-xs sm:text-sm md:text-base">₹75,000</td>
                </tr>
                <tr className="hover:bg-[#f3f9f5] transition-colors duration-200">
                  <td className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-[#46564d] font-medium text-xs sm:text-sm md:text-base">Library & Digital Resources</td>
                  <td className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-[#032816] font-semibold text-xs sm:text-sm md:text-base">₹25,000</td>
                  <td className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-[#032816] font-semibold text-xs sm:text-sm md:text-base">₹25,000</td>
                  <td className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-[#032816] font-semibold text-xs sm:text-sm md:text-base">₹25,000</td>
                </tr>
                <tr className="hover:bg-[#f3f9f5] transition-colors duration-200">
                  <td className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-[#46564d] font-medium text-xs sm:text-sm md:text-base">Examination Fee</td>
                  <td className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-[#032816] font-semibold text-xs sm:text-sm md:text-base">₹15,000</td>
                  <td className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-[#032816] font-semibold text-xs sm:text-sm md:text-base">₹15,000</td>
                  <td className="px-2.5 sm:px-4 md:px-8 py-4 md:py-6 text-[#032816] font-semibold text-xs sm:text-sm md:text-base">₹15,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Fee Note */}
          <div className="mt-8 bg-[#f3f9f5] border-l-4 border-[#d9e4dc] p-6 rounded-r-lg">
            <div className="flex items-start gap-4">
              <svg className="w-6 h-6 text-[#0b6d41] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <p className="text-[#46564d] leading-relaxed">
                Fees are subject to annual revision as per university guidelines. Scholarship and education loan assistance available. Hostel accommodation available at additional cost. Contact the admissions office for detailed fee breakdown and payment schedule.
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
            <p className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em] mb-3">HAVE QUESTIONS?</p>
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Frequently Asked Questions</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Find answers to common questions about the MDS Orthodontics program at JKKN.
            </p>
          </div>

          {/* FAQ Items */}
          <div className="grid gap-3 lg:grid-cols-2 lg:items-start lg:gap-x-6 lg:[&>*:last-child:nth-child(odd)]:col-span-2">
            {/* FAQ 1 */}
            <details className="group overflow-hidden transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <summary className="flex items-center justify-between cursor-pointer font-bold text-[#032816] px-5 py-4 gap-4 min-h-[56px] text-base">
                What is the duration of the MDS Orthodontics program?
                <svg className="w-6 h-6 text-[#0b6d41] transition-transform duration-300 group-open:rotate-180" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </summary>
              <div className="px-6 pb-6 text-[#46564d] leading-relaxed border-t border-[#d9e4dc] pt-4">
                The MDS in Orthodontics and Dentofacial Orthopaedics is a 3-year full-time postgraduate program that includes theoretical coursework, extensive clinical training with live patients, and a mandatory dissertation that contributes to orthodontic research.
              </div>
            </details>

            {/* FAQ 2 */}
            <details className="group overflow-hidden transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <summary className="flex items-center justify-between cursor-pointer font-bold text-[#032816] px-5 py-4 gap-4 min-h-[56px] text-base">
                What is the admission process for MDS Orthodontics?
                <svg className="w-6 h-6 text-[#0b6d41] transition-transform duration-300 group-open:rotate-180" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </summary>
              <div className="px-6 pb-6 text-[#46564d] leading-relaxed border-t border-[#d9e4dc] pt-4">
                Admission is based on NEET MDS scores conducted by the National Board of Examinations. Candidates must qualify the national entrance examination and participate in state-level or institutional counseling. Seats are allocated based on merit ranking.
              </div>
            </details>

            {/* FAQ 3 */}
            <details className="group overflow-hidden transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <summary className="flex items-center justify-between cursor-pointer font-bold text-[#032816] px-5 py-4 gap-4 min-h-[56px] text-base">
                What clinical exposure will I receive during the program?
                <svg className="w-6 h-6 text-[#0b6d41] transition-transform duration-300 group-open:rotate-180" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </summary>
              <div className="px-6 pb-6 text-[#46564d] leading-relaxed border-t border-[#d9e4dc] pt-4">
                Learners receive extensive hands-on clinical training with a high patient volume. You will manage complete orthodontic cases from diagnosis to retention, work with various appliance systems including fixed braces, clear aligners, and functional appliances, and participate in interdisciplinary treatment planning.
              </div>
            </details>

            {/* FAQ 4 */}
            <details className="group overflow-hidden transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <summary className="flex items-center justify-between cursor-pointer font-bold text-[#032816] px-5 py-4 gap-4 min-h-[56px] text-base">
                What are the career prospects after completing MDS Orthodontics?
                <svg className="w-6 h-6 text-[#0b6d41] transition-transform duration-300 group-open:rotate-180" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </summary>
              <div className="px-6 pb-6 text-[#46564d] leading-relaxed border-t border-[#d9e4dc] pt-4">
                Graduates can establish private practice, join academic institutions as Learning Facilitators, work as hospital consultants, pursue research careers, or join armed forces dental corps. The specialty offers excellent earning potential with high demand for qualified orthodontists both in India and internationally.
              </div>
            </details>

            {/* FAQ 5 */}
            <details className="group overflow-hidden transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <summary className="flex items-center justify-between cursor-pointer font-bold text-[#032816] px-5 py-4 gap-4 min-h-[56px] text-base">
                Is clear aligner training included in the learning framework?
                <svg className="w-6 h-6 text-[#0b6d41] transition-transform duration-300 group-open:rotate-180" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </summary>
              <div className="px-6 pb-6 text-[#46564d] leading-relaxed border-t border-[#d9e4dc] pt-4">
                Yes, our learning framework includes comprehensive training in clear aligner therapy including Invisalign and JKKN Align Studio. Learners gain hands-on experience in digital treatment planning, aligner case selection, and managing aligner patients from start to finish.
              </div>
            </details>

            {/* FAQ 6 */}
            <details className="group overflow-hidden transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <summary className="flex items-center justify-between cursor-pointer font-bold text-[#032816] px-5 py-4 gap-4 min-h-[56px] text-base">
                What research opportunities are available?
                <svg className="w-6 h-6 text-[#0b6d41] transition-transform duration-300 group-open:rotate-180" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </summary>
              <div className="px-6 pb-6 text-[#46564d] leading-relaxed border-t border-[#d9e4dc] pt-4">
                Learners are encouraged to publish research papers in indexed journals and present at national and international conferences. Our department provides mentorship for dissertation work, access to research facilities, and support for innovative research projects in orthodontics.
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* Accreditations Section */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em] mb-3">RECOGNITION & ACCREDITATION</p>
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Our Accreditations</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Our programs are recognized by leading regulatory bodies ensuring quality education.
            </p>
          </div>

          {/* Accreditation Badges */}
          <div className="grid sm:grid-cols-2 gap-4 lg:grid-cols-4">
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


            {/* IOS */}
            <div className="flex items-center gap-4 p-5 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex h-16 w-16 flex-none items-center justify-center rounded-[10px] bg-[#0b6d41] text-white">
                <span className="text-base font-bold text-white">IOS</span>
              </div>
              <h3 className="font-bold text-[#032816] text-sm sm:text-base leading-snug">Indian Orthodontic Society</h3>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#e4f3ea]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Begin Your Journey to Becoming an Orthodontic Specialist
          </h2>
          <p className="text-[#032816] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Join our prestigious MDS program and transform your career with world-class training at J.K.K. Nattraja Dental College.
          </p>

          <div className="flex flex-wrap gap-6">
            <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=academics-details-of-academic-programs-mds-orthodontics-and-dentofacial-orthopedics" target="_blank" rel="noopener noreferrer" className="px-6 sm:px-8 py-3.5 rounded-[10px] text-base transition-colors text-center bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] font-bold">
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
<h2 className="text-white font-semibold text-2xl lg:text-[38px] leading-[1.18] tracking-[-0.018em] text-balance mb-2 lg:mb-4">Get MDS Orthodontics Fee &amp; Seat Details</h2>
          <p className="text-white/80 text-sm sm:text-base lg:text-lg leading-[1.65] text-pretty mb-6 lg:mb-0">Fill your details, then call or WhatsApp our admission team right away.</p>
</div>
          <DentalEnquiryForm sourcePage="mds-orthodontics" defaultProgrammeId={DEFAULT_PROGRAMME_BY_PAGE["mds-orthodontics"]} />
        </div>
      </section>

      <MdsSpecialityNav current="orthodontics-and-dentofacial-orthopedics" />

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
