import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import StructuredData from "@/components/StructuredData";
import { generateSpeakableWebPageSchema } from "@/lib/metadata";
import FloatingWhatsAppClient from "@/components/FloatingWhatsAppClient";
import { MobileStickyBarCTA } from "@/components/DSACourse/DSAClientSections";
import {
  Banknote,
  BellRing,
  BookOpen,
  Briefcase,
  Building2,
  CalendarDays,
  ChevronDown,
  Clock,
  GraduationCap,
  Hospital,
  IndianRupee,
  MapPin,
  MessageCircle,
  Phone,
  School,
  Stethoscope,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";

// ===== SEO METADATA =====
export const metadata: Metadata = {
  title:
    "Dental Surgery Assistant Course | JKKN Dental College",
  description:
    "Certified Dental Surgery Assistant course, 6 months at JKKN Dental College. Hands-on training, 200+ chair hospital. \u20B925,000 fee. Call for the next batch date.",
  keywords:
    "dental surgery assistant course, dental assistant certificate, DSA course Tamil Nadu, dental assistant training Namakkal, JKKN dental college courses, 6 month dental course",
  alternates: {
    canonical: "https://dental.jkkn.ac.in/dental-surgery-assistant-course/",
  },
  openGraph: {
    title: "DSA 6-Month Certificate Course | JKKN Dental College",
    description:
      "Hands-on training in 200+ chair hospital. Start earning \u20B98,000\u201312,000/month. Limited seats. Apply now!",
    url: "https://dental.jkkn.ac.in/dental-surgery-assistant-course/",
    siteName: "JKKN Dental College & Hospital",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "DSA 6-Month Certificate Course | JKKN Dental College",
    description:
      "Hands-on training in 200+ chair hospital. Start earning \u20B98,000\u201312,000/month. Limited seats. Apply now!",
  },
  robots: { index: true, follow: true },
};

// ===== CONSTANTS =====
const PHONE = "9345855001";

// ===== INLINE DATA =====
const heroStats = [
  { value: "6 Months", label: "Full-Time Program" },
  { value: "\u20B925,000", label: "Total Course Fee (2026-27)" },
  { value: "\u20B98K\u201312K", label: "Starting Salary / Month" },
  { value: "200+", label: "Dental Chairs" },
];

const trustItems = [
  { icon: GraduationCap, text: "NAAC 'A' Accredited" },
  // "74+ years" is the TRUST's age, not the college's. JKKN Institutions was founded 1952;
  // the dental college opened 1987. Left bare under a "JKKN Dental College" heading it reads
  // as the college's own age - the exact claim the 1952 -> 1987 pass removed everywhere else.
  { icon: Clock, text: "JKKN Institutions since 1952" },
  { icon: Stethoscope, text: "200+ Dental Chairs" },
  { icon: Users, text: "500+ Daily Patients" },
  { icon: Briefcase, text: "Placement Support" },
  { icon: Hospital, text: "100+ Hospital Beds" },
  { icon: BookOpen, text: "Faculty Research Publications" },
];

const bentoCards = [
  {
    icon: Hospital,
    bigNum: "200+",
    title: "Chair Multi-Specialty Dental Hospital",
    desc: "Train in one of Tamil Nadu\u2019s largest dental facilities with 500+ daily patients and hands-on experience across all major specialties.",
  },
  {
    icon: IndianRupee,
    bigNum: "\u20B925K",
    title: "Total Course Fee",
    desc: "The most affordable dental career program \u2014 no hidden charges, everything included.",
  },
  {
    icon: CalendarDays,
    bigNum: "",
    title: "6 Months Full-Time",
    desc: "Monday\u2013Saturday, 9 AM\u20134 PM. Structured learning framework combining theory and hands-on practice.",
  },
  {
    icon: Banknote,
    bigNum: "",
    title: "\u20B98K\u201312K Starting Salary",
    desc: "Start earning immediately after completion. Salary grows with experience and performance.",
  },
  {
    icon: Briefcase,
    bigNum: "",
    title: "Placement Guidance",
    desc: "Dedicated placement support connecting you to dental clinics, hospitals, and corporate chains.",
  },
];

const timelineMonths = [
  {
    month: "M1",
    label: "Month 1",
    title: "Foundation & Orientation",
    desc: "Introduction to dental science, anatomy of teeth, infection control basics, dental terminology, and hospital orientation.",
  },
  {
    month: "M2",
    label: "Month 2",
    title: "Sterilization & Instrument Handling",
    desc: "Sterilization protocols, dental instrument identification, tray setup, and autoclave operation. Hands-on learning lab practice begins.",
  },
  {
    month: "M3",
    label: "Month 3",
    title: "Chairside Assisting \u2014 Core Skills",
    desc: "Four-handed dentistry techniques, suction handling, material mixing, patient positioning, and assisting in basic procedures.",
  },
  {
    month: "M4",
    label: "Month 4",
    title: "Radiography & Dental Imaging",
    desc: "Dental X-ray techniques, digital radiography, radiation safety, and image processing. Supervised clinical practice.",
  },
  {
    month: "M5",
    label: "Month 5",
    title: "Specialty Clinic Rotations",
    desc: "Rotate through Orthodontics, Endodontics, Prosthodontics, Oral Surgery, and Periodontics. Real patient exposure in all specialties.",
  },
  {
    month: "M6",
    label: "Month 6",
    title: "Clinic Management & Placement Prep",
    desc: "Appointment scheduling, patient records, billing basics, communication skills, resume building, and placement interviews.",
  },
];

const whyCards = [
  {
    num: 1,
    title: "200+ Chair Dental Hospital",
    desc: "One of Tamil Nadu\u2019s largest dental facilities with 500+ daily patients and 100+ hospital beds.",
  },
  {
    num: 2,
    title: "Expert Senior Learner Mentorship",
    desc: "Learn from qualified dental surgeons and specialists with decades of clinical experience.",
  },
  {
    num: 3,
    title: "Real Clinical Exposure",
    desc: "Hands-on chairside assisting from Day 1 across all major dental specialties.",
  },
  {
    num: 4,
    title: "NAAC \u2018A\u2019 Accredited",
    desc: "Nationally recognized accreditation \u2014 your certification carries real industry credibility.",
  },
  {
    num: 5,
    title: "Industry-Ready Learning Framework",
    desc: "Radiography, sterilization, chairside assisting, and clinic management \u2014 everything employers want.",
  },
  {
    num: 6,
    title: "Strong Placement Network",
    desc: "Connections to dental clinics, hospitals, corporate chains, and specialty centers across India.",
  },
];

const alumniStats = [
  { value: 39, suffix: "+", label: "Years of Dental College Excellence" },
];

const careerPaths = [
  { icon: School, title: "Dental Colleges" },
  { icon: Stethoscope, title: "Private Dental Clinics" },
  { icon: Hospital, title: "Multi-Specialty Hospitals" },
  { icon: Briefcase, title: "Corporate Dental Chains" },
  { icon: Building2, title: "Implant & Specialty Centers" },
];

const faqItems = [
  {
    question: "What is the eligibility for this course?",
    answer:
      "Candidates who have passed 10th or 12th standard from any recognized board are eligible. Minimum age is 17 years. Basic communication skills in Tamil or English are required.",
  },
  {
    question: "What is the course duration and schedule?",
    answer:
      "The course is 6 months full-time. Classes run Monday to Saturday from 9:00 AM to 4:00 PM. Training includes both classroom theory and hands-on clinical practice in the hospital.",
  },
  {
    question: "What is the total fee? Are there hidden charges?",
    answer:
      "The total course fee is \u20B925,000. There are no hidden charges. This covers training, materials, and certification.",
  },
  {
    question: "Will I get placement assistance?",
    answer:
      "Yes, JKKN provides strong placement guidance. Our placement cell has connections with dental colleges, private clinics, multi-specialty hospitals, and corporate dental chains across India.",
  },
  {
    question: "What salary can I expect after the course?",
    answer:
      "Starting salary ranges from \u20B98,000 to \u20B912,000 per month. With experience and performance, your salary will grow significantly over time.",
  },
  {
    question: "When is the last date to apply?",
    answer:
      "Seats are limited and filled on a first-come, first-served basis. Call +91 93458 55001 for the next batch's closing date. We recommend applying early to secure your spot.",
  },
];

const courseRows: { icon: LucideIcon; label: string; value: string; bold?: boolean; highlight?: boolean }[] = [
  {
    icon: GraduationCap,
    label: "Course",
    value: "Certificate in Dental Surgery Assistant",
  },
  {
    icon: Clock,
    label: "Duration",
    value: "6 Months (Full-Time)",
  },
  {
    icon: CalendarDays,
    label: "Schedule",
    value: "Mon\u2013Sat | 9:00 AM \u2013 4:00 PM",
  },
  {
    icon: IndianRupee,
    label: "Course Fee",
    value: "\u20B925,000 (Total \u2014 No Hidden Charges)",
    bold: true,
  },
  {
    icon: MapPin,
    label: "Location",
    value:
      "JKKN Dental College & Hospital, Kumarapalayam, Namakkal, TN \u2013 638183",
  },
  {
    icon: BellRing,
    label: "Deadline",
    value: "Call for next batch date",
    highlight: true,
  },
];

const eligibilityCards = [
  {
    icon: BookOpen,
    title: "Education",
    desc: "Minimum 10th or 12th pass from any recognized board",
  },
  {
    icon: User,
    title: "Age Requirement",
    desc: "Minimum 17 years at the time of admission",
  },
  {
    icon: MessageCircle,
    title: "Communication",
    desc: "Basic Tamil or English proficiency for patient interaction",
  },
];

// ===== JSON-LD SCHEMAS =====
const courseSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Certificate Course in Dental Surgery Assistant",
  description:
    "A 6-month full-time certificate program training students to become professional dental surgery assistants with hands-on clinical experience at a 200+ chair dental hospital.",
  provider: {
    "@type": "EducationalOrganization",
    name: "JKKN Dental College & Hospital",
    url: "https://dental.jkkn.ac.in",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Natarajapuram, NH-544, Komarapalayam",
      addressLocality: "Komarapalayam",
      addressRegion: "Tamil Nadu",
      postalCode: "638183",
      addressCountry: "IN",
    },
  },
  timeRequired: "P6M",
  educationalCredentialAwarded: "Certificate in Dental Surgery Assistant",
  occupationalCategory: "Dental Surgery Assistant",
  offers: {
    "@type": "Offer",
    price: "25000",
    priceCurrency: "INR",
    availability: "https://schema.org/InStock",
  },
  coursePrerequisites:
    "10th or 12th standard pass from any recognized board. Minimum age 17 years.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": "https://dental.jkkn.ac.in/#organization",
  name: "JKKN Dental College & Hospital",
  url: "https://dental.jkkn.ac.in",
  telephone: "+919345855001",
  email: "dental@jkkn.ac.in",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Natarajapuram, NH-544, Komarapalayam",
    addressLocality: "Komarapalayam",
    addressRegion: "Tamil Nadu",
    postalCode: "638183",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 11.4446062,
    longitude: 77.7309852,
  },
};

// ===== SHARED CLASSES (homepage look, 2026-12-29) =====
const WHITE = "bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]";
const PALE = "bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]";
const MINT = "bg-[#e4f3ea] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]";
const EYEBROW = "mb-3 block text-[13px] font-bold uppercase tracking-[0.08em] text-[#0b6d41]";
const H2 = "text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance";
const INTRO = "mt-4 max-w-[680px] text-pretty text-base leading-[1.65] text-[#46564d] lg:text-lg";
const TILE = "flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]";
const CARD_TITLE = "text-lg font-semibold leading-snug text-[#032816]";
const CARD_TEXT = "text-[15px] leading-[1.6] text-[#46564d]";

// ===== PAGE COMPONENT =====
export default function DSACoursePage() {
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Dental Surgery Assistant Course | JKKN Dental College',
    description: 'Become a Certified Dental Surgery Assistant in 6 months at JKKN Dental College, Namakkal. Hands-on training in 200+ chair hospital. ₹25,000 fee. Call for the next batch date.',
    url: 'https://dental.jkkn.ac.in/dental-surgery-assistant-course/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <>
      <StructuredData data={speakableSchema} />
      <Header />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://dental.jkkn.ac.in" },
          {
            name: "Dental Surgery Assistant Course",
            url: "https://dental.jkkn.ac.in/dental-surgery-assistant-course/",
          },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />

      <main>
        {/* ===== NOTICE LINE ===== */}
        <div className="bg-[#e4f3ea] px-4 py-2.5 text-[15px] leading-snug text-[#032816] sm:px-6">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
            <span>
              Applications Open &mdash; <strong>call for the next batch date</strong>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#0b6d41]" />
              Limited Seats &mdash; First Come, First Served
            </span>
          </div>
        </div>

        {/* ===== TOP PART: words left, four figures right ===== */}
        <section className="bg-white px-4 sm:px-6 pt-8 pb-12 md:pt-12 lg:pb-16">
          <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-x-14 lg:[&>*]:col-start-1">
            <div className="mb-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#e4f3ea] px-4 py-2 text-sm font-semibold text-[#0b6d41]">
                <GraduationCap className="h-4 w-4 flex-shrink-0" />
                Admission Open 2027
              </span>
            </div>
            <h1 className="mb-4 text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance">
              <span className="mb-1.5 block text-lg font-semibold leading-snug tracking-normal text-[#46564d] sm:text-xl">
                Become a Certified
              </span>{" "}
              <span className="text-[#0b6d41]">Dental Surgery Assistant</span> in Just 6 Months
            </h1>
            <p className="mb-8 max-w-[640px] text-base leading-[1.65] text-[#46564d] sm:text-lg">
              Hands-on clinical training at JKKN&apos;s 200+ Chair
              Multi-Specialty Dental Hospital. No degree required &mdash; 10th
              or 12th pass is enough to start your healthcare career.
            </p>
            <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:mb-0 lg:!col-start-2 lg:grid-cols-2 lg:self-center lg:rounded-[20px] lg:border lg:border-[#d9e4dc] lg:bg-[#f3f9f5] lg:p-6 lg:[grid-row:1/span_8]">
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-4 lg:bg-white lg:p-6"
                >
                  <span className="block text-[22px] font-semibold leading-[1.1] tracking-[-0.018em] text-[#0b6d41] sm:text-2xl lg:text-[32px]">
                    {stat.value}
                  </span>
                  <span className="mt-1.5 block text-sm leading-snug text-[#46564d]">{stat.label}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row">
              <a
                href={`tel:+91${PHONE}`}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[10px] bg-[#ffde59] px-6 py-3 text-center text-base font-bold text-[#032816] transition-colors hover:bg-[#e6c64d] sm:px-8"
              >
                <Phone className="h-5 w-5 flex-shrink-0" />
                <span>Call Now &mdash; {PHONE}</span>
              </a>
            </div>
          </div>
        </section>

        {/* ===== TRUST LINE ===== */}
        <div className="border-y border-[#d9e4dc] bg-white px-4 py-5 sm:px-6">
          <ul className="mx-auto flex max-w-7xl list-none flex-wrap gap-x-7 gap-y-3 p-0">
            {trustItems.map((item) => (
              <li key={item.text} className="flex items-center gap-2 text-[15px] font-medium leading-snug text-[#46564d]">
                <item.icon className="h-5 w-5 flex-shrink-0 text-[#0b6d41]" /> {item.text}
              </li>
            ))}
          </ul>
        </div>

        {/* ===== HIGHLIGHTS ===== */}
        <section className={PALE}>
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 lg:mb-10">
              <span className={EYEBROW}>Program Highlights</span>
              <h2 className={H2}>Everything You Need to Start Your Dental Career</h2>
              <p className={INTRO}>
                A 6-month intensive program designed to make you job-ready with
                real hospital experience.
              </p>
            </div>
            <div className="card-grid">
              {bentoCards.map((card) => (
                <div key={card.title} className="rounded-[14px] border border-[#d9e4dc] bg-white p-5 sm:p-6">
                  <div className={`${TILE} mb-4`}>
                    <card.icon className="h-6 w-6" />
                  </div>
                  {card.bigNum && (
                    <div className="mb-1 text-[32px] font-semibold leading-[1.1] tracking-[-0.018em] text-[#0b6d41]">
                      {card.bigNum}
                    </div>
                  )}
                  <h3 className={`mb-1.5 ${CARD_TITLE}`}>{card.title}</h3>
                  <p className={CARD_TEXT}>{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SIX MONTHS ===== */}
        <section className={WHITE}>
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 lg:mb-10">
              <span className={EYEBROW}>Training Roadmap</span>
              <h2 className={H2}>What You&apos;ll Learn in 6 Months</h2>
              <p className={INTRO}>
                A structured, progressive learning framework that takes you from basics
                to job-ready professional.
              </p>
            </div>
            <div className="card-grid">
              {timelineMonths.map((item) => (
                <div key={item.month} className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 sm:p-6">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#0b6d41] text-sm font-bold text-white">
                      {item.month}
                    </div>
                    <div className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#0b6d41]">
                      {item.label}
                    </div>
                  </div>
                  <h3 className={`mb-1.5 ${CARD_TITLE}`}>{item.title}</h3>
                  <p className={CARD_TEXT}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== COURSE DETAILS + ELIGIBILITY ===== */}
        <section className={PALE}>
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 lg:mb-10">
              <span className={EYEBROW}>Course Details</span>
              <h2 className={H2}>Course Information &amp; Eligibility Criteria</h2>
              <p className={INTRO}>Everything you need to know before applying.</p>
            </div>
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-10">
              {/* Course facts */}
              <div className="overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white">
                {courseRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex gap-4 border-b border-[#e3ece6] px-4 py-3.5 last:border-b-0 sm:px-5"
                  >
                    <div className="flex w-[34%] flex-shrink-0 items-start gap-2.5 text-[15px] font-semibold leading-[1.5] text-[#032816]">
                      <row.icon className="mt-0.5 hidden h-5 w-5 flex-shrink-0 text-[#0b6d41] sm:block" /> {row.label}
                    </div>
                    <div
                      className={`min-w-0 flex-1 text-[15px] leading-[1.5] ${
                        row.highlight ? "font-semibold text-[#0b6d41]" : "text-[#46564d]"
                      }`}
                    >
                      {row.bold ? <strong className="font-semibold text-[#032816]">{row.value}</strong> : row.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Eligibility */}
              <div className="flex flex-col gap-3">
                <h3 className="mb-1 text-xl font-semibold leading-snug text-[#032816]">Who Can Apply?</h3>
                {eligibilityCards.map((card) => (
                  <div
                    key={card.title}
                    className="flex items-start gap-4 rounded-[14px] border border-[#d9e4dc] bg-white p-4 sm:p-5"
                  >
                    <div className={TILE}>
                      <card.icon className="h-6 w-6" />
                    </div>
                    <div className="min-w-0">
                      <h4 className={`mb-0.5 ${CARD_TITLE}`}>{card.title}</h4>
                      <p className={CARD_TEXT}>{card.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== WHY JKKN ===== */}
        <section className={WHITE}>
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 lg:mb-10">
              <span className={EYEBROW}>Why JKKN</span>
              <h2 className={H2}>Why Learners Choose JKKN Dental College</h2>
              <p className={INTRO}>
                Dental education since 1987, within JKKN Institutions&apos; educational legacy
                dating to 1952.
              </p>
            </div>
            <div className="card-grid">
              {whyCards.map((card) => (
                <div
                  key={card.num}
                  className="flex items-start gap-4 rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 sm:p-6"
                >
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#0b6d41] text-[15px] font-bold text-white">
                    {card.num}
                  </div>
                  <div className="min-w-0">
                    <h3 className={`mb-1.5 ${CARD_TITLE}`}>{card.title}</h3>
                    <p className={CARD_TEXT}>{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== PROOF ===== */}
        <section className={PALE}>
          <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-x-14">
            <div className="mb-8 lg:mb-0">
              <span className={EYEBROW}>Proven Track Record</span>
              <h2 className={H2}>Numbers That Speak for Themselves</h2>
              <p className={INTRO}>
                Verified institutional data &mdash; not claims, but facts you
                can check.
              </p>
            </div>
            <div className="grid gap-3 sm:gap-5">
              {alumniStats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-5 rounded-[14px] border border-[#d9e4dc] bg-white p-5 sm:p-6"
                >
                  <div className="text-[40px] font-semibold leading-none tracking-[-0.018em] text-[#0b6d41] sm:text-[52px]">
                    {stat.value}
                    {stat.suffix}
                  </div>
                  <div className="text-base font-medium leading-snug text-[#46564d] sm:text-lg">{stat.label}</div>
                </div>
              ))}
              <div className="rounded-[14px] border border-[#d9e4dc] bg-white p-5 sm:p-6">
                <h3 className="mb-1.5 text-xl font-semibold leading-snug text-[#032816]">
                  Want to Talk to Our Past Learners?
                </h3>
                <p className="text-base leading-[1.65] text-[#46564d]">
                  We&apos;ll connect you with our alumni who completed similar
                  programs. Hear their experience directly &mdash; no filters,
                  no scripts.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== SALARY ===== */}
        <section className={MINT}>
          <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-x-14">
            <div>
              <p className="mb-2 text-[13px] font-bold uppercase tracking-[0.08em] text-[#0b6d41]">
                Starting Monthly Salary
              </p>
              <div className="mb-4 text-[32px] font-semibold leading-[1.15] tracking-[-0.018em] text-[#032816] sm:text-[40px] lg:mb-0 lg:text-[46px]">
                {"\u20B9"}8,000 &ndash; {"\u20B9"}12,000
              </div>
            </div>
            <p className="max-w-[620px] text-base leading-[1.65] text-[#46564d] lg:text-lg">
              Salary grows with experience and performance. Build a stable,
              rewarding career in the growing dental healthcare sector.
            </p>
          </div>
        </section>

        {/* ===== CAREER PATHS ===== */}
        <section className={WHITE}>
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 lg:mb-10">
              <span className={EYEBROW}>Career Paths</span>
              <h2 className={H2}>Where You Can Work After This Course</h2>
              <p className={INTRO}>
                Multiple career options across the growing dental healthcare
                industry in India.
              </p>
            </div>
            <div className="card-grid">
              {careerPaths.map((card) => (
                <div
                  key={card.title}
                  className="flex items-center gap-4 rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-4 sm:p-5"
                >
                  <div className={TILE}>
                    <card.icon className="h-6 w-6" />
                  </div>
                  <h4 className={CARD_TITLE}>{card.title}</h4>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section className={PALE}>
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 lg:mb-10">
              <span className={EYEBROW}>FAQ</span>
              <h2 className={H2}>Frequently Asked Questions</h2>
              <p className={INTRO}>Got questions? Here are the most common ones answered.</p>
            </div>
            <div className="grid gap-3 text-left lg:grid-cols-2 lg:items-start lg:gap-x-6">
              {faqItems.map((item) => (
                <details
                  key={item.question}
                  className="group overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white"
                >
                  <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 transition-colors duration-200 hover:bg-[#f3f9f5] sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
                    <span className="text-base font-semibold leading-snug text-[#032816]">{item.question}</span>
                    <ChevronDown className="h-5 w-5 flex-shrink-0 text-[#0b6d41] transition-transform duration-300 group-open:rotate-180 sm:h-6 sm:w-6" />
                  </summary>
                  <div className="border-t border-[#d9e4dc] px-5 pb-5 pt-3 text-[15px] leading-[1.65] text-[#46564d] sm:px-6 sm:pb-6 sm:text-base">
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ===== LAST CALL ===== */}
        <section className={WHITE}>
          <div className="mx-auto max-w-7xl rounded-[20px] bg-[#e4f3ea] p-5 sm:p-8 lg:grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center lg:gap-x-14 lg:p-12">
            <div>
              <h2 className="text-balance text-2xl font-semibold leading-[1.18] tracking-[-0.018em] text-[#032816] sm:text-[30px] lg:text-[38px]">
                Ready to Start Your Dental Career?
              </h2>
              <p className="mb-6 mt-3 max-w-[560px] text-base leading-[1.65] text-[#46564d] lg:mb-0 lg:text-lg">
                Talk to our Program Coordinator for admission guidance, fee
                details, and any questions you have.
              </p>
            </div>
            <div>
              <a
                href={`tel:+91${PHONE}`}
                className="flex min-h-[52px] items-center justify-center gap-2 rounded-[10px] bg-[#ffde59] px-5 py-3 text-center text-base font-bold leading-snug text-[#032816] transition-colors hover:bg-[#e6c64d]"
              >
                <Phone className="h-5 w-5 flex-shrink-0" />
                <span>Call Dr. Aishwarya &mdash; {PHONE}</span>
              </a>
              <p className="mt-3 text-[15px] text-[#46564d] lg:text-center">
                Email:{" "}
                <a
                  href="mailto:aishwarya@jkkn.ac.in"
                  className="font-semibold text-[#0b6d41] underline-offset-4 hover:underline"
                >
                  aishwarya@jkkn.ac.in
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileStickyBarCTA phone={PHONE} whatsappUrl={`https://wa.me/91${PHONE}`} />
      <FloatingWhatsAppClient />
    </>
  );
}
