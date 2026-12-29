import type { Metadata } from 'next';
import StructuredData from '@/components/StructuredData';
import { generateSpeakableWebPageSchema } from '@/lib/metadata';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ArrowRight } from 'lucide-react';
import EnquirySection from '@/components/lead/EnquirySection';
import collegeFacts from '@/data/collegeFacts';

export const metadata: Metadata = {
  title: 'About JKKN Dental College | Vision & Overview',
  description: 'Learn about JKKN Dental College & Hospital — NDC approved, NAAC A accredited, affiliated to TN Dr. MGR Medical University, Komarapalayam, Namakkal.',
  alternates: {
    canonical: '/about/',
  },
  openGraph: {
    title: 'About JKKN Dental College | Vision & Overview',
    description: 'Learn about JKKN Dental College & Hospital — NDC approved, NAAC A accredited, affiliated to TN Dr. MGR Medical University, Komarapalayam, Namakkal.',
    url: 'https://dental.jkkn.ac.in/about/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About JKKN Dental College | Vision & Overview',
    description: 'Learn about JKKN Dental College & Hospital — NDC approved, NAAC A accredited, affiliated to TN Dr. MGR Medical University, Komarapalayam, Namakkal.',
  },
};

// Schema #4d: BreadcrumbList – /about Page
const aboutBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://dental.jkkn.ac.in/" },
    { "@type": "ListItem", "position": 2, "name": "About Us", "item": "https://dental.jkkn.ac.in/about/" }
  ]
};

export default function AboutPage() {
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'About Us | JKKN Dental College & Hospital',
    description: 'Learn about JKKN Dental College & Hospital — founded 1987, affiliated to TN Dr. MGR Medical University, offering BDS and MDS programs in Komarapalayam, Namakkal.',
    url: 'https://dental.jkkn.ac.in/about/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <>
      <StructuredData data={aboutBreadcrumbSchema} />
      <StructuredData data={speakableSchema} />
      <Header />
      <main className="min-h-screen bg-[#f3f9f5]">
        {/* Until 2026-10-21 this page rendered nothing but schema - a blank screen from the main menu
            (marketing audit L7). Every figure below comes from data/collegeFacts.ts, which records
            the source of each one. */}
        <section className="bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
          <div className="max-w-7xl mx-auto">
            <p className="mb-3 text-[13px] font-bold uppercase leading-[1.4] tracking-[0.08em] text-[#0b6d41]">About Us</p>
            <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance">About JKKN Dental College &amp; Hospital</h1>
            <p className="hero-description text-[#46564d] mt-4 text-base sm:text-lg leading-relaxed max-w-3xl">
              JKKN Dental College &amp; Hospital was established in {collegeFacts.foundedYear} at Komarapalayam,
              Namakkal District, and is part of JKKN Institutions, founded in {collegeFacts.trustFoundedYear}. It is
              approved by the National Dental Commission (formerly the Dental Council of India), affiliated to The
              Tamil Nadu Dr. M.G.R. Medical University and accredited by NAAC with an &lsquo;{collegeFacts.naacGrade}&rsquo; Grade.
            </p>
          </div>
        </section>

        <article className="px-4 py-12 sm:px-6 sm:py-16 lg:py-[72px]">
          <div className="mx-auto max-w-7xl">
          <h2 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mb-5 sm:mb-6">JKKN Dental College at a glance</h2>
          <dl className="overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white [&>*+*]:border-t [&>*+*]:border-[#e3ece6]">
            {facts.map((f) => (
              <div key={f.label} className="px-4 py-3.5 sm:grid sm:grid-cols-[230px_minmax(0,1fr)] sm:gap-x-6 sm:px-6">
                <dt className="sm:pt-0.5 text-[13px] font-semibold uppercase tracking-[0.04em] text-[#5f6b66]">{f.label}</dt>
                <dd className="mt-1 sm:mt-0 text-base font-semibold leading-snug text-[#032816]">{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 max-w-[900px] text-sm leading-relaxed text-[#5f6b66]">
            Sources: National Dental Commission college record, the university&rsquo;s seat matrix 2025-26, NAAC list as on
            14-08-2025 and the AISHE directory, read 29-10-2026. Links on the{' '}
            <Link href="/about/approvals-and-affiliation/" className="underline text-[#0b6d41]">Approvals &amp; Official Data</Link> page.
          </p>

          <h2 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mt-12 mb-4 sm:mt-16 sm:mb-6">Explore</h2>
          <ul className="card-grid m-0 list-none p-0">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block h-full rounded-[14px] border border-[#d9e4dc] bg-white p-4 transition-colors hover:border-[#0b6d41] sm:p-5"
                >
                  <span className="flex items-start justify-between gap-3 text-[17px] font-semibold leading-snug text-[#0b6d41]">{l.label}<ArrowRight className="mt-1 h-4 w-4 flex-shrink-0 text-[#0b6d41]" aria-hidden="true" /></span>
                  <span className="mt-1.5 block text-[15px] leading-[1.55] text-[#46564d]">{l.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        </article>

        <EnquirySection clean sourcePage="about" />
      </main>
      <Footer />
    </>
  );
}

const facts = [
  { label: 'Established', value: `${collegeFacts.foundedYear}, Komarapalayam, Namakkal District (NH-544)` },
  { label: 'Approval', value: 'National Dental Commission (formerly Dental Council of India)' },
  { label: 'University', value: collegeFacts.affiliatedUniversity },
  { label: 'Accreditation', value: `NAAC '${collegeFacts.naacGrade}' Grade, CGPA ${collegeFacts.naacScore}, first cycle (declared 27 February 2025), valid up to 26 February 2030` },
  { label: 'Name on the NDC record', value: 'JKK Nattraja Dental College & Hospital' },
  { label: 'University code', value: '022 (The Tamil Nadu Dr. M.G.R. Medical University)' },
  { label: 'AISHE code', value: 'C-45823' },
  { label: 'Seats', value: `${collegeFacts.bdsSeatCount} BDS · ${collegeFacts.mdsSeatCount} MDS in ${collegeFacts.mdsSpecialisations} specialities` },
  { label: 'Hospital', value: `${collegeFacts.dentalChairs}+ dental chairs, ${collegeFacts.hospitalBeds}+ beds, about ${collegeFacts.dailyPatients} patients a day (confirmed by the college office, 2026)` },
  { label: 'BDS outcome 2024-25', value: `${collegeFacts.placementBds.placed} placed and ${collegeFacts.placementBds.higherStudies} in higher studies of ${collegeFacts.placementBds.graduated} (NIRF 2026 filing)` },
  { label: 'MDS outcome 2024-25', value: `${collegeFacts.placementMds.placed} of ${collegeFacts.placementMds.graduated} placed (NIRF 2026 filing)` },
];

const links = [
  { href: '/about/vision-and-mission/', label: 'Vision & Mission', desc: 'What the college stands for.' },
  { href: '/our-management/', label: 'Our Management', desc: 'Messages from the management.' },
  { href: '/principals-message/', label: "Principal's Message", desc: 'From the Principal of the college.' },
  { href: '/our-trust/', label: 'Our Trust', desc: 'J.K.K. Nattraja Educational Institutions.' },
  { href: '/governing-body/', label: 'Governing Body', desc: 'Members of the governing body.' },
  { href: '/about/approvals-and-affiliation/', label: 'Approvals & Official Data', desc: 'NDC seats, university, NAAC, AISHE and NIRF, each with its official source.' },
  { href: '/about/approvals-and-affiliation/dci-bds/', label: 'BDS Permission Letter', desc: 'National Dental Commission (formerly DCI) letter, PDF.' },
  { href: '/about/approvals-and-affiliation/dci-mds/', label: 'MDS Permission Letter', desc: 'National Dental Commission (formerly DCI) letter, PDF.' },
  { href: '/about/approvals-and-affiliation/affiliation-bds/', label: 'University Affiliation', desc: 'The Tamil Nadu Dr. M.G.R. Medical University letters, PDF.' },
  { href: '/accreditation/naac/', label: 'NAAC Accreditation', desc: "Grade 'A', CGPA 3.01, and the NAAC documents." },
  { href: '/accreditation/nirf/nirf-2026/dental/', label: 'NIRF 2026', desc: 'The data the college filed with NIRF.' },
  { href: '/about/annual-report/', label: 'Annual Report', desc: 'Yearly report of the college.' },
  { href: '/about/our-institutions/', label: 'Our Institutions', desc: 'The other JKKN colleges and schools.' },
];
