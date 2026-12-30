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
  Smile,
  ScanLine,
} from 'lucide-react';
import DentalEnquiryForm from "@/components/lead/DentalEnquiryForm";
import EnquiryButton from "@/components/lead/EnquiryButton";
import { jkknSameAsUrls } from '@/lib/metadata';

/* ------------------------------------------------------------------ */
/*  METADATA                                                          */
/* ------------------------------------------------------------------ */

export const metadata: Metadata = {
  title: 'MDS Admission 2027-28 | JKKN Dental College Komarapalayam',
  description:
    'Apply for MDS admission at JKKN Dental College — 18 NDC-permitted seats across 5 specialities. NEET-MDS based, scholarships and hostel support available.',
  keywords:
    'MDS admission 2027, MDS admission Tamil Nadu, JKKN MDS admission, NEET MDS counselling, MDS orthodontics, MDS prosthodontics, MDS periodontics, MDS specialization Namakkal',
  openGraph: {
    title: 'MDS Admission 2027-28 | JKKN Dental College & Hospital',
    description:
      'NEET-MDS based admission at JKKN — 18 PG seats across Orthodontics, Prosthodontics, Periodontics, Conservative Dentistry & Oral Medicine.',
    url: 'https://dental.jkkn.ac.in/admissions/mds/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
    images: [
      {
        url: '/images/og-jkkn-dental-clinical-training.jpg',
        width: 1200,
        height: 630,
        alt: 'MDS Admission 2027-28 at JKKN Dental College',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MDS Admission 2027-28 | JKKN Dental College',
    description:
      'NEET-MDS based admission at JKKN — 18 PG seats across 5 dental specializations.',
    images: ['/images/og-jkkn-dental-clinical-training.jpg'],
  },
  alternates: {
    canonical: 'https://dental.jkkn.ac.in/admissions/mds/',
  },
};

/* ------------------------------------------------------------------ */
/*  SCHEMAS                                                           */
/* ------------------------------------------------------------------ */

const mdsCourseSchema = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  '@id': 'https://dental.jkkn.ac.in/admissions/mds/#course',
  name: 'Master of Dental Surgery (MDS) — Admission 2027-28',
  description:
    '3-year NDC-permitted MDS postgraduate program at JKKN Dental College & Hospital, Komarapalayam. 18 seats across 5 specializations — Periodontics, Orthodontics, Prosthodontics, Conservative Dentistry, and Oral Medicine. NEET-MDS based admission.',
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
  educationalCredentialAwarded: 'MDS (Master of Dental Surgery)',
  timeRequired: 'P3Y',
  occupationalCategory: 'Dental Specialist',
  coursePrerequisites:
    'BDS degree from a NDC-recognised institution with completed compulsory rotating internship; valid NEET-MDS 2027 qualifying score; registration with State Dental Council.',
  hasCourseInstance: [
    { '@type': 'CourseInstance', name: 'MDS Periodontics', courseMode: 'Full-time', courseWorkload: 'PT3Y' },
    { '@type': 'CourseInstance', name: 'MDS Orthodontics & Dentofacial Orthopedics', courseMode: 'Full-time', courseWorkload: 'PT3Y' },
    { '@type': 'CourseInstance', name: 'MDS Prosthodontics Crown & Bridge', courseMode: 'Full-time', courseWorkload: 'PT3Y' },
    { '@type': 'CourseInstance', name: 'MDS Conservative Dentistry & Endodontics', courseMode: 'Full-time', courseWorkload: 'PT3Y' },
    { '@type': 'CourseInstance', name: 'MDS Oral Medicine & Radiology', courseMode: 'Full-time', courseWorkload: 'PT3Y' },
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
        'Management Quota annual tuition 2026-27: Rs 8,50,000, the same across all five MDS specialisations. Government Quota: As Per Government Norm.',
    },
  },
};


const mdsHowToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Apply for MDS Admission at JKKN Dental College 2027-28',
  description:
    'Step-by-step guide to apply for MDS postgraduate admission at JKKN Dental College & Hospital.',
  totalTime: 'P30D',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Qualify NEET-MDS 2027',
      text: 'Appear for NEET-MDS 2027 after completing BDS and the compulsory rotating internship. Secure the qualifying percentile prescribed by NBE/NDC.',
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Register Online',
      text: 'Apply online at www.jkkn.ai/apply/jkkn-admission-2026 with your NEET-MDS score, BDS marksheets, internship and registration details.',
      url: 'https://www.jkkn.ai/apply/jkkn-admission-2026',
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Counselling & Specialization Choice',
      text: 'Register with the Tamil Nadu Selection Committee (DME&R) and take part in its online counselling for Government Quota or Management Quota (including NRI) seats. Choose your preferred specialization based on seat availability.',
    },
    {
      '@type': 'HowToStep',
      position: 4,
      name: 'Document Verification',
      text: 'Report to JKKN Dental College with original documents — BDS degree, internship certificate, NEET-MDS scorecard, State Dental Council registration for verification.',
    },
    {
      '@type': 'HowToStep',
      position: 5,
      name: 'Fee Payment & Enrolment',
      text: 'Complete fee payment and receive your MDS admission confirmation. Join the 3-year postgraduate programme in your chosen specialization.',
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  DATA                                                              */
/* ------------------------------------------------------------------ */

const heroStats = [
  { number: `${collegeFacts.mdsSeatCount}`, label: 'MDS Seats' },
  { number: `${collegeFacts.mdsSpecialisations}`, label: 'Specializations' },
  { number: '3', label: 'Year Programme' },
  { number: `${collegeFacts.totalDepartments}`, label: 'Departments' },
];

const trustBadges = [
  { label: 'NDC Approved', sublabel: 'National Dental Commission (formerly Dental Council of India)', icon: Shield },
  { label: 'NAAC Accredited (A)', sublabel: 'Accredited Institution', icon: Award },
  { label: 'TN Dr. MGR University', sublabel: 'Affiliated', icon: GraduationCap },
  { label: 'Govt. of Tamil Nadu', sublabel: 'Approved', icon: Building2 },
];

const specializationIcons: Record<string, typeof Stethoscope> = {
  'Periodontics': HeartPulse,
  'Orthodontics and Dentofacial Orthopedics': Smile,
  'Prosthodontics Crown and Bridge': Stethoscope,
  'Conservative Dentistry and Endodontics': Microscope,
  'Oral Medicine and Radiology': ScanLine,
};

const specializations = collegeFacts.mdsSpecialisationsList.map((spec) => ({
  name: spec.name,
  seats: spec.seats,
  icon: specializationIcons[spec.name] ?? Stethoscope,
  description: {
    'Periodontics':
      'Specialisation in the prevention, diagnosis, and treatment of gum diseases, dental implants, and supporting structures of teeth.',
    'Orthodontics and Dentofacial Orthopedics':
      'Focuses on diagnosis, prevention, and correction of malpositioned teeth and jaws using braces, aligners, and orthopedic appliances.',
    'Prosthodontics Crown and Bridge':
      'Restoration and replacement of missing teeth using crowns, bridges, dentures, implants, and maxillofacial prostheses.',
    'Conservative Dentistry and Endodontics':
      'Conservation of natural teeth — root canal treatment, restorative procedures, aesthetic dentistry, and microscopic dentistry.',
    'Oral Medicine and Radiology':
      'Diagnosis and non-surgical management of oral diseases, oral cancer screening, and dental imaging including OPG, CBCT, and digital radiography.',
  }[spec.name] ?? '',
}));

const eligibility = [
  {
    title: 'BDS Degree',
    text: 'BDS from a NDC-recognised dental college with all year marksheets',
    icon: GraduationCap,
  },
  {
    title: 'CRRI Completion',
    text: '1-year compulsory rotating internship (CRRI) completed before counselling',
    icon: CheckCircle,
  },
  {
    title: 'NEET-MDS 2027',
    text: 'Valid NEET-MDS 2027 qualifying percentile is mandatory',
    icon: ClipboardList,
  },
  {
    title: 'State Council Registration',
    text: 'Registered as a dental practitioner with State Dental Council',
    icon: IdCard,
  },
  {
    title: 'Nationality',
    text: 'Indian nationals, NRI and Foreign nationals eligible per NDC norms',
    icon: Globe,
  },
  {
    title: 'Medical Fitness',
    text: 'Medically fit to pursue postgraduate clinical practice',
    icon: HeartPulse,
  },
];

const admissionSteps = [
  {
    step: 1,
    title: 'Qualify NEET-MDS 2027',
    description:
      'Appear for NEET-MDS 2027 after BDS and internship; secure qualifying percentile prescribed by NBE/NDC.',
    icon: BookOpen,
  },
  {
    step: 2,
    title: 'Apply Online',
    description:
      'Register at www.jkkn.ai/apply/jkkn-admission-2026 with NEET-MDS rank, BDS records, and personal details.',
    icon: ClipboardList,
  },
  {
    step: 3,
    title: 'Counselling',
    description:
      'Government-quota and management-quota MDS seats (including NRI) are allotted through the Tamil Nadu Selection Committee online counselling. Apply on tnmedicalselection.net for the quota you want.',
    icon: Users,
  },
  {
    step: 4,
    title: 'Document Verification',
    description:
      'Report to JKKN campus with originals — BDS degree, internship certificate, council registration, NEET scorecard.',
    icon: Shield,
  },
  {
    step: 5,
    title: 'Pay Fees & Enrol',
    description:
      'Complete fee payment and join the 3-year MDS programme in your chosen specialization.',
    icon: CheckCircle,
  },
];

const requiredDocs = [
  'NEET-MDS 2027 Scorecard & Rank Letter',
  'BDS Degree Certificate (Provisional / Final)',
  'BDS Year-wise Marksheets (all 4 years)',
  'Compulsory Rotating Internship Completion Certificate',
  'State Dental Council Registration Certificate',
  '10th Standard Marksheet & Certificate',
  '12th Standard Marksheet & Certificate',
  'Transfer Certificate from BDS Institution',
  'Conduct / Character Certificate',
  'Community Certificate (if applicable)',
  'Aadhaar Card / Government ID Proof',
  'Migration Certificate (out-of-state candidates)',
  '8 Passport-size Photographs',
  'Medical Fitness Certificate',
];

const feeBreakdown = [
  {
    quota: 'Government Quota',
    tuition: 'As Per Government Norm',
    note: 'Allotted through the Tamil Nadu Selection Committee (DME&R) counselling based on NEET-MDS rank.',
  },
  {
    quota: 'Management Quota',
    tuition: '₹ 8,50,000 / year',
    note: 'The same tuition for all five specialities - Rs 25,50,000 for the 3 years (tuition only).',
  },
  {
    quota: 'Hostel & Mess (Optional)',
    tuition: 'Available on campus',
    note: 'Separate boys and girls hostels with mess; charges as per occupancy.',
  },
  {
    quota: 'NRI / Foreign National',
    tuition: 'As per NDC norms',
    note: 'Contact admissions for the current NRI MDS fee structure.',
  },
];

const careerPaths = [
  {
    title: 'Specialist Private Practice',
    description: 'Start a specialist dental clinic in your chosen field — orthodontics, endodontics, prosthodontics, periodontics, or oral medicine.',
    icon: Briefcase,
  },
  {
    title: 'Faculty & Academics',
    description: 'Join dental colleges as Assistant Professor; progress to Associate / Professor with experience.',
    icon: GraduationCap,
  },
  {
    title: 'Corporate Dental Chains',
    description: 'Join Apollo Dental, Clove Dental, Sabka Dentist as specialist consultants and clinical heads.',
    icon: Hospital,
  },
  {
    title: 'Government Specialist',
    description: 'Serve as specialist dental surgeon in govt hospitals, ESI, railways, and PSUs.',
    icon: Shield,
  },
  {
    title: 'Research & PhD',
    description: 'Pursue PhD, publish in indexed journals, lead clinical research and trials.',
    icon: FlaskConical,
  },
  {
    title: 'International Practice',
    description: 'Practice abroad after qualifying exams — UK, UAE, Singapore, Australia, Canada.',
    icon: Globe,
  },
  {
    title: 'Armed Forces',
    description: 'Join Indian Army Dental Corps, Navy, and Air Force as Specialist Dental Officer.',
    icon: Award,
  },
  {
    title: 'Hospital Leadership',
    description: 'Move into HOD, clinical director, and administrative roles in multi-speciality dental hospitals.',
    icon: Users,
  },
];

const whyJKKN = [
  { text: `${collegeFacts.collegeAge}+ years of postgraduate dental training`, icon: Building2 },
  { text: `${collegeFacts.mdsSeatCount} MDS seats across ${collegeFacts.mdsSpecialisations} specializations`, icon: Stethoscope },
  { text: `${collegeFacts.dailyPatients}+ daily patients for clinical work`, icon: HeartPulse },
  { text: '7 of 7 MDS graduates placed in each of the last three years, median Rs 6.0 lakh (NIRF 2026 filing)', icon: Award },
  { text: 'NDC approved, NAAC A grade accredited', icon: Award },
  { text: 'Advanced equipment — CBCT, lasers, CAD/CAM, microscopes', icon: Cpu },
  { text: 'Active dissertation and research culture', icon: FlaskConical },
  { text: 'Expert faculty (Senior Learners) in every MDS department', icon: Users },
  { text: 'NH-544 location — accessible from Salem, Erode, Coimbatore', icon: MapPin },
];

const mdsFaqs = [
  {
    q: 'What is the eligibility for MDS admission at JKKN?',
    a: 'BDS degree from a NDC-recognised college, 1-year compulsory rotating internship completed, valid NEET-MDS 2027 qualifying score, and registration with State Dental Council.',
  },
  {
    q: 'How many MDS seats and specializations are available?',
    a: 'JKKN offers 18 MDS seats across 5 specializations — Periodontics (2), Orthodontics & Dentofacial Orthopedics (5), Prosthodontics Crown & Bridge (3), Conservative Dentistry & Endodontics (5), and Oral Medicine & Radiology (3).',
  },
  {
    q: 'What is the MDS course fee at JKKN?',
    a: 'Management Quota fee is ₹8,50,000 per year, the same across all five specialisations. Government Quota fee is As Per Government Norm.',
  },
  {
    q: 'What is the MDS admission process?',
    a: 'NEET-MDS based: Qualify NEET-MDS 2027 → Apply online → Tamil Nadu Selection Committee counselling (Government or Management Quota) → Document verification → Fee payment & enrolment.',
  },
  {
    q: 'How long is the MDS programme?',
    a: 'MDS at JKKN is a 3-year full-time postgraduate programme covering didactic teaching, clinical training, dissertation, seminars, and case presentations.',
  },
  {
    q: 'Which MDS specializations does JKKN offer?',
    a: 'Periodontics, Orthodontics & Dentofacial Orthopedics, Prosthodontics Crown & Bridge, Conservative Dentistry & Endodontics, and Oral Medicine & Radiology — all five permitted by the National Dental Commission for 2026-27 (18 seats).',
  },
  {
    q: 'What documents are required?',
    a: 'NEET-MDS scorecard, BDS degree and marksheets, internship certificate, State Dental Council registration, 10th and 12th certificates, transfer certificate, ID proof, community certificate, photographs.',
  },
  {
    q: 'Is hostel accommodation available?',
    a: 'Yes — separate boys and girls hostels with 24/7 security, Wi-Fi, mess facilities, and learning commons for MDS postgraduates.',
  },
  {
    q: 'What is the stipend for MDS learners?',
    a: 'MDS postgraduates receive a stipend per TN Dr. MGR Medical University and Tamil Nadu Government norms; it increases each year of the programme.',
  },
  {
    q: 'What career prospects open up after MDS from JKKN?',
    a: 'Specialist private practice, dental college faculty, corporate dental chains, government specialist roles, research & PhD, armed forces dental corps, and international practice (UK, UAE, Singapore, Australia).',
  },
];

/* GL6-178: the FAQ lived twice on this page - as JSON-LD and as mdsFaqs - and the two
   copies had drifted apart, so 7 to 9 declared questions appeared nowhere on the page.
   The schema is now GENERATED from the array the page renders, so they cannot differ. */
const mdsFaqSchema = faqPageSchema(mdsFaqs);

/* ------------------------------------------------------------------ */
/*  PAGE COMPONENT                                                    */
/* ------------------------------------------------------------------ */

export default function MDSAdmissionPage() {
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'MDS Admission 2027-28 | JKKN Dental College',
    description:
      'Apply for MDS admission at JKKN Dental College, Komarapalayam. 18 NDC-permitted seats across 5 specializations. NEET-MDS based admission.',
    url: 'https://dental.jkkn.ac.in/admissions/mds/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
          { name: 'Admission', url: 'https://dental.jkkn.ac.in/admissions/' },
          { name: 'MDS Admission', url: 'https://dental.jkkn.ac.in/admissions/mds/' },
        ]}
      />
      <StructuredData data={speakableSchema} />
      <StructuredData data={mdsCourseSchema} />
      <StructuredData data={mdsFaqSchema} />
      <StructuredData data={mdsHowToSchema} />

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
            <li><span className="text-[#032816] font-semibold" aria-current="page">MDS Admission</span></li>
          </ol>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-x-14 lg:[&>*]:col-start-1">
          <div className="mb-6 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
            <span className="inline-flex items-center gap-2 bg-[#e4f3ea] text-[#0b6d41] px-4 py-2 rounded-full text-sm font-bold border border-[#d9e4dc]">
              <Cpu className="w-4 h-4" />
              AI-Integrated Dental Campus
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-[#e4f3ea] text-[#032816]">
              <GraduationCap className="w-4 h-4" />
              MDS Admission Enquiry
            </span>
          </div>

          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            MDS Admission&nbsp;—{' '}<span className="text-[#0b6d41]">JKKN Dental College, Tamil Nadu</span>
          </h1>

          <p className="hero-description mb-8 max-w-3xl text-base leading-[1.65] text-[#46564d] sm:text-lg">
            Postgraduate dental specialisation at JKKN Dental College & Hospital,
            Komarapalayam — {collegeFacts.mdsSeatCount} MDS seats in {collegeFacts.mdsSpecialisations} specialities, permitted by the National Dental Commission for 2026-27, with
            advanced equipment, dissertation support, and a 200+ dental chair
            teaching hospital.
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
              sourcePage="admissions-mds-hero-btn"
              fallbackHref="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=admissions-mds"
              fallbackLabel="Apply Now"
              className="bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] py-3.5 px-6 sm:px-8 rounded-[10px] transition-colors min-h-[44px] flex items-center justify-center gap-2 active:scale-95 text-base font-bold"
            >
              Get MDS Fee & Seat Details <ArrowRight className="w-5 h-5" />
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
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Why Choose JKKN for MDS?</h2>
          </div>

          <div className="card-grid">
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
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">MDS Fee Structure 2026-27</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Indicative fee structure across Government Quota and Management Quota seats.{' '}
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
              The tuition is the same for all five specialities. For the full fee
              structure and stipend details, visit{' '}
              <Link href="/fees-structure/" className="underline font-bold">fee structure page</Link>{' '}
              or call <a href="tel:+919345855001" className="underline font-bold">+91 93458 55001</a>.
            </p>
          </div>
        </div>
      </section>

      {/* DEP-34 - enquiry form. Posts to the CRM from the server; a browser cannot POST there */}
      {/* directly - the endpoint sends no Access-Control-Allow-Origin header. */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
          <div className="max-w-7xl mx-auto rounded-[20px] bg-[#0b6d41] p-4 sm:p-8 lg:p-12 lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-center lg:gap-x-14">
              <div>
              <h2 className="mb-2 text-balance text-2xl font-semibold leading-[1.18] tracking-[-0.018em] text-white lg:mb-4 lg:text-[38px]">Want the full 3-year cost for your quota?</h2>
              <p className="mb-6 text-pretty text-sm leading-[1.65] text-white/80 sm:text-base lg:mb-0 lg:text-lg">Leave your number, then call or WhatsApp our admission team right away.</p>
              </div>
              <DentalEnquiryForm sourcePage="admissions-mds" />
          </div>
      </section>

      {/* NEET MDS 2027 (replaces the 2026-27 dates table, all of which had passed by October 2026). */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-baseline lg:gap-x-14">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4 lg:mb-0">Planning for 2027?</h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty">
            NEET MDS 2027 dates will be added here when NBEMS announces them. Leave your number above and our
            admission team will call you with the counselling steps and fees.
          </p>
        </div>
      </section>

      {/* PROGRAMME OVERVIEW */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <article className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">About the MDS Programme</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              The Master of Dental Surgery (MDS) at JKKN is a 3-year postgraduate
              programme designed to produce specialist dental surgeons with deep
              clinical, research, and academic expertise across five NDC-permitted
              specializations.
            </p>
          </div>

          <div className="grid grid-cols-2 max-[429px]:grid-cols-[repeat(auto-fit,minmax(min(100%,8.6rem),1fr))] gap-3 sm:gap-6 lg:grid-cols-4">
            {[
              { label: 'Duration', value: '3 Years', icon: Clock },
              { label: 'Total Seats', value: `${collegeFacts.mdsSeatCount}`, icon: Users },
              { label: 'Specializations', value: `${collegeFacts.mdsSpecialisations}`, icon: Stethoscope },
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

      {/* SPECIALIZATIONS */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
              MDS Specializations at JKKN
            </h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Choose from 5 NDC-permitted postgraduate specializations — each with
              expert faculty (Senior Learners), dedicated departments and research opportunities.
            </p>
          </div>

          <div className="card-grid">
            {specializations.map((spec) => (
              <div key={spec.name} className="p-5 sm:p-6 transition-colors bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">
                    <spec.icon className="w-6 h-6 text-[#0b6d41]" />
                  </div>
                  <span className="bg-[#e4f3ea] text-[#0b6d41] px-3 py-1 rounded-full text-xs font-bold">
                    {spec.seats} Seats
                  </span>
                </div>
                <h3 className="mb-1.5 text-lg font-semibold leading-snug text-[#032816]">{spec.name}</h3>
                <p className="text-[15px] leading-[1.6] text-[#46564d]">{spec.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ELIGIBILITY */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">MDS Eligibility Criteria</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Candidates must satisfy all of the following requirements to be eligible for MDS admission.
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
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">MDS Admission Process</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              NEET-MDS based admission process completed in five clear steps.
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
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Documents Required for MDS Admission</h2>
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
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Career Opportunities After MDS</h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              An MDS specialisation from JKKN opens up high-value, specialist career
              paths across India and globally.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {careerPaths.map((career) => (
              <div key={career.title} className="p-5 sm:p-6 transition-colors bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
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
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-8 lg:mb-10">
            MDS Admission — FAQs
          </h2>

          <div className="grid gap-3 text-left lg:grid-cols-2 lg:items-start lg:gap-x-6 lg:[&>*:last-child:nth-child(odd)]:col-span-2">
            {mdsFaqs.map((faq) => (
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
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">Ready to Specialise at JKKN?</h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Join {collegeFacts.mdsSeatCount} MDS postgraduates admitted every year at JKKN Dental College
            & Hospital across {collegeFacts.mdsSpecialisations} NDC-permitted specializations.
          </p>

          <div className="mb-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=admissions-mds"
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
