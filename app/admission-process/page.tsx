import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FaqAccordion from '@/components/FaqAccordion';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import EnquirySection from '@/components/lead/EnquirySection';
import Link from 'next/link';
import { Metadata } from 'next';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateSpeakableWebPageSchema, generateFAQSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  title: 'Admission Process 2027-28 | JKKN Dental College',
  description: 'BDS & MDS admission process at JKKN Dental College. NEET eligibility, counseling steps, document requirements, fee structure, and important dates.',
  keywords: 'admission process, how to apply, JKKN admission, BDS admission process, MDS admission process, NEET counseling, admission steps, dental college admission',
  alternates: {
    canonical: '/admission-process/',
  },
  openGraph: {
    title: 'Admission Process 2027-28 | JKKN Dental College',
    description: 'BDS & MDS admission process at JKKN Dental College. NEET eligibility, counseling steps, document requirements, fee structure, and important dates.',
    url: 'https://dental.jkkn.ac.in/admission-process/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Admission Process 2027-28 | JKKN Dental College',
    description: 'BDS & MDS admission process at JKKN Dental College. NEET eligibility, counseling steps, document requirements, fee structure, and important dates.',
  },
};

const breadcrumbSchema = generateBreadcrumbSchema('/admission-process/');
const faqSchema = generateFAQSchema([
  {
    question: 'What is the eligibility criteria for BDS admission at JKKN Dental College?',
    answer: 'Candidates must have completed 10+2 with Physics, Chemistry and Biology, scored minimum 50% aggregate marks (40% for reserved categories), be at least 17 years of age, and qualified in NEET-UG.',
  },
  {
    question: 'Is NEET mandatory for BDS admission?',
    answer: 'Yes. NEET-UG qualification is mandatory for BDS admission at all National Dental Commission (formerly Dental Council of India) approved dental colleges in India, including JKKN Dental College & Hospital.',
  },
  {
    question: 'How many BDS seats are available at JKKN Dental College?',
    answer: 'JKKN Dental College & Hospital offers 100 seats for the BDS (Bachelor of Dental Surgery) program as approved by the National Dental Commission.',
  },
  {
    question: 'What documents are required for BDS admission?',
    answer: 'Required documents include 10+2 mark sheet, NEET-UG scorecard, community certificate, transfer certificate, passport-size photographs, Aadhaar card, and income certificate if applying for fee concession.',
  },
  {
    question: 'What is the BDS fee structure at JKKN Dental College?',
    answer: 'Fee structure details are available on the fees structure page at dental.jkkn.ac.in/fees-structure/ or by contacting the admissions office at +91 93458 55001.',
  },
  {
    question: 'How does MDS admission work at JKKN Dental College?',
    answer: 'MDS admission requires a BDS degree and NEET-MDS qualification. Seats are allotted through Tamil Nadu state counselling. JKKN offers 18 MDS seats across 5 specializations: Periodontics, Orthodontics & Dentofacial Orthopedics, Prosthodontics Crown & Bridge, Conservative Dentistry & Endodontics, and Oral Medicine & Radiology.',
  },
]);
const speakableSchema = generateSpeakableWebPageSchema({
  title: 'Admission Process 2027-28 | JKKN Dental College',
  description: 'BDS & MDS admission process at JKKN Dental College. NEET eligibility, counseling steps, document requirements, fee structure, and important dates.',
  url: 'https://dental.jkkn.ac.in/admission-process/',
  speakableCssSelectors: ['h1', '.hero-description', 'article p'],
});

export default function AdmissionProcess() {
  // Schema #6: HowTo – How to Apply for BDS
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How to Apply for BDS at JKKN Dental College & Hospital",
    "description": "Step-by-step guide for admission to the Bachelor of Dental Surgery (BDS) program at JKKN Dental College & Hospital, Komarapalayam. Covers eligibility verification, NEET-UG, counselling registration, seat allotment, and campus reporting.",
    "image": "https://dental.jkkn.ac.in/images/og-jkkn-dental-clinical-training.jpg",
    "totalTime": "P90D",
    "supply": [
      { "@type": "HowToSupply", "name": "10+2 Mark Sheet (with Physics, Chemistry, Biology)" },
      { "@type": "HowToSupply", "name": "NEET-UG Scorecard" },
      { "@type": "HowToSupply", "name": "Community Certificate (if applicable)" },
      { "@type": "HowToSupply", "name": "Transfer Certificate from last institution attended" },
      { "@type": "HowToSupply", "name": "Passport-size photographs (6 copies)" },
      { "@type": "HowToSupply", "name": "Aadhaar Card" },
      { "@type": "HowToSupply", "name": "Income Certificate (for fee concession, if applicable)" }
    ],
    "tool": [
      { "@type": "HowToTool", "name": "NEET-UG Registration Portal (neet.nta.nic.in)" },
      { "@type": "HowToTool", "name": "State Counselling Portal (Tamil Nadu Health Department)" },
      { "@type": "HowToTool", "name": "JKKN Admissions Portal (www.jkkn.ai/apply/jkkn-admission-2026)" }
    ],
    "step": [
      {
        "@type": "HowToStep",
        "position": 1,
        "name": "Check Eligibility Criteria",
        "text": "Verify that you meet the BDS eligibility requirements: completion of 10+2 (or equivalent) with Physics, Chemistry, and Biology, minimum 50% aggregate marks (40% for reserved categories), and minimum age of 17 years at the time of admission.",
        "url": "https://dental.jkkn.ac.in/academics/details-of-academic-programs/bds/#eligibility"
      },
      {
        "@type": "HowToStep",
        "position": 2,
        "name": "Appear for NEET-UG Examination",
        "text": "Register for and appear in the National Eligibility cum Entrance Test – Undergraduate (NEET-UG) conducted by the National Testing Agency (NTA). NEET-UG qualification is mandatory for BDS admission at all dental colleges in India.",
        "url": "https://neet.nta.nic.in/"
      },
      {
        "@type": "HowToStep",
        "position": 3,
        "name": "Register for State Counselling",
        "text": "After NEET-UG results are declared, register on the Tamil Nadu State Health Department counselling portal for state-level BDS seat allotment. Complete the registration with required documents and counselling fee payment.",
        "url": "https://dental.jkkn.ac.in/admissions/#counselling"
      },
      {
        "@type": "HowToStep",
        "position": 4,
        "name": "Fill College Choices and Preferences",
        "text": "During the counselling process, select JKKN Dental College & Hospital as your preferred college. You can list multiple colleges in order of preference. Ensure JKKN Dental College is ranked high in your choice list for the best chance of allotment.",
        "url": "https://dental.jkkn.ac.in/admissions/"
      },
      {
        "@type": "HowToStep",
        "position": 5,
        "name": "Receive Seat Allotment",
        "text": "Wait for the counselling authority to publish the seat allotment results. If allotted a seat at JKKN Dental College, download the provisional allotment letter. If not allotted in the first round, participate in subsequent counselling rounds.",
        "url": "https://dental.jkkn.ac.in/admissions/"
      },
      {
        "@type": "HowToStep",
        "position": 6,
        "name": "Report to Campus with Documents",
        "text": "Visit JKKN Dental College & Hospital campus in Komarapalayam within the reporting deadline. Bring all original documents: 10+2 mark sheet, NEET scorecard, allotment letter, community certificate, transfer certificate, Aadhaar card, passport-size photos, and income certificate if applicable.",
        "url": "https://dental.jkkn.ac.in/contact/"
      },
      {
        "@type": "HowToStep",
        "position": 7,
        "name": "Pay Fees and Confirm Admission",
        "text": "Complete the fee payment as per the fee structure prescribed by the Tamil Nadu state fee committee. Submit the signed admission form, collect your student ID, and confirm your enrollment in the BDS program at JKKN Dental College & Hospital.",
        "url": "https://www.jkkn.ai/apply/jkkn-admission-2026"
      }
    ]
  };

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <StructuredData data={speakableSchema} />
    <main className="overflow-x-hidden">
      <StructuredData data={howToSchema} />
      <Header />

      {/* Hero Section */}
      <section className="relative bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#e4f3ea] px-4 py-2 text-[#032816]">
              <svg className="w-5 h-5 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-[#0b6d41] font-semibold text-sm">BDS &amp; MDS Admission Enquiry</span>
            </div>

            <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
              Admission <span className="text-[#0b6d41]">Process</span>
            </h1>
            <p className="max-w-[760px] text-base leading-[1.65] text-[#46564d] sm:text-lg">
              Your complete step-by-step guide to joining JKKN Dental College. Follow these simple steps to begin your journey in dental education.
            </p>
          </div>
        </div>
      </section>

      {/* Admission Process Steps */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-x-14">
          <div className="mb-8 lg:sticky lg:top-28 lg:mb-0 lg:self-start">
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
              How to Apply
            </h2>
            <p className="max-w-[680px] text-pretty text-base leading-[1.65] text-[#46564d] lg:text-lg">
              Follow these steps for successful admission to BDS or MDS programs
            </p>
          </div>

          {/* Step-by-Step Process */}
          <div className="rounded-[14px] border border-[#d9e4dc] bg-white px-5 sm:px-7 [&>*+*]:border-t [&>*+*]:border-[#e3ece6] [&>*]:py-5 sm:[&>*]:py-6">
            {/* Step 1 */}
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#0b6d41] text-base font-bold text-white">
                1
              </div>
              <div>
                <h3 className="mb-1.5 text-lg font-semibold leading-snug text-[#032816]">Qualify NEET Examination</h3>
                <p className="text-base leading-[1.65] text-[#46564d]">
                  <strong>For BDS:</strong> Appear and qualify NEET-UG with minimum 50% marks in Physics, Chemistry, and Biology (40% for reserved categories).<br/>
                  <strong>For MDS:</strong> Complete BDS with 1-year internship and qualify NEET-MDS examination.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#0b6d41] text-base font-bold text-white">
                2
              </div>
              <div>
                <h3 className="mb-1.5 text-lg font-semibold leading-snug text-[#032816]">Register for Counseling</h3>
                <p className="text-base leading-[1.65] text-[#46564d]">
                  Register for Tamil Nadu state counseling or All India Quota counseling based on your NEET rank and preference. Keep all documents ready for verification.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#0b6d41] text-base font-bold text-white">
                3
              </div>
              <div>
                <h3 className="mb-1.5 text-lg font-semibold leading-snug text-[#032816]">Choice Filling</h3>
                <p className="text-base leading-[1.65] text-[#46564d]">
                  During counseling, select JKKN Dental College as your preferred choice. Choose your course (BDS or MDS specialization) and fill your preferences carefully.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#0b6d41] text-base font-bold text-white">
                4
              </div>
              <div>
                <h3 className="mb-1.5 text-lg font-semibold leading-snug text-[#032816]">Seat Allotment</h3>
                <p className="text-base leading-[1.65] text-[#46564d]">
                  After counseling rounds, if you're allotted a seat at JKKN Dental College, you'll receive an allotment letter. Download and print the allotment letter immediately.
                </p>
              </div>
            </div>

            {/* Step 5 */}
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#0b6d41] text-base font-bold text-white">
                5
              </div>
              <div>
                <h3 className="mb-1.5 text-lg font-semibold leading-snug text-[#032816]">Document Verification</h3>
                <p className="mb-3 text-base leading-[1.65] text-[#46564d]">
                  Visit the college within the specified timeline with original documents for verification. Required documents include:
                </p>
                <ul className="ml-5 list-disc space-y-1.5 text-base leading-[1.6] text-[#46564d] marker:text-[#0b6d41]">
                  <li>NEET Score Card and Admit Card</li>
                  <li>Allotment Letter</li>
                  <li>10th & 12th Mark Sheets and Certificates</li>
                  <li>Transfer Certificate and Character Certificate</li>
                  <li>Community Certificate (if applicable)</li>
                  <li>Aadhar Card and Passport Size Photos</li>
                  <li>For MDS: BDS Degree, Internship Completion Certificate, Registration Certificate</li>
                </ul>
              </div>
            </div>

            {/* Step 6 */}
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#0b6d41] text-base font-bold text-white">
                6
              </div>
              <div>
                <h3 className="mb-1.5 text-lg font-semibold leading-snug text-[#032816]">Fee Payment</h3>
                <p className="text-base leading-[1.65] text-[#46564d]">
                  After document verification, pay the admission fee as per the fee structure. Fees can be paid through demand draft, online transfer, or at the college office. Fee receipt will be issued immediately.
                </p>
              </div>
            </div>

            {/* Step 7 */}
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#0b6d41] text-base font-bold text-white">
                7
              </div>
              <div>
                <h3 className="mb-1.5 text-lg font-semibold leading-snug text-[#032816]">Admission Confirmation</h3>
                <p className="text-base leading-[1.65] text-[#46564d]">
                  After fee payment, your admission is confirmed! You'll receive your admission letter, learner ID, and details about hostel facilities, class schedule, and orientation program.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility Criteria */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-8 lg:mb-10">
            Eligibility Criteria
          </h2>

          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            {/* BDS Eligibility */}
            <div className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 sm:p-7">
              <h3 className="mb-4 text-lg font-semibold leading-snug text-[#032816] sm:text-xl">BDS Program</h3>
              <ul className="space-y-3 text-base leading-[1.55] text-[#46564d]">
                <li className="flex items-start gap-3">
                  <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>10+2 with Physics, Chemistry, Biology</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Minimum 50% aggregate (40% for reserved categories)</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Qualified NEET-UG examination</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Minimum age: 17 years as on 31st December</span>
                </li>
              </ul>
            </div>

            {/* MDS Eligibility */}
            <div className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 sm:p-7">
              <h3 className="mb-4 text-lg font-semibold leading-snug text-[#032816] sm:text-xl">MDS Programs</h3>
              <ul className="space-y-3 text-base leading-[1.55] text-[#46564d]">
                <li className="flex items-start gap-3">
                  <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>BDS degree from NDC recognized college</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Completed 1-year mandatory internship</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Qualified NEET-MDS examination</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#0b6d41]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Valid registration with State Dental Council</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* NEET UG 2027 (replaces the "Important Dates 2025" list, a year out of date by October 2026). */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-baseline lg:gap-x-14">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4 lg:mb-0">Planning for 2027?</h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty">
            NEET UG 2027 and NEET MDS 2027 dates will be added here when NTA and NBEMS announce them. Call
            +91 93458 55001 or use the Enquire Now button, and our admission team will guide you on each step.
          </p>
        </div>
      </section>

      {/* Contact for Admission Queries */}
      <section className="bg-[#e4f3ea] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Have Questions About Admissions?
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Our admission counselors are here to help you through every step of the process.
          </p>

          <div className="mb-8 grid gap-3 md:grid-cols-3 md:gap-5">
            <div className="rounded-[14px] border border-[#d9e4dc] bg-white p-5 sm:p-6">
              <svg className="mb-3 h-7 w-7 text-[#0b6d41]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <h3 className="mb-1 text-lg font-semibold leading-snug text-[#032816]">Call Us</h3>
              <p className="text-base text-[#46564d]">+91 93458 55001</p>
            </div>

            <div className="rounded-[14px] border border-[#d9e4dc] bg-white p-5 sm:p-6">
              <svg className="mb-3 h-7 w-7 text-[#0b6d41]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <h3 className="mb-1 text-lg font-semibold leading-snug text-[#032816]">Email Us</h3>
              <p className="text-base text-[#46564d]">dental@jkkn.ac.in</p>
            </div>

            <div className="rounded-[14px] border border-[#d9e4dc] bg-white p-5 sm:p-6">
              <svg className="mb-3 h-7 w-7 text-[#0b6d41]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <h3 className="mb-1 text-lg font-semibold leading-snug text-[#032816]">Visit Us</h3>
              <p className="text-base text-[#46564d]">Komarapalayam, Tamil Nadu</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=admission-process" target="_blank" rel="noopener noreferrer" className="bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] text-base transition-colors inline-block text-center font-bold">
              Apply Online Now
            </a>
            <Link href="/contact" className="font-bold px-6 sm:px-8 py-3.5 rounded-[10px] text-base transition-colors inline-block text-center border-[1.5px] border-[#0b6d41] text-[#0b6d41] hover:bg-[#0b6d41] hover:text-white">
              Contact Admissions Office
            </Link>
          </div>
        </div>
      </section>

      {/* Enquiry form (user's call 2026-11-13): the page had only jkkn.ai Apply links, which leave the
          site (30 India views 2026-05-12..11-11, GA4). */}
      <EnquirySection clean sourcePage="admission-process" />

      <FaqAccordion clean tight schema={faqSchema} />
      <Footer />
      <FloatingWhatsApp />
    </main>
    </>
  );
}
