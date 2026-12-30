'use client';

import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import Breadcrumb from '@/components/Breadcrumb';
import TnMdsSeatMatrixTable from '@/components/mds/TnMdsSeatMatrixTable';
import DentalEnquiryForm from '@/components/lead/DentalEnquiryForm';
import BlogEnquiryBox from '@/components/lead/BlogEnquiryBox';
import KeepTogether from '@/components/KeepTogether';
import ListEnquiryLine from '@/components/lead/ListEnquiryLine';
import { generateFAQSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { TN_MDS_SOURCE, TN_MDS_TOTALS } from '@/data/tnMdsSeatMatrix';

/**
 * Shared shell for the three MDS cluster pages - seats, colleges, specialities.
 *
 * The cluster exists because one page was trying to answer four different questions and
 * therefore ranked mid-page-one for all of them and first for none. Each child page answers
 * exactly one question, and the hub keeps the fees question it already ranks for.
 *
 * The answer capsule at the top is deliberately 40-55 words and self-contained: that is the
 * shape an answer engine can lift whole, and it is the first thing on the page for a parent
 * reading on a phone.
 */

export interface MdsFaq {
  question: string;
  answer: string;
}

export interface MdsClusterPageProps {
  slug: string;
  h1: string;
  kicker: string;
  /** 40-55 words, self-contained, no pronouns pointing outside itself. */
  answer: string;
  intro: string;
  faqs: MdsFaq[];
  showSpecialities?: boolean;
  /** One line + enquiry button under the answer (seats and colleges pages, 2026-12-28). */
  topEnquiry?: boolean;
  children?: React.ReactNode;
}

const SIBLINGS = [
  {
    href: '/academics/details-of-academic-programs/mds/',
    label: 'MDS fees in Tamil Nadu',
    blurb: 'Government quota, management quota and the total three-year cost.',
    slug: '',
  },
  {
    href: '/academics/details-of-academic-programs/mds/seats-in-tamil-nadu/',
    label: 'MDS seats in Tamil Nadu',
    blurb: 'All 435 sanctioned seats, college by college and speciality by speciality.',
    slug: 'seats-in-tamil-nadu',
  },
  {
    href: '/academics/details-of-academic-programs/mds/colleges-in-tamil-nadu/',
    label: 'MDS colleges in Tamil Nadu',
    blurb: 'Every affiliated MDS college, where it is and how many seats it holds.',
    slug: 'colleges-in-tamil-nadu',
  },
  {
    href: '/academics/details-of-academic-programs/mds/specialities-in-tamil-nadu/',
    label: 'MDS specialities in Tamil Nadu',
    blurb: 'All nine branches and how the 435 seats split between them.',
    slug: 'specialities-in-tamil-nadu',
  },
];

/** Real photographs of the JKKN dental hospital, beside the opening answer on laptops only. */
const DEFAULT_PHOTO = {
  src: '/images/JKKN-Dental-Clinical-Training.webp',
  alt: 'Clinical training in the JKKN dental hospital, Komarapalayam',
};
const PHOTOS: Record<string, { src: string; alt: string }> = {
  'colleges-in-tamil-nadu': {
    src: '/images/JKKN-Dental-College-Building.webp',
    alt: 'JKKN Dental College building, Komarapalayam',
  },
  'specialities-in-tamil-nadu': {
    src: '/images/MDS-Periodontics-dept.webp',
    alt: 'Faculty teaching students at the dental chair, JKKN dental hospital',
  },
};

export default function MdsClusterPage({
  slug,
  h1,
  kicker,
  answer,
  intro,
  faqs,
  showSpecialities = true,
  topEnquiry = false,
  children,
}: MdsClusterPageProps) {
  const url = `https://dental.jkkn.ac.in/academics/details-of-academic-programs/mds/${slug}/`;

  const speakable = generateSpeakableWebPageSchema({
    title: h1,
    description: answer,
    url,
    dateModified: TN_MDS_SOURCE.retrieved,
    speakableCssSelectors: ['h1', '.answer-capsule', '.faq-answer'],
  });

  const datasetSchema = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: `MDS sanctioned intake ${TN_MDS_SOURCE.academicYear}, Tamil Nadu`,
    description: `Seat-wise sanctioned MDS intake for the academic year ${TN_MDS_SOURCE.academicYear} across ${TN_MDS_TOTALS.colleges} dental colleges affiliated to ${TN_MDS_SOURCE.authority}, covering ${TN_MDS_TOTALS.specialities} specialities and ${TN_MDS_TOTALS.seats} seats.`,
    url,
    isBasedOn: TN_MDS_SOURCE.url,
    creator: { '@type': 'Organization', name: TN_MDS_SOURCE.authority },
    dateModified: TN_MDS_SOURCE.retrieved,
    license: 'https://dental.jkkn.ac.in/',
  };

  const others = SIBLINGS.filter((s) => s.slug !== slug);
  const photo = PHOTOS[slug] ?? DEFAULT_PHOTO;

  return (
    <main className="overflow-x-hidden bg-white">
      <StructuredData data={speakable} />
      <StructuredData data={generateFAQSchema(faqs)} />
      <StructuredData data={datasetSchema} />
      <Header />

      <section className="border-b border-[#d9e4dc] bg-[#f3f9f5] px-4 py-8 sm:px-6 sm:py-12 lg:py-14">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,1fr)_440px] xl:gap-16">
          <div>
          <Breadcrumb variant="onLight"
            items={[
              { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
              { name: 'Academics', url: 'https://dental.jkkn.ac.in/academics/' },
              {
                name: 'MDS',
                url: 'https://dental.jkkn.ac.in/academics/details-of-academic-programs/mds/',
              },
              { name: kicker, url },
            ]}
          />
          <p className="text-[13px] font-bold uppercase leading-[1.4] tracking-[0.08em] text-[#0b6d41]">
            {kicker} &middot; Academic year {TN_MDS_SOURCE.academicYear}
          </p>
          <h1 className="mt-3 text-[clamp(26px,7.2vw,34px)] font-semibold leading-[1.18] tracking-[-0.018em] text-[#032816] text-balance md:text-[36px] lg:text-[42px]">
            <KeepTogether text={h1} />
          </h1>
          <p className="answer-capsule hero-description mt-5 max-w-3xl text-base sm:text-lg text-[#46564d] leading-[1.65]">
            {answer}
          </p>
          {topEnquiry && (
            <ListEnquiryLine
              sourcePage={`mds-${slug}-hero-btn`}
              text="JKKN Dental: 18 MDS seats, 5 specialities"
              label="Get MDS Fee & Seat Details"
            />
          )}
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[#5f6b66]">
            Figures on this page are read from {TN_MDS_SOURCE.authority}&rsquo;s own sanctioned-intake
            document, retrieved {TN_MDS_SOURCE.retrieved}. {TN_MDS_SOURCE.scopeNote}
          </p>
          </div>
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-[20px] bg-[#e4f3ea] lg:block">
            <Image src={photo.src} alt={photo.alt} fill sizes="480px" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-10 sm:py-14 lg:py-[72px]">
        <div className="mx-auto max-w-7xl">
          <p className="mb-8 max-w-3xl text-base text-[#46564d] leading-[1.65]">
            {intro}
          </p>

          <TnMdsSeatMatrixTable showSpecialities={showSpecialities} />

          {/* Enquiry box right after the seat table (lead options round 2, 2026-11-06): the page's own
              form sat about 8 phone screens down. No course pre-selected - MDS has several
              specialities, the parent picks. */}
          <BlogEnquiryBox wide sourcePage={`mds-${slug || 'fees'}-table`} variant="counselling" programmeKey={null} />

          <div className="mt-8 rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 sm:p-7">
            <h2 className="mb-2 text-[22px] sm:text-[26px] font-semibold text-[#032816] leading-[1.25] tracking-[-0.014em] text-balance">
              Download the full seat matrix
            </h2>
            <p className="mb-5 max-w-3xl text-base text-[#46564d] leading-[1.65]">
              The same {TN_MDS_TOTALS.colleges}-college table as a single PDF, with the source
              document and retrieval date printed on it, so it can be checked against the
              university&rsquo;s own copy.
            </p>
            <a
              href="/pdf/TN-MDS-Seat-Matrix-2025-26.pdf"
              className="inline-block min-h-[48px] rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-5 py-2.5 text-[15px] font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white sm:text-base"
              download
            >
              <KeepTogether text="Tamil Nadu MDS seat matrix 2025-26 (PDF)" />
            </a>
          </div>

          {children}
        </div>
      </section>

      <section className="border-t border-[#d9e4dc] bg-[#f3f9f5] px-4 sm:px-6 py-10 sm:py-14 lg:py-[72px]">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 sm:mb-10 text-[clamp(23px,6.4vw,26px)] sm:text-[32px] lg:text-[36px] font-semibold text-[#032816] leading-[1.18] tracking-[-0.018em] text-balance">
            Questions parents and NEET MDS candidates ask
          </h2>
          <div className="grid gap-x-12 gap-y-6 lg:grid-cols-2 lg:gap-y-8">
            {faqs.map((f) => (
              <div key={f.question} className="border-t border-[#d9e4dc] pt-5">
                <h3 className="mb-2 text-[17px] font-semibold leading-snug text-[#032816] sm:text-lg">
                  {f.question}
                </h3>
                <p className="faq-answer text-[15px] text-[#46564d] sm:text-base leading-[1.65]">
                  {f.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#d9e4dc] px-4 sm:px-6 py-10 sm:py-14 lg:py-[72px] lg:!pb-0">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 sm:mb-8 text-[clamp(23px,6.4vw,26px)] sm:text-[32px] lg:text-[36px] font-semibold text-[#032816] leading-[1.18] tracking-[-0.018em] text-balance">
            More on MDS in Tamil Nadu
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {others.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="block rounded-[14px] border border-[#d9e4dc] bg-white p-5 transition-colors hover:border-[#0b6d41]"
              >
                <span className="text-[17px] font-semibold leading-snug text-[#0b6d41]">
                  {s.label}
                </span>
                <span className="mt-1.5 block text-[15px] leading-[1.55] text-[#46564d]">
                  {s.blurb}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-10 sm:py-14 lg:py-[72px] bg-white">
        <div className="mx-auto max-w-7xl rounded-[20px] bg-[#0b6d41] p-4 sm:p-8 lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-center lg:gap-x-14 lg:p-12">
          <div>
          <h2 className="mb-2 text-2xl font-semibold leading-[1.18] tracking-[-0.018em] text-white text-balance lg:mb-4 lg:text-[38px]">
            MDS admission 2027-28 at JKKN Dental College
          </h2>
          <p className="mb-6 text-base leading-[1.65] text-white lg:mb-0 lg:text-lg">
            JKKN holds 18 of the {TN_MDS_TOTALS.seats} sanctioned MDS seats in the university&rsquo;s
            matrix, across five specialities, at Komarapalayam in Namakkal district. Send an
            enquiry, then call or WhatsApp the admissions office for the current fee structure and
            counselling dates.
          </p>
          </div>
          <DentalEnquiryForm sourcePage={`mds-${slug || 'fees'}`} />
        </div>
      </section>

      <FloatingWhatsApp />
      <Footer />
    </main>
  );
}
