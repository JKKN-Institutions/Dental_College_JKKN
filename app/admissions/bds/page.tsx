import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { faqPageSchema } from '@/lib/faq';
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
  ChevronDown,
  Stethoscope,
  BookOpen,
  Building2,
  Clock,
  Shield,
  Cpu,
  Briefcase,
  Globe,
  HeartPulse,
  FlaskConical,
  Hospital,
  CalendarDays,
  Microscope,
  IdCard,
} from 'lucide-react';
import DentalEnquiryForm from "@/components/lead/DentalEnquiryForm";
import EnquiryButton from "@/components/lead/EnquiryButton";
import { DEFAULT_PROGRAMME_BY_PAGE } from "@/lib/dental-programmes";
import { jkknSameAsUrls } from '@/lib/metadata';

/* ------------------------------------------------------------------ */
/*  METADATA                                                          */
/* ------------------------------------------------------------------ */

export const metadata: Metadata = {
  title: 'BDS Admission 2027-28 | JKKN Dental College Komarapalayam',
  description:
    'Apply for BDS admission at JKKN Dental College, Komarapalayam. NEET-UG based, 100 NDC-recognised seats, scholarships, hostel & 93.9% placed or in higher studies (2024-25 batch).',
  keywords:
    'BDS admission 2027, BDS admission Tamil Nadu, JKKN BDS admission, NEET BDS counselling, BDS seats Namakkal, dental college admission Komarapalayam, BDS fees Tamil Nadu',
  openGraph: {
    title: 'BDS Admission 2027-28 | JKKN Dental College & Hospital',
    description:
      'NEET-based BDS admission at JKKN Dental College. 100 seats, NDC approved, NAAC A grade, scholarships and hostel available.',
    url: 'https://dental.jkkn.ac.in/admissions/bds/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
    images: [
      {
        url: '/images/og-jkkn-dental-clinical-training.jpg',
        width: 1200,
        height: 630,
        alt: 'BDS Admission 2027-28 at JKKN Dental College',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BDS Admission 2027-28 | JKKN Dental College',
    description:
      'NEET-based BDS admission at JKKN Dental College. 100 seats, NDC approved, NAAC A grade, scholarships available.',
    images: ['/images/og-jkkn-dental-clinical-training.jpg'],
  },
  alternates: {
    canonical: 'https://dental.jkkn.ac.in/admissions/bds/',
  },
};

/* ------------------------------------------------------------------ */
/*  SCHEMAS                                                           */
/* ------------------------------------------------------------------ */

const bdsCourseSchema = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  '@id': 'https://dental.jkkn.ac.in/admissions/bds/#course',
  name: 'Bachelor of Dental Surgery (BDS) — Admission 2027-28',
  description:
    '5-year NDC-approved BDS program (4 years academic + 1 year compulsory rotating internship) at JKKN Dental College & Hospital, Komarapalayam, Tamil Nadu. 100 seats, NEET-UG based admission, affiliated to TN Dr. MGR Medical University.',
  provider: {
    '@type': 'CollegeOrUniversity',
    name: 'JKKN Dental College & Hospital',
    url: 'https://dental.jkkn.ac.in/',
    sameAs: [
      ...jkknSameAsUrls,
    ],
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
    '10+2 with Physics, Chemistry, Biology (PCB) with minimum 50% aggregate (40% for reserved); NEET-UG qualification required; minimum 17 years of age as on 31 December of the admission year',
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
        'Management Quota tuition fee range. Government Quota fee: As Per Government Norm.',
    },
  },
};


const bdsHowToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Apply for BDS Admission at JKKN Dental College 2027-28',
  description:
    'Step-by-step guide to apply for BDS admission at JKKN Dental College & Hospital, Komarapalayam, Tamil Nadu.',
  totalTime: 'P30D',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Qualify NEET-UG 2027',
      text: 'Appear for and qualify NEET-UG 2027 with Physics, Chemistry, and Biology. Minimum 50% aggregate in 10+2 PCB required (40% for reserved categories).',
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Register Online',
      text: 'Apply online at www.jkkn.ai/apply/jkkn-admission-2026 with your NEET-UG details, academic records, and personal information.',
      url: 'https://www.jkkn.ai/apply/jkkn-admission-2026',
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Counselling & Allotment',
      text: 'Register with the Tamil Nadu Selection Committee (DME&R) and take part in its online counselling. Government-quota and management-quota seats, including minority and NRI seats, are allotted through it.',
    },
    {
      '@type': 'HowToStep',
      position: 4,
      name: 'Document Verification',
      text: 'Visit JKKN Dental College campus with original documents — NEET scorecard, 10th & 12th certificates, ID proof, and category certificates for verification.',
    },
    {
      '@type': 'HowToStep',
      position: 5,
      name: 'Fee Payment & Enrollment',
      text: 'Complete fee payment via demand draft, online transfer, or UPI. Receive your BDS admission confirmation letter and join the 2027-28 batch.',
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  DATA                                                              */
/* ------------------------------------------------------------------ */

const heroStats = [
  { number: '100', label: 'BDS Seats' },
  { number: '5', label: 'Year Programme' },
  { number: `${collegeFacts.dentalChairs}+`, label: 'Dental Chairs' },
  { number: `${collegeFacts.collegeAge}+`, label: 'Years of Excellence' },
];

const trustBadges = [
  { label: 'NDC Approved', sublabel: 'National Dental Commission (formerly Dental Council of India)', icon: Shield },
  { label: 'NAAC Accredited (A)', sublabel: 'Accredited Institution', icon: Award },
  { label: 'TN Dr. MGR University', sublabel: 'Affiliated', icon: GraduationCap },
  { label: 'Govt. of Tamil Nadu', sublabel: 'Approved', icon: Building2 },
];

const eligibility = [
  {
    title: 'Academic Qualification',
    text: 'Passed 10+2 (Higher Secondary) with Physics, Chemistry, and Biology as compulsory subjects',
    icon: BookOpen,
  },
  {
    title: 'Minimum Marks',
    text: '50% aggregate in PCB for General; 40% for SC/ST/OBC candidates',
    icon: CheckCircle,
  },
  {
    title: 'NEET-UG 2027',
    text: 'Valid NEET-UG 2027 qualifying score is mandatory for all candidates',
    icon: ClipboardList,
  },
  {
    title: 'Age Requirement',
    text: 'Minimum 17 years as on 31 December of the admission year (no upper age limit)',
    icon: CalendarDays,
  },
  {
    title: 'Nationality',
    text: 'Indian nationals, NRI, and Foreign nationals eligible per NDC norms',
    icon: Globe,
  },
  {
    title: 'Medical Fitness',
    text: 'Medically fit to pursue dental education and clinical practice',
    icon: HeartPulse,
  },
];

const admissionSteps = [
  {
    step: 1,
    title: 'Qualify NEET-UG 2027',
    description:
      'Appear for NEET-UG 2027 and secure the minimum qualifying percentile prescribed by NMC/NDC.',
    icon: BookOpen,
  },
  {
    step: 2,
    title: 'Apply Online',
    description:
      'Register at www.jkkn.ai/apply/jkkn-admission-2026 and fill the BDS application with required details.',
    icon: ClipboardList,
  },
  {
    step: 3,
    title: 'Counselling',
    description:
      'Government-quota and management-quota seats (including minority and NRI seats) are allotted through the online counselling of the Selection Committee, Directorate of Medical Education and Research, Government of Tamil Nadu. Register on tnmedicalselection.net for the quota you want.',
    icon: Users,
  },
  {
    step: 4,
    title: 'Document Verification',
    description:
      'Visit campus with all original documents for verification and seat confirmation.',
    icon: Shield,
  },
  {
    step: 5,
    title: 'Pay Fees & Enrol',
    description:
      'Complete fee payment and receive admission confirmation letter for the 2027-28 BDS batch.',
    icon: CheckCircle,
  },
];

const requiredDocs = [
  'NEET-UG 2027 Scorecard & Rank Letter',
  '10th Standard Marksheet & Certificate',
  '12th Standard Marksheet & Certificate',
  'Transfer Certificate (TC)',
  'Conduct / Character Certificate',
  'Community Certificate (if applicable)',
  'Nativity Certificate (Tamil Nadu candidates)',
  'Aadhaar Card / Government ID Proof',
  '8 Passport-size Photographs',
  'Migration Certificate (out-of-state candidates)',
  'Income Certificate (for scholarships)',
  'Medical Fitness Certificate',
];

const feeBreakdown = [
  {
    quota: 'Government Quota',
    tuition: 'As Per Government Norm',
    note: 'Allotted through TN state counselling based on NEET rank.',
  },
  {
    quota: 'Management Quota — Dayscholar',
    tuition: '₹ 4,50,000 / year',
    note: 'Includes tuition fee and learner instruments kit.',
  },
  {
    quota: 'Management Quota — With Hostel',
    tuition: '₹ 5,50,000 / year',
    note: 'Includes tuition, instruments and hostel. Mess: ₹42,500 or ₹62,500 a year.',
  },
  {
    quota: 'NRI / Foreign National',
    tuition: 'As per NDC norms',
    note: 'Contact admissions for the latest NRI fee structure.',
  },
];

const careerPaths = [
  {
    title: 'Private Dental Practice',
    description: 'Start your own clinic or join an established practice as a registered dental surgeon.',
    icon: Briefcase,
  },
  {
    title: 'MDS Specialisation',
    description: 'Pursue postgraduate specialisation via NEET-MDS in Ortho, Endo, Prostho, Periodontics, and more.',
    icon: GraduationCap,
  },
  {
    title: 'Corporate Dental Chains',
    description: 'Join Apollo Dental, Clove Dental, Sabka Dentist, Dental Planet, and other national chains.',
    icon: Hospital,
  },
  {
    title: 'Government Services',
    description: 'Serve as a government dental surgeon in PHCs, district hospitals, ESI, and railways.',
    icon: Shield,
  },
  {
    title: 'Armed Forces',
    description: 'Join Indian Army Dental Corps, Navy, and Air Force as a Short Service Commission officer.',
    icon: Award,
  },
  {
    title: 'International Practice',
    description: 'Practice abroad after qualifying exams — UK (NHS), UAE, Singapore, Saudi Arabia, Australia.',
    icon: Globe,
  },
  {
    title: 'Research & Academics',
    description: 'Teach at dental colleges, pursue PhD, or contribute to dental research and publications.',
    icon: FlaskConical,
  },
  {
    title: 'Dental Industry',
    description: 'Work with leading dental product manufacturers, implant companies, and laboratories.',
    icon: Microscope,
  },
];

const whyJKKN = [
  { text: `${collegeFacts.collegeAge}+ years of dental education excellence (since 1987)`, icon: Building2 },
  { text: `${collegeFacts.dentalChairs}+ dental chairs & ${collegeFacts.hospitalBeds}+ hospital beds for clinical exposure`, icon: Stethoscope },
  { text: `${collegeFacts.dailyPatients}+ daily patients — hands-on training in our own hospital`, icon: HeartPulse },
  { text: 'NDC approved, NAAC A grade accredited institution', icon: Award },
  { text: 'AI-Integrated Dental Campus', icon: Cpu },
  { text: '93.9% placed or in higher studies (2024-25 batch: 93 of 99, NIRF 2026 filing)', icon: Briefcase },
  { text: '9 specialised dental departments with expert faculty (Senior Learners)', icon: Users },
  { text: 'NH-544 location — accessible from Salem, Erode, Coimbatore, Tiruppur', icon: MapPin },
];

const bdsFaqs = [
  {
    q: 'What is the eligibility for BDS admission at JKKN Dental College?',
    a: 'Candidates must have passed 10+2 with Physics, Chemistry, and Biology with minimum 50% aggregate marks (40% for SC/ST/OBC), a valid NEET-UG 2027 qualifying score, and must be at least 17 years old as on 31 December of the admission year.',
  },
  {
    q: 'How many BDS seats are available?',
    a: 'JKKN Dental College & Hospital offers 100 BDS seats per year, approved by the National Dental Commission (NDC) and affiliated to The Tamil Nadu Dr. M.G.R. Medical University, Chennai.',
  },
  {
    q: 'What is the BDS course fee at JKKN?',
    a: 'BDS Management Quota tuition fee is ₹4,50,000/year (Dayscholar with Instruments) or ₹5,50,000/year (with Hostel and Instruments). Government Quota fee is As Per Government Norm.',
  },
  {
    q: 'What is the BDS admission process?',
    a: 'BDS admission is NEET-UG based. Qualify NEET-UG, register with the Tamil Nadu Selection Committee for government or management quota, attend online counselling, then report to JKKN with original documents and pay the fee to confirm the seat.',
  },
  {
    q: 'What documents are required?',
    a: 'NEET-UG scorecard, 10th and 12th marksheets, transfer certificate, conduct certificate, community certificate, nativity certificate, Aadhaar, photographs, and migration certificate (for out-of-state candidates).',
  },
  {
    q: 'How long is the BDS course?',
    a: 'BDS at JKKN is a 5-year program — 4 years of academic study (pre-clinical, para-clinical, clinical) followed by 1 year of compulsory rotating internship (CRRI) across 9 specialised dental departments.',
  },
  {
    q: 'Are scholarships available?',
    a: 'Yes — merit, sports, single parent, and government scholarships: PMSS (GQ: As Per Government Norm, MQ: ₹6L/year, for SC/SCA/ST/BC-CC), First Graduate (₹40K/year), Community Scholarship (₹5K–10K/year), Naan Mudhalvan (₹1,000/month for Tamil medium students).',
  },
  {
    q: 'What is the NEET cutoff for BDS at JKKN Dental College?',
    a: 'NEET cutoff scores vary each year based on state counselling results and category (General, OBC, SC, ST). For the latest 2026-27 cutoff information and personalised guidance, contact the JKKN admissions team at +91 93458 55001.',
  },
  {
    q: 'Is hostel accommodation available for BDS learners?',
    a: 'Yes. JKKN provides separate boys and girls hostels with 24/7 security, Wi-Fi, mess facilities, and learning commons. Hostel is included in the ₹5,50,000/year Management Quota package; mess is ₹42,500 or ₹62,500 a year.',
  },
  {
    q: 'What career options are available after BDS from JKKN?',
    a: 'BDS graduates can pursue private practice, government services, MDS specialisation, corporate dental chains, armed forces dental corps, international practice (UK NHS, UAE, Singapore, Australia), research, academics, and dental industry roles.',
  },
];

/* GL6-178: the FAQ lived twice on this page - as JSON-LD and as bdsFaqs - and the two
   copies had drifted apart, so 7 to 9 declared questions appeared nowhere on the page.
   The schema is now GENERATED from the array the page renders, so they cannot differ. */
const bdsFaqSchema = faqPageSchema(bdsFaqs);

/* ------------------------------------------------------------------ */
/*  PAGE COMPONENT                                                    */
/* ------------------------------------------------------------------ */

export default function BDSAdmissionPage() {
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'BDS Admission 2027-28 | JKKN Dental College',
    description:
      'Apply for BDS admission at JKKN Dental College, Komarapalayam. NEET-UG based, 100 NDC-recognised seats, scholarships and hostel available.',
    url: 'https://dental.jkkn.ac.in/admissions/bds/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
          { name: 'Admission', url: 'https://dental.jkkn.ac.in/admissions/' },
          { name: 'BDS Admission', url: 'https://dental.jkkn.ac.in/admissions/bds/' },
        ]}
      />
      <StructuredData data={speakableSchema} />
      <StructuredData data={bdsCourseSchema} />
      <StructuredData data={bdsFaqSchema} />
      <StructuredData data={bdsHowToSchema} />

      <Header />

      {/* Inline breadcrumb — Home is the only clickable item */}
      <nav aria-label="Breadcrumb" className="border-b border-[#d9e4dc] bg-[#f3f9f5] px-4 sm:px-6">
        <div className="mx-auto max-w-7xl py-3 text-[13px] text-[#46564d] sm:text-sm">
          <ol className="flex flex-wrap items-center gap-1 sm:gap-2">
            <li>
              <Link href="/" className="text-[#0b6d41] hover:underline font-medium">
                Home
              </Link>
            </li>
            <li className="text-[#46564d]" aria-hidden="true">/</li>
            <li><span className="text-[#46564d]">Admission</span></li>
            <li className="text-[#46564d]" aria-hidden="true">/</li>
            <li><span className="text-[#032816] font-semibold" aria-current="page">BDS Admission</span></li>
          </ol>
        </div>
      </nav>

      {/* ============================================================ */}
      {/*  HERO                                                        */}
      {/* ============================================================ */}
      <section className="relative bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-x-14 lg:[&>*]:col-start-1">
          <div className="mb-6 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
            <span className="inline-flex items-center gap-2 bg-[#e4f3ea] text-[#0b6d41] px-4 py-2 rounded-full text-sm font-bold border border-[#d9e4dc]">
              <Cpu className="w-4 h-4" />
              AI-Integrated Dental Campus
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-[#e4f3ea] text-[#032816]">
              <GraduationCap className="w-4 h-4" />
              BDS Admission Enquiry
            </span>
          </div>

          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            BDS Admission&nbsp;—{' '}<span className="text-[#0b6d41]">JKKN Dental College, Tamil Nadu</span>
          </h1>

          <p className="hero-description mb-8 max-w-3xl text-base leading-[1.65] text-[#46564d] sm:text-lg">
            Apply for the Bachelor of Dental Surgery programme at JKKN Dental College &
            Hospital, Komarapalayam — NDC approved, NAAC A grade, with 100 seats, 200+
            dental chairs, and 93.9% placed or in higher studies (2024-25 batch).
          </p>

          <div className="mb-8 grid grid-cols-2 max-[429px]:grid-cols-[repeat(auto-fit,minmax(min(100%,8.6rem),1fr))] gap-3 sm:grid-cols-4 sm:gap-4 lg:mb-0 lg:!col-start-2 lg:grid-cols-2 lg:self-center lg:rounded-[20px] lg:border lg:border-[#d9e4dc] lg:bg-[#f3f9f5] lg:p-6 lg:[grid-row:1/span_8]">
            {heroStats.map((stat) => (
              <div key={stat.label} className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-4 lg:bg-white lg:p-6">
                <div className="text-2xl font-semibold leading-[1.1] tracking-[-0.018em] text-[#0b6d41] sm:text-3xl lg:text-[36px]">{stat.number}</div>
                <div className="text-sm text-[#46564d] mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <EnquiryButton
              sourcePage="admissions-bds-hero-btn"
              programmeId={DEFAULT_PROGRAMME_BY_PAGE["bds"]}
              fallbackHref="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=admissions-bds"
              fallbackLabel="Apply Now"
              className="bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] py-3.5 px-6 sm:px-8 rounded-[10px] transition-colors min-h-[44px] flex items-center justify-center gap-2 active:scale-95 text-base font-bold"
            >
              Get BDS Fee & Admission Details <ArrowRight className="w-5 h-5" />
            </EnquiryButton>
          </div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="border-y border-[#d9e4dc] bg-white px-4 sm:px-6 py-5 sm:py-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 max-[429px]:grid-cols-[repeat(auto-fit,minmax(min(100%,8.6rem),1fr))] gap-3 lg:grid-cols-4 lg:gap-6">
            {trustBadges.map((badge) => (
              <div key={badge.label} className="flex items-center gap-2.5 rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] px-2.5 py-3 sm:gap-3 sm:px-4">
                <div className="flex h-9 w-9 flex-none items-center justify-center rounded-[10px] max-[359px]:h-7 max-[359px]:w-7 bg-[#e4f3ea] text-[#0b6d41] sm:h-12 sm:w-12">
                  <badge.icon className="w-6 h-6 text-[#0b6d41]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold leading-tight text-[#0b6d41] sm:text-sm">{badge.label}</p>
                  <p className="mt-0.5 text-xs leading-snug text-[#46564d]">{badge.sublabel}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Order changed 2026-10-21 (marketing audit M6): why JKKN, fees and the form come first. */}
      {/* WHY JKKN */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Why Choose JKKN for BDS?</h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {whyJKKN.map((item) => (
              <div key={item.text} className="flex items-start gap-3 rounded-[14px] border border-[#d9e4dc] bg-white p-4 sm:p-5">
                <item.icon className="w-5 h-5 text-[#0b6d41] mt-0.5 shrink-0" />
                <p className="text-[15px] leading-[1.55] text-[#032816]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEE STRUCTURE */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">BDS Fee Structure 2026-27</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Transparent fee structure across Government Quota and Management Quota seats.{' '}
              {collegeFacts.nextYearFeeNote}
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-2 md:gap-6">
            {feeBreakdown.map((fee) => (
              <div key={fee.quota} className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 sm:p-6">
                <div className="flex items-center gap-3 mb-3">
                  <IndianRupee className="w-6 h-6 text-[#0b6d41]" />
                  <h3 className="text-lg font-semibold leading-snug text-[#032816]">{fee.quota}</h3>
                </div>
                <p className="mb-2 text-xl font-semibold leading-snug text-[#0b6d41] sm:text-2xl">{fee.tuition}</p>
                <p className="text-[15px] leading-[1.6] text-[#46564d]">{fee.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-[14px] bg-[#e4f3ea] p-5 sm:p-6 md:mt-6">
            <p className="text-base leading-[1.65] text-[#032816] [&_a]:text-[#0b6d41]">
              Installment payment options and scholarships are available. For the complete
              fee structure including exam fees, hostel & mess, visit{' '}
              <Link href="/fees-structure/" className="underline font-bold">fee structure page</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* DEP-34 - enquiry form. Posts to the CRM from the server; a browser cannot POST there */}
      {/* directly - the endpoint sends no Access-Control-Allow-Origin header. */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
          <div className="max-w-7xl mx-auto rounded-[20px] bg-[#0b6d41] p-4 sm:p-8 lg:p-12 lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-center lg:gap-x-14">
              <div>
              <h2 className="mb-2 text-balance text-2xl font-semibold leading-[1.18] tracking-[-0.018em] text-white lg:mb-4 lg:text-[38px]">Want the full 5-year cost for your quota?</h2>
              <p className="mb-6 text-pretty text-sm leading-[1.65] text-white/80 sm:text-base lg:mb-0 lg:text-lg">Leave your number, then call or WhatsApp our admission team right away.</p>
              </div>
              <DentalEnquiryForm sourcePage="admissions-bds" defaultProgrammeId={DEFAULT_PROGRAMME_BY_PAGE["bds"]} />
          </div>
      </section>

      {/* NEET UG 2027 (replaces the 2026-27 dates table, all of which had passed by October 2026). */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-baseline lg:gap-x-14">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4 lg:mb-0">Planning for 2027?</h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty">
            NEET UG 2027 dates will be added here when NTA announces them. Leave your number above and our
            admission team will call you with the counselling steps and fees.
          </p>
        </div>
      </section>

      {/* PROGRAMME OVERVIEW */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <article className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">About the BDS Programme</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              The Bachelor of Dental Surgery (BDS) at JKKN is a 5-year undergraduate
              dental programme designed to produce skilled, ethical dental surgeons with
              strong clinical, academic and research foundations.
            </p>
          </div>

          <div className="grid grid-cols-2 max-[429px]:grid-cols-[repeat(auto-fit,minmax(min(100%,8.6rem),1fr))] gap-3 sm:gap-6 lg:grid-cols-4">
            {[
              { label: 'Duration', value: '5 Years (4 + 1 CRRI)', icon: Clock },
              { label: 'Seats', value: '100', icon: Users },
              { label: 'Mode', value: 'Full-time', icon: BookOpen },
              { label: 'Affiliation', value: 'TN Dr. MGR Univ.', icon: GraduationCap },
            ].map((item) => (
              <div key={item.label} className="rounded-[14px] border border-[#d9e4dc] bg-white p-4 sm:p-6">
                <item.icon className="mb-3 h-7 w-7 text-[#0b6d41]" />
                <div className="text-lg font-semibold leading-snug text-[#032816]">{item.value}</div>
                <div className="mt-1 text-sm text-[#46564d]">{item.label}</div>
              </div>
            ))}
          </div>
        </article>
      </section>

      {/* ELIGIBILITY */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">BDS Eligibility Criteria</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Candidates must satisfy all of the following requirements to be eligible for BDS admission.
            </p>
          </div>

          <div className="card-grid">
            {eligibility.map((item) => (
              <div key={item.title} className="p-5 sm:p-6 transition-colors bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea] mb-4">
                  <item.icon className="w-6 h-6 text-[#0b6d41]" />
                </div>
                <h3 className="mb-1.5 text-lg font-semibold leading-snug text-[#032816]">{item.title}</h3>
                <p className="text-[15px] leading-[1.6] text-[#46564d]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADMISSION PROCESS */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">BDS Admission Process</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              A transparent, NEET-based admission process completed in five simple steps.
            </p>
          </div>

          <div className="card-grid">
            {admissionSteps.map((item) => (
              <div key={item.step}>
                <div className="p-5 sm:p-6 transition-colors h-full bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0b6d41] text-base font-bold text-white">
                      {item.step}
                    </div>
                    <item.icon className="h-7 w-7 text-[#0b6d41]" />
                  </div>
                  <h3 className="mb-1.5 text-lg font-semibold leading-snug text-[#032816]">{item.title}</h3>
                  <p className="text-[15px] leading-[1.6] text-[#46564d] [overflow-wrap:anywhere]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOCUMENTS REQUIRED */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Documents Required for BDS Admission</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Keep these documents ready (originals + 2 sets of self-attested photocopies) for verification.
            </p>
          </div>

          <div className="rounded-[14px] border border-[#d9e4dc] bg-white p-5 sm:p-8">
            <div className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
              {requiredDocs.map((doc) => (
                <div key={doc} className="flex items-start gap-3">
                  <IdCard className="w-5 h-5 text-[#0b6d41] mt-0.5 shrink-0" />
                  <p className="text-[15px] leading-[1.6] text-[#46564d]">{doc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CAREER PATHS */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Career Opportunities After BDS</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              A BDS degree from JKKN opens up diverse career options — from private
              practice to global healthcare.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {careerPaths.map((career) => (
              <div key={career.title} className="p-5 sm:p-6 transition-colors bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea] mb-4">
                  <career.icon className="w-6 h-6 text-[#0b6d41]" />
                </div>
                <h3 className="mb-1.5 text-lg font-semibold leading-snug text-[#032816]">{career.title}</h3>
                <p className="text-[15px] leading-[1.6] text-[#46564d]">{career.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-8 lg:mb-10">
            BDS Admission — FAQs
          </h2>

          <div className="grid gap-3 text-left lg:grid-cols-2 lg:items-start lg:gap-x-6 lg:[&>*:last-child:nth-child(odd)]:col-span-2">
            {bdsFaqs.map((faq) => (
              <details key={faq.q} className="group overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white">
                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 transition-colors duration-200 hover:bg-[#f3f9f5] sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-base font-semibold leading-snug text-[#032816]">{faq.q}</h3>
                  <ChevronDown className="h-5 w-5 flex-shrink-0 text-[#0b6d41] transition-transform duration-300 group-open:rotate-180 sm:h-6 sm:w-6" />
                </summary>
                <div className="border-t border-[#d9e4dc] px-5 pb-5 pt-3 sm:px-6 sm:pb-6">
                  <p className="text-[15px] leading-[1.65] text-[#46564d] sm:text-base">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#e4f3ea] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Ready to Begin Your BDS Journey?</h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Join 100 BDS learners admitted every year at JKKN Dental College &
            Hospital — NDC approved, NAAC A grade, with industry-leading clinical
            exposure and placement support.
          </p>

          <div className="mb-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=admissions-bds"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors min-h-[44px] flex items-center justify-center gap-2 active:scale-95 text-base bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] font-bold"
            >
              Apply Now <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-x-10 gap-y-1 text-[#032816]">
            <div className="flex min-h-[44px] items-center gap-2">
              <Phone className="h-5 w-5 flex-shrink-0 text-[#0b6d41]" />
              <a href="tel:+919345855001" className="inline-flex min-h-[44px] items-center text-[15px] hover:underline">{collegeFacts.phone}</a>
            </div>
            <div className="flex min-h-[44px] items-center gap-2">
              <Mail className="h-5 w-5 flex-shrink-0 text-[#0b6d41]" />
              <a href={`mailto:${collegeFacts.email}`} className="inline-flex min-h-[44px] items-center text-[15px] hover:underline">{collegeFacts.email}</a>
            </div>
            <div className="flex min-h-[44px] items-center gap-2">
              <MapPin className="h-5 w-5 flex-shrink-0 text-[#0b6d41]" />
              <span className="text-[15px]">{collegeFacts.address.shortAddress}</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
