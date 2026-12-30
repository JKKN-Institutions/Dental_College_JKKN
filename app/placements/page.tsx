import Link from 'next/link';
import { GraduationCap, Briefcase, Hospital, Globe, Microscope, Users, Phone, Mail, MapPin, Building2, Landmark } from 'lucide-react';
import { ScrollToTop } from '@/components/ScrollToTop';
import { collegeFacts } from '@/data/collegeFacts';
import { faqs } from './faqs';
import EnquirySection from '@/components/lead/EnquirySection';

export default function PlacementsPage() {

  const heroStats = [
    { value: `${collegeFacts.placementOutcomeRate}%`, label: 'PLACED OR IN HIGHER STUDIES 2024-25' },
    { value: `${collegeFacts.alumniCount.toLocaleString()}+`, label: 'ALUMNI' },
    { value: `${collegeFacts.partnerships}+`, label: 'PARTNERS' },
    { value: '38+', label: 'BATCHES' },
  ];

  const highlightStats = [
    { value: `${collegeFacts.placementOutcomeRate}%`, label: 'PLACED OR IN HIGHER STUDIES 2024-25', desc: `${collegeFacts.placementBds.placed} placed and ${collegeFacts.placementBds.higherStudies} in higher studies out of ${collegeFacts.placementBds.graduated} BDS graduates - NIRF 2026 filing` },
    { value: `${collegeFacts.alumniCount.toLocaleString()}+`, label: 'BDS ALUMNI', desc: 'BDS graduates since 1987, from the college alumni table' },
    { value: `${collegeFacts.partnerships}+`, label: 'RECRUITING PARTNERS', desc: 'Corporate chains, hospitals, and government institutions' },
    { value: 'Rs 6.0L', label: 'MDS MEDIAN SALARY', desc: '7 of 7 MDS graduates placed in each of the last three years - NIRF 2026 filing' },
  ];

  const processSteps = [
    { step: 1, title: 'Registration & Profile Building', desc: 'Learners register with the CDC and build professional profiles including academic records, clinical experience, and career preferences.' },
    { step: 2, title: 'Resume Workshop & Skill Development', desc: 'CDC conducts resume writing workshops, soft skills training, and professional development sessions to prepare learners for the job market.' },
    { step: 3, title: 'Company Connect & Campus Drives', desc: 'CDC organises campus recruitment drives, industry interactions, and connects learners with 25+ recruiting partners including corporate dental chains and hospitals.' },
    { step: 4, title: 'Interview Preparation & Mock Sessions', desc: 'Dedicated interview preparation with mock interviews, group discussions, and clinical case presentations to build confidence and readiness.' },
    { step: 5, title: 'Offer Facilitation & Joining Support', desc: 'CDC facilitates offer letters, salary negotiations, and provides joining support including relocation guidance for outstation jobs.' },
  ];

  // Employer names (Apollo, Clove, NHS UK, Cleveland Clinic ...) were listed here with no offer letter,
  // alumni record or consent behind them, and were removed on 2026-10-21. Add a name back only with one.
  const graduateDestinations = [
    { icon: Landmark, name: 'Government dental posts', sector: 'PHCs, district hospitals and other government services' },
    { icon: Building2, name: 'Corporate dental chains', sector: 'Multi-clinic dental groups' },
    { icon: Hospital, name: 'Hospital dentistry', sector: 'Dental departments of multi-specialty hospitals' },
    { icon: Briefcase, name: 'Private practice', sector: 'Own clinic or an established practice' },
    { icon: GraduationCap, name: 'Higher studies', sector: 'MDS and other postgraduate courses' },
  ];

  const trendData = [
    { batch: '2022-23', rate: '53.4%', higherStudies: '38 of 88 in higher studies' },
    { batch: '2023-24', rate: '63.9%', higherStudies: '40 of 97 in higher studies' },
    { batch: '2024-25', rate: '93.9%', higherStudies: '18 of 99 in higher studies' },
  ];

  const careerPathways = [
    { icon: <Briefcase className="w-7 h-7 text-[#0b6d41]" />, title: 'Private Practice', desc: 'Start your own dental clinic or join an established practice. JKKN alumni run successful clinics across Tamil Nadu and beyond.' },
    { icon: <Hospital className="w-7 h-7 text-[#0b6d41]" />, title: 'Hospital Dentistry', desc: 'Work in multi-specialty hospitals, corporate dental chains, or government hospitals as a dental surgeon or specialist.' },
    { icon: <GraduationCap className="w-7 h-7 text-[#0b6d41]" />, title: 'Higher Studies (MDS)', desc: 'Pursue MDS in 5 specialisations at JKKN or other top institutions. Strong NEET MDS coaching support provided.' },
    { icon: <Globe className="w-7 h-7 text-[#0b6d41]" />, title: 'International Opportunities', desc: 'Practise abroad after clearing that country\'s dental licensing exam (for example the UK, UAE or Saudi Arabia). The CDC guides you on the exams.' },
    { icon: <Microscope className="w-7 h-7 text-[#0b6d41]" />, title: 'Research & Academia', desc: 'Join dental research institutions or teaching colleges. Faculty papers are listed on the Research Publications page.' },
    { icon: <Users className="w-7 h-7 text-[#0b6d41]" />, title: 'Public Health Dentistry', desc: 'Serve communities through government PHCs, public health programmes, and dental outreach initiatives across India.' },
  ];

  // Alumni testimonials are published only when the CDC holds a consented, verified quote
  // on record. Three unverified placeholder testimonials were removed on 2026-09-12.
  const testimonials: { quote: string; name: string; role: string }[] = [];


  return (
    <main className="overflow-x-hidden w-full">

      {/* -- Breadcrumb -- */}
      <nav aria-label="Breadcrumb" className="border-b border-[#d9e4dc] bg-white px-4 sm:px-6">
        <div className="mx-auto max-w-7xl py-3">
          <ol className="flex items-center gap-2 text-sm text-[#46564d]">
            <li><Link href="/" className="hover:text-[#0b6d41] transition-colors">Home</Link></li>
            <li className="text-[#46564d]">/</li>
            <li className="text-[#032816] font-medium">Placements</li>
          </ol>
        </div>
      </nav>

      {/* -- Top Announcement Bar -- */}
      <div className="bg-[#e4f3ea] px-4 py-2 text-[#032816] sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-sm font-medium">
            <span className="w-2 h-2 bg-[#0b6d41] rounded-full inline-block" />
            BDS &amp; MDS Admission Enquiry
          </span>
          <a href="tel:+919345855001" className="inline-flex min-h-[44px] items-center rounded-[10px] bg-[#0b6d41] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#085032]">
            Call Us
          </a>
        </div>
      </div>

      {/* -- Hero Section -- */}
      <section className="bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-x-14 lg:[&>*]:col-start-1">
        <div className="mb-5 inline-flex items-center gap-2 justify-self-start rounded-[14px] bg-[#e4f3ea] px-4 py-2 text-sm font-medium leading-snug text-[#032816] sm:rounded-full">
          <GraduationCap className="h-4 w-4 flex-shrink-0 text-[#0b6d41]" /> NDC (formerly DCI) Approved | {collegeFacts.placementOutcomeRate}% placed or in higher studies, {collegeFacts.placementBds.batch}
        </div>
        <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance max-w-4xl mb-4">
          BDS &amp; MDS Placements at <span className="text-[#0b6d41]">JKKN Dental College</span>
        </h1>
        <p className="hero-description mb-8 max-w-2xl text-base leading-[1.65] text-[#46564d] sm:text-lg">
          With {collegeFacts.placementBds.placed} of {collegeFacts.placementBds.graduated} BDS graduates placed and {collegeFacts.placementBds.higherStudies} in higher studies in {collegeFacts.placementBds.batch}, and all {collegeFacts.placementMds.graduated}{' '}MDS graduates placed,
          as filed in JKKN&apos;s NIRF 2026 submission. The Career Development Centre helps every graduate with jobs and higher-study seats.
        </p>
        <ul className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:mb-0 lg:!col-start-2 lg:grid-cols-2 lg:self-center lg:rounded-[20px] lg:border lg:border-[#d9e4dc] lg:bg-[#f3f9f5] lg:p-6 lg:[grid-row:1/span_8] list-none">
          {heroStats.map((stat) => (
            <li key={stat.label} className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-4 lg:bg-white lg:p-6">
              <div className="text-2xl font-semibold leading-[1.1] tracking-[-0.018em] text-[#0b6d41] sm:text-3xl lg:text-[36px]">{stat.value}</div>
              <div className="mt-2 text-xs font-semibold leading-[1.45] tracking-[0.04em] text-[#46564d]">{stat.label}</div>
            </li>
          ))}
        </ul>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=placements" target="_blank" rel="nofollow noopener noreferrer" className="bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center font-bold">
            Enquire About Placements
          </a>
          <a href="tel:+919345855001" className="rounded-[10px] border-[1.5px] border-[#0b6d41] px-6 py-3.5 text-center text-base font-bold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white sm:px-8">
            Call Placement Cell
          </a>
        </div>
        </div>
      </section>

      {/* -- Trust Bar -- */}
      <div className="border-y border-[#d9e4dc] bg-white px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 bg-[#f3f9f5] border border-[#d9e4dc] text-[#0b6d41] text-sm font-semibold px-3 py-1.5 rounded-full">{'\u2713'} NDC</span>
            <span className="flex items-center gap-1.5 bg-[#f3f9f5] border border-[#d9e4dc] text-[#0b6d41] text-sm font-semibold px-3 py-1.5 rounded-full">{'\u2713'} NAAC</span>
          </div>
          <span className="hidden text-[#46564d] sm:block">|</span>
          <p className="text-[15px] leading-snug text-[#46564d]">Affiliated to The Tamil Nadu Dr. M.G.R. Medical University, Chennai</p>
        </div>
      </div>

      {/* -- Placement Highlights -- */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Placement Highlights
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Career Development Centre — connecting graduates with India&apos;s top dental employers</p>
          
          <div className="mb-8 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {highlightStats.map((stat) => (
              <div key={stat.label} className="rounded-[14px] border border-[#d9e4dc] bg-white p-5 sm:p-6">
                <div className="text-[28px] font-semibold leading-[1.1] tracking-[-0.018em] text-[#0b6d41] sm:text-[34px]">{stat.value}</div>
                <div className="mt-2 text-xs font-semibold leading-[1.45] tracking-[0.04em] text-[#46564d]">{stat.label}</div>
                <p className="mt-2 text-[15px] leading-[1.55] text-[#46564d]">{stat.desc}</p>
              </div>
            ))}
          </div>
          <p className="max-w-[860px] text-base leading-[1.65] text-[#46564d]">
            The Career Development Centre (CDC) at JKKN Dental College provides end-to-end placement support — from resume building and interview coaching
            to campus drives and joining support.
          </p>
        </div>
      </section>

      {/* -- Placement Process Timeline -- */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            How the Placement Process Works
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">A structured 5-step process by the Career Development Centre</p>
          
          <div className="grid gap-3 text-left sm:grid-cols-2 sm:gap-5 lg:grid-cols-5 sm:max-lg:[&>*:last-child]:col-span-2">
            {processSteps.map((step) => (
              <div key={step.step} className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5">
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#0b6d41] text-base font-bold text-white">
                  {step.step}
                </div>
                <h3 className="mb-1.5 text-lg font-semibold leading-snug text-[#032816]">{step.title}</h3>
                <p className="text-[15px] leading-[1.6] text-[#46564d]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -- Where graduates go (was "Top Recruiters"; see the note at graduateDestinations) -- */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Where Our Graduates Go
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Employer names will be shown here once each one is backed by an offer letter or an alumni record</p>
          
          <ul className="card-grid m-0 list-none p-0">
            {graduateDestinations.map((d) => (
              <li key={d.name} className="flex items-center gap-4 rounded-[14px] border border-[#d9e4dc] bg-white p-4 text-left sm:p-5">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                  <d.icon className="h-6 w-6 text-[#0b6d41]" />
                </div>
                <div>
                  <p className="text-lg font-semibold leading-snug text-[#032816]">{d.name}</p>
                  <p className="mt-0.5 text-[15px] leading-[1.5] text-[#46564d]">{d.sector}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* -- Year-Wise Placement Trends -- */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Year-Wise Placement Trends
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Consistent growth in placements across batches</p>
          
          <div className="overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white">
            <table className="w-full border-separate border-spacing-0 text-left text-[15px] leading-[1.5] [&>tbody>tr:not(:last-child)>*]:border-b [&>tbody>tr>*]:border-[#e3ece6]">
              <thead>
                <tr>
                  <th scope="col" className="bg-[#e4f3ea] px-3 py-3 align-bottom text-sm font-semibold text-[#032816] sm:px-5">Batch Year</th>
                  <th scope="col" className="bg-[#e4f3ea] px-3 py-3 align-bottom text-sm font-semibold text-[#032816] sm:px-5">Placed or in Higher Studies (NIRF)</th>
                  <th scope="col" className="bg-[#e4f3ea] px-3 py-3 align-bottom text-sm font-semibold text-[#032816] sm:px-5">Higher Studies</th>
                </tr>
              </thead>
              <tbody>
                {trendData.map((row) => (
                  <tr key={row.batch}>
                    <td className="whitespace-nowrap px-3 py-3 align-top sm:px-5 font-semibold text-[#032816]">{row.batch}</td>
                    <td className="px-3 py-3 align-top sm:px-5 font-semibold text-[#0b6d41]">{row.rate}</td>
                    <td className="px-3 py-3 align-top sm:px-5 text-[#46564d]">{row.higherStudies}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* -- Career Pathways -- */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Career Pathways for Dental Graduates
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            A BDS or MDS degree from JKKN opens doors to diverse career opportunities. The CDC provides guidance for every pathway.
          </p>
          
          <ul className="card-grid m-0 list-none p-0">
            {careerPathways.map((item) => (
              <li key={item.title} className="rounded-[14px] border border-[#d9e4dc] bg-white p-5 sm:p-6">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea] mb-4 [&>svg]:h-6 [&>svg]:w-6">{item.icon}</div>
                <h3 className="mb-1.5 text-lg font-semibold leading-snug text-[#032816]">{item.title}</h3>
                <p className="text-[15px] leading-[1.6] text-[#46564d]">{item.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* -- Student Testimonials -- */}
      {testimonials.length > 0 && (
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            What Our Placed Alumni Say
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Hear from graduates who built their careers through JKKN</p>
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="p-6 text-left bg-white rounded-[14px] border border-[#d9e4dc]">
                <div className="text-5xl text-[#0b6d41] font-serif leading-none mb-3 select-none">&ldquo;</div>
                <p className="text-[#46564d] text-sm leading-relaxed italic mb-6">{t.quote}</p>
                <div>
                  <p className="font-bold text-[#032816] text-sm">{t.name}</p>
                  <p className="text-[#46564d] text-xs mt-0.5">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* -- FAQ Section -- */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Frequently Asked Questions — Placements
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Your placement queries answered</p>
          
          <div className="grid gap-3 text-left lg:grid-cols-2 lg:items-start lg:gap-x-6 lg:[&>*:last-child:nth-child(odd)]:col-span-2">
            {faqs.map((faq, i) => (
              <details key={i} className="group overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white">
                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-200 hover:bg-[#f3f9f5] sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
                  <span className="text-base font-semibold leading-snug text-[#032816]">{faq.q}</span>
                  <svg className="h-5 w-5 flex-shrink-0 text-[#0b6d41] transition-transform duration-300 group-open:rotate-180 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </summary>
                <div className="faq-answer border-t border-[#d9e4dc] px-5 pb-5 pt-3 text-[15px] leading-[1.65] text-[#46564d] sm:px-6 sm:pb-6 sm:text-base">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* -- CTA Section -- */}
      <section className="bg-[#e4f3ea] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Ready to Start Your Dental Career?
          </h2>
          <p className="mb-8 max-w-[680px] text-base leading-[1.65] text-[#46564d] lg:text-lg">
            Connect with the Career Development Centre to learn about placement opportunities, campus drives, and career guidance.
          </p>
          <div className="mb-8 grid gap-3 sm:grid-cols-3 sm:gap-5">
            <a href="tel:+919345855001" className="rounded-[14px] border border-[#d9e4dc] bg-white p-5 text-[#032816] transition-colors hover:border-[#0b6d41]">
              <Phone className="mb-3 h-6 w-6 text-[#0b6d41]" />
              <p className="text-lg font-semibold leading-snug text-[#032816]">Call Us</p>
              <p className="mt-0.5 break-words text-[15px] text-[#46564d]">{collegeFacts.phone}</p>
            </a>
            <a href={`mailto:${collegeFacts.email}`} className="rounded-[14px] border border-[#d9e4dc] bg-white p-5 text-[#032816] transition-colors hover:border-[#0b6d41]">
              <Mail className="mb-3 h-6 w-6 text-[#0b6d41]" />
              <p className="text-lg font-semibold leading-snug text-[#032816]">Email Us</p>
              <p className="mt-0.5 break-words text-[15px] text-[#46564d]">{collegeFacts.email}</p>
            </a>
            <a href="https://maps.google.com/?q=JKKN+Dental+College+Komarapalayam" target="_blank" rel="nofollow noopener noreferrer" className="rounded-[14px] border border-[#d9e4dc] bg-white p-5 text-[#032816] transition-colors hover:border-[#0b6d41]">
              <MapPin className="mb-3 h-6 w-6 text-[#0b6d41]" />
              <p className="text-lg font-semibold leading-snug text-[#032816]">Visit Campus</p>
              <p className="mt-0.5 break-words text-[15px] text-[#46564d]">Komarapalayam, Namakkal</p>
            </a>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=placements" target="_blank" rel="nofollow noopener noreferrer" className="bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center font-bold">
              Enquire for {collegeFacts.currentAdmissionYear}
            </a>
            <Link href="/committee/placement-cell-cdc/" className="font-bold px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center border-[1.5px] border-[#0b6d41] text-[#0b6d41] hover:bg-[#0b6d41] hover:text-white">
              Visit Placement Cell Page
            </Link>
          </div>
        </div>
      </section>

      {/* Enquiry form (marketing audit L3, 2026-10-21). */}
      <EnquirySection clean sourcePage="placements" />

      <ScrollToTop />

    </main>
  );
}
