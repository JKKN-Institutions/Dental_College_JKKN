'use client';

import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import MDSComparisonTables from '@/components/mds/MDSComparisonTables';
import {
  generateBreadcrumbSchema,
  generateSpeakableWebPageSchema,
  generateFAQSchema,
  generateEducationalOrganizationSchema,
  generateMDSCourseSchema,
  generateHowToSchema,
} from '@/lib/metadata';
import DentalEnquiryForm from "@/components/lead/DentalEnquiryForm";
import EnquiryButton from "@/components/lead/EnquiryButton";
import { TN_MDS_FEE_SOURCE } from '@/data/tnMdsFees';
import { collegeFacts } from '@/data/collegeFacts';

// 2026-12-09 (Dental Medium top 30): the State's MDS fee notice, read that day. One page, one notice:
// amounts by minority / non-minority college, quota and clinical / para-clinical speciality - NOT
// college-wise. The amounts stay in the PDF (user's choice 2026-12-09: "Amount illa, answer + PDF link").
const TN_MDS_FEE_NOTICE = {
  number: 'Notification No.1152/SCS1(1)/2026',
  dated: '28.08.2026',
  url: 'https://tnmedicalselection.net/news/30082026222317.pdf',
  checkedOn: '9 December 2026',
} as const;

// FAQ data — shared between FAQPage schema and rendered FAQ section
const mdsFAQs = [
  {
    question: "What is MDS (Master of Dental Surgery)?",
    answer:
      "MDS (Master of Dental Surgery) is a 3-year postgraduate dental program that provides specialized training in specific areas of dentistry. It is the highest clinical degree in dental sciences, preparing graduates for specialized practice, academic careers, and advanced research in their chosen field.",
  },
  {
    // 2026-12-09 info FAQ (GL6-406): "how many years is mds course in india" (4 mobile impr @ 4), "mds course
    // duration" (1 @ 3) - Part1 report info list. Google's page for "mds how many years" is the MDS three-years
    // blog (desktop #3, 2026-12-09), which already answers it; this states the number on the course page too.
    question: "How many years is the MDS course?",
    voice: "MDS evlo varusham padikkanum?",
    answer:
      "MDS is a 3-year full-time postgraduate course in India, taken after BDS. BDS itself takes 5 years including the 1-year compulsory internship, so BDS and MDS together take 8 years. At JKKN Dental College the 3-year MDS runs in 5 specialities with 18 seats.",
  },
  {
    question: "What MDS specializations are available at JKKN?",
    answer:
      "JKKN Dental College offers 5 NDC-permitted MDS specializations: Endodontics (Conservative Dentistry), Prosthodontics (Crown & Bridge), Periodontics (Oral Implantology), Oral Medicine & Radiology, and Orthodontics (Dentofacial Orthopedics). A total of 18 seats are available annually across all specializations.",
  },
  {
    question: "What is the eligibility for MDS admission?",
    answer:
      "Candidates must hold a BDS degree from a NDC-recognized institution, complete one-year compulsory rotating internship, have permanent State Dental Council registration, and qualify NEET MDS entrance examination with a valid score meeting current cutoff norms.",
  },
  {
    question: "What are the career opportunities after MDS?",
    answer:
      "MDS graduates can establish specialty private practices, join multi-specialty clinics and hospitals, pursue academic careers as Learning Facilitators, work in corporate dental chains or government hospitals, or practise abroad after clearing that country's dental licensing exam. Many also become consultants for dental product companies or pursue research careers.",
  },
  {
    question: "Is JKKN Dental College MDS program recognized?",
    answer:
      "Yes. All five MDS specialities at JKKN Dental College are permitted by the National Dental Commission (NDC), formerly the Dental Council of India, for 2026-27: 18 seats, of which 7 are recognised and 11 approved. The college is affiliated with The Tamil Nadu Dr. M.G.R. Medical University and maintains NAAC accreditation (A), ensuring national recognition for all graduates.",
  },
  {
    question: "How many MDS seats are there in Tamil Nadu?",
    answer:
      "Tamil Nadu has 435 sanctioned MDS seats across 19 dental colleges affiliated to The Tamil Nadu Dr. M.G.R. Medical University for the academic year 2025-26 — 2 government colleges holding 79 seats and 17 self-financing colleges holding 356. Deemed-to-be universities such as Saveetha and SRM award their own degrees and are not in that matrix. JKKN Dental College holds 18 of the 435 seats across 5 specialisations.",
  },
  {
    question: "What is the MDS course fees in Tamil Nadu?",
    answer:
      "Tamil Nadu’s MDS prospectuses for 2026-27 put the fee in Government Institutions at As Per Government Norm. For self-financing colleges, on government-quota and management or NRI seats alike, the prospectuses state the tuition is fixed by the Committee on Fixation of Fees in respect of Self-Financing Professional Colleges and publish no figure; the amounts for self-financing colleges were published separately in the Selection Committee’s MDS fee structure notice for 2026-27 (Notification No.1152/SCS1(1)/2026, dated 28.08.2026). Security deposits: As Per Government Norm for government colleges and for government-quota seats in self-financing colleges, and ₹2,00,000 for management quota. Source: Selection Committee, Directorate of Medical Education and Research, MDS Prospectus 2026-2027.",
  },
  {
    // 2026-12-09: "mds management quota fees in tamilnadu" (50 mobile impr @ 1.86) and "mds management
    // quota fees" (20 @ 4.40) had no question of their own. No amount here (user's choice 2026-12-09).
    question: "What is the MDS management quota fee in Tamil Nadu for 2026-27?",
    voice: "MDS management quota fees evlo?",
    answer:
      "In Tamil Nadu's self-financing dental colleges, the 2026-27 MDS management-quota fee (including NRI seats) is fixed by the Fee Fixation Committee. The Selection Committee published the amounts in its MDS fee structure notice, Notification No.1152/SCS1(1)/2026 dated 28.08.2026: they differ between minority and non-minority colleges and between clinical and para-clinical specialities, not college by college. The notice is linked on this page as a PDF, and JKKN Dental College's own MDS fee is on its fee structure page.",
  },
  {
    // 2026-12-09: "mds self financing fees in tamilnadu pdf" (15 @ 2.27), "mds fees structure in tamilnadu"
    // (44 @ 3.66), "mds fees structure" (27 @ 3.74), "fee structure for mds in private colleges" (12 @ 3.92).
    question: "Where is the MDS fee structure for Tamil Nadu private colleges (PDF)?",
    voice: "MDS fees structure PDF enga kidaikkum?",
    answer:
      "The official MDS fee structure for 2026-27 is the Selection Committee's one-page notice, Notification No.1152/SCS1(1)/2026 dated 28.08.2026, published as a PDF on tnmedicalselection.net. It covers self-financing (private) dental colleges, for government-quota and management-quota seats, separately for minority and non-minority colleges and for clinical and para-clinical MDS. Government dental colleges charge As Per Government Norm. The fee rules for each quota are in the two MDS prospectuses for 2026-27, issued under G.O.(D) No.665 and No.663.",
  },
  {
    question: "Which are the top MDS dental colleges in Tamil Nadu?",
    answer:
      "No published source ranks MDS programmes. The only published ranking of dental institutions is NIRF, the Ministry of Education's national framework, and it ranks the institution as a whole, not its MDS course. Its 2025 dental ranking places nine Tamil Nadu institutions in the national top 40: Saveetha (2), SRM Dental College (8), Sri Ramachandra (13), Amrita Coimbatore (14), Meenakshi (16), Sree Balaji (27), Dr. M.G.R. Educational and Research Institute (30), Chettinad (32) and SRM Kattankulathur (39). JKKN Dental College & Hospital, Komarapalayam, is not in the 2025 list; it holds 18 MDS seats across 5 specialisations, affiliated to The Tamil Nadu Dr. M.G.R. Medical University. Source: NIRF India Rankings 2025: Dental, nirfindia.org.",
  },
];

// Admission steps for HowTo schema
const mdsAdmissionSteps = [
  {
    name: "Complete BDS Degree",
    text: "Complete a Bachelor of Dental Surgery (BDS) degree from a National Dental Commission (NDC) recognized dental college, including a 1-year compulsory rotating internship.",
  },
  {
    name: "Register with State Dental Council",
    text: "Obtain permanent registration with any State Dental Council in India, which is mandatory for MDS admission in Tamil Nadu.",
  },
  {
    name: "Apply for NEET MDS",
    text: "Register for the NEET MDS entrance examination conducted by the National Board of Examinations in Medical Sciences (NBEMS) on the official NBEMS portal.",
  },
  {
    name: "Qualify NEET MDS",
    text: "Appear for and qualify NEET MDS with a score above the annual cutoff. The cutoff varies each year based on the number of candidates and available seats.",
  },
  {
    name: "Apply for Counselling",
    text: "Register with the Tamil Nadu Selection Committee (DME&R) for government-quota or management-quota counselling. Submit required documents and pay the counselling fee.",
  },
  {
    name: "Participate in Seat Allotment",
    text: "Choose your preferred MDS college (such as JKKN Dental College) and specialization during counselling rounds. Seat allotment is based on NEET MDS rank, category, and seat availability.",
  },
  {
    name: "Complete Admission at JKKN Dental College",
    text: "Upon seat allotment at JKKN Dental College, complete document verification, pay the prescribed fees, and enroll in your chosen MDS specialization to begin your 3-year postgraduate dental program.",
  },
];

export default function MDSProgram() {
  // Enriched Course schema with offers, courseInstance, educationalLevel
  const mdsSchema = generateMDSCourseSchema();

  // Breadcrumb schema
  const breadcrumbSchema = generateBreadcrumbSchema(
    '/academics/details-of-academic-programs/mds'
  );

  // FAQPage schema from shared FAQ data (was MISSING before)
  const faqSchema = generateFAQSchema(mdsFAQs);

  // EducationalOrganization schema for entity + knowledge panel
  const eduOrgSchema = generateEducationalOrganizationSchema();


  // HowTo schema for admission process
  const admissionHowToSchema = generateHowToSchema({
    name: "How to Get MDS Admission in Tamil Nadu at JKKN Dental College",
    description:
      "Step-by-step guide to securing MDS admission at JKKN Dental College, Tamil Nadu — from BDS completion to final enrollment in a 3-year postgraduate dental program.",
    steps: mdsAdmissionSteps,
  });

  // Expanded Speakable schema for voice search (added .mds-direct-answer,
  // table captions, hero description)
  const speakableSchema = generateSpeakableWebPageSchema({
    title:
      'MDS Fees in Private Colleges, Tamil Nadu 2026-27 | JKKN Dental College & Hospital',
    description:
      '3-year postgraduate MDS program with 18 seats across 5 NDC-permitted specializations at JKKN Dental College & Hospital, Tamil Nadu. NAAC-accredited (A), affiliated to TN Dr. MGR Medical University.',
    url: 'https://dental.jkkn.ac.in/academics/details-of-academic-programs/mds/',
    speakableCssSelectors: [
      'h1',
      '.hero-description',
      '.mds-direct-answer',
      'article p',
      'details div',
    ],
  });

  return (
    <main className="overflow-x-hidden">
      <StructuredData data={eduOrgSchema} />
      <StructuredData data={mdsSchema} />
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <StructuredData data={admissionHowToSchema} />
      <StructuredData data={speakableSchema} />
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 sm:px-6 pt-8 pb-12 md:pt-12 lg:pb-16 bg-white">
        {/* Background Pattern */}
        

        <div className="max-w-7xl mx-auto relative z-10 lg:grid lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-x-14 lg:grid-rows-[auto_auto_1fr]">
          <div className="grid lg:grid-cols-2 gap-5 lg:gap-12 items-start lg:contents">
            {/* Left Content */}
            <div>
              {/* NDC Badge */}
              <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 bg-[#e4f3ea] text-[#032816]">
                <svg className="shrink-0 w-5 h-5 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-[#0b6d41] font-semibold text-sm">NAAC Accredited (A) · NDC (formerly DCI) Approved</span>
              </div>

              {/* Heading — user's choice 2026-10-21: JKKN first, the fees keyword kept. The old H1
                  ("MDS Fees in Private Colleges ... and the three-year total") read as a general
                  article and promised a total the page never showed; the total is now right below. */}
              <h1 className="text-[#032816] text-[clamp(24px,7vw,32px)] md:text-[34px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4 lg:text-[46px]">
                MDS at JKKN Dental College,{' '}
                <span className="text-[#0b6d41]">Tamil Nadu 2026-27</span>
                <span className="sr-only"> — </span>
                <span className="block text-2xl md:text-3xl lg:text-4xl font-semibold text-[#46564d] mt-3">
                  Fees, 18 seats and 5 specialities
                </span>
              </h1>

              {/* MDS proof + the three-year total (marketing audit M2 / M3, 2026-10-21). Tuition is the
                  site's own published management-quota fee, Rs 8,50,000 a year for every speciality
                  (/fees-structure/); 3 x 8,50,000 = 25,50,000. Placement: JKKN's NIRF 2026 filing. */}
              <div className="p-4 sm:p-5 text-sm sm:text-base text-[#46564d] space-y-2 bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px]">
                <p>
                  <strong className="text-[#0b6d41]">Management quota tuition 2026-27:</strong> Rs 8,50,000 a year, the same for
                  all 5 specialities &mdash; Rs 25,50,000 for the full 3 years (tuition only; hostel, mess and
                  university fees are separate). Government quota: As Per Government Norm.
                </p>
                <p>
                  <strong className="text-[#0b6d41]">7 of 7 MDS graduates placed</strong> in each of the last three
                  years, median salary Rs 6.0 lakh (JKKN&apos;s NIRF 2026 filing).
                </p>
              </div>
            </div>

            {/* Enquiry form beside the fee (below it on phones). 2026-12-28, user's OK: the fee is what this page's
                visitors search for (GSC 2026-11-13..12-24: "mds fees in private colleges in tamilnadu"), but it
                sat under a ten-line paragraph and the form 2.4 phone screens down. Nothing was removed: the
                paragraph, the button, the numbers and the picture box follow in the row below. No speciality is
                pre-selected (5 to pick from). The full form near the bottom stays, tagged "mds". */}
            <div className="w-full rounded-[20px] bg-white border p-5 sm:p-6 lg:p-7 border-[#d9e4dc] shadow-[0_20px_48px_-24px_rgba(3,40,22,0.28)] lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-start">
              <h2 className="mb-4 text-xl font-bold text-[#032816] leading-snug">Get the MDS fee and seat details</h2>
              <DentalEnquiryForm sourcePage="mds-top" compact bare />
            </div>
          </div>

          <div className="mt-10 md:mt-12 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center lg:contents">
            <div className="lg:col-start-1 lg:row-start-2 lg:row-span-2 lg:mt-8">
              {/* Description */}
              <p className="hero-description text-lg text-[#46564d] mb-8 leading-relaxed">
                JKKN Dental College &amp; Hospital, Komarapalayam, is one of the
                19 MDS colleges affiliated to The Tamil Nadu Dr. M.G.R. Medical University,
                with 18 seats across 5 NDC-permitted specializations. NAAC-accredited (A) and affiliated to The Tamil
                Nadu Dr. M.G.R. Medical University, our 3-year postgraduate MDS
                program combines rigorous academics with clinical exposure
                across 200+ dental chairs and 500+ daily patients.
              </p>

              <div className="mb-8">
                <EnquiryButton
                  sourcePage="mds-hero-btn"
                  fallbackHref="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=academics-details-of-academic-programs-mds"
                  fallbackLabel="Apply Now"
                  className="bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3 rounded-[10px] transition-colors inline-block text-center font-bold"
                >
                  Get MDS Fee & Seat Details
                </EnquiryButton>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-2 sm:gap-4 mb-8 lg:mb-0 lg:grid-cols-4 lg:gap-3">
                <div className="p-3 max-sm:px-[min(0.75rem,3.34vw)] sm:p-6 bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px] lg:p-3 xl:p-4">
                  <div className="text-2xl sm:text-4xl font-bold text-[#0b6d41] mb-2 lg:text-[26px] lg:leading-[1.2]">5</div>
                  <div className="text-xs text-[#46564d] uppercase sm:text-sm lg:text-[11px] xl:text-xs">Specializations</div>
                </div>
                <div className="p-3 max-sm:px-[min(0.75rem,3.34vw)] sm:p-6 bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px] lg:p-3 xl:p-4">
                  <div className="text-2xl sm:text-4xl font-bold text-[#0b6d41] mb-2 lg:text-[26px] lg:leading-[1.2]">3</div>
                  <div className="text-xs text-[#46564d] uppercase sm:text-sm lg:text-[11px] xl:text-xs">Years Duration</div>
                </div>
                <div className="p-3 max-sm:px-[min(0.75rem,3.34vw)] sm:p-6 bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px] lg:p-3 xl:p-4">
                  <div className="text-2xl sm:text-4xl font-bold text-[#0b6d41] mb-2 lg:text-[26px] lg:leading-[1.2]">18</div>
                  <div className="text-xs text-[#46564d] uppercase sm:text-sm lg:text-[11px] xl:text-xs">Total Seats</div>
                </div>
                <div className="p-3 max-sm:px-[min(0.75rem,3.34vw)] sm:p-6 bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px] lg:p-3 xl:p-4">
                  <div className="text-2xl sm:text-4xl font-bold text-[#0b6d41] mb-2 lg:text-[26px] lg:leading-[1.2]">7 of 7</div>
                  <div className="text-xs text-[#46564d] uppercase sm:text-sm lg:text-[11px] xl:text-xs">MDS placed (NIRF 2026)</div>
                </div>
              </div>
            </div>

            {/* Right Content - Video Box */}
            <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 rounded-[14px] bg-[#e4f3ea] p-4 sm:p-5 lg:col-start-2 lg:row-start-3 lg:self-start lg:mt-6">
              <div className="">
                <h2 className="font-semibold tracking-[-0.018em] text-[#032816] text-xl sm:text-2xl">MDS Clinical Excellence</h2>
              </div>

              {/* NDC-permitted badge (NDC portal 2026-27: 7 recognised + 11 approved seats) */}
              <div className="p-2 flex items-center gap-2 sm:gap-3 bg-white rounded-[14px] border border-[#d9e4dc] sm:p-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                  <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-[#032816] text-xs sm:text-base">NDC-permitted specialities (2026-27)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2026-12-09 (Dental Medium top 30): 10 MDS fee searches land on this page at positions 1.9-7.9
          (GSC mobile 2026-08-25..11-23) - management quota, fee structure, private / self-financing fees,
          "pdf". Their answer sat only in the FAQ near the bottom, and the State's fee notice was the last
          button on the page. This block answers them right after the short form: who fixes each fee and
          where the official figure is. No amounts (user's choice 2026-12-09); JKKN's own fee stays in the
          hero and on /fees-structure/. */}
      <section id="mds-fee-structure" className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] mb-4 text-pretty">
            MDS fee structure in Tamil Nadu 2026-27 &mdash; government, self-financing and management quota
          </h2>
          <p className="mds-direct-answer text-[#46564d] text-sm sm:text-base leading-relaxed mb-6 max-w-3xl">
            MDS fees in Tamil Nadu for 2026-27 depend on the college and the quota. In government dental
            colleges the fee is As Per Government Norm. In self-financing (private) dental colleges, the
            fee for government-quota seats and for management-quota seats (including NRI) is fixed by the
            Fee Fixation Committee, and the Selection Committee published the amounts in its MDS fee
            structure notice, {TN_MDS_FEE_NOTICE.number} dated {TN_MDS_FEE_NOTICE.dated}. The notice
            gives one set of amounts for minority colleges and one for non-minority colleges, each split
            by quota and by clinical or para-clinical speciality. {collegeFacts.nextYearFeeNote}
          </p>
          <div className="overflow-x-auto rounded-xl border border-[#d9e4dc]">
            <table className="phone-cards min-w-full text-xs sm:text-sm">
              <caption className="sr-only">Who fixes the MDS fee in Tamil Nadu for 2026-27, and where it is published</caption>
              <thead>
                <tr className="text-left bg-[#e4f3ea] text-[#032816]">
                  <th scope="col" className="px-3 py-2.5 font-semibold">College and seat</th>
                  <th scope="col" className="px-3 py-2.5 font-semibold">MDS fee 2026-27</th>
                  <th scope="col" className="px-3 py-2.5 font-semibold">Where it is published</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#d9e4dc]">
                  <th scope="row" className="px-3 py-2.5 text-left font-semibold text-[#032816]">Government dental colleges</th>
                  <td data-label="MDS fee 2026-27" className="px-3 py-2.5 text-[#46564d]">As Per Government Norm</td>
                  <td data-label="Where it is published" className="px-3 py-2.5 text-[#46564d]">MDS prospectus 2026-27, government quota ({TN_MDS_FEE_SOURCE.gq.order.split(',')[0]})</td>
                </tr>
                <tr className="border-b border-[#d9e4dc] bg-[#f3f9f5]">
                  <th scope="row" className="px-3 py-2.5 text-left font-semibold text-[#032816]">Self-financing colleges &mdash; government quota</th>
                  <td data-label="MDS fee 2026-27" className="px-3 py-2.5 text-[#46564d]">Fixed by the Fee Fixation Committee</td>
                  <td data-label="Where it is published" className="px-3 py-2.5 text-[#46564d]">{TN_MDS_FEE_NOTICE.number}, {TN_MDS_FEE_NOTICE.dated}</td>
                </tr>
                <tr>
                  <th scope="row" className="px-3 py-2.5 text-left font-semibold text-[#032816]">Self-financing colleges &mdash; management quota, incl. NRI</th>
                  <td data-label="MDS fee 2026-27" className="px-3 py-2.5 text-[#46564d]">Fixed by the Fee Fixation Committee</td>
                  <td data-label="Where it is published" className="px-3 py-2.5 text-[#46564d]">{TN_MDS_FEE_NOTICE.number}, {TN_MDS_FEE_NOTICE.dated}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap gap-3">
            <a href={TN_MDS_FEE_NOTICE.url} target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center justify-center min-h-[44px] bg-[#0b6d41] hover:bg-[#085032] text-white font-semibold px-5 py-3 rounded-[10px] text-sm sm:text-base transition-colors">
              MDS fee structure 2026-27 &mdash; official notice (PDF)
            </a>
            <a href="/fees-structure/"
               className="inline-flex items-center justify-center min-h-[44px] border-2 border-[#0b6d41] text-[#0b6d41] hover:bg-[#0b6d41] hover:text-white font-semibold px-5 py-3 rounded-[10px] text-sm sm:text-base transition-colors">
              JKKN Dental College fee structure
            </a>
          </div>
          <p className="mt-3 text-xs sm:text-sm text-[#46564d] leading-relaxed max-w-[860px]">
            Source: {TN_MDS_FEE_SOURCE.authority}. Notice read {TN_MDS_FEE_NOTICE.checkedOn}; it says the
            fees are subject to change by the Fee Fixation Committee.
          </p>
        </div>
      </section>

      {/* About MDS Section */}
      <section className="relative overflow-hidden px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        {/* Top accent border */}
        
        {/* Decorative background circle */}
        

        <div className="max-w-7xl mx-auto relative">
          <div className="grid items-stretch lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)] gap-8 lg:gap-12">
            {/* Left — Visual Card: a real photo of the MDS clinic (UI check 2026-12-29, #7) */}
            <div className="relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[20px] bg-[#e4f3ea] sm:min-h-[340px]">
              <Image
                src="/images/MDS-Periodontics-dept.webp"
                alt="Faculty teaching students at the dental chair, JKKN dental hospital"
                fill
                sizes="(max-width: 639px) 120vw, (max-width: 1023px) 100vw, 1040px"
                className="object-cover lg:object-[66%_center]"
              />
              {/* Text content */}
              <div className="relative z-10 p-4">
                <h2 className="w-fit rounded-[14px] bg-[#0b6d41] px-5 py-3 text-xl font-semibold leading-tight tracking-[-0.018em] text-white lg:text-2xl">
                  Advanced Dental Education
                </h2>
              </div>
            </div>

            {/* Right — Content */}
            <div className="flex flex-col">
              {/* Heading with accent underline */}
              <div className="mb-6">
                <span className="mb-3 block text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em]">About MDS</span>
                <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
                  What is MDS (Master of Dental Surgery)?
                </h2>
                
              </div>

              <p className="text-[#46564d] mb-5 leading-relaxed">
                MDS (Master of Dental Surgery) is a three-year postgraduate dental program that provides intensive specialized training in specific areas of dentistry. It is the highest clinical degree in dental sciences, preparing graduates for specialized practice, academic careers, and advanced research.
              </p>

              <p className="text-[#46564d] mb-8 leading-relaxed">
                At JKKN Dental College, our MDS programs combine rigorous academic learning framework with extensive clinical exposure. Learners work on diverse cases under expert supervision, conduct original research, and develop the skills required to become leaders in their chosen specialization.
              </p>

              {/* Features Grid */}
              <div className="grid grid-cols-2 max-[429px]:grid-cols-[repeat(auto-fit,minmax(min(100%,8.6rem),1fr))] gap-3">
                {[
                  {
                    title: 'NDC Learning Framework',
                    svg: <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />,
                  },
                  {
                    title: 'Research Focus',
                    svg: <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />,
                  },
                  {
                    title: 'Expert Mentorship',
                    svg: <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />,
                  },
                  {
                    title: 'Career Support',
                    svg: <><path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" /><path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" /></>,
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 border-l-4 px-4 py-4 transition-all duration-200 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
                    <div className="p-2 flex-shrink-0 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#032816]" fill="currentColor" viewBox="0 0 20 20">
                        {item.svg}
                      </svg>
                    </div>
                    <h3 className="font-bold text-[#032816] text-sm sm:text-base">{item.title}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specializations Section */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          {/* Badge */}
          <div>
            <div className="mb-3">
              <span className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em]">Our Specializations</span>
            </div>
          </div>

          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Choose Your Path to Excellence
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Explore our five NDC-permitted MDS specializations. Each program offers comprehensive training, advanced facilities, and expert guidance to help you become a leader in your chosen field.
          </p>

          {/* Specializations Grid */}
          <div className="grid md:grid-cols-2 gap-6 lg:grid-cols-6 lg:[&>*]:col-span-2 lg:[&>*:nth-child(n+4)]:col-span-3 md:max-lg:[&>*:last-child]:col-span-2">
            {/* Endodontics */}
            <div className="overflow-hidden transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="p-6 relative bg-[#e4f3ea]">
                <div className="absolute top-4 left-6">
                  <span className="text-xs font-bold px-3 py-1 rounded-full uppercase bg-white text-[#0b6d41]">Specialization</span>
                </div>
                <div className="absolute top-4 right-6">
                  <span className="bg-white text-[#0b6d41] text-xs font-bold px-3 py-1 rounded-full">5 Seats</span>
                </div>
                <h3 className="text-2xl font-bold text-[#032816] md:text-[32px] mt-10 leading-[1.18]">Endodontics</h3>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold text-[#0b6d41] mb-2">MDS in Endodontics</h4>
                <p className="text-sm text-[#46564d] mb-4">Conservative Dentistry & Endodontics</p>
                <p className="text-[#46564d] mb-6 leading-relaxed">
                  Specialize in root canal treatment, pulp biology, dental trauma management, and regenerative endodontics using microscopes and advanced instrumentation.
                </p>
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2 text-[#46564d]">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm">3 Years</span>
                  </div>
                </div>
                <a href="/academics/details-of-academic-programs/mds/conservative-dentistry-and-endodontics/" className="text-[#0b6d41] hover:text-[#0b6d41] font-semibold flex items-center gap-2 transition-colors duration-300 min-h-[44px]">
                  View Details
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Prosthodontics */}
            <div className="overflow-hidden transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="p-6 relative bg-[#e4f3ea]">
                <div className="absolute top-4 left-6">
                  <span className="text-xs font-bold px-3 py-1 rounded-full uppercase bg-white text-[#0b6d41]">Specialization</span>
                </div>
                <div className="absolute top-4 right-6">
                  <span className="bg-white text-[#0b6d41] text-xs font-bold px-3 py-1 rounded-full">3 Seats</span>
                </div>
                <h3 className="text-2xl font-bold text-[#032816] md:text-[32px] mt-10 leading-[1.18]">Prosthodontics</h3>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold text-[#0b6d41] mb-2">MDS in Prosthodontics</h4>
                <p className="text-sm text-[#46564d] mb-4">Prosthodontics & Crown and Bridge</p>
                <p className="text-[#46564d] mb-6 leading-relaxed">
                  Master dental prosthetics, implant restorations, CAD/CAM dentistry, complete dentures, and maxillofacial rehabilitation with digital workflow expertise.
                </p>
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2 text-[#46564d]">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm">3 Years</span>
                  </div>
                </div>
                <a href="/academics/details-of-academic-programs/mds/prosthodontics-crown-and-bridge/" className="text-[#0b6d41] hover:text-[#0b6d41] font-semibold flex items-center gap-2 transition-colors duration-300 min-h-[44px]">
                  View Details
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Periodontics */}
            <div className="overflow-hidden transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="p-6 relative bg-[#e4f3ea]">
                <div className="absolute top-4 left-6">
                  <span className="text-xs font-bold px-3 py-1 rounded-full uppercase bg-white text-[#0b6d41]">Specialization</span>
                </div>
                <div className="absolute top-4 right-6">
                  <span className="bg-white text-[#0b6d41] text-xs font-bold px-3 py-1 rounded-full">2 Seats</span>
                </div>
                <h3 className="text-2xl font-bold text-[#032816] md:text-[32px] mt-10 leading-[1.18]">Periodontics</h3>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold text-[#0b6d41] mb-2">MDS in Periodontics</h4>
                <p className="text-sm text-[#46564d] mb-4">Periodontology & Oral Implantology</p>
                <p className="text-[#46564d] mb-6 leading-relaxed">
                  Develop expertise in periodontal surgery, dental implant placement, regenerative procedures, laser dentistry, and periodontal-systemic medicine.
                </p>
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2 text-[#46564d]">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm">3 Years</span>
                  </div>
                </div>
                <a href="/academics/details-of-academic-programs/mds/periodontics/" className="text-[#0b6d41] hover:text-[#0b6d41] font-semibold flex items-center gap-2 transition-colors duration-300 min-h-[44px]">
                  View Details
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Oral Medicine */}
            <div className="overflow-hidden transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="p-6 relative bg-[#e4f3ea]">
                <div className="absolute top-4 left-6">
                  <span className="text-xs font-bold px-3 py-1 rounded-full uppercase bg-white text-[#0b6d41]">Specialization</span>
                </div>
                <div className="absolute top-4 right-6">
                  <span className="bg-white text-[#0b6d41] text-xs font-bold px-3 py-1 rounded-full">3 Seats</span>
                </div>
                <h3 className="text-2xl font-bold text-[#032816] md:text-[32px] mt-10 leading-[1.18]">Oral Medicine</h3>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold text-[#0b6d41] mb-2">MDS in Oral Medicine & Radiology</h4>
                <p className="text-sm text-[#46564d] mb-4">Diagnosis & Dental Imaging</p>
                <p className="text-[#46564d] mb-6 leading-relaxed">
                  Specialize in oral disease diagnosis, CBCT imaging, oral cancer screening, forensic odontology, and management of medically compromised patients.
                </p>
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2 text-[#46564d]">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm">3 Years</span>
                  </div>
                </div>
                <a href="/academics/details-of-academic-programs/mds/oral-medicine/" className="text-[#0b6d41] hover:text-[#0b6d41] font-semibold flex items-center gap-2 transition-colors duration-300 min-h-[44px]">
                  View Details
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Orthodontics */}
            <div className="overflow-hidden transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="p-6 relative bg-[#e4f3ea]">
                <div className="absolute top-4 left-6">
                  <span className="text-xs font-bold px-3 py-1 rounded-full uppercase bg-white text-[#0b6d41]">Specialization</span>
                </div>
                <div className="absolute top-4 right-6">
                  <span className="bg-white text-[#0b6d41] text-xs font-bold px-3 py-1 rounded-full">5 Seats</span>
                </div>
                <h3 className="text-2xl font-bold text-[#032816] md:text-[32px] mt-10 leading-[1.18]">Orthodontics</h3>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold text-[#0b6d41] mb-2">MDS in Orthodontics</h4>
                <p className="text-sm text-[#46564d] mb-4">Orthodontics & Dentofacial Orthopedics</p>
                <p className="text-[#46564d] mb-6 leading-relaxed">
                  Master teeth alignment, clear aligners, fixed appliances, functional therapy, orthognathic surgery coordination, and digital treatment planning.
                </p>
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2 text-[#46564d]">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm">3 Years</span>
                  </div>
                </div>
                <a href="/academics/details-of-academic-programs/mds/orthodontics-and-dentofacial-orthopedics/" className="text-[#0b6d41] hover:text-[#0b6d41] font-semibold flex items-center gap-2 transition-colors duration-300 min-h-[44px]">
                  View Details
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Highlights Section */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Badge */}
          <div>
            <div className="mb-3">
              <span className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em]">Why JKKN</span>
            </div>
          </div>

          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Program Highlights
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Our MDS programs are designed to provide comprehensive training with excellent infrastructure and experienced mentorship.
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 max-[429px]:grid-cols-[repeat(auto-fit,minmax(min(100%,8.6rem),1fr))] lg:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-6">
            {/* Expert Faculty */}
            <div className="p-8 max-[359px]:px-4 transition-all duration-300 bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px] hover:border-[#0b6d41]">
              <div className="bg-[#e4f3ea] w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                </svg>
              </div>
              <div className="text-4xl md:text-5xl xl:text-[40px] xl:leading-[1.2] min-[1366px]:text-5xl font-bold text-[#0b6d41] mb-3">46</div>
              <div className="text-sm text-[#032816] uppercase">Faculty Members</div>
            </div>

            {/* Dental Chairs */}
            <div className="p-8 max-[359px]:px-4 transition-all duration-300 bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px] hover:border-[#0b6d41]">
              <div className="bg-[#e4f3ea] w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="text-4xl md:text-5xl xl:text-[40px] xl:leading-[1.2] min-[1366px]:text-5xl font-bold text-[#0b6d41] mb-3">200+</div>
              <div className="text-sm text-[#032816] uppercase">Dental Chairs</div>
            </div>

            {/* Patients/Year */}
            <div className="p-8 max-[359px]:px-4 transition-all duration-300 bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px] hover:border-[#0b6d41]">
              <div className="bg-[#e4f3ea] w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                </svg>
              </div>
              <div className="text-4xl md:text-5xl xl:text-[40px] xl:leading-[1.2] min-[1366px]:text-5xl font-bold text-[#0b6d41] mb-3">500+</div>
              <div className="text-sm text-[#032816] uppercase">Daily Patients</div>
            </div>

            {/* NDC Approved */}
            <div className="p-8 max-[359px]:px-4 transition-all duration-300 bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px] hover:border-[#0b6d41]">
              <div className="bg-[#e4f3ea] w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="text-4xl md:text-5xl xl:text-[40px] xl:leading-[1.2] min-[1366px]:text-5xl font-bold text-[#0b6d41] mb-3">NDC</div>
              <div className="text-sm text-[#032816] uppercase">Approved</div>
            </div>

            {/* Publications */}
            <div className="p-8 max-[359px]:px-4 transition-all duration-300 bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px] hover:border-[#0b6d41]">
              <div className="bg-[#e4f3ea] w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                </svg>
              </div>
              <div className="text-4xl md:text-5xl xl:text-[40px] xl:leading-[1.2] min-[1366px]:text-5xl font-bold text-[#0b6d41] mb-3">A</div>
              <div className="text-sm text-[#032816] uppercase">NAAC Grade (CGPA 3.01)</div>
            </div>

            {/* MDS outcome (was "Global Recognition", a claim with nothing behind it) */}
            <div className="p-8 max-[359px]:px-4 transition-all duration-300 bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px] hover:border-[#0b6d41]">
              <div className="bg-[#e4f3ea] w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="text-4xl md:text-5xl xl:text-[40px] xl:leading-[1.2] min-[1366px]:text-5xl font-bold text-[#0b6d41] mb-3">7 of 7</div>
              <div className="text-sm text-[#032816] uppercase">MDS Graduates Placed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure Section */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          {/* Badge */}
          <div>
            <div className="mb-3">
              <span className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em]">Infrastructure</span>
            </div>
          </div>

          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            World-Class Facilities
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Our MDS programs are supported by cutting-edge infrastructure and the latest dental technologies for comprehensive clinical training.
          </p>

          {/* Facilities Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Digital Dentistry Lab */}
            <div className="p-5 sm:p-7 transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="bg-[#e4f3ea] w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.804A1 1 0 0113 18H7a1 1 0 01-.707-1.707l.804-.804L7.22 15H5a2 2 0 01-2-2V5zm5.771 7H5V5h10v7H8.771z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="font-bold text-[#032816] text-lg mb-3">Digital Dentistry Learning Lab</h3>
              <p className="text-sm text-[#46564d]">
                CAD/CAM systems, intraoral scanners, and 3D printers for precision treatments.
              </p>
            </div>

            {/* Advanced Imaging */}
            <div className="p-5 sm:p-7 transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="bg-[#e4f3ea] w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="font-bold text-[#032816] text-lg mb-3">Advanced Imaging</h3>
              <p className="text-sm text-[#46564d]">
                CBCT, digital OPG, and cephalometry with minimal radiation exposure.
              </p>
            </div>

            {/* Microscope Suite */}
            <div className="p-5 sm:p-7 transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="bg-[#e4f3ea] w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                  <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="font-bold text-[#032816] text-lg mb-3">Microscope Suite</h3>
              <p className="text-sm text-[#46564d]">
                Operating microscopes for endodontic microsurgery and precision procedures.
              </p>
            </div>

            {/* Implant Surgery */}
            <div className="p-5 sm:p-7 transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="bg-[#e4f3ea] w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.804A1 1 0 0113 18H7a1 1 0 01-.707-1.707l.804-.804L7.22 15H5a2 2 0 01-2-2V5zm5.771 7H5V5h10v7H8.771z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="font-bold text-[#032816] text-lg mb-3">Implant Surgery</h3>
              <p className="text-sm text-[#46564d]">
                Dedicated surgical theater with guided surgery and bone grafting facilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Information Section */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Badge */}
          <div>
            <div className="mb-3">
              <span className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em]">Join Us</span>
            </div>
          </div>

          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Admission Information
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Start your journey towards dental specialization at JKKN Dental College through our transparent and merit-based admission process.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Eligibility Criteria */}
            <div className="p-5 sm:p-7 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center gap-3 mb-6 pb-6 border-b-4 border-[#d9e4dc]">
                <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                  <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#0b6d41]">Eligibility Criteria</h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#0b6d41] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <p className="text-[#46564d]">BDS degree from NDC recognized dental college</p>
                </div>

                <div className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#0b6d41] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <p className="text-[#46564d]">Completed one-year compulsory rotating internship</p>
                </div>

                <div className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#0b6d41] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <p className="text-[#46564d]">Valid NEET MDS score meeting cutoff criteria</p>
                </div>

                <div className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#0b6d41] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <p className="text-[#46564d]">Permanent State Dental Council registration</p>
                </div>

                <div className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#0b6d41] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <p className="text-[#46564d]">Indian nationality or NRI/OCI (applicable quota)</p>
                </div>
              </div>
            </div>

            {/* Admission Process */}
            <div className="p-5 sm:p-7 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-center gap-3 mb-6 pb-6 border-b-4 border-[#d9e4dc]">
                <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                  <svg className="w-6 h-6 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#0b6d41]">Admission Process</h3>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold flex-shrink-0 text-lg bg-[#0b6d41] text-white">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-[#032816] mb-2 text-lg">NEET MDS Examination</h4>
                    <p className="text-[#46564d]">Register and qualify NEET MDS conducted by NBE</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold flex-shrink-0 text-lg bg-[#0b6d41] text-white">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-[#032816] mb-2 text-lg">Tamil Nadu Selection Committee Counselling</h4>
                    <p className="text-[#46564d]">Take part in the Selection Committee (DME&amp;R) counselling for government-quota or management-quota seats</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold flex-shrink-0 text-lg bg-[#0b6d41] text-white">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-[#032816] mb-2 text-lg">Seat Allotment</h4>
                    <p className="text-[#46564d]">Receive allotment based on merit and preferences</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold flex-shrink-0 text-lg bg-[#0b6d41] text-white">
                    4
                  </div>
                  <div>
                    <h4 className="font-bold text-[#032816] mb-2 text-lg">Document Verification & Enrollment</h4>
                    <p className="text-[#46564d]">Submit documents and complete fee payment</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MDS Comparison Tables — SEO + AEO snippet bait */}
      <MDSComparisonTables />

      {/* FAQ Section */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Badge */}
          <div>
            <div className="mb-3">
              <span className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em]">FAQs</span>
            </div>
          </div>

          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Find answers to common questions about MDS programs, admission, and career opportunities.
          </p>

          {/* FAQ Items — rendered from shared mdsFAQs data for schema consistency */}
          <div className="grid gap-3 lg:grid-cols-2 lg:items-start lg:gap-x-6 lg:[&>*:last-child:nth-child(odd)]:col-span-2">
            {mdsFAQs.map((faq, idx) => (
              <details
                key={idx}
                className="group overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]"
              >
                <summary className="flex items-center justify-between cursor-pointer font-bold hover:bg-[#f3f9f5] transition-colors duration-300 px-5 py-4 min-h-[56px] text-[#032816] text-base">
                  {/* 2026-12-09: the spoken Tanglish form sits under the question (user's AEO rule) - visible
                      text only, never in the FAQPage JSON-LD (generateFAQSchema reads question / answer). */}
                  <span className="flex flex-col">
                    {faq.question}
                    {'voice' in faq && faq.voice ? (
                      <span className="mt-1 text-sm font-normal text-[#46564d]">Also asked: {faq.voice}</span>
                    ) : null}
                  </span>
                  <svg
                    className="w-5 h-5 text-[#0b6d41] transition-transform duration-300 group-open:rotate-180 flex-shrink-0 ml-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </summary>
                <div className="px-6 pb-6 text-[#46564d] leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditation & Affiliations Section */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          {/* Badge */}
          <div>
            <div className="mb-3">
              <span className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em]">Recognition</span>
            </div>
          </div>

          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Accreditation & Affiliations
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Our MDS programs are recognized by leading regulatory bodies, ensuring quality education and global acceptance.
          </p>

          {/* Logos Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6 max-md:[&>*:last-child]:col-span-2">
            {/* NDC */}
            <div className="p-4 sm:p-8 transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="mb-4 flex items-center justify-center p-4 bg-[#e4f3ea] h-16 sm:h-20 rounded-[10px]">
                <h3 className="text-[#032816] text-lg sm:text-xl font-semibold text-center">NDC</h3>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[#46564d] uppercase">NDC Approved</p>
            </div>

            {/* TNMGRMU */}
            <div className="p-4 sm:p-8 transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="mb-4 flex items-center justify-center p-4 bg-[#e4f3ea] h-16 sm:h-20 rounded-[10px]">
                <h3 className="text-[#032816] leading-tight text-lg sm:text-xl font-semibold text-center">MGRMU</h3>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[#46564d] uppercase">University Affiliated</p>
            </div>

            {/* NAAC */}
            <div className="p-4 sm:p-8 transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
              <div className="mb-4 flex items-center justify-center p-4 bg-[#e4f3ea] h-16 sm:h-20 rounded-[10px]">
                <h3 className="text-[#032816] text-lg sm:text-xl font-semibold text-center">NAAC</h3>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[#46564d] uppercase">NAAC A Grade</p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#e4f3ea]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Ready to Specialize in Dentistry?
          </h2>
          <p className="text-[#032816] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Take the first step towards becoming a dental specialist. Join JKKN Dental College's MDS program and transform your career with expert training and world-class facilities.
          </p>

          <div className="flex flex-wrap gap-6">
            <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=academics-details-of-academic-programs-mds" target="_blank" rel="noopener noreferrer" className="px-6 sm:px-8 py-3.5 rounded-[10px] text-base transition-colors flex items-center gap-2 inline-flex justify-center bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] font-bold">
              Apply Now
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* DEP-34 - enquiry form. Posts to the CRM from the server; a browser cannot POST there */}
      {/* directly - the endpoint sends no Access-Control-Allow-Origin header. */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
          <div className="max-w-7xl mx-auto rounded-[20px] bg-[#0b6d41] p-4 sm:p-8 lg:p-12 lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-center lg:gap-x-14">
              <div>
<h2 className="text-white font-semibold text-2xl lg:text-[38px] leading-[1.18] tracking-[-0.018em] text-balance mb-2 lg:mb-4">Talk to Our Admission Team</h2>
              <p className="text-white/80 text-sm sm:text-base lg:text-lg leading-[1.65] text-pretty mb-6 lg:mb-0">Fill your details, then call or WhatsApp our admission team right away.</p>
</div>
              <DentalEnquiryForm sourcePage="mds" />
          </div>
      </section>

      {/* Moved below the enquiry form on 2026-10-21 (user's choice: rival lists after the form). */}
      {/* MDS cluster - the hub keeps the fees question and hands the other three to pages
          that answer only that question. Without these links the children have no internal
          signal at all, which is what left /bds/ weak on the homepage side (GL6-25). */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            MDS seats and specialities in Tamil Nadu
          </h2>
          <p className="text-[#46564d] text-sm sm:text-base leading-relaxed mb-8 max-w-3xl">
            The figures below come from the sanctioned-intake matrix published by The Tamil Nadu
            Dr. M.G.R. Medical University for 2025-26: 435 MDS seats across 19 affiliated
            colleges and nine specialities. Each page answers one question in full.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            <a href="/academics/details-of-academic-programs/mds/seats-in-tamil-nadu/"
               className="block p-5 hover:border-[#0b6d41] transition-all bg-white rounded-[14px] border border-[#d9e4dc]">
              <span className="block font-semibold text-[#0b6d41]">MDS seats in Tamil Nadu</span>
              <span className="block mt-1.5 text-sm text-[#46564d] leading-relaxed">
                All 435 sanctioned seats, college by college and speciality by speciality.
              </span>
            </a>
            <a href="/academics/details-of-academic-programs/mds/colleges-in-tamil-nadu/"
               className="block p-5 hover:border-[#0b6d41] transition-all bg-white rounded-[14px] border border-[#d9e4dc]">
              <span className="block font-semibold text-[#0b6d41]">All 19 MDS colleges in Tamilnadu</span>
              <span className="block mt-1.5 text-sm text-[#46564d] leading-relaxed">
                Every one of the 19 affiliated colleges, where it is and what it holds.
              </span>
            </a>
            <a href="/academics/details-of-academic-programs/mds/specialities-in-tamil-nadu/"
               className="block p-5 hover:border-[#0b6d41] transition-all bg-white rounded-[14px] border border-[#d9e4dc]">
              <span className="block font-semibold text-[#0b6d41]">MDS courses and specialities</span>
              <span className="block mt-1.5 text-sm text-[#46564d] leading-relaxed">
                All nine branches and how the 435 seats split between them.
              </span>
            </a>
          </div>
          <a href="/pdf/TN-MDS-Seat-Matrix-2025-26.pdf" download
             className="inline-flex items-center gap-2 mt-6 bg-[#0b6d41] hover:bg-[#085032] text-white font-semibold px-5 py-3 rounded-[10px] text-sm sm:text-base transition-colors justify-center">
            Download the Tamil Nadu MDS seat matrix 2025-26 (PDF)
          </a>
          {/* 2026-11-30: "mds fees structure in tamilnadu pdf" (73 impressions at 6.56) - the only PDF on this
              page was the seat matrix. This is the State's own fee notice; the amounts stay in the PDF. */}
          <a href="https://tnmedicalselection.net/news/30082026222317.pdf" target="_blank" rel="noopener noreferrer"
             className="inline-flex items-center gap-2 mt-3 sm:mt-6 sm:ml-3 border-2 border-[#0b6d41] text-[#0b6d41] hover:bg-[#0b6d41] hover:text-white font-semibold px-5 py-3 rounded-[10px] text-sm sm:text-base transition-colors justify-center">
            MDS fee structure in Tamil Nadu 2026-27 &mdash; official notice (PDF)
          </a>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
