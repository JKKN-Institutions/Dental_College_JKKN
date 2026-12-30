'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ScrollToTop } from '@/components/ScrollToTop';
import BlogEnquiryBox from '@/components/lead/BlogEnquiryBox';
import {
  Clock,
  GraduationCap,
  ChevronDown,
  Mail,
  TrendingUp,
  AlignLeft,
} from 'lucide-react';

const tocItems = [
  { id: 'what-is-bds', label: 'What is BDS?' },
  { id: 'eligibility', label: 'Eligibility & NEET Cutoff' },
  { id: 'admission-process', label: 'Admission Process 2027-28' },
  { id: 'duration-internship', label: 'Duration & Internship' },
  { id: 'syllabus', label: 'BDS Syllabus (Year-Wise)' },
  { id: 'fees', label: 'Fee Structure & Scholarships' },
  { id: 'career', label: 'Career & Salary After BDS' },
  { id: 'why-jkkn', label: 'Why Choose JKKN Dental College' },
  { id: 'faq', label: 'Frequently Asked Questions' },
];

const popularPosts = [
  {
    category: 'MDS',
    title: 'MDS Orthodontics 2027: Complete Course Guide & Career Scope',
    date: 'May 16, 2026',
  },
  {
    category: 'Career',
    title: 'Top 10 Career Options After BDS in India',
    date: 'Apr 22, 2026',
  },
  {
    category: 'Admission',
    title: 'NEET-UG Tamil Nadu Counselling: Step-by-Step',
    date: 'Apr 10, 2026',
  },
];

const FIXED_TOP = 104;

interface FAQ {
  question: string;
  answer: string;
}

export default function BdsGuideClient({ faqs }: { faqs: FAQ[] }) {
  const [activeSection, setActiveSection] = useState('what-is-bds');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const gridRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const sidebarContentRef = useRef<HTMLDivElement>(null);
  const [sidebarState, setSidebarState] = useState<'normal' | 'fixed' | 'bottom'>('normal');
  const [fixedLeft, setFixedLeft] = useState(0);
  const [fixedWidth, setFixedWidth] = useState(320);

  useEffect(() => {
    let sidebarAbsTop = 0;
    let gridAbsBottom = 0;
    let prevState: 'normal' | 'fixed' | 'bottom' = 'normal';

    const measure = () => {
      if (sidebarRef.current) {
        sidebarAbsTop = sidebarRef.current.getBoundingClientRect().top + window.scrollY;
        setFixedLeft(sidebarRef.current.getBoundingClientRect().left);
        setFixedWidth(sidebarRef.current.offsetWidth);
      }
      if (gridRef.current) {
        gridAbsBottom = gridRef.current.getBoundingClientRect().bottom + window.scrollY;
      }
    };

    const handleScroll = () => {
      const scrollPos = window.scrollY + FIXED_TOP + 20;
      for (let i = tocItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(tocItems[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(tocItems[i].id);
          break;
        }
      }
      if (!sidebarRef.current || !sidebarContentRef.current) return;
      const scrollY = window.scrollY;
      const sidebarHeight = sidebarContentRef.current.offsetHeight;
      const threshold1 = sidebarAbsTop - FIXED_TOP;
      const threshold2 = gridAbsBottom - FIXED_TOP - sidebarHeight;
      let next: 'normal' | 'fixed' | 'bottom';
      if (scrollY < threshold1) next = 'normal';
      else if (scrollY >= threshold2) next = 'bottom';
      else {
        next = 'fixed';
        setFixedLeft(sidebarRef.current.getBoundingClientRect().left);
        setFixedWidth(sidebarRef.current.offsetWidth);
      }
      if (next !== prevState) {
        prevState = next;
        setSidebarState(next);
      }
    };

    const handleResize = () => {
      measure();
      handleScroll();
    };

    const raf = requestAnimationFrame(measure);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Article Header */}
      <div className="border-b border-[#d9e4dc] bg-[#f3f9f5] px-4 sm:px-6">
      <div className="mx-auto grid max-w-7xl items-center gap-8 py-9 sm:py-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14 lg:py-16">
      <div>
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="rounded-full border border-[#bfd9ca] bg-white px-3 py-1.5 text-[13px] font-bold uppercase tracking-[0.04em] text-[#0b6d41]">
            BDS Admission
          </span>
          <div className="flex items-center gap-1.5 text-[#5f6b66] text-sm">
            <Clock className="w-4 h-4" />
            <span>9 min read</span>
          </div>
          <span className="text-[#bfd9ca]">|</span>
          <span className="text-[#5f6b66] text-sm">1,800 words</span>
        </div>

        <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-5">
          BDS Course 2027: Eligibility, Fees, Syllabus &amp; Career — A Complete Guide
        </h1>

        <p className="hero-description text-base sm:text-lg text-[#46564d] leading-[1.65] mb-6 max-w-[680px]">
          Everything a NEET-UG aspirant and parent needs to know about the Bachelor of Dental
          Surgery (BDS) program in 2027 — eligibility, NEET cutoff, 5-year course breakdown, fee
          structure, scholarships, internship, career options and what makes JKKN Dental College
          &amp; Hospital, Komarapalayam a strong choice.
        </p>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#d4e9dd] flex items-center justify-center flex-shrink-0">
            <span className="text-[#0b6d41] font-bold text-sm">JD</span>
          </div>
          <div>
            <p className="font-semibold text-[#032816] text-[15px]">By JKKN Dental Admissions Team</p>
            <p className="text-[#5f6b66] text-[13px]">
              Published May 16, 2026 &bull; Updated December 23, 2026
            </p>
          </div>
        </div>
      </div>

      {/* Featured Banner */}
      <figure className="overflow-hidden rounded-[20px] border border-[#d9e4dc] bg-white">
        <div className="relative aspect-[16/9] bg-[#e4f3ea]">
          <Image
            src="/images/lab-1.webp"
            alt="BDS students working in the preclinical lab at JKKN Dental College"
            fill
            sizes="(max-width: 1023px) 100vw, 500px"
            className="object-cover"
          />
        </div>
        <figcaption className="flex items-center gap-3 px-4 py-3.5 sm:px-5">
          <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
            <GraduationCap className="h-6 w-6 text-[#0b6d41]" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div>
            <p className="text-base font-semibold leading-snug text-[#032816]">BDS Course Complete Guide 2027</p>
            <p className="text-sm text-[#46564d]">JKKN Dental College &amp; Hospital</p>
          </div>
        </figcaption>
      </figure>
      </div>
      </div>

      <div className="px-4 pb-12 pt-9 sm:px-6 sm:pb-16 sm:pt-12 lg:pt-14">
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-[minmax(0,800px)_320px] lg:justify-between" ref={gridRef}>

          <main className="min-w-0">

            {/* Quick Answer */}
            <div className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 sm:p-6 mb-10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-5 h-5 rounded-full border-2 border-[#0b6d41] flex items-center justify-center flex-shrink-0">
                  <span className="text-[#0b6d41] font-bold text-xs leading-none">i</span>
                </div>
                <span className="text-[#0b6d41] font-bold text-[13px] uppercase tracking-[0.08em]">
                  Quick Answer
                </span>
              </div>
              <p className="text-[#46564d] text-base leading-[1.65]">
                <strong>BDS (Bachelor of Dental Surgery)</strong> is a 5-year undergraduate dental
                program — 4 years of academic study + 1 year of mandatory rotational internship —
                approved by the <strong>National Dental Commission (NDC), formerly the Dental Council of India</strong>. Eligibility: 10+2
                with PCB (50% aggregate) + valid <strong>NEET-UG 2027</strong> score. At{' '}
                <strong>JKKN Dental College &amp; Hospital, Komarapalayam</strong> (affiliated to TN
                Dr. MGR Medical University), 100 BDS seats are filled through Tamil Nadu state
                counselling. Fees follow <strong>Govt. of Tamil Nadu norms</strong>. BDS graduates
                can practice as dental surgeons, pursue MDS specialisation, or work in hospitals,
                public health and dental industry.
              </p>
            </div>

            {/* Section 1: What is BDS */}
            <section id="what-is-bds" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">
                What is BDS? Course Overview
              </h2>
              <p className="text-base text-[#46564d] leading-[1.7] mb-4">
                <strong>Bachelor of Dental Surgery (BDS)</strong> is the only academic dental degree
                recognised across India for clinical dental practice. It is the dentistry equivalent
                of MBBS — graduates earn the title <strong>&ldquo;Doctor&rdquo;</strong> and are
                licensed dental surgeons under the <strong>National Dental Commission (NDC)</strong>.
              </p>
              <p className="text-base text-[#46564d] leading-[1.7] mb-4">
                The BDS curriculum covers the entire spectrum of oral and dental healthcare —
                anatomy, physiology, dental materials, oral pathology, conservative dentistry,
                endodontics, orthodontics, periodontics, prosthodontics, oral &amp; maxillofacial
                surgery, oral medicine &amp; radiology, paediatric dentistry and public health
                dentistry. Students learn to diagnose, treat and prevent diseases of the teeth,
                gums, jaws and oral cavity.
              </p>
              <p className="text-base text-[#46564d] leading-[1.7]">
                In India, BDS is regulated by the NDC under the <strong>BDS Course Regulations,
                2007</strong> (with amendments). Across the country there are over 320 NDC-approved
                dental colleges offering approximately 27,000 BDS seats annually — Tamil Nadu being
                one of the strongest hubs with both government and private institutions.
              </p>
            </section>

            {/* Section 2: Eligibility */}
            {/* Lead option 2 (2026-11-05): enquiry box after the first answer section. */}
            <BlogEnquiryBox sourcePage="blog-bds-guide" variant="bds" programmeKey="bds" />

            <section id="eligibility" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">
                BDS Eligibility &amp; NEET-UG 2027 Qualifying Percentile
              </h2>
              <p className="text-base text-[#46564d] leading-[1.7] mb-5">
                BDS admission in India is entirely <strong>NEET-UG based</strong>. There is no
                separate entrance exam. To be eligible for BDS admission in 2027, a candidate must
                satisfy the following:
              </p>
              <div className="overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white mb-6">
                <table className="w-full border-separate border-spacing-0 text-sm sm:text-[15px] [&_td]:align-top">
                  <thead>
                    <tr className="bg-[#e4f3ea] text-left">
                      <th className="px-4 py-3 text-[#032816] font-semibold text-sm border-b border-[#d9e4dc] w-[38%] sm:w-52">
                        Criterion
                      </th>
                      <th className="px-4 py-3 text-[#032816] font-semibold text-sm border-b border-[#d9e4dc]">
                        Requirement
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Qualifying exam', '10+2 / HSC with Physics, Chemistry, Biology (or Biotechnology) and English'],
                      ['Aggregate marks', 'Min. 50% in PCB (General/EWS); 40% for SC/ST/OBC; 45% for PwD'],
                      ['Entrance test', 'Valid NEET-UG 2027 score (NTA-conducted)'],
                      ['Minimum age', '17 years on or before 31 December of the admission year'],
                      ['Nationality', 'Indian citizen / OCI / PIO / NRI as per category'],
                      ['Domicile (TN seats)', 'Tamil Nadu domicile required for State Quota seats'],
                    ].map(([k, v], i) => (
                      <tr key={i} className="[&>td]:border-b [&>td]:border-[#e3ece6] [&>td]:last:border-b-0">
                        <td className="px-4 py-3 text-[#032816] font-semibold">{k}</td>
                        <td className="px-4 py-3 text-[#46564d]">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-base text-[#46564d] leading-[1.7] mb-3">
                <strong>NEET-UG qualifying percentile (indicative for BDS):</strong>
              </p>
              <ul className="space-y-2.5 mb-4">
                {[
                  ['General / EWS:', '50th percentile'],
                  ['SC / ST / OBC:', '40th percentile'],
                  ['PwD (General):', '45th percentile'],
                ].map(([k, v]) => (
                  <li key={k as string} className="flex items-start gap-3 text-[#46564d] text-[15px] sm:text-base leading-[1.6]">
                    <span className="w-2 h-2 rounded-full bg-[#0b6d41] mt-2 flex-shrink-0" />
                    <span><strong>{k}</strong> {v}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5">
                <p className="text-[15px] leading-[1.6] text-[#46564d]">
                  <strong className="text-[#032816]">Note:</strong> Actual closing ranks vary every
                  year and by category. In recent Tamil Nadu counselling rounds, private dental
                  college closing NEET ranks for Government Quota typically fell in the 4–7 lakh
                  rank range for General category. Always refer to TN Selection Committee&apos;s
                  official cutoffs at <em>tnmedicalselection.net</em>.
                </p>
              </div>
            </section>

            {/* Section 3: Admission Process */}
            <section id="admission-process" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">
                BDS Admission Process 2027-28 — Step-by-Step
              </h2>
              <p className="text-base text-[#46564d] leading-[1.7] mb-5">
                Admission to BDS at JKKN Dental College is conducted through the Tamil Nadu state
                counselling process by the <strong>Selection Committee, Directorate of Medical
                Education (DME), Government of Tamil Nadu</strong>. Here is the full pathway:
              </p>
              <div className="space-y-5 mb-5">
                {[
                  { num: 1, title: 'Appear for NEET-UG 2027', desc: 'Apply to NTA, attempt NEET-UG 2027 (NTA announces the exam date). Result announcement is followed by All India Rank publication.' },
                  { num: 2, title: 'Register for Tamil Nadu Counselling', desc: 'Register on tnmedicalselection.net within the announced window. Pay registration fee, upload NEET scorecard, 10th/12th marksheets, ID proof, community certificate, nativity, and passport-size photo.' },
                  { num: 3, title: 'Choice Filling & Locking', desc: 'Add JKKN Dental College & Hospital (institution code published in counselling handbook) to your preference list along with any other dental colleges of interest. Lock your choices before the deadline.' },
                  { num: 4, title: 'Seat Allotment', desc: 'Allotment is rank-cum-preference based. Round 1, Round 2, Stray Vacancy and Mop-up rounds are conducted. You will receive an allotment order.' },
                  { num: 5, title: 'Document Verification & Reporting', desc: 'Report to JKKN Dental College with the allotment order, original certificates and DD/online payment of first-year fees. Identity, eligibility and document verification is completed at the institution.' },
                  { num: 6, title: 'Admission Confirmation', desc: 'On successful verification and fee payment, your BDS admission is confirmed. Orientation, ID card issue and class commencement follow as per the academic calendar.' },
                ].map(({ num, title, desc }) => (
                  <div key={num} className="flex gap-4">
                    <span className="w-9 h-9 rounded-full bg-[#0b6d41] text-white font-bold text-sm flex items-center justify-center flex-shrink-0">
                      {num}
                    </span>
                    <div>
                      <h3 className="text-[17px] sm:text-lg font-semibold leading-snug text-[#032816] mb-1">{title}</h3>
                      <p className="text-[#46564d] text-[15px] sm:text-base leading-[1.6]">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5">
                <p className="text-[15px] leading-[1.6] text-[#46564d]">
                  Apart from State Quota, JKKN also has Management Quota and NRI Quota seats. These
                  are also allotted through the Tamil Nadu Selection Committee counselling. Parents are
                  encouraged to call the admissions office at <strong>+91 93458 55001</strong> for
                  category-wise eligibility and current vacancy status.
                </p>
              </div>
            </section>

            {/* Section 4: Duration & Internship */}
            <section id="duration-internship" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">
                Course Duration &amp; Rotational Internship
              </h2>
              <p className="text-base text-[#46564d] leading-[1.7] mb-4">
                BDS is a <strong>5-year program</strong> structured as 4 academic years (8 semesters,
                4 university examinations) followed by a mandatory <strong>1-year rotational paid
                internship</strong>. The internship is a non-negotiable NDC requirement and the
                degree is awarded only after its successful completion.
              </p>
              <p className="text-base text-[#46564d] leading-[1.7] mb-4">
                During internship at the JKKN Dental Hospital, students rotate through all 9
                clinical departments — Conservative Dentistry &amp; Endodontics, Prosthodontics,
                Periodontics, Orthodontics, Oral &amp; Maxillofacial Surgery, Oral Medicine &amp;
                Radiology, Paediatric Dentistry, Oral Pathology, and Public Health Dentistry — under
                direct faculty supervision, treating real patients across the 200+ dental chair
                facility that records 500+ daily outpatient visits.
              </p>
              <p className="text-base text-[#46564d] leading-[1.7]">
                Internship also includes outreach camps in rural Namakkal, Erode and Salem
                districts, hospital posting, and case-presentation seminars. A monthly stipend is
                paid throughout the internship year.
              </p>
            </section>

            {/* Section 5: Syllabus */}
            <section id="syllabus" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">
                BDS Syllabus — Year-Wise Subjects
              </h2>
              <p className="text-base text-[#46564d] leading-[1.7] mb-5">
                The BDS syllabus is set by the National Dental Commission and the affiliating
                university — <strong>The Tamil Nadu Dr. M.G.R. Medical University</strong>. Here is
                the year-wise subject structure:
              </p>
              <div className="overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white mb-6">
                <table className="w-full border-separate border-spacing-0 text-sm sm:text-[15px] [&_td]:align-top">
                  <thead>
                    <tr className="bg-[#e4f3ea] text-left">
                      <th className="px-4 py-3 text-[#032816] font-semibold text-sm border-b border-[#d9e4dc] w-28 sm:w-40">Year</th>
                      <th className="px-4 py-3 text-[#032816] font-semibold text-sm border-b border-[#d9e4dc]">Subjects</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['I BDS', 'General Human Anatomy & Embryology, General Human Physiology & Biochemistry, Dental Anatomy & Histology, Dental Materials'],
                      ['II BDS', 'General Pathology & Microbiology, General & Dental Pharmacology, Pre-clinical Prosthodontics, Pre-clinical Conservative Dentistry, Dental Materials (continued)'],
                      ['III BDS', 'General Medicine, General Surgery, Oral Pathology & Oral Microbiology, Public Health Dentistry'],
                      ['IV BDS', 'Orthodontics & Dentofacial Orthopedics, Oral Medicine & Radiology, Paediatric & Preventive Dentistry, Periodontology, Oral & Maxillofacial Surgery, Conservative Dentistry & Endodontics, Prosthodontics & Crown & Bridge'],
                      ['V (Internship)', 'Rotational clinical postings across all 9 departments + outreach community service'],
                    ].map(([y, s], i) => (
                      <tr key={i} className="[&>td]:border-b [&>td]:border-[#e3ece6] [&>td]:last:border-b-0">
                        <td className="px-4 py-3 text-[#032816] font-semibold">{y}</td>
                        <td className="px-4 py-3 text-[#46564d]">{s}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[15px] text-[#46564d] leading-[1.7]">
                The complete subject-wise syllabus, internal assessment scheme and examination
                pattern is published on the JKKN academics portal under{' '}
                <em>BDS Syllabus &mdash; Statutes Pertaining to Academic Departments</em>.
              </p>
            </section>

            {/* Section 6: Fees */}
            <section id="fees" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">
                BDS Fee Structure &amp; Scholarships at JKKN
              </h2>
              <p className="text-base text-[#46564d] leading-[1.7] mb-4">
                JKKN Dental College charges BDS fees as per <strong>Government of Tamil Nadu
                norms</strong> (revised annually). Fees are categorised under three quotas:
              </p>
              <ul className="space-y-2.5 mb-5">
                {[
                  ['Government Quota:', 'As Per Government Norm'],
                  ['Management Quota:', 'Self-financing seats with fee fixed by the institution under regulatory cap'],
                  ['NRI Quota:', 'For Non-Resident Indian candidates as per NDC/state norms'],
                ].map(([k, v]) => (
                  <li key={k as string} className="flex items-start gap-3 text-[#46564d] text-[15px] sm:text-base leading-[1.6]">
                    <span className="w-2 h-2 rounded-full bg-[#0b6d41] mt-2 flex-shrink-0" />
                    <span><strong>{k}</strong> {v}</span>
                  </li>
                ))}
              </ul>
              <p className="text-base text-[#46564d] leading-[1.7] mb-4">
                The fee covers tuition, university registration, laboratory charges and hospital
                clinical exposure. Hostel, mess, transport and books are charged separately. The
                exact, current-year fee table is published on the official{' '}
                <a href="/fees-structure/" className="text-[#0b6d41] font-semibold underline underline-offset-[3px]">JKKN BDS Fee Structure page</a>.
              </p>
              <p className="text-base text-[#46564d] leading-[1.7] mb-4">
                <strong>Scholarships &amp; financial support:</strong>
              </p>
              <ul className="space-y-2.5">
                {[
                  ['Govt. of Tamil Nadu SC/ST/OBC scholarships:', 'tuition-fee reimbursement for eligible students'],
                  ['Post-Matric Scholarship Scheme:', 'central government scheme for minority and reserved category students'],
                  ['JKKN Merit Scholarships:', 'institution-funded support for top NEET-rankers and academic achievers'],
                  ['First-Graduate Concession:', 'tuition-fee concession under Tamil Nadu First Graduate Scheme (subject to eligibility)'],
                  ['Education loans:', 'tie-ups with nationalised banks for hassle-free education loan processing'],
                ].map(([k, v]) => (
                  <li key={k as string} className="flex items-start gap-3 text-[#46564d] text-[15px] sm:text-base leading-[1.6]">
                    <span className="w-2 h-2 rounded-full bg-[#0b6d41] mt-2 flex-shrink-0" />
                    <span><strong>{k}</strong> {v}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Section 7: Career */}
            <section id="career" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">
                Career &amp; Salary After BDS
              </h2>
              <p className="text-base text-[#46564d] leading-[1.7] mb-4">
                A BDS degree opens up clinical, academic, public health and research career
                pathways — both in India and abroad. The dentist-to-population ratio in India is
                still uneven, with rural areas dramatically underserved, making BDS a long-term,
                stable career bet.
              </p>
              <p className="text-base text-[#46564d] leading-[1.7] mb-5">
                Career options after BDS:
              </p>
              <ul className="space-y-2.5 mb-5">
                {[
                  ['Clinical Dentist:', 'practice at private dental clinics, polyclinics or chain dental hospitals'],
                  ['Own Private Practice:', 'set up your own clinic — most popular route after a few years of experience'],
                  ['MDS Specialisation:', '3-year postgraduate degree (Orthodontics, Prosthodontics, Periodontics, Endodontics, Oral Surgery, etc.)'],
                  ['Government Dental Officer:', 'TNPSC dental surgeon recruitment, ESI hospitals, AIIMS, Railways, Defence Dental Corps'],
                  ['Public Health Dentist:', 'community dental health programs, WHO/UNICEF initiatives, NGO oral health camps'],
                  ['Academic Career:', 'tutor/demonstrator → senior lecturer → reader → professor at dental colleges'],
                  ['Dental Industry & Insurance:', 'product specialists, clinical advisors, insurance claims processing, Ed-Tech'],
                  ['Higher Studies Abroad:', 'INBDE / NDEB / ADC pathways for USA, Canada and Australia practice'],
                ].map(([k, v]) => (
                  <li key={k as string} className="flex items-start gap-3 text-[#46564d] text-[15px] sm:text-base leading-[1.6]">
                    <span className="w-2 h-2 rounded-full bg-[#0b6d41] mt-2 flex-shrink-0" />
                    <span><strong>{k}</strong> {v}</span>
                  </li>
                ))}
              </ul>
              <div className="overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white mb-6">
                <table className="phone-cards phone-split w-full border-separate border-spacing-0 text-sm sm:text-[15px] [&_td]:align-top">
                  <thead>
                    <tr className="bg-[#e4f3ea] text-left">
                      <th className="px-4 py-3 text-[#032816] font-semibold text-sm border-b border-[#d9e4dc]">Career Path</th>
                      <th className="px-4 py-3 text-[#032816] font-semibold text-sm border-b border-[#d9e4dc]">Starting Income</th>
                      <th className="px-4 py-3 text-[#032816] font-semibold text-sm border-b border-[#d9e4dc]">Experienced (5+ yrs)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Govt. Dental Surgeon (TNPSC)', '₹55,000 – ₹85,000 / month', '₹1,00,000+ / month'],
                      ['Dental Clinic Associate', '₹25,000 – ₹45,000 / month', '₹60,000 – ₹1,00,000'],
                      ['Own Private Practice', 'Variable (₹30k – 1L)', '₹1.5L – ₹5L+ / month'],
                      ['MDS + Specialist Practice', 'Post-MDS: ₹60k – ₹1L', '₹2L – ₹6L+ / month'],
                      ['Dental Industry / Corporate', '₹35,000 – ₹55,000 / month', '₹70,000 – ₹1.5L'],
                    ].map(([c, s, e], i) => (
                      <tr key={i} className="[&>td]:border-b [&>td]:border-[#e3ece6] [&>td]:last:border-b-0">
                        <td className="px-4 py-3 text-[#032816] font-semibold">{c}</td>
                        <td data-label="Starting Income" className="px-4 py-3 text-[#46564d]">{s}</td>
                        <td data-label="Experienced (5+ yrs)" className="px-4 py-3 text-[#46564d]">{e}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5">
                <p className="text-[15px] leading-[1.6] text-[#46564d]">
                  <strong className="text-[#032816]">Note:</strong> Salary figures are realistic
                  Indian-market estimates for 2026 and vary by city, clinic reputation and clinical
                  skill. Private-practice income depends heavily on location, marketing and
                  service mix (cosmetic, implants, ortho all command premium fees).
                </p>
              </div>
            </section>

            {/* Section 8: Why JKKN + CTA */}
            <section id="why-jkkn" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">
                Why Choose JKKN Dental College &amp; Hospital
              </h2>
              <p className="text-base text-[#46564d] leading-[1.7] mb-5">
                JKKN Dental College &amp; Hospital, established in 1987, is one of the most
                established private dental colleges in western Tamil Nadu. Here is what students and
                parents look at when comparing options:
              </p>
              <ul className="space-y-2.5 mb-6">
                {[
                  ['NDC & TNMGRMU recognised:', '100 BDS seats + 18 MDS seats across 5 specialisations'],
                  ['Massive clinical exposure:', '200+ dental chairs, 100+ hospital beds, 500+ daily patient footfall'],
                  ['9 academic + clinical departments:', 'all branches of dentistry under one roof'],
                  ['Modern infrastructure:', 'digital classrooms, simulation lab, CBCT, OPG, RVG, implant centre'],
                  ['Strategic location:', 'on NH-544 between Salem and Coimbatore — easy access from Erode, Namakkal, Tiruppur'],
                  ['Hostel & transport:', 'separate boys/girls hostels, fleet of college buses across 5+ districts'],
                  ['Placement support:', '~93.9% placed or in higher studies (2024-25 batch) across clinics, hospitals and Indian dental chains'],
                  ['39+ years of legacy:', 'BDS since 1987 (Dental Council of India permission, 27 May 1987); 354 BDS graduates in the last four batches, 2021-22 to 2024-25 (NIRF)'],
                ].map(([k, v]) => (
                  <li key={k as string} className="flex items-start gap-3 text-[#46564d] text-[15px] sm:text-base leading-[1.6]">
                    <span className="w-2 h-2 rounded-full bg-[#0b6d41] mt-2 flex-shrink-0" />
                    <span><strong>{k}</strong> {v}</span>
                  </li>
                ))}
              </ul>

              <div className="rounded-[20px] bg-[#0b6d41] p-6 sm:p-8 mt-6">
                <h3 className="text-[22px] sm:text-2xl font-semibold leading-snug text-white mb-2">
                  Planning BDS for 2027-28?
                </h3>
                <p className="text-white text-base leading-[1.6] mb-6">
                  100 NDC-recognised BDS seats. Govt. norm fees. NEET-UG ranks accepted through Tamil
                  Nadu state counselling. Speak to our admissions team for personalised guidance.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href="/admissions/bds/" className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] bg-[#ffde59] hover:bg-[#e6c64d] px-6 py-2.5 text-center text-base font-bold text-[#032816] transition-colors">
                    BDS Admission Page →
                  </a>
                  <a href="tel:+919345855001" className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] border-[1.5px] border-white px-6 py-2.5 text-center text-base font-semibold text-white hover:bg-white hover:text-[#0b6d41] transition-colors">
                    Call +91 93458 55001
                  </a>
                </div>
              </div>
            </section>

            {/* FAQs */}
            <section id="faq" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <div key={i} className="border border-[#d9e4dc] rounded-[14px] bg-white overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={openFaq === i}
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between min-h-[56px] px-5 py-4 text-left hover:bg-[#f3f9f5] transition-colors"
                    >
                      <span className="font-semibold text-[#032816] text-base leading-snug pr-4">{faq.question}</span>
                      <ChevronDown className={`h-5 w-5 flex-shrink-0 text-[#0b6d41] transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} aria-hidden="true" />
                    </button>
                    <div className={`px-5 pb-5 pt-3 text-[15px] sm:text-base text-[#46564d] leading-[1.65] border-t border-[#e3ece6] faq-answer${openFaq === i ? "" : " hidden"}`}>
                        {faq.answer}
                      </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Author */}
            <div className="border border-[#d9e4dc] rounded-[14px] bg-white p-5 sm:p-6 mb-8">
              <p className="text-[13px] font-bold text-[#0b6d41] uppercase tracking-[0.08em] mb-4">Written By</p>
              <div className="flex gap-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-[10px] bg-[#e4f3ea] flex items-center justify-center flex-shrink-0">
                  <span className="text-[#0b6d41] font-bold text-lg">JD</span>
                </div>
                <div>
                  <h4 className="text-[17px] sm:text-lg font-semibold leading-snug text-[#032816] mb-1">JKKN Dental Admissions Team</h4>
                  <p className="text-[#46564d] text-[15px] leading-[1.6]">
                    The admissions and academic-advisory team at JKKN Dental College &amp;
                    Hospital, Komarapalayam — NDC-approved and affiliated to The Tamil Nadu Dr.
                    M.G.R. Medical University, Chennai. We publish evidence-based admission and
                    career guidance for BDS and MDS aspirants across Tamil Nadu.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[#5f6b66] text-sm font-medium">Tags:</span>
                {['BDS', 'Dental Admission', 'NEET-UG 2027', 'Tamil Nadu', 'JKKN Dental'].map((tag) => (
                  <span key={tag} className="rounded-full border border-[#d9e4dc] bg-[#f3f9f5] px-3 py-1 text-[13px] font-medium text-[#46564d]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </main>

          {/* Sidebar */}
          <aside className="hidden lg:block" ref={sidebarRef}>
            <div
              ref={sidebarContentRef}
              className="space-y-5"
              style={
                sidebarState === 'fixed'
                  ? { position: 'fixed', top: FIXED_TOP, left: fixedLeft, width: fixedWidth, zIndex: 10 }
                  : sidebarState === 'bottom'
                  ? { position: 'absolute', bottom: 0, right: 0, width: fixedWidth }
                  : {}
              }
            >
              <div className="border border-[#d9e4dc] rounded-[14px] bg-white p-5">
                <div className="flex items-center gap-2 mb-4">
                  <AlignLeft className="w-4 h-4 text-[#0b6d41]" />
                  <span className="font-bold text-[#032816] text-[13px] uppercase tracking-[0.06em]">Table of Contents</span>
                </div>
                <nav className="space-y-0.5">
                  {tocItems.map((item, i) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`w-full text-left px-2.5 py-1.5 rounded-[8px] text-sm transition-colors ${
                        activeSection === item.id ? 'bg-[#e4f3ea] text-[#0b6d41] font-semibold' : 'text-[#46564d] hover:text-[#0b6d41]'
                      }`}
                    >
                      {i + 1}. {item.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="rounded-[14px] border border-[#bfd9ca] bg-[#e4f3ea] p-5">
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#0b6d41]" />
                  <span className="text-[#0b6d41] text-[13px] font-bold uppercase tracking-[0.04em]">Enquiry open</span>
                </div>
                <h4 className="font-semibold text-[#032816] text-base leading-snug mb-1">BDS Admission 2027-28</h4>
                <p className="text-[#46564d] text-sm leading-snug mb-4">100 NDC-recognised Seats — Govt. norm fees at JKKN Dental College, Komarapalayam</p>
                <a href="/admissions/bds/" className="block w-full rounded-[10px] bg-[#ffde59] hover:bg-[#e6c64d] py-3 text-center text-[15px] font-bold text-[#032816] transition-colors">
                  Apply / Enquire →
                </a>
                <a href="tel:+919345855001" className="block text-center text-[#0b6d41] text-sm font-semibold mt-3">+91 93458 55001</a>
              </div>

              <div className="border border-[#d9e4dc] rounded-[14px] bg-white p-5">
                <div className="flex items-center gap-2 mb-1">
                  <Mail className="w-4 h-4 text-[#0b6d41]" />
                  <span className="font-semibold text-[#032816] text-base">Admission Alerts</span>
                </div>
                <p className="text-[#46564d] text-sm leading-snug mb-4">NEET cutoffs, counselling dates &amp; fee updates delivered to your inbox.</p>
                <input type="email" placeholder="Enter your email" className="w-full rounded-[10px] border border-[#9db3a6] px-3 py-2.5 text-[15px] placeholder:text-[#5f6b66] mb-2 focus:outline-none focus:border-[#0b6d41] transition-colors" />
                <button className="w-full rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white py-2.5 text-[15px] font-semibold text-[#0b6d41] hover:bg-[#e4f3ea] transition-colors">Subscribe</button>
              </div>

              <div className="border border-[#d9e4dc] rounded-[14px] bg-white p-5">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-4 h-4 text-[#0b6d41]" />
                  <span className="font-bold text-[#032816] text-[13px] uppercase tracking-[0.06em]">Popular Posts</span>
                </div>
                <div className="space-y-4">
                  {popularPosts.map((post, i) => (
                    <div key={i}>
                      <span className="rounded-full bg-[#e4f3ea] px-2.5 py-0.5 text-[13px] font-semibold text-[#0b6d41]">{post.category}</span>
                      <p className="text-[15px] font-semibold text-[#032816] mt-1.5 mb-0.5 leading-snug">{post.title}</p>
                      <p className="text-[13px] text-[#5f6b66]">{post.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <ScrollToTop />
      <Footer />
    </div>
  );
}
