'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ScrollToTop } from '@/components/ScrollToTop';
import BlogEnquiryBox from '@/components/lead/BlogEnquiryBox';
import { Clock, Wrench, ChevronDown, Mail, TrendingUp, AlignLeft } from 'lucide-react';

const tocItems = [
  { id: 'what-is-prostho', label: 'What is MDS Prosthodontics?' },
  { id: 'eligibility', label: 'Eligibility & NEET-MDS Cutoff' },
  { id: 'admission-process', label: 'Admission Process 2027-28' },
  { id: 'duration-structure', label: 'Duration & Course Structure' },
  { id: 'syllabus', label: 'Syllabus — Core Topics' },
  { id: 'fees', label: 'Fee Structure & Stipend' },
  { id: 'career', label: 'Career & Salary Scope' },
  { id: 'why-jkkn', label: 'Why JKKN for Prosthodontics' },
  { id: 'faq', label: 'Frequently Asked Questions' },
];

const popularPosts = [
  { category: 'MDS', title: 'MDS Orthodontics 2027: Complete Guide & Career Scope', date: 'May 16, 2026' },
  { category: 'BDS', title: 'BDS Course 2027: Eligibility, Fees, Syllabus & Career', date: 'May 16, 2026' },
  { category: 'Career', title: 'Dental Implants: India Market Outlook for Prosthodontists', date: 'Apr 18, 2026' },
];

const FIXED_TOP = 104;

interface FAQ { question: string; answer: string; }

export default function MdsProsthodonticsClient({ faqs }: { faqs: FAQ[] }) {
  const [activeSection, setActiveSection] = useState('what-is-prostho');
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
      if (gridRef.current) gridAbsBottom = gridRef.current.getBoundingClientRect().bottom + window.scrollY;
    };
    const handleScroll = () => {
      const scrollPos = window.scrollY + FIXED_TOP + 20;
      for (let i = tocItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(tocItems[i].id);
        if (el && el.offsetTop <= scrollPos) { setActiveSection(tocItems[i].id); break; }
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
      if (next !== prevState) { prevState = next; setSidebarState(next); }
    };
    const handleResize = () => { measure(); handleScroll(); };
    const raf = requestAnimationFrame(measure);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', handleScroll); window.removeEventListener('resize', handleResize); };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="border-b border-[#d9e4dc] bg-[#f3f9f5] px-4 sm:px-6">
      <div className="mx-auto grid max-w-7xl items-center gap-8 py-9 sm:py-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14 lg:py-16">
      <div>
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="rounded-full border border-[#bfd9ca] bg-white px-3 py-1.5 text-[13px] font-bold uppercase tracking-[0.04em] text-[#0b6d41]">MDS Specialisation</span>
          <div className="flex items-center gap-1.5 text-[#5f6b66] text-sm"><Clock className="w-4 h-4" /><span>9 min read</span></div>
          <span className="text-[#bfd9ca]">|</span>
          <span className="text-[#5f6b66] text-sm">1,800 words</span>
        </div>
        <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-5">
          MDS Prosthodontics 2027: Eligibility, Fees &amp; Career Guide
        </h1>
        <p className="hero-description text-base sm:text-lg text-[#46564d] leading-[1.65] mb-6 max-w-[680px]">
          A complete guide to MDS Prosthodontics &amp; Crown and Bridge — for BDS graduates planning
          a high-impact PG specialisation. Eligibility, NEET-MDS cutoff, 3-year syllabus, fees,
          implant &amp; smile-design career scope, salary and JKKN-specific details.
        </p>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#d4e9dd] flex items-center justify-center flex-shrink-0">
            <span className="text-[#0b6d41] font-bold text-sm">JD</span>
          </div>
          <div>
            <p className="font-semibold text-[#032816] text-[15px]">By JKKN Dental Admissions Team</p>
            <p className="text-[#5f6b66] text-[13px]">Published May 16, 2026 &bull; Updated December 23, 2026</p>
          </div>
        </div>
      </div>

      <figure className="overflow-hidden rounded-[20px] border border-[#d9e4dc] bg-white">
        <div className="relative aspect-[16/9] bg-[#e4f3ea]">
          <Image
            src="/images/Prosthodontist-Day-gallery.webp"
            alt="Prosthodontist Day at JKKN Dental College and Hospital"
            fill
            sizes="(max-width: 1023px) 100vw, 500px"
            className="object-cover"
          />
        </div>
        <figcaption className="flex items-center gap-3 px-4 py-3.5 sm:px-5">
          <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
            <Wrench className="h-6 w-6 text-[#0b6d41]" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div>
            <p className="text-base font-semibold leading-snug text-[#032816]">MDS Prosthodontics &amp; Crown and Bridge</p>
            <p className="text-sm text-[#46564d]">JKKN Dental College &amp; Hospital — 4 PG Seats</p>
          </div>
        </figcaption>
      </figure>
      </div>
      </div>

      <div className="px-4 pb-12 pt-9 sm:px-6 sm:pb-16 sm:pt-12 lg:pt-14">
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-[minmax(0,800px)_320px] lg:justify-between" ref={gridRef}>
          <main className="min-w-0">

            <div className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 sm:p-6 mb-10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-5 h-5 rounded-full border-2 border-[#0b6d41] flex items-center justify-center flex-shrink-0">
                  <span className="text-[#0b6d41] font-bold text-xs leading-none">i</span>
                </div>
                <span className="text-[#0b6d41] font-bold text-[13px] uppercase tracking-[0.08em]">Quick Answer</span>
              </div>
              <p className="text-[#46564d] text-base leading-[1.65]">
                <strong>MDS Prosthodontics &amp; Crown and Bridge</strong> is a 3-year PG dental
                specialisation focused on replacement and restoration of missing teeth using
                crowns, bridges, dentures, implants and maxillofacial prostheses. Eligibility: BDS
                + completed internship + valid <strong>NEET-MDS</strong> score. JKKN Dental College
                offers <strong>3 seats permitted by the National Dental Commission (NDC)</strong> per year (2026-27). Career drivers:
                dental implants boom, full-mouth rehabilitation, digital smile design and CAD/CAM
                workflows.
              </p>
            </div>

            <section id="what-is-prostho" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">What is MDS Prosthodontics &amp; Crown and Bridge?</h2>
              <p className="text-base text-[#46564d] leading-[1.7] mb-4">
                <strong>Prosthodontics</strong> is the dental specialisation that focuses on
                diagnosis, treatment planning, rehabilitation and maintenance of oral function,
                comfort, appearance and health of patients with clinical conditions associated with
                missing or deficient teeth and/or oral &amp; maxillofacial tissues — using
                biocompatible prosthetic substitutes.
              </p>
              <p className="text-base text-[#46564d] leading-[1.7] mb-4">
                A practising prosthodontist works with: <strong>fixed prostheses</strong> (crowns,
                bridges, veneers, inlays/onlays), <strong>removable prostheses</strong> (partial
                dentures, complete dentures, overdentures), <strong>implant-supported
                prostheses</strong> (single tooth implants, all-on-4, all-on-6, implant
                overdentures), and <strong>maxillofacial prostheses</strong> (obturators, facial
                prostheses for cancer rehab patients). Modern practice increasingly relies on{' '}
                <strong>CAD/CAM digital workflows</strong>, intraoral scanners, milling machines
                and 3D-printed restorations.
              </p>
              <p className="text-base text-[#46564d] leading-[1.7]">
                With India&apos;s ageing population and the explosive growth of dental implants and
                aesthetic dentistry, prosthodontics is consistently ranked among the
                <strong> highest-earning dental specialisations</strong>.
              </p>
            </section>

            {/* Lead option 2 (2026-11-05): enquiry box after the first answer section. */}
            <BlogEnquiryBox sourcePage="blog-mds-prostho-guide" variant="mds" programmeKey="mds-prosthodontics" />

            <section id="eligibility" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">Eligibility &amp; NEET-MDS 2027 Qualifying Percentile</h2>
              <p className="text-base text-[#46564d] leading-[1.7] mb-5">
                MDS admission across India is conducted entirely through <strong>NEET-MDS</strong>.
                JKKN follows the eligibility framework set by NDC and the Selection Committee,
                Directorate of Medical Education, Tamil Nadu.
              </p>
              <div className="overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white mb-6">
                <table className="w-full border-separate border-spacing-0 text-sm sm:text-[15px] [&_td]:align-top">
                  <thead><tr className="bg-[#e4f3ea] text-left">
                    <th className="px-4 py-3 text-[#032816] font-semibold text-sm border-b border-[#d9e4dc] w-[38%] sm:w-52">Criterion</th>
                    <th className="px-4 py-3 text-[#032816] font-semibold text-sm border-b border-[#d9e4dc]">Requirement</th>
                  </tr></thead>
                  <tbody>
                    {[
                      ['Qualifying degree', 'BDS from a NDC-recognised institution'],
                      ['Internship', '1-year compulsory rotational internship before 31 March of the admission year'],
                      ['Dental Council registration', 'Permanent State Dental Council registration mandatory'],
                      ['Entrance test', 'Valid NEET-MDS 2027 score (NBE-conducted)'],
                      ['Qualifying percentile', '50th — General/EWS; 40th — SC/ST/OBC; 45th — PwD'],
                      ['Nationality', 'Indian / NRI / OCI as per category'],
                    ].map(([k, v], i) => (
                      <tr key={i} className="[&>td]:border-b [&>td]:border-[#e3ece6] [&>td]:last:border-b-0">
                        <td className="px-4 py-3 text-[#032816] font-semibold">{k}</td>
                        <td className="px-4 py-3 text-[#46564d]">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5">
                <p className="text-[15px] leading-[1.6] text-[#46564d]">
                  <strong className="text-[#032816]">Note:</strong> Prosthodontics is among the
                  most sought-after MDS branches in Tamil Nadu — closing Government Quota ranks
                  typically fall in the top 6,000–10,000 NEET-MDS All-India ranks. Management and
                  NRI seats accept higher ranks. Always refer to <em>tnmedicalselection.net</em>{' '}
                  for current-year cutoffs.
                </p>
              </div>
            </section>

            <section id="admission-process" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">Admission Process 2027-28 — Step-by-Step</h2>
              <p className="text-base text-[#46564d] leading-[1.7] mb-5">
                Admission to the 4 MDS Prosthodontics seats at JKKN is conducted through Tamil Nadu
                PG dental counselling:
              </p>
              <div className="space-y-5 mb-5">
                {[
                  { num: 1, title: 'Appear for NEET-MDS 2027', desc: 'Apply on the NBE portal and attempt NEET-MDS. Result publishes percentile and All India Rank for state allotment.' },
                  { num: 2, title: 'Register for TN PG Counselling', desc: 'Register on tnmedicalselection.net. Upload BDS marksheet, internship certificate, NDC registration, NEET-MDS scorecard, ID, community and nativity proofs.' },
                  { num: 3, title: 'Choice Filling — Lock JKKN', desc: 'Add JKKN Dental College & Hospital under MDS Prosthodontics, Crown and Bridge in your preference list and lock before deadline.' },
                  { num: 4, title: 'Allotment Rounds', desc: 'Round 1, Round 2, Mop-up and Stray Vacancy. Rank-cum-preference allotment. Download allotment order online.' },
                  { num: 5, title: 'Document Verification at Institution', desc: 'Report to JKKN with originals + first-year fee (DD/online).' },
                  { num: 6, title: 'Admission Confirmation', desc: 'Verification + fee acknowledgement confirms PG admission. Department orientation begins.' },
                ].map(({ num, title, desc }) => (
                  <div key={num} className="flex gap-4">
                    <span className="w-9 h-9 rounded-full bg-[#0b6d41] text-white font-bold text-sm flex items-center justify-center flex-shrink-0">{num}</span>
                    <div>
                      <h3 className="text-[17px] sm:text-lg font-semibold leading-snug text-[#032816] mb-1">{title}</h3>
                      <p className="text-[#46564d] text-[15px] sm:text-base leading-[1.6]">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="duration-structure" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">Course Duration &amp; Structure</h2>
              <p className="text-base text-[#46564d] leading-[1.7] mb-4">
                MDS Prosthodontics is a <strong>3-year full-time program</strong> governed by NDC
                PG Regulations and the TNMGRMU syllabus.
              </p>
              <ul className="space-y-2.5 mb-5">
                {[
                  ['Year 1 — Pre-clinical & basic sciences:', 'tooth preparation exercises, occlusion, biomaterials, applied anatomy, removable & fixed prosthodontics fundamentals'],
                  ['Year 2 — Clinical practice & dissertation:', 'complete denture, crown & bridge, RPD, implant prosthodontics, library + clinical dissertation initiation'],
                  ['Year 3 — Advanced cases & exit exam:', 'full-mouth rehabilitation, all-on-4, maxillofacial prosthetics, dissertation defence, final MDS exam'],
                ].map(([k, v]) => (
                  <li key={k as string} className="flex items-start gap-3 text-[#46564d] text-[15px] sm:text-base leading-[1.6]">
                    <span className="w-2 h-2 rounded-full bg-[#0b6d41] mt-2 flex-shrink-0" />
                    <span><strong>{k}</strong> {v}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="syllabus" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">Syllabus — Core Topics</h2>
              <div className="overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white mb-6">
                <table className="w-full border-separate border-spacing-0 text-sm sm:text-[15px] [&_td]:align-top">
                  <thead><tr className="bg-[#e4f3ea] text-left">
                    <th className="px-4 py-3 text-[#032816] font-semibold text-sm border-b border-[#d9e4dc] w-28 sm:w-40">Paper</th>
                    <th className="px-4 py-3 text-[#032816] font-semibold text-sm border-b border-[#d9e4dc]">Major Topics</th>
                  </tr></thead>
                  <tbody>
                    {[
                      ['Paper I', 'Applied basic sciences: anatomy of head & neck, oral physiology, occlusion, biomaterials, biostatistics, research methodology'],
                      ['Paper II', 'Removable prosthodontics: complete dentures, partial dentures, overdentures, geriatric prosthodontics'],
                      ['Paper III', 'Fixed prosthodontics: crowns, bridges, veneers, inlays/onlays, aesthetic dentistry, maxillofacial prosthetics'],
                      ['Paper IV (Essay)', 'Recent advances: implant prosthodontics, CAD/CAM, digital workflow, all-on-4/6, 3D printing in dentistry, AI in smile design'],
                      ['Practical & Clinical', 'Tooth preparation, impression techniques, model analysis, clinical case presentation, dissertation defence, viva'],
                    ].map(([p, t], i) => (
                      <tr key={i} className="[&>td]:border-b [&>td]:border-[#e3ece6] [&>td]:last:border-b-0">
                        <td className="px-4 py-3 text-[#032816] font-semibold">{p}</td>
                        <td className="px-4 py-3 text-[#46564d]">{t}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section id="fees" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">Fee Structure &amp; Stipend</h2>
              <p className="text-base text-[#46564d] leading-[1.7] mb-4">
                MDS Prosthodontics fees at JKKN are levied as per <strong>Government of Tamil Nadu
                norms</strong>, revised annually. Three quotas:
              </p>
              <ul className="space-y-2.5 mb-5">
                {[
                  ['Government Quota:', 'As Per Government Norm; allotted through TN PG counselling'],
                  ['Management Quota:', 'self-financing seats under regulatory cap'],
                  ['NRI Quota:', 'Non-Resident Indian seats — separate category'],
                ].map(([k, v]) => (
                  <li key={k as string} className="flex items-start gap-3 text-[#46564d] text-[15px] sm:text-base leading-[1.6]">
                    <span className="w-2 h-2 rounded-full bg-[#0b6d41] mt-2 flex-shrink-0" />
                    <span><strong>{k}</strong> {v}</span>
                  </li>
                ))}
              </ul>
              <p className="text-base text-[#46564d] leading-[1.7] mb-4">
                Current exact fees published at{' '}
                <a href="/fees-structure/" className="text-[#0b6d41] font-semibold underline underline-offset-[3px]">JKKN Fee Structure page</a>.
                PG students receive a <strong>Tamil Nadu government stipend</strong> (revised
                periodically) and are eligible for SC/ST/OBC scholarship schemes plus education
                loans through bank tie-ups.
              </p>
            </section>

            <section id="career" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">Career &amp; Salary After MDS Prosthodontics</h2>
              <p className="text-base text-[#46564d] leading-[1.7] mb-4">
                Prosthodontists are in high demand — driven by India&apos;s ageing population,
                rising disposable income, dental tourism and rapid implant adoption (estimated 30%+
                annual growth in implant procedures across urban and Tier-2 India).
              </p>
              <ul className="space-y-2.5 mb-5">
                {[
                  ['Implant Prosthodontist:', 'specialise in dental implants — single tooth to full-arch rehabilitation, all-on-4/6'],
                  ['Smile Design / Aesthetic Practice:', 'veneers, full-mouth rehab, digital smile design, dental tourism segment'],
                  ['Maxillofacial Prosthodontist:', 'oncology rehabilitation, obturators, facial prostheses (high-impact hospital roles)'],
                  ['Corporate Dental Chains:', 'Clove Dental, Apollo White, FMS, Sabka Dentist — consultant prosthodontist roles'],
                  ['Dental College Faculty:', 'Senior Lecturer → Reader → Professor pathway'],
                  ['CAD/CAM & Digital Dentistry:', 'milling-centre consultancy, intraoral-scanner workflow training, dental software companies'],
                  ['Dental Industry:', 'product specialists at implant companies (Nobel Biocare, Straumann, Adin, Osstem), clinical advisors'],
                  ['Overseas Practice:', 'after credential exams — Middle East (DHA/MOH/HAAD), UK (ORE), Australia (ADC)'],
                ].map(([k, v]) => (
                  <li key={k as string} className="flex items-start gap-3 text-[#46564d] text-[15px] sm:text-base leading-[1.6]">
                    <span className="w-2 h-2 rounded-full bg-[#0b6d41] mt-2 flex-shrink-0" />
                    <span><strong>{k}</strong> {v}</span>
                  </li>
                ))}
              </ul>
              <div className="overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white mb-6">
                <table className="phone-cards phone-split w-full border-separate border-spacing-0 text-sm sm:text-[15px] [&_td]:align-top">
                  <thead><tr className="bg-[#e4f3ea] text-left">
                    <th className="px-4 py-3 text-[#032816] font-semibold text-sm border-b border-[#d9e4dc]">Role</th>
                    <th className="px-4 py-3 text-[#032816] font-semibold text-sm border-b border-[#d9e4dc]">Starting Income</th>
                    <th className="px-4 py-3 text-[#032816] font-semibold text-sm border-b border-[#d9e4dc]">Experienced (5+ yrs)</th>
                  </tr></thead>
                  <tbody>
                    {[
                      ['Consultant Prosthodontist (clinic)', '₹70,000 – ₹1.3L / month', '₹2.5L – ₹5L+ / month'],
                      ['Implant Prosthodontist (premium)', '₹1L – ₹1.5L / month', '₹3L – ₹8L+ / month'],
                      ['Own Specialty Practice (urban)', 'Variable', '₹4L – ₹10L+ / month'],
                      ['Corporate Dental Chain', '₹65,000 – ₹1.1L / month', '₹1.8L – ₹3.5L'],
                      ['Dental College Faculty (Sr. Lecturer)', '₹57,700 – ₹75,000 + DA/HRA', '₹1.5L – ₹2.5L'],
                      ['Implant Industry Consultant', '₹80,000 – ₹1.3L', '₹2L – ₹4L'],
                    ].map(([r, s, e], i) => (
                      <tr key={i} className="[&>td]:border-b [&>td]:border-[#e3ece6] [&>td]:last:border-b-0">
                        <td className="px-4 py-3 text-[#032816] font-semibold">{r}</td>
                        <td data-label="Starting Income" className="px-4 py-3 text-[#46564d]">{s}</td>
                        <td data-label="Experienced (5+ yrs)" className="px-4 py-3 text-[#46564d]">{e}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section id="why-jkkn" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">Why Choose JKKN for MDS Prosthodontics</h2>
              <ul className="space-y-2.5 mb-6">
                {[
                  ['NDC-permitted 3 PG seats (2026-27):', 'in Prosthodontics, Crown and Bridge — affiliated to TN Dr. MGR Medical University'],
                  ['High clinical case volume:', '200+ dental chairs, 500+ daily patients with strong prostho case mix — denture, bridge, implant rehab'],
                  ['Implant centre exposure:', 'in-house implant placement workflow + multi-disciplinary collaboration with Periodontics & Oral Surgery'],
                  ['Digital dentistry training:', 'CAD/CAM, intraoral scanner workflow exposure, 3D imaging integration'],
                  ['Maxillofacial cases:', 'cancer-rehab obturator and facial prostheses cases through hospital referral network'],
                  ['Research support:', 'institutional ethics committee, dissertation mentorship, publication support'],
                  ['Strategic location:', 'NH-544 corridor — patients from Erode, Salem, Namakkal, Tiruppur, Coimbatore'],
                ].map(([k, v]) => (
                  <li key={k as string} className="flex items-start gap-3 text-[#46564d] text-[15px] sm:text-base leading-[1.6]">
                    <span className="w-2 h-2 rounded-full bg-[#0b6d41] mt-2 flex-shrink-0" />
                    <span><strong>{k}</strong> {v}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-[20px] bg-[#0b6d41] p-6 sm:p-8 mt-6">
                <h3 className="text-[22px] sm:text-2xl font-semibold leading-snug text-white mb-2">Enquire for MDS Prosthodontics 2027-28</h3>
                <p className="text-white text-base leading-[1.6] mb-6">3 NDC-permitted seats (2026-27). NEET-MDS through TN counselling. Talk to our PG admissions team.</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href="/admissions/mds/" className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] bg-[#ffde59] hover:bg-[#e6c64d] px-6 py-2.5 text-center text-base font-bold text-[#032816] transition-colors">MDS Admission Page →</a>
                  <a href="tel:+919345855001" className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] border-[1.5px] border-white px-6 py-2.5 text-center text-base font-semibold text-white hover:bg-white hover:text-[#0b6d41] transition-colors">Call +91 93458 55001</a>
                </div>
              </div>
            </section>

            <section id="faq" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-6">Frequently Asked Questions</h2>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <div key={i} className="border border-[#d9e4dc] rounded-[14px] bg-white overflow-hidden">
                    <button type="button" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between min-h-[56px] px-5 py-4 text-left hover:bg-[#f3f9f5] transition-colors">
                      <span className="font-semibold text-[#032816] text-base leading-snug pr-4">{faq.question}</span>
                      <ChevronDown className={`h-5 w-5 flex-shrink-0 text-[#0b6d41] transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} aria-hidden="true" />
                    </button>
                    <div className={`px-5 pb-5 pt-3 text-[15px] sm:text-base text-[#46564d] leading-[1.65] border-t border-[#e3ece6] faq-answer${openFaq === i ? "" : " hidden"}`}>{faq.answer}</div>
                  </div>
                ))}
              </div>
            </section>

            <div className="border border-[#d9e4dc] rounded-[14px] bg-white p-5 sm:p-6 mb-8">
              <p className="text-[13px] font-bold text-[#0b6d41] uppercase tracking-[0.08em] mb-4">Written By</p>
              <div className="flex gap-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-[10px] bg-[#e4f3ea] flex items-center justify-center flex-shrink-0"><span className="text-[#0b6d41] font-bold text-lg">JD</span></div>
                <div>
                  <h4 className="text-[17px] sm:text-lg font-semibold leading-snug text-[#032816] mb-1">JKKN Dental Admissions Team</h4>
                  <p className="text-[#46564d] text-[15px] leading-[1.6]">PG admissions and academic-advisory team at JKKN Dental College &amp; Hospital, Komarapalayam — NDC-approved, affiliated to The Tamil Nadu Dr. M.G.R. Medical University, Chennai.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[#5f6b66] text-sm font-medium">Tags:</span>
                {['MDS', 'Prosthodontics', 'NEET-MDS', 'Implant Dentistry', 'JKKN Dental'].map((tag) => (
                  <span key={tag} className="rounded-full border border-[#d9e4dc] bg-[#f3f9f5] px-3 py-1 text-[13px] font-medium text-[#46564d]">{tag}</span>
                ))}
              </div>
            </div>
          </main>

          <aside className="hidden lg:block" ref={sidebarRef}>
            <div ref={sidebarContentRef} className="space-y-5" style={
              sidebarState === 'fixed' ? { position: 'fixed', top: FIXED_TOP, left: fixedLeft, width: fixedWidth, zIndex: 10 }
              : sidebarState === 'bottom' ? { position: 'absolute', bottom: 0, right: 0, width: fixedWidth } : {}
            }>
              <div className="border border-[#d9e4dc] rounded-[14px] bg-white p-5">
                <div className="flex items-center gap-2 mb-4"><AlignLeft className="w-4 h-4 text-[#0b6d41]" /><span className="font-bold text-[#032816] text-[13px] uppercase tracking-[0.06em]">Table of Contents</span></div>
                <nav className="space-y-0.5">
                  {tocItems.map((item, i) => (
                    <button key={item.id} onClick={() => scrollToSection(item.id)} className={`w-full text-left px-2.5 py-1.5 rounded-[8px] text-sm transition-colors ${activeSection === item.id ? 'bg-[#e4f3ea] text-[#0b6d41] font-semibold' : 'text-[#46564d] hover:text-[#0b6d41]'}`}>
                      {i + 1}. {item.label}
                    </button>
                  ))}
                </nav>
              </div>
              <div className="rounded-[14px] border border-[#bfd9ca] bg-[#e4f3ea] p-5">
                <div className="flex items-center gap-1.5 mb-2"><span className="w-2 h-2 rounded-full bg-[#0b6d41]" /><span className="text-[#0b6d41] text-[13px] font-bold uppercase tracking-[0.04em]">Enquiry open</span></div>
                <h4 className="font-semibold text-[#032816] text-base leading-snug mb-1">MDS Prosthodontics 2027-28</h4>
                <p className="text-[#46564d] text-sm leading-snug mb-4">3 NDC-permitted PG seats at JKKN Dental College, Komarapalayam</p>
                <a href="/admissions/mds/" className="block w-full rounded-[10px] bg-[#ffde59] hover:bg-[#e6c64d] py-3 text-center text-[15px] font-bold text-[#032816] transition-colors">Apply / Enquire →</a>
                <a href="tel:+919345855001" className="block text-center text-[#0b6d41] text-sm font-semibold mt-3">+91 93458 55001</a>
              </div>
              <div className="border border-[#d9e4dc] rounded-[14px] bg-white p-5">
                <div className="flex items-center gap-2 mb-1"><Mail className="w-4 h-4 text-[#0b6d41]" /><span className="font-semibold text-[#032816] text-base">PG Admission Alerts</span></div>
                <p className="text-[#46564d] text-sm leading-snug mb-4">NEET-MDS cutoffs, counselling dates &amp; PG fee updates.</p>
                <input type="email" placeholder="Enter your email" className="w-full rounded-[10px] border border-[#9db3a6] px-3 py-2.5 text-[15px] placeholder:text-[#5f6b66] mb-2 focus:outline-none focus:border-[#0b6d41] transition-colors" />
                <button className="w-full rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white py-2.5 text-[15px] font-semibold text-[#0b6d41] hover:bg-[#e4f3ea] transition-colors">Subscribe</button>
              </div>
              <div className="border border-[#d9e4dc] rounded-[14px] bg-white p-5">
                <div className="flex items-center gap-2 mb-4"><TrendingUp className="w-4 h-4 text-[#0b6d41]" /><span className="font-bold text-[#032816] text-[13px] uppercase tracking-[0.06em]">Popular Posts</span></div>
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
