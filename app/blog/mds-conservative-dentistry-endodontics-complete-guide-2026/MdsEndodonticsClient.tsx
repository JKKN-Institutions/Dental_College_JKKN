'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ScrollToTop } from '@/components/ScrollToTop';
import BlogEnquiryBox from '@/components/lead/BlogEnquiryBox';
import { Clock, Microscope, ChevronDown, Mail, TrendingUp, AlignLeft } from 'lucide-react';

const tocItems = [
  { id: 'what-is-endo', label: 'What is MDS Endodontics?' },
  { id: 'eligibility', label: 'Eligibility & NEET-MDS Cutoff' },
  { id: 'admission-process', label: 'Admission Process 2027-28' },
  { id: 'duration-structure', label: 'Duration & Course Structure' },
  { id: 'syllabus', label: 'Syllabus — Core Topics' },
  { id: 'fees', label: 'Fee Structure & Stipend' },
  { id: 'career', label: 'Career & Salary Scope' },
  { id: 'why-jkkn', label: 'Why JKKN for Endodontics' },
  { id: 'faq', label: 'Frequently Asked Questions' },
];

const popularPosts = [
  { category: 'MDS', title: 'MDS Periodontics 2027: Eligibility, Fees & Career Guide', date: 'May 16, 2026' },
  { category: 'MDS', title: 'MDS Prosthodontics 2027: Complete Course Guide', date: 'May 16, 2026' },
  { category: 'Career', title: 'Microendodontics: India Practice Outlook for Endodontists', date: 'Apr 20, 2026' },
];

const FIXED_TOP = 104;
interface FAQ { question: string; answer: string; }

export default function MdsEndodonticsClient({ faqs }: { faqs: FAQ[] }) {
  const [activeSection, setActiveSection] = useState('what-is-endo');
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
          MDS Conservative Dentistry &amp; Endodontics 2027: Complete Guide
        </h1>
        <p className="hero-description text-base sm:text-lg text-[#46564d] leading-[1.65] mb-6 max-w-[680px]">
          A complete guide to MDS Conservative Dentistry &amp; Endodontics — the highest-case-volume
          dental specialisation. Eligibility, NEET-MDS cutoff, 3-year syllabus, fees, career scope
          (including microendodontics &amp; aesthetic restorations) and JKKN-specific advantages.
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
            src="/images/JKKN-Dental-Clinical-Training.webp"
            alt="Clinical training in the JKKN dental hospital, Komarapalayam"
            fill
            sizes="(max-width: 1023px) 100vw, 500px"
            className="object-cover"
          />
        </div>
        <figcaption className="flex items-center gap-3 px-4 py-3.5 sm:px-5">
          <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
            <Microscope className="h-6 w-6 text-[#0b6d41]" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div>
            <p className="text-base font-semibold leading-snug text-[#032816]">MDS Conservative Dentistry &amp; Endodontics</p>
            <p className="text-sm text-[#46564d]">JKKN Dental College &amp; Hospital — 3 PG Seats</p>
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
                <strong>MDS Conservative Dentistry &amp; Endodontics</strong> is a 3-year PG dental
                specialisation focused on saving natural teeth — root canal treatment,
                restorations, aesthetic dentistry and trauma management. Eligibility: BDS +
                completed internship + valid <strong>NEET-MDS</strong> score. JKKN Dental College
                offers <strong>5 seats permitted by the National Dental Commission (NDC)</strong> per year (2026-27). Career drivers:
                microendodontics, single-visit RCT, regenerative endodontics, aesthetic resin
                composites, and CAD/CAM crown-on-RCT workflows.
              </p>
            </div>

            <section id="what-is-endo" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">What is MDS Conservative Dentistry &amp; Endodontics?</h2>
              <p className="text-base text-[#46564d] leading-[1.7] mb-4">
                <strong>Conservative Dentistry</strong> deals with diagnosis, prevention and
                restoration of teeth affected by caries, trauma, attrition, abrasion, erosion and
                discolouration — preserving natural tooth structure with minimally invasive
                techniques. <strong>Endodontics</strong> is the sub-specialisation dealing with
                diseases of the dental pulp and periapical tissues, focused on root canal therapy,
                endodontic surgery and regenerative endodontics.
              </p>
              <p className="text-base text-[#46564d] leading-[1.7] mb-4">
                Modern conservative/endodontic practice integrates: <strong>dental operating
                microscope (DOM)</strong> for high-precision microendodontics, <strong>rotary &amp;
                reciprocation NiTi files</strong>, <strong>CBCT</strong> for complex anatomy
                visualisation, <strong>thermoplasticised obturation</strong>, single-visit
                protocols, aesthetic resin composite restorations, and post-endodontic CAD/CAM
                crown rehabilitation.
              </p>
              <p className="text-base text-[#46564d] leading-[1.7]">
                Among all dental specialisations, endodontics enjoys the <strong>highest case
                volume</strong> — every general dental practice and corporate chain needs an
                endodontist for complex root canals, re-treatments and apicoectomy cases.
              </p>
            </section>

            {/* Lead option 2 (2026-11-05): enquiry box after the first answer section. */}
            <BlogEnquiryBox sourcePage="blog-mds-endo-guide" variant="mds" programmeKey="mds-conservative" />

            <section id="eligibility" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">Eligibility &amp; NEET-MDS 2027 Qualifying Percentile</h2>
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
                      ['Dental Council registration', 'Permanent State Dental Council registration'],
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
                  <strong className="text-[#032816]">Note:</strong> Conservative Dentistry &amp;
                  Endodontics is consistently a top-3 preference among MDS aspirants. Government
                  Quota closing ranks at private TN dental colleges typically fall within the top
                  6,000–9,000 NEET-MDS All-India ranks. Check{' '}
                  <em>tnmedicalselection.net</em> for current-year cutoffs.
                </p>
              </div>
            </section>

            <section id="admission-process" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">Admission Process 2027-28 — Step-by-Step</h2>
              <div className="space-y-5 mb-5">
                {[
                  { num: 1, title: 'Appear for NEET-MDS 2027', desc: 'Apply on the NBE portal and attempt NEET-MDS.' },
                  { num: 2, title: 'Register for TN PG Counselling', desc: 'Register on tnmedicalselection.net. Upload BDS marksheet, internship cert, NDC registration, NEET-MDS scorecard, ID and category proofs.' },
                  { num: 3, title: 'Choice Filling — JKKN Conservative Dentistry & Endodontics', desc: 'Add JKKN under MDS Conservative Dentistry & Endodontics in preference list, lock before deadline.' },
                  { num: 4, title: 'Allotment Rounds', desc: 'Round 1, Round 2, Mop-up, Stray Vacancy. Rank-cum-preference allotment.' },
                  { num: 5, title: 'Document Verification', desc: 'Report to JKKN with originals + first-year fee.' },
                  { num: 6, title: 'Admission Confirmation', desc: 'Verification + fee acknowledgement confirms PG admission.' },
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
                MDS Conservative Dentistry &amp; Endodontics is a <strong>3-year full-time
                program</strong> per NDC PG Regulations and the TNMGRMU syllabus.
              </p>
              <ul className="space-y-2.5 mb-5">
                {[
                  ['Year 1 — Pre-clinical & basic sciences:', 'pulp biology, dental materials, applied anatomy, cariology, biomaterials, pre-clinical endodontic exercises'],
                  ['Year 2 — Clinical practice & dissertation:', 'rotary endodontics, complex RCT cases, aesthetic restorations, library + clinical dissertation initiation'],
                  ['Year 3 — Advanced cases & exit exam:', 'microendodontics, surgical endodontics, regenerative endo, dissertation submission and MDS final exam'],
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
                      ['Paper I', 'Applied basic sciences: anatomy, oral histology, pulp biology, biomaterials, biostatistics, research methodology'],
                      ['Paper II', 'Conservative dentistry: cariology, restorative materials, aesthetic dentistry, posterior composites, dental trauma, bleaching'],
                      ['Paper III', 'Endodontics: pulpal & periradicular pathology, diagnosis, instrumentation, obturation, endodontic emergencies, surgical endodontics'],
                      ['Paper IV (Essay)', 'Recent advances: microendodontics, regenerative endodontics, CBCT in endo, GentleWave/laser, bioceramics, AI in endodontics'],
                      ['Practical & Clinical', 'Cavity preparation, restoration, root canal therapy, surgical endo, dissertation defence, viva'],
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
                MDS fees at JKKN are levied as per <strong>Government of Tamil Nadu norms</strong>
                with Government, Management and NRI Quotas. Current exact figures published at{' '}
                <a href="/fees-structure/" className="text-[#0b6d41] font-semibold underline underline-offset-[3px]">JKKN Fee Structure page</a>.
                PG students receive a <strong>Tamil Nadu government PG stipend</strong> and are
                eligible for SC/ST/OBC scholarships, central PG schemes and bank education loans.
              </p>
            </section>

            <section id="career" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">Career &amp; Salary After MDS Endodontics</h2>
              <p className="text-base text-[#46564d] leading-[1.7] mb-4">
                Endodontics has the highest case-throughput among dental specialisations. Every
                general dental practice and corporate chain refers complex root canals, retreatments
                and apicoectomy cases to endodontists — creating consistent, high-volume work.
              </p>
              <ul className="space-y-2.5 mb-5">
                {[
                  ['Endodontic Specialist Practice:', 'visiting endodontist at multiple clinics — high-volume root canals and re-treatments'],
                  ['Microendodontics Centre:', 'dental operating microscope-based specialty practice — premium fees (₹15k–40k per tooth)'],
                  ['Aesthetic Restorative Practice:', 'composite veneers, smile makeover restorative cases, in-office bleaching'],
                  ['Corporate Dental Chains:', 'Clove, Apollo White, FMS, Sabka Dentist — consultant endodontist roles'],
                  ['Dental College Faculty:', 'Senior Lecturer → Reader → Professor pathway'],
                  ['Public Sector:', 'TNPSC Dental Surgeon (Specialist), defence, ESI, Railways'],
                  ['Dental Industry:', 'rotary file companies (Dentsply, FKG, Coltene), bioceramic sealer companies, restorative materials brands'],
                  ['Overseas Practice:', 'after credential exams — Middle East, UK, Australia, USA pathway'],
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
                      ['Consultant Endodontist', '₹70,000 – ₹1.2L / month', '₹2L – ₹4L+ / month'],
                      ['Microendodontist (premium)', '₹90,000 – ₹1.5L / month', '₹3L – ₹5L+ / month'],
                      ['Own Endo Practice (urban)', 'Variable', '₹3L – ₹6L+ / month'],
                      ['Corporate Dental Chain', '₹60,000 – ₹1L / month', '₹1.5L – ₹3L'],
                      ['Dental College Faculty', '₹57,700 – ₹75,000 + DA/HRA', '₹1.5L – ₹2.5L'],
                      ['Dental Industry Consultant', '₹75,000 – ₹1.2L', '₹1.8L – ₹3.5L'],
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
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">Why Choose JKKN for MDS Conservative &amp; Endodontics</h2>
              <ul className="space-y-2.5 mb-6">
                {[
                  ['NDC-permitted 5 PG seats (2026-27):', 'in Conservative Dentistry & Endodontics, TNMGRMU affiliated'],
                  ['High RCT case volume:', '200+ dental chairs, 500+ daily patients — strong endodontic case pipeline'],
                  ['Modern equipment exposure:', 'rotary endodontics, CBCT, apex locators, ultrasonic units, microscope where available'],
                  ['Aesthetic dentistry training:', 'composite restorations, veneers, smile design integration with prosthodontics'],
                  ['Research support:', 'institutional ethics committee, dissertation mentorship'],
                  ['Strategic location:', 'NH-544 corridor — west Tamil Nadu catchment'],
                ].map(([k, v]) => (
                  <li key={k as string} className="flex items-start gap-3 text-[#46564d] text-[15px] sm:text-base leading-[1.6]">
                    <span className="w-2 h-2 rounded-full bg-[#0b6d41] mt-2 flex-shrink-0" />
                    <span><strong>{k}</strong> {v}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-[20px] bg-[#0b6d41] p-6 sm:p-8 mt-6">
                <h3 className="text-[22px] sm:text-2xl font-semibold leading-snug text-white mb-2">Enquire for MDS Endodontics 2027-28</h3>
                <p className="text-white text-base leading-[1.6] mb-6">5 NDC-permitted seats (2026-27). NEET-MDS through TN counselling.</p>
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
                  <p className="text-[#46564d] text-[15px] leading-[1.6]">PG admissions and academic-advisory team at JKKN Dental College &amp; Hospital, Komarapalayam — NDC-approved, TNMGRMU affiliated.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[#5f6b66] text-sm font-medium">Tags:</span>
                {['MDS', 'Endodontics', 'Conservative Dentistry', 'NEET-MDS', 'JKKN Dental'].map((tag) => (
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
                <h4 className="font-semibold text-[#032816] text-base leading-snug mb-1">MDS Endodontics 2027-28</h4>
                <p className="text-[#46564d] text-sm leading-snug mb-4">5 NDC-permitted PG seats at JKKN Dental College</p>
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
