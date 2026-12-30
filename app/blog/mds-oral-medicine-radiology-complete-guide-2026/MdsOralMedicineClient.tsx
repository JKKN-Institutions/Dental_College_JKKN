'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ScrollToTop } from '@/components/ScrollToTop';
import BlogEnquiryBox from '@/components/lead/BlogEnquiryBox';
import { Clock, ScanLine, ChevronDown, Mail, TrendingUp, AlignLeft } from 'lucide-react';

const tocItems = [
  { id: 'what-is-omr', label: 'What is MDS Oral Medicine & Radiology?' },
  { id: 'eligibility', label: 'Eligibility & NEET-MDS Cutoff' },
  { id: 'admission-process', label: 'Admission Process 2027-28' },
  { id: 'duration-structure', label: 'Duration & Course Structure' },
  { id: 'syllabus', label: 'Syllabus — Core Topics' },
  { id: 'fees', label: 'Fee Structure & Stipend' },
  { id: 'career', label: 'Career & Salary Scope' },
  { id: 'why-jkkn', label: 'Why JKKN for Oral Medicine' },
  { id: 'faq', label: 'Frequently Asked Questions' },
];

const popularPosts = [
  { category: 'MDS', title: 'MDS Conservative & Endodontics 2027: Complete Guide', date: 'May 16, 2026' },
  { category: 'MDS', title: 'MDS Periodontics 2027: Eligibility, Fees & Career', date: 'May 16, 2026' },
  { category: 'Career', title: 'Oral Cancer Screening Career Outlook in India', date: 'Apr 14, 2026' },
];

const FIXED_TOP = 104;
interface FAQ { question: string; answer: string; }

export default function MdsOralMedicineClient({ faqs }: { faqs: FAQ[] }) {
  const [activeSection, setActiveSection] = useState('what-is-omr');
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
          MDS Oral Medicine &amp; Radiology 2027: Complete Course Guide
        </h1>
        <p className="hero-description text-base sm:text-lg text-[#46564d] leading-[1.65] mb-6 max-w-[680px]">
          A complete guide to MDS Oral Medicine &amp; Radiology — the diagnostic specialty of
          dentistry. Eligibility, NEET-MDS cutoff, 3-year syllabus, fees, career scope (CBCT,
          oral cancer screening, oral physician roles) and JKKN-specific advantages.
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
            src="/images/lab-3.webp"
            alt="Dental students learning at the chair in the JKKN dental hospital"
            fill
            sizes="(max-width: 1023px) 100vw, 500px"
            className="object-cover"
          />
        </div>
        <figcaption className="flex items-center gap-3 px-4 py-3.5 sm:px-5">
          <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
            <ScanLine className="h-6 w-6 text-[#0b6d41]" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div>
            <p className="text-base font-semibold leading-snug text-[#032816]">MDS Oral Medicine &amp; Radiology</p>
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
                <strong>MDS Oral Medicine &amp; Radiology</strong> is a 3-year PG dental
                specialisation focused on diagnosis and non-surgical management of oral diseases
                plus dental and maxillofacial imaging (CBCT, OPG, IOPA). Eligibility: BDS +
                completed internship + valid <strong>NEET-MDS</strong> score. JKKN Dental College
                offers <strong>3 seats permitted by the National Dental Commission (NDC)</strong> per year (2026-27). Career drivers:
                rising oral cancer burden, mandatory CBCT for implant planning, AI-assisted oral
                lesion screening, and growing demand for oral physicians at multi-specialty
                centres.
              </p>
            </div>

            <section id="what-is-omr" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">What is MDS Oral Medicine &amp; Radiology?</h2>
              <p className="text-base text-[#46564d] leading-[1.7] mb-4">
                <strong>Oral Medicine</strong> is the dental specialisation that diagnoses and
                medically manages diseases affecting the oral and maxillofacial region — covering
                oral cancers and pre-cancerous lesions, mucosal disorders, salivary gland
                disorders, TMJ disorders, orofacial pain syndromes, and oral manifestations of
                systemic diseases. <strong>Oral Radiology</strong> covers all dental and
                maxillofacial imaging — intra-oral radiography (IOPA, bitewing, occlusal),
                extra-oral imaging (OPG, lateral ceph), and advanced imaging (CBCT, ultrasound,
                CT, MRI interpretation in dental context).
              </p>
              <p className="text-base text-[#46564d] leading-[1.7] mb-4">
                Oral physicians are often called the <strong>&ldquo;diagnosticians of
                dentistry&rdquo;</strong> — they are the first specialty consulted for unclear
                lesions, jaw pain, oral mucosal complaints, and complex diagnostic cases. They
                also interpret CBCT scans for the entire dental team — for implant planning,
                impacted teeth, TMJ analysis and oral pathology.
              </p>
              <p className="text-base text-[#46564d] leading-[1.7]">
                With India having one of the highest <strong>oral cancer burdens globally</strong>{' '}
                (driven by tobacco, areca nut, bidi use), oral medicine specialists play a critical
                role in early detection and screening. The growing adoption of CBCT in routine
                dental practice further expands the radiology scope of this specialisation.
              </p>
            </section>

            {/* Lead option 2 (2026-11-05): enquiry box after the first answer section. */}
            <BlogEnquiryBox sourcePage="blog-mds-omr-guide" variant="mds" programmeKey="mds-oral-medicine" />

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
                  <strong className="text-[#032816]">Note:</strong> Oral Medicine &amp; Radiology
                  is comparatively accessible vs Ortho/Endo/Prostho. Government Quota closing
                  ranks at private TN dental colleges typically extend further into the NEET-MDS
                  AIR list. Check <em>tnmedicalselection.net</em> for current-year cutoffs.
                </p>
              </div>
            </section>

            <section id="admission-process" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">Admission Process 2027-28 — Step-by-Step</h2>
              <div className="space-y-5 mb-5">
                {[
                  { num: 1, title: 'Appear for NEET-MDS 2027', desc: 'Apply on the NBE portal and attempt NEET-MDS.' },
                  { num: 2, title: 'Register for TN PG Counselling', desc: 'Register on tnmedicalselection.net. Upload BDS marksheet, internship cert, NDC registration, NEET-MDS scorecard, ID and category proofs.' },
                  { num: 3, title: 'Choice Filling — JKKN Oral Medicine & Radiology', desc: 'Add JKKN Dental College under MDS Oral Medicine & Radiology in preference list, lock before deadline.' },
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
                MDS Oral Medicine &amp; Radiology is a <strong>3-year full-time program</strong>
                per NDC PG Regulations and the TNMGRMU syllabus.
              </p>
              <ul className="space-y-2.5 mb-5">
                {[
                  ['Year 1 — Pre-clinical & basic sciences:', 'applied anatomy, oral physiology, oral pathology, radiation physics & biology, general medicine recall, image interpretation basics'],
                  ['Year 2 — Clinical practice & dissertation:', 'oral mucosal lesion diagnosis, TMJ/orofacial pain clinic, radiology rotations (IOPA, OPG, CBCT), library + clinical dissertation start'],
                  ['Year 3 — Advanced cases & exit exam:', 'oral cancer screening, salivary gland disorders, advanced imaging (CBCT, MRI/CT correlation), dissertation submission, MDS final exam'],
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
                      ['Paper I', 'Applied basic sciences: anatomy, oral physiology, oral pathology, microbiology, immunology, radiation physics & biology, biostatistics'],
                      ['Paper II', 'Oral Medicine: oral cancers and premalignant lesions, mucosal disorders, salivary gland disorders, TMJ disorders, orofacial pain, oral manifestations of systemic diseases'],
                      ['Paper III', 'Oral Radiology: intra-oral techniques, extra-oral techniques (OPG, ceph), CBCT, ultrasound, CT/MRI in dentistry, contrast radiography, sialography'],
                      ['Paper IV (Essay)', 'Recent advances: digital radiography, CBCT-guided implant planning, AI in oral cancer detection, teleradiology, photodynamic diagnosis, oral medicine therapeutics'],
                      ['Practical & Clinical', 'Case history taking, oral mucosal exam, radiographic interpretation, CBCT analysis, clinical case presentation, dissertation defence, viva'],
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
                MDS Oral Medicine &amp; Radiology fees at JKKN are levied as per{' '}
                <strong>Government of Tamil Nadu norms</strong>, across Government, Management and
                NRI Quotas. Among MDS specialisations, Oral Medicine fees are typically{' '}
                <strong>relatively more accessible</strong> due to lower competition. Current
                figures published at{' '}
                <a href="/fees-structure/" className="text-[#0b6d41] font-semibold underline underline-offset-[3px]">JKKN Fee Structure page</a>.
                PG students receive a <strong>Tamil Nadu government PG stipend</strong> and are
                eligible for SC/ST/OBC scholarships, central PG schemes and bank education loans.
              </p>
            </section>

            <section id="career" className="mb-10 sm:mb-14 scroll-mt-24">
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">Career &amp; Salary After MDS Oral Medicine</h2>
              <p className="text-base text-[#46564d] leading-[1.7] mb-4">
                Oral Medicine is a uniquely positioned specialisation — strong in academic and
                public health roles, increasingly relevant in CBCT-driven private practice, and
                central to oral cancer screening initiatives. Career options:
              </p>
              <ul className="space-y-2.5 mb-5">
                {[
                  ['Oral Physician (Hospital Consultant):', 'multi-specialty dental hospitals, oral medicine OPD, oral cancer screening clinics'],
                  ['CBCT / Dental Imaging Centre:', 'specialty radiology service for implant planning, complex cases — premium imaging fees'],
                  ['Oral Cancer Screening Programs:', 'NGO, government and corporate-CSR oral cancer detection programs'],
                  ['Head & Neck Oncology Team Member:', 'tumor board participation, post-radiation oral care, cancer rehabilitation collaboration'],
                  ['Dental College Faculty:', 'Senior Lecturer → Reader → Professor; teaching is a strong career path for OMR'],
                  ['Public Sector:', 'TNPSC Dental Surgeon (Specialist), defence, ESI, Railways'],
                  ['Teleradiology / Remote CBCT Reporting:', 'remote CBCT reading services for multiple clinics — growing income stream'],
                  ['Forensic Odontology:', 'medico-legal dental identification, age estimation, bite mark analysis'],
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
                      ['Oral Physician (Hospital)', '₹55,000 – ₹90,000 / month', '₹1.2L – ₹2.5L / month'],
                      ['CBCT Imaging Centre', '₹70,000 – ₹1L / month', '₹1.5L – ₹4L+ / month'],
                      ['Oral Cancer Screening Lead', '₹60,000 – ₹90,000', '₹1.3L – ₹2.5L'],
                      ['Dental College Faculty (Sr. Lecturer)', '₹57,700 – ₹75,000 + DA/HRA', '₹1.5L – ₹2.5L'],
                      ['Teleradiology Consultant', '₹50,000 – ₹85,000', '₹1.2L – ₹2.5L'],
                      ['Government Dental Surgeon (Specialist)', '₹85,000 – ₹1.1L', '₹1.5L – ₹2L+'],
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
              <h2 className="text-[clamp(23px,6.4vw,26px)] sm:text-[32px] font-semibold text-[#032816] leading-[1.2] tracking-[-0.018em] text-balance mb-4">Why Choose JKKN for MDS Oral Medicine &amp; Radiology</h2>
              <ul className="space-y-2.5 mb-6">
                {[
                  ['NDC-permitted 3 PG seats (2026-27):', 'in Oral Medicine and Radiology, TNMGRMU affiliated'],
                  ['Strong outpatient case mix:', '200+ dental chairs, 500+ daily patients — wide diagnostic case exposure including suspected pre-cancerous lesions'],
                  ['Imaging exposure:', 'CBCT, OPG, IOPA, ultrasound imaging in coordination with hospital radiology'],
                  ['Oral cancer screening:', 'outreach screening camps across Namakkal, Erode, Salem and Tiruppur — high case-detection volume'],
                  ['Multi-specialty integration:', 'collaboration with Periodontics, Prosthodontics and Oral Surgery on diagnostic + implant planning cases'],
                  ['Research support:', 'institutional ethics committee, dissertation mentorship, publication support'],
                ].map(([k, v]) => (
                  <li key={k as string} className="flex items-start gap-3 text-[#46564d] text-[15px] sm:text-base leading-[1.6]">
                    <span className="w-2 h-2 rounded-full bg-[#0b6d41] mt-2 flex-shrink-0" />
                    <span><strong>{k}</strong> {v}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-[20px] bg-[#0b6d41] p-6 sm:p-8 mt-6">
                <h3 className="text-[22px] sm:text-2xl font-semibold leading-snug text-white mb-2">Enquire for MDS Oral Medicine &amp; Radiology 2027-28</h3>
                <p className="text-white text-base leading-[1.6] mb-6">3 NDC-permitted seats (2026-27). NEET-MDS through TN counselling.</p>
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
                {['MDS', 'Oral Medicine', 'Oral Radiology', 'CBCT', 'JKKN Dental'].map((tag) => (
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
                <h4 className="font-semibold text-[#032816] text-base leading-snug mb-1">MDS Oral Medicine 2027-28</h4>
                <p className="text-[#46564d] text-sm leading-snug mb-4">3 NDC-permitted PG seats at JKKN Dental College</p>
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
