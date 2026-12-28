import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FaqAccordion from '@/components/FaqAccordion';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import DentalEnquiryForm from '@/components/lead/DentalEnquiryForm';
import EnquiryButton from '@/components/lead/EnquiryButton';
import StructuredData from '@/components/StructuredData';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import { generateSpeakableWebPageSchema } from '@/lib/metadata';
import { collegeFacts } from '@/data/collegeFacts';
import {
  GraduationCap,
  ClipboardList,
  IndianRupee,
  Award,
  Users,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  ArrowRight,
  Stethoscope,
  BookOpen,
  Building2,
  Clock,
  Shield,
  MessageCircle,
  Cpu,
  Briefcase,
  Globe,
  HeartPulse,
  FlaskConical,
  Hospital,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  METADATA                                                          */
/* ------------------------------------------------------------------ */

export const metadata: Metadata = {
  title: { absolute: 'Admission 2027-28 | BDS & MDS | JKKN Dental College' },
  description:
    'Apply for BDS & MDS admission at JKKN Dental College, Komarapalayam. NEET-based admission, 100 BDS + 18 MDS seats, scholarships, hostel & placement support.',
  keywords:
    'JKKN dental college admission, BDS admission Tamil Nadu, MDS admission 2027, dental college admission Namakkal, NEET dental admission, dental college fees, JKKN dental scholarship',
  openGraph: {
    title: 'Admission 2027-28 | BDS & MDS | JKKN Dental College & Hospital',
    description:
      'Apply for BDS & MDS admission at JKKN Dental College. NEET-based, 100 BDS + 18 MDS seats, scholarships available.',
    url: 'https://dental.jkkn.ac.in/admissions/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
    images: [
      {
        url: '/images/og-jkkn-dental-clinical-training.jpg',
        width: 1200,
        height: 630,
        alt: 'JKKN Dental College Admission 2027-28',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Admission 2027-28 | BDS & MDS | JKKN Dental College',
    description:
      'Apply for BDS & MDS admission at JKKN Dental College. NEET-based, 100 BDS + 18 MDS seats, scholarships available.',
    images: ['/images/og-jkkn-dental-clinical-training.jpg'],
  },
  alternates: {
    // Must be the plural /admissions/ — /admission/ 301-redirects here
    // (next.config.ts), and a canonical pointing at a redirect is discarded.
    canonical: 'https://dental.jkkn.ac.in/admissions/',
  },
};

/* ------------------------------------------------------------------ */
/*  SCHEMAS                                                           */
/* ------------------------------------------------------------------ */

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What are the eligibility criteria for BDS admission at JKKN Dental College?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Candidates must have passed twelve standard with Physics, Chemistry, and Biology with minimum fifty percent marks and a valid NEET UG score for BDS admission at JKKN Dental College.',
      },
    },
    {
      '@type': 'Question',
      name: 'How many seats are available for BDS and MDS at JKKN Dental College?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'JKKN Dental College offers one hundred BDS seats and eighteen MDS seats across five postgraduate specializations permitted by the National Dental Commission (formerly Dental Council of India).',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the admission process for JKKN Dental College?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Admission is based on NEET score through state counseling for government quota and management quota. Candidates must register online and complete document verification at the college.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are scholarships available at JKKN Dental College?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'JKKN Dental College offers merit-based scholarships, sports quota scholarships, single parent scholarships, and government scholarships: SC/SCA/ST/BC-CC — PMSS (GQ: As Per Government Norm, MQ: 6L/Yr), Maintenance Scholarship (5K–10K/Yr); BC/MBC/DNC/BCM — First Graduate (40K/Yr), Community Scholarship (5K–10K/Yr); All Community Tamil Medium — Naan Mudhalvan ₹1,000/month.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the fee structure for BDS at JKKN Dental College?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'BDS tuition fee at JKKN Dental College is four lakh fifty thousand rupees per year (Dayscholar with Instruments) or five lakh fifty thousand rupees per year (With Hostel and Instruments) under Management Quota. Government Quota fee is As Per Government Norm. Installment payment options and scholarship fee reductions are available.',
      },
    },
  ],
};

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Apply for BDS & MDS Admission at JKKN Dental College',
  description:
    'Step-by-step guide to apply for BDS and MDS admission at JKKN Dental College & Hospital, Komarapalayam, Tamil Nadu.',
  totalTime: 'P30D',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Appear for NEET',
      text: 'Qualify NEET-UG for BDS or NEET-MDS for postgraduate programs. Ensure you meet the minimum score requirements.',
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Apply Online',
      text: 'Register on the JKKN admission portal at www.jkkn.ai/apply/jkkn-admission-2026 and submit your application with required documents.',
      url: 'https://www.jkkn.ai/apply/jkkn-admission-2026',
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Counseling and Allotment',
      text: 'Participate in Tamil Nadu state counseling for government quota seats or apply through management quota directly to the college.',
    },
    {
      '@type': 'HowToStep',
      position: 4,
      name: 'Document Verification',
      text: 'Visit JKKN Dental College campus for original document verification and admission confirmation.',
    },
    {
      '@type': 'HowToStep',
      position: 5,
      name: 'Fee Payment and Enrollment',
      text: 'Complete fee payment via demand draft, online transfer, or UPI and receive your admission confirmation letter.',
    },
  ],
};

const bdsSchema = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  '@id': 'https://dental.jkkn.ac.in/academics/details-of-academic-programs/bds/#course',
  name: 'Bachelor of Dental Surgery (BDS)',
  description:
    '5-year undergraduate dental program including 1-year compulsory rotatory internship at JKKN Dental College & Hospital, approved by NDC with hands-on clinical training and world-class infrastructure.',
  provider: {
    '@type': 'CollegeOrUniversity',
    name: 'JKKN Dental College & Hospital',
    url: 'https://dental.jkkn.ac.in/',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Natarajapuram, NH-544, Salem-Coimbatore Highway',
      addressLocality: 'Komarapalayam',
      addressRegion: 'Tamil Nadu',
      postalCode: '638183',
      addressCountry: 'IN',
    },
  },
  educationalCredentialAwarded: 'BDS (Bachelor of Dental Surgery)',
  timeRequired: 'P5Y',
  occupationalCategory: 'Dentist',
  coursePrerequisites:
    '10+2 with Physics, Chemistry, Biology (PCB) with minimum 50% aggregate; NEET-UG qualification required',
  hasCourseInstance: {
    '@type': 'CourseInstance',
    courseMode: 'Full-time',
    courseWorkload: 'P5Y',
  },
  offers: {
    '@type': 'Offer',
    category: 'Government Quota / Management Quota',
    availability: 'https://schema.org/InStock',
    url: 'https://www.jkkn.ai/apply/jkkn-admission-2026',
    priceSpecification: {
      '@type': 'PriceSpecification',
      priceCurrency: 'INR',
      minPrice: '450000',
      maxPrice: '550000',
      unitText: 'per year',
      description:
        'Management Quota annual tuition, academic year 2026-27: Rs 4,50,000 dayscholar with instruments, Rs 5,50,000 with hostel and instruments. Government Quota: As Per Government Norm.',
    },
  },
};

const mdsSchema = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: 'Master of Dental Surgery (MDS)',
  description:
    '3-year postgraduate dental program with specializations in Periodontics, Orthodontics, Prosthodontics, Conservative Dentistry & Endodontics, and Oral Medicine at JKKN Dental College & Hospital.',
  provider: {
    '@type': 'CollegeOrUniversity',
    name: 'JKKN Dental College & Hospital',
    url: 'https://dental.jkkn.ac.in/',
  },
  educationalCredentialAwarded: 'MDS (Master of Dental Surgery)',
  timeRequired: 'P3Y',
  occupationalCategory: 'Dental Specialist',
  coursePrerequisites:
    'BDS degree from a recognized university; NEET-MDS qualification required',
  hasCourseInstance: [
    { '@type': 'CourseInstance', name: 'MDS Periodontics', courseMode: 'Full-time' },
    { '@type': 'CourseInstance', name: 'MDS Orthodontics & Dentofacial Orthopedics', courseMode: 'Full-time' },
    { '@type': 'CourseInstance', name: 'MDS Prosthodontics Crown & Bridge', courseMode: 'Full-time' },
    { '@type': 'CourseInstance', name: 'MDS Conservative Dentistry & Endodontics', courseMode: 'Full-time' },
    { '@type': 'CourseInstance', name: 'MDS Oral Medicine', courseMode: 'Full-time' },
  ],
  offers: {
    '@type': 'Offer',
    category: 'Government Quota / Management Quota',
    availability: 'https://schema.org/InStock',
    url: 'https://www.jkkn.ai/apply/jkkn-admission-2026',
    priceSpecification: {
      '@type': 'PriceSpecification',
      priceCurrency: 'INR',
      minPrice: '850000',
      maxPrice: '850000',
      unitText: 'per year',
      description:
        'Management Quota annual tuition, academic year 2026-27: Rs 8,50,000, the same across all five MDS specialisations. Government Quota: As Per Government Norm.',
    },
  },
};

/* ------------------------------------------------------------------ */
/*  DATA                                                              */
/* ------------------------------------------------------------------ */

const admissionSteps = [
  {
    step: 1,
    title: 'Appear for NEET',
    description: 'Qualify NEET-UG for BDS or NEET-MDS for postgraduate programs.',
    icon: BookOpen,
  },
  {
    step: 2,
    title: 'Apply Online',
    description: 'Register on the admission portal and submit your application with documents.',
    icon: ClipboardList,
  },
  {
    step: 3,
    title: 'Counseling & Allotment',
    description: 'Participate in state counseling or apply through management quota.',
    icon: Users,
  },
  {
    step: 4,
    title: 'Document Verification',
    description: 'Visit the campus for original document verification and admission confirmation.',
    icon: Shield,
  },
  {
    step: 5,
    title: 'Fee Payment & Enrollment',
    description: 'Complete fee payment and receive your admission confirmation letter.',
    icon: CheckCircle,
  },
];

const admissionPages = [
  {
    title: 'Admission Criteria',
    description: 'BDS & MDS eligibility, NEET requirements, age limits, and selection process.',
    href: '/admissions/admission-criteria/',
    icon: ClipboardList,
  },
  {
    title: 'Fee Structure',
    description: 'Complete fee breakdown for BDS & MDS programs including hostel and other charges.',
    href: '/fees-structure/',
    icon: IndianRupee,
  },
  {
    title: 'Scholarships & Aid',
    description: 'Merit, sports, single parent, and government scholarships with application details.',
    href: '/admissions/scholarship-policy-for-dental-college/',
    icon: Award,
  },
  {
    title: 'Fee Refund Policy',
    description: 'Refund timelines, UGC guidelines, and withdrawal procedures.',
    href: '/admissions/fee-refund-policy/',
    icon: IndianRupee,
  },
  {
    title: 'SEDG Equitable Opportunity',
    description: 'Inclusive admission policies for socio-economically disadvantaged groups per UGC 2024.',
    href: '/admissions/equitable-opportunity-for-sedg-group/',
    icon: Users,
  },
];

const programHighlights = [
  {
    program: 'BDS',
    fullName: 'Bachelor of Dental Surgery',
    duration: '5 Years (4 + 1 CRRI)',
    seats: collegeFacts.bdsSeatCount,
    eligibility: '10+2 with PCB (50%) + NEET-UG',
    icon: GraduationCap,
  },
  {
    program: 'MDS',
    fullName: 'Master of Dental Surgery',
    duration: '3 Years',
    seats: collegeFacts.mdsSeatCount,
    eligibility: 'BDS + NEET-MDS',
    icon: Stethoscope,
  },
];

const whyChooseReasons = [
  { text: `${collegeFacts.collegeAge}+ years of academic excellence`, icon: Building2 },
  { text: `${collegeFacts.dentalChairs}+ dental chairs & ${collegeFacts.hospitalBeds}+ hospital beds`, icon: Stethoscope },
  { text: 'NDC approved & NAAC A grade accredited', icon: Award },
  { text: 'Affiliated to TN Dr. MGR Medical University', icon: GraduationCap },
  { text: `${collegeFacts.totalDepartments} departments with expert faculty (Senior Learners)`, icon: Users },
  { text: 'NH-544 location — accessible from Salem, Erode & Coimbatore', icon: MapPin },
];

const clinicalStats = [
  { number: `${collegeFacts.dentalChairs}+`, label: 'Dental Chairs', icon: Stethoscope },
  { number: `${collegeFacts.hospitalBeds}+`, label: 'Hospital Beds', icon: Hospital },
  { number: '500+', label: 'Daily Patients', icon: HeartPulse },
  { number: `${collegeFacts.totalDepartments}`, label: 'Departments', icon: Building2 },
];

const careerOutcomes = [
  {
    title: 'Private Practice',
    description: 'Start your own dental clinic or join an established practice.',
    icon: Briefcase,
  },
  {
    title: 'Dental Hospital Chains',
    description: 'Join leading chains like Apollo Dental, Clove Dental, or Sabka Dentist.',
    icon: Hospital,
  },
  {
    title: 'Government Service',
    description: 'Serve as a government dental surgeon in PHCs, district hospitals, or the armed forces.',
    icon: Shield,
  },
  {
    title: 'MDS Specialization',
    description: 'Pursue postgraduate specialization in Orthodontics, Endodontics, Prosthodontics, and more.',
    icon: GraduationCap,
  },
  {
    title: 'International Opportunities',
    description: 'Practise abroad after clearing the dental licensing exam of that country. The CDC guides you on the exams.',
    icon: Globe,
  },
  {
    title: 'Research & Academics',
    description: 'Contribute to dental research, teach at dental colleges, or pursue a PhD.',
    icon: FlaskConical,
  },
];

const trustBadges = [
  { label: 'NDC Approved', sublabel: 'National Dental Commission', icon: Shield },
  { label: 'NAAC Accredited (A)', sublabel: 'Accredited Institution', icon: Award },
  { label: 'TN Dr. MGR Medical University', sublabel: 'Affiliated University', icon: GraduationCap },
  { label: 'Govt. of Tamil Nadu', sublabel: 'Approved Institution', icon: Building2 },
];

/* ------------------------------------------------------------------ */
/*  PAGE COMPONENT                                                    */
/* ------------------------------------------------------------------ */

export default function AdmissionPage() {
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Admission 2027-28 | BDS & MDS | JKKN Dental College',
    description:
      'Apply for BDS & MDS admission at JKKN Dental College, Komarapalayam. NEET-based admission, 100 BDS + 18 MDS seats, scholarships, hostel & placement support.',
    url: 'https://dental.jkkn.ac.in/admissions/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
          { name: 'Admission', url: 'https://dental.jkkn.ac.in/admissions/' },
        ]}
      />
      <StructuredData data={speakableSchema} />
      <StructuredData data={faqSchema} />
      <StructuredData data={howToSchema} />
      <StructuredData data={bdsSchema} />
      <StructuredData data={mdsSchema} />

      <Header />

      {/* ============================================================ */}
      {/*  HERO SECTION                                                */}
      {/* ============================================================ */}
      <section className="relative px-4 sm:px-6 pt-8 pb-12 md:pt-12 lg:pb-16 bg-white">
        <div className="max-w-7xl mx-auto lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-x-14 lg:[&>*]:col-start-1">
          {/* AI Campus + Year Badges */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6 items-start sm:flex-wrap">
            <span className="inline-flex items-center gap-2 bg-[#e4f3ea] text-[#0b6d41] px-4 py-2 rounded-full text-sm font-bold border border-[#d9e4dc]">
              <Cpu className="w-4 h-4" />
              AI-Integrated Dental Campus
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-[#e4f3ea] text-[#032816]">
              <GraduationCap className="w-4 h-4" />
              Academic Year {collegeFacts.currentAdmissionYear}
            </span>
          </div>

          <h1 className="text-[#032816] text-[clamp(24px,7vw,32px)] md:text-[34px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4 lg:text-[46px]">
            Admissions for{' '}
            <span className="text-[#0b6d41]">BDS & MDS</span>
          </h1>

          <p className="hero-description text-lg md:text-xl text-[#46564d] max-w-3xl mb-8">
            Begin your dental career at JKKN Dental College & Hospital — NDC
            approved, NAAC A grade accredited, with {collegeFacts.bdsSeatCount} BDS seats and
            {' '}{collegeFacts.mdsSeatCount} MDS seats in {collegeFacts.mdsSpecialisations} specialities. NEET-based admission
            with scholarships and placement support.
          </p>

          {/* Hero Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 mb-10 gap-3 sm:gap-4 lg:!col-start-2 lg:[grid-row:1/span_8] lg:self-center lg:grid-cols-2 lg:mb-0 lg:p-6 lg:rounded-[20px] lg:border lg:border-[#d9e4dc] lg:bg-[#f3f9f5]">
            {[
              { number: `${collegeFacts.bdsSeatCount}`, label: 'BDS Seats' },
              { number: `${collegeFacts.mdsSeatCount}`, label: 'MDS Seats' },
              { number: `${collegeFacts.mdsSpecialisations}`, label: 'PG Specializations' },
              { number: `${collegeFacts.collegeAge}+`, label: 'Years of Excellence' },
            ].map((stat) => (
              <div className="p-4 lg:p-6 rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] lg:bg-white" key={stat.label}>
                <div className="text-[#0b6d41] text-2xl sm:text-3xl lg:text-[36px] font-semibold leading-[1.1] tracking-[-0.018em]">
                  {stat.number}
                </div>
                <div className="text-sm text-[#46564d] mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Hero Dual CTA */}
          <div className="flex flex-col sm:flex-row gap-4">
            <EnquiryButton
              sourcePage="admissions-hero-btn"
              fallbackHref="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=admissions"
              fallbackLabel="Apply Now"
              className="bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] py-3.5 px-6 sm:px-8 rounded-[10px] transition-colors min-h-[44px] flex items-center justify-center gap-2 active:scale-95 text-base font-bold"
            >
              Get Fee &amp; Admission Details <ArrowRight className="w-5 h-5" />
            </EnquiryButton>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  TRUST BADGES                                                */}
      {/* ============================================================ */}
      <section className="px-4 sm:px-6 py-6 sm:py-8 bg-white border-y border-[#d9e4dc]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
            {trustBadges.map((badge) => (
              <div
                key={badge.label}
                className="flex items-center gap-2.5 px-2.5 py-3 sm:gap-3 sm:px-4 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]"
              >
                <div className="shrink-0 flex h-9 w-9 flex-none sm:h-12 sm:w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                  <badge.icon className="w-6 h-6 text-[#0b6d41]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-[#0b6d41] leading-tight">
                    {badge.label}
                  </p>
                  <p className="text-xs text-[#46564d] leading-tight">
                    {badge.sublabel}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  PROGRAMS OVERVIEW                                           */}
      {/* ============================================================ */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
              Programs Offered
            </h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              NDC-approved undergraduate and postgraduate dental programs
              affiliated to The Tamil Nadu Dr. M.G.R. Medical University
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {programHighlights.map((prog) => (
              <div
                key={prog.program}
                className="p-5 sm:p-7 transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                    <prog.icon className="w-6 h-6 text-[#0b6d41]" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-[#0b6d41]">
                      {prog.program}
                    </h3>
                    <p className="text-[#46564d] text-sm">{prog.fullName}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-[#46564d]">
                    <Clock className="w-5 h-5 text-[#0b6d41] shrink-0" />
                    <span>Duration: {prog.duration}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#46564d]">
                    <Users className="w-5 h-5 text-[#0b6d41] shrink-0" />
                    <span>Seats: {prog.seats}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#46564d]">
                    <ClipboardList className="w-5 h-5 text-[#0b6d41] shrink-0" />
                    <span>Eligibility: {prog.eligibility}</span>
                  </div>
                </div>

                {prog.program === 'MDS' && (
                  <div className="mt-6 pt-6 border-t border-[#d9e4dc]">
                    <p className="text-sm font-semibold text-[#0b6d41] mb-3">
                      Specializations:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {collegeFacts.mdsSpecialisationsList.map((spec) => (
                        <span
                          key={spec.name}
                          className="bg-[#e4f3ea] text-[#0b6d41] px-3 py-1 rounded-full text-xs font-medium"
                        >
                          {spec.name} ({spec.seats})
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CLINICAL EXPOSURE STATS                                     */}
      {/* ============================================================ */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
              Clinical Training in Our Own Hospital
            </h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Train in our attached dental hospital with real patient exposure
              across all nine departments.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
            {clinicalStats.map((stat) => (
              <div
                key={stat.label}
                className="p-6 bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px]"
              >
                <stat.icon className="w-8 h-8 text-[#0b6d41] mb-3" />
                <div className="text-3xl sm:text-4xl font-bold text-[#032816] mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-[#46564d]">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {[
              'Hands-on clinical training in the college hospital',
              'Exposure to all dental specialties including oral surgery',
              'Advanced equipment — digital X-ray, CAD/CAM, laser dentistry',
            ].map((point) => (
              <div
                key={point}
                className="flex items-start gap-3 p-4 bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px]"
              >
                <CheckCircle className="w-5 h-5 text-[#0b6d41] mt-0.5 shrink-0" />
                <p className="text-sm text-[#46564d]">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  ADMISSION PROCESS STEPS                                     */}
      {/* ============================================================ */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
              Admission Process
            </h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Simple, transparent NEET-based admission in five steps
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {admissionSteps.map((item) => (
              <div key={item.step} className="relative">
                <div className="p-6 transition-shadow duration-300 h-full bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 text-lg font-bold bg-[#0b6d41] text-white">
                    {item.step}
                  </div>
                  <item.icon className="w-8 h-8 text-[#0b6d41] mb-3" />
                  <h3 className="text-base font-bold text-[#0b6d41] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[#46564d] text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  ADMISSION RESOURCES (Sub-page links)                        */}
      {/* ============================================================ */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
              Admission Resources
            </h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Everything you need to know — eligibility, fees, scholarships, and
              more
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:grid-cols-6 lg:[&>*]:col-span-2 lg:[&>*:nth-child(n+4)]:col-span-3 md:max-lg:[&>*:last-child]:col-span-2">
            {admissionPages.map((page) => (
              page.href.endsWith('.pdf') ? (
                <a
                  key={page.href}
                  href={page.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-6 hover:border-[#d9e4dc] border-transparent transition-all duration-300 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                      <page.icon className="w-6 h-6 text-[#0b6d41]" />
                    </div>
                    <h3 className="text-lg font-bold text-[#0b6d41]">
                      {page.title}
                    </h3>
                  </div>
                  <p className="text-[#46564d] text-sm mb-4">{page.description}</p>
                  <span className="text-[#0b6d41] text-sm font-semibold inline-flex items-center gap-1 transition-transform duration-300">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </span>
                </a>
              ) : (
              <Link
                key={page.href}
                href={page.href}
                className="group p-6 hover:border-[#d9e4dc] border-transparent transition-all duration-300 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                    <page.icon className="w-6 h-6 text-[#0b6d41]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0b6d41]">
                    {page.title}
                  </h3>
                </div>
                <p className="text-[#46564d] text-sm mb-4">{page.description}</p>
                <span className="text-[#0b6d41] text-sm font-semibold inline-flex items-center gap-1 transition-transform duration-300">
                  Learn More <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
              )))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CAREER OUTCOMES AFTER BDS                                   */}
      {/* ============================================================ */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
              Career Paths After BDS & MDS
            </h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              A dental degree opens doors to diverse career opportunities — from
              private practice to international healthcare
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {careerOutcomes.map((career) => (
              <div
                key={career.title}
                className="p-6 transition-shadow duration-300 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]"
              >
                <div className="bg-[#e4f3ea] w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <career.icon className="w-6 h-6 text-[#0b6d41]" />
                </div>
                <h3 className="text-lg font-bold text-[#0b6d41] mb-2">
                  {career.title}
                </h3>
                <p className="text-[#46564d] text-sm">{career.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  WHY CHOOSE JKKN                                             */}
      {/* ============================================================ */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
              Why Choose JKKN Dental College?
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseReasons.map((reason) => (
              <div
                key={reason.text}
                className="p-6 flex items-start gap-4 transition-shadow duration-300 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]"
              >
                <reason.icon className="w-6 h-6 text-[#0b6d41] mt-0.5 shrink-0" />
                <p className="text-[#46564d] font-medium">{reason.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CTA SECTION — Apply Now + WhatsApp                         */}
      {/* ============================================================ */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#e4f3ea]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Ready to Start Your Dental Career?
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Join the {collegeFacts.bdsSeatCount} BDS and {collegeFacts.mdsSeatCount} MDS learners admitted every year at a National Dental Commission
            approved dental college in Tamil Nadu. Apply now or reach out to
            our admission team for guidance.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <a
              href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=admissions"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors min-h-[44px] flex items-center justify-center gap-2 active:scale-95 text-base font-bold"
            >
              Apply Now <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="tel:+919345855001"
              className="font-bold px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors min-h-[44px] flex items-center justify-center gap-2 border-[1.5px] border-[#0b6d41] text-[#0b6d41] hover:bg-[#0b6d41] hover:text-white"
            >
              <Phone className="w-5 h-5" /> Call Us
            </a>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-x-10 gap-y-1 text-[#032816]">
            <div className="flex items-center gap-2 min-h-[44px]">
              <Phone className="w-5 h-5" />
              <a href="tel:+919345855001" className="hover:text-[#032816] text-sm inline-flex items-center min-h-[44px]">
                {collegeFacts.phone}
              </a>
            </div>
            <div className="flex items-center gap-2 min-h-[44px]">
              <Mail className="w-5 h-5" />
              <a
                href="mailto:dental@jkkn.ac.in"
                className="hover:text-[#032816] text-sm inline-flex items-center min-h-[44px]"
              >
                {collegeFacts.email}
              </a>
            </div>
            <div className="flex items-center gap-2 min-h-[44px]">
              <MapPin className="w-5 h-5" />
              <span className="text-sm">
                {collegeFacts.address.shortAddress}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  FAQ SECTION (matches schema)                                */}
      {/* ============================================================ */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Frequently Asked Questions
          </h2>

          <div className="grid gap-3 lg:grid-cols-2 lg:items-start lg:gap-x-6 lg:[&>*:last-child:nth-child(odd)]:col-span-2">
            {[
              {
                q: 'What are the eligibility criteria for BDS admission?',
                a: 'Candidates must have passed 12th standard with Physics, Chemistry, and Biology with a minimum of 50% marks (40% for reserved categories) and a valid NEET-UG score.',
              },
              {
                q: 'How many seats are available for BDS and MDS?',
                a: `JKKN Dental College offers ${collegeFacts.bdsSeatCount} BDS seats and ${collegeFacts.mdsSeatCount} MDS seats across ${collegeFacts.mdsSpecialisations} postgraduate specializations, all permitted by the National Dental Commission.`,
              },
              {
                q: 'What is the admission process?',
                a: 'Admission is NEET-based. Candidates can apply through state counseling (government quota) or management quota. Register online, attend counseling, complete document verification, and pay fees to confirm admission.',
              },
              {
                q: 'Are scholarships available?',
                a: 'Yes. JKKN offers merit-based scholarships, sports quota scholarships (wrestling, volleyball, basketball, etc.), single parent scholarships, and government scholarships: SC/SCA/ST/BC-CC — PMSS (GQ: As Per Government Norm, MQ: 6L/Yr), Maintenance Scholarship (5K–10K/Yr); BC/MBC/DNC/BCM — First Graduate (40K/Yr), Community Scholarship (5K–10K/Yr); All Community Tamil Medium — Naan Mudhalvan ₹1,000/month.',
              },
              {
                q: 'What is the fee structure for BDS?',
                a: `BDS tuition fee is ₹4,50,000/year (Dayscholar with Instruments) or ₹5,50,000/year (With Hostel & Instruments) under Management Quota. Government Quota fee is As Per Government Norm. Installment payment options are available. Visit the fee structure page for a complete breakdown.`,
              },
            ].map((faq) => (
              <details
                key={faq.q}
                className="group overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]"
              >
                <summary className="flex items-center justify-between cursor-pointer hover:bg-[#f3f9f5] transition-colors duration-200 px-5 py-4 min-h-[56px]">
                  <h3 className="text-base font-semibold pr-4 text-[#032816]">
                    {faq.q}
                  </h3>
                  <ArrowRight className="w-5 h-5 text-[#0b6d41] shrink-0 transition-transform duration-300 group-open:rotate-90" />
                </summary>
                <div className="px-6 pb-6">
                  <p className="text-[#46564d] leading-relaxed">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry form (marketing audit L3, 2026-10-21): the admissions hub had none. */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto rounded-[20px] bg-[#0b6d41] p-4 sm:p-8 lg:p-12 lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-center lg:gap-x-14">
          <div>
<h2 className="text-white font-semibold text-2xl lg:text-[38px] leading-[1.18] tracking-[-0.018em] text-balance mb-2 lg:mb-4">Get BDS / MDS Fee &amp; Admission Details</h2>
          <p className="text-white/80 text-sm sm:text-base lg:text-lg leading-[1.65] text-pretty mb-6 lg:mb-0">Fill your details, then call or WhatsApp our admission team right away.</p>
</div>
          <DentalEnquiryForm sourcePage="admissions" />
        </div>
      </section>

      <FaqAccordion clean schema={faqSchema} />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
