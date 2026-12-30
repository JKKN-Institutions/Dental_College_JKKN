'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import Breadcrumb from '@/components/Breadcrumb';
import BlogEnquiryBox from '@/components/lead/BlogEnquiryBox';
import EnquiryButton from '@/components/lead/EnquiryButton';
import { DEFAULT_PROGRAMME_BY_PAGE } from '@/lib/dental-programmes';
import { generateFAQSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import {
  TN_BDS_COLLEGES,
  TN_BDS_SOURCE,
  TN_BDS_TOTALS,
  JKKN_BDS_CODE,
} from '@/data/tnBdsSeatMatrix';
import { NIRF_2025_DENTAL_SOURCE, NIRF_2025_DENTAL_TN } from '@/data/nirf2025DentalTN';
import { TN_BDS_CUTOFF_2026_SOURCE, TN_BDS_GOVT_ROUND1_2026 } from '@/data/tnBdsCutoff2026';

/**
 * "Dental colleges in Tamil Nadu" - the highest-impression money keyword in the dental
 * register (329 GSC mobile impressions over 90 days, measured 2026-08-25).
 *
 * WHY THIS IS A CODE PAGE AND NOT A BLOG POST. It was planned for /blog/campus/. Measured on
 * 2026-08-25 before writing a word: of the 57 dental pages that earned ANY GSC mobile
 * impression in 90 days, ZERO are /blog/ pages - 0 impressions and 0 clicks against 29,689
 * site-wide, from 165 blog URLs in the sitemap. A near-identical 3,112-word post already exists
 * at /blog/campus/how-to-choose-a-dental-college-in-tamil-nadu-complete-checklist/ and has
 * earned zero of everything. Putting the register's biggest keyword in that container would
 * have been writing into a hole.
 *
 * WHAT BEATS THE PAGE CURRENTLY AT #1. collegedekh.in holds position 1 on real Google for this
 * query (measured 2026-08-24). Its title is the site-wide boilerplate "Best Medical
 * college|Top Engineering College|College Dekh", it carries NO canonical, ZERO schema blocks
 * and 985 words. It ranks on topic match, not on quality. What it does not have is a sourced,
 * dated, complete table - so that is what this page is.
 */

type SortKey = 'intake' | 'name';
type FilterKey = 'all' | 'Government' | 'Self-financing' | 'minority' | 'namakkal';

// The colleges of Namakkal district in this list: JKKN (Komarapalayam), K.S.R. (Tiruchengode) and
// Vivekanandha (Elayampalayam, Tiruchengode). Named by district, not "near Erode": the Erode college of
// the PDF is left out of this list on purpose (see the note in data/tnBdsSeatMatrix.ts).
const NAMAKKAL_CODES = [JKKN_BDS_CODE, '196', '265'];

const FILTERS: [FilterKey, string][] = [
  ['all', `All ${TN_BDS_TOTALS.colleges}`],
  ['Government', 'Government'],
  ['Self-financing', 'Private'],
  ['minority', 'Minority'],
  ['namakkal', 'Namakkal district'],
];
const PICKS: [FilterKey, string, number][] = [
  ['all', 'All colleges in this list', TN_BDS_TOTALS.colleges],
  ['Government', 'Government colleges', TN_BDS_TOTALS.governmentColleges],
  ['Self-financing', 'Private colleges', TN_BDS_TOTALS.selfFinancingColleges],
  ['namakkal', 'Colleges in Namakkal district', NAMAKKAL_CODES.length],
];

// Look of the page (2026-12-29): the homepage "Clean White" style - ink headings, green accents, white
// and pale-mint sections in turn.
const WHITE = 'bg-white px-4 py-10 sm:px-6 sm:py-14 lg:py-16';
const MINT = 'bg-[#f3f9f5] px-4 py-9 sm:px-6 sm:py-12';
const H2 =
  'text-balance text-[26px] font-semibold leading-[1.18] tracking-[-0.018em] text-[#032816] sm:text-[32px] lg:text-[36px]';
const TEXT = 'text-[15px] leading-[1.6] text-[#46564d] sm:text-base sm:leading-[1.65]';
const SMALL = 'text-[13px] leading-relaxed text-[#46564d] sm:text-sm';
const NOTE = `mt-3 ${SMALL}`;
const LINK = 'text-[#0b6d41] underline underline-offset-[3px] hover:no-underline';
const TWO = 'mx-auto grid max-w-7xl gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start';
const CARD =
  'rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-4 max-sm:grid max-sm:grid-cols-[44px_minmax(0,1fr)] sm:p-6';
const CARD_NUMBER = 'text-[28px] font-semibold leading-none max-sm:row-span-2 sm:text-[34px] tracking-[-0.018em] text-[#0b6d41]';
const CARD_TITLE = 'text-base sm:mt-3 sm:text-[17px] font-semibold leading-snug text-[#032816]';
const CARD_TEXT = 'mt-1 text-sm leading-[1.55] text-[#46564d] sm:mt-2 sm:text-[15px] sm:leading-[1.6]';
const LINK_CARD =
  'block rounded-[14px] border border-[#d9e4dc] bg-white transition-colors hover:border-[#0b6d41] max-sm:p-4 sm:p-6';
const YELLOW_BUTTON =
  'inline-flex min-h-[50px] items-center justify-center rounded-[10px] bg-[#ffde59] px-3 py-3 text-center font-bold sm:px-6 text-[#032816] transition-colors duration-300 hover:bg-[#e6c64d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b6d41]';
// One row of the college table: an ordinary row from 1024 px, a small card below that.
const ROW =
  'border-t border-[#d9e4dc] max-lg:relative max-lg:block max-lg:py-2 max-lg:pl-4 max-lg:pr-[62px] max-lg:first:border-t-0';
const ROW_NAME =
  'text-left font-semibold leading-snug text-[#032816] max-lg:block max-lg:text-[15px] lg:w-[36%] lg:py-2 lg:pl-5 lg:pr-3 xl:w-auto';
const ROW_CELL = 'text-[#46564d] max-lg:inline max-lg:text-[13px] lg:px-3 lg:py-2 xl:whitespace-nowrap';
// On the card: "Place · Private · Minority". The dot stands after a word, so a wrapped line never starts with one.
const DOT = "max-lg:after:mx-1 max-lg:after:content-['·']";
const WHOLE = 'max-lg:!inline-block max-lg:whitespace-nowrap';
const ROW_SEATS =
  'text-right font-semibold tabular-nums text-[#0b6d41] max-lg:absolute max-lg:right-4 max-lg:top-1/2 max-lg:-translate-y-1/2 max-lg:text-lg max-lg:leading-tight lg:py-2 lg:pl-3 lg:pr-5';

function Chevron({ className = '' }: { className?: string }) {
  return (
    <svg className={`h-5 w-5 shrink-0 text-[#0b6d41] transition-transform duration-300 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

export default function DentalCollegesInTamilNadu() {
  const [sort, setSort] = useState<SortKey>('intake');
  const [filter, setFilter] = useState<FilterKey>('all');
  const [showPrivate, setShowPrivate] = useState(false);

  const rows = useMemo(() => {
    const r = TN_BDS_COLLEGES.filter((c) =>
      filter === 'all' ? true
        : filter === 'minority' ? c.minority
        : filter === 'namakkal' ? NAMAKKAL_CODES.includes(c.code)
        : c.kind === filter,
    );
    return [...r].sort((a, b) =>
      sort === 'intake' ? b.intake - a.intake || a.name.localeCompare(b.name)
        : a.name.localeCompare(b.name),
    );
  }, [sort, filter]);

  const url =
    'https://dental.jkkn.ac.in/academics/details-of-academic-programs/bds/colleges-in-tamil-nadu/';

  const answer =
    `Tamil Nadu has ${TN_BDS_TOTALS.colleges} dental colleges affiliated to The Tamil Nadu Dr. ` +
    `M.G.R. Medical University, with ${TN_BDS_TOTALS.seats.toLocaleString('en-IN')} sanctioned ` +
    `BDS seats for 2025-26. Three are government colleges holding ${TN_BDS_TOTALS.governmentSeats} ` +
    `seats; ${TN_BDS_TOTALS.selfFinancingColleges} are self-financing holding ` +
    `${TN_BDS_TOTALS.selfFinancingSeats.toLocaleString('en-IN')}. Deemed universities award ` +
    `their own degrees and are counted separately.`;

  // 2026-12-10 (AEO rule): every FAQ shows its spoken Tanglish form under the question as "Also asked".
  // Visible only - generateFAQSchema maps question + answer, so voice never reaches the JSON-LD.
  const faqs = [
    {
      question: 'How many dental colleges are there in Tamil Nadu?',
      voice: 'Tamil Nadu-la evlo dental college irukku?',
      answer:
        'Twenty-two dental colleges in Tamil Nadu affiliated to The Tamil Nadu Dr. M.G.R. Medical University are listed on this page for 2025-26, holding 2,100 sanctioned BDS seats between them. Three are government colleges with 250 seats and nineteen are self-financing with 1,850. Deemed-to-be universities such as Saveetha and SRM award their own degrees and are not in the university matrix, so a larger number quoted elsewhere is usually counting both sets without saying so.',
    },
    {
      // 2026-12-09 (Dental Medium top 30): "how many government dental colleges in tamilnadu" (43 mobile
      // impr @ 4.70) and "govt dental colleges in tamilnadu" (32 @ 8.38) ask HOW MANY; the question now
      // says it. The answer already opened with the number.
      question: 'How many government dental colleges are there in Tamil Nadu?',
      voice: 'Tamil Nadu-la evlo govt dental college irukku?',
      answer:
        'Three: Tamil Nadu Government Dental College, Chennai with 100 BDS seats; Government Dental College & Hospital, Cuddalore with 100; and Government Dental College, Pudukottai with 50. Together they hold 250 of the 2,100 sanctioned BDS seats listed here, which is why government-quota cutoffs are so much higher than private ones.',
    },
    {
      // 2026-12-09: "total bds seats in tamilnadu" (30 @ 4.43) - the answer now leads with the total and
      // its split. TNMGRMU's seat-matrix pages still listed nothing newer than 2025-26 on 2026-12-29.
      question: 'How many BDS seats are there in Tamil Nadu?',
      voice: 'Tamil Nadu-la motham evlo BDS seats?',
      answer:
        `Tamil Nadu has a total of ${TN_BDS_TOTALS.seats.toLocaleString('en-IN')} sanctioned BDS seats for 2025-26 in the ${TN_BDS_TOTALS.colleges} affiliated colleges listed on this page: ${TN_BDS_TOTALS.governmentSeats} in the ${TN_BDS_TOTALS.governmentColleges} government colleges and ${TN_BDS_TOTALS.selfFinancingSeats.toLocaleString('en-IN')} in the ${TN_BDS_TOTALS.selfFinancingColleges} self-financing colleges. Most colleges are sanctioned 100 seats each; Government Dental College Pudukottai and Sree Mookambika Institute of Dental Sciences are sanctioned 50 each. The university had not published a 2026-27 BDS seat matrix when this page was last checked on 29 December 2026.`,
    },
    {
      // 2026-12-09: "deemed dental colleges in tamilnadu" (37 @ 5.70) had no question of its own.
      question: 'Which are the deemed dental colleges in Tamil Nadu?',
      voice: 'Tamil Nadu-la deemed dental colleges edhu edhu?',
      answer:
        'Deemed-to-be universities with dental colleges in Tamil Nadu include Saveetha, SRM, Sri Ramachandra, Meenakshi Ammal, Sathyabama, Bharath, Sree Balaji and Vinayaka Mission’s. They award their own degrees, so they are not in The Tamil Nadu Dr. M.G.R. Medical University’s matrix of affiliated colleges, and this page gives no seat count for them because that document carries none.',
    },
    {
      question: 'Which dental colleges are near Erode, Salem and Namakkal?',
      voice: 'Erode, Salem, Namakkal pakkathula dental college edhu?',
      answer:
        'Three of the 22 affiliated colleges listed here sit in the Kongu belt: JKKN Dental College & Hospital at Komarapalayam in Namakkal district, K.S.R. Institute of Dental Science & Research at Tiruchengode, and Vivekanandha Dental College for Women at Elayampalayam. Each is sanctioned 100 BDS seats.',
    },
    {
      question: 'What does minority status mean on this list?',
      voice: 'Minority college-na enna artham?',
      answer:
        'A minority institution reserves a share of its seats for the community it was founded to serve, which changes how its management quota is filled. Eight of the 22 affiliated colleges listed here carry minority status in the university document, including JKKN. It does not affect the sanctioned intake or the NEET requirement.',
    },
    {
      question: 'How do I get admission to a dental college in Tamil Nadu?',
      voice: 'Tamil Nadu dental college-la admission eppadi kidaikkum?',
      answer:
        'Through NEET UG. Candidates qualify the national entrance exam, then take part in Tamil Nadu state counselling for government-quota seats or institutional counselling for management-quota seats. Seats are allotted on NEET rank, category and availability, and the BDS course runs five years including a compulsory rotatory internship.',
    },
    {
      question: 'How many BDS colleges are there in Tamil Nadu (Tamilnadu)?',
      voice: 'Tamilnadu-la evlo BDS college irukku?',
      answer:
        'Twenty-two, and they are the same twenty-two dental colleges listed above. BDS is the only undergraduate dental degree recognised in India, so every affiliated dental college in Tamil Nadu is a BDS college \u2014 the two phrases describe one list. Between them they are sanctioned 2,100 BDS seats for 2025-26.',
    },
    {
      // 2026-12-10 (Dental Medium, file data): "tamilnadu dental college list" (16 @ 9.31), "tamilnadu bds
      // college list" (10 @ 8.60), "list of dental colleges in tamilnadu pdf" (6 @ 10.67) - no question said
      // "list" or "PDF". The PDF link was opened on 2026-12-10 (200, application/pdf).
      question: 'Is there a list of dental colleges in Tamil Nadu as a PDF?',
      voice: 'Tamil Nadu dental college list PDF enga kidaikkum?',
      answer: `Yes. The official list is ${TN_BDS_SOURCE.authority}'s sanctioned BDS intake for ${TN_BDS_SOURCE.academicYear}, published as a PDF on tnmgrmu.ac.in. It names all ${TN_BDS_TOTALS.colleges} affiliated dental colleges and their seats, and the table on this page lists the same ${TN_BDS_TOTALS.colleges} with location, type and minority status. Deemed universities are not in it.`,
    },
    {
      question: 'Which are the private (self-financing) dental colleges in Tamil Nadu?',
      voice: 'Tamil Nadu-la private dental colleges edhu edhu?',
      answer:
        'Nineteen of the twenty-two affiliated colleges listed here are self-financing, which is what most people mean by private, and they hold 1,850 of the 2,100 sanctioned BDS seats: ' +
        TN_BDS_COLLEGES.filter((c) => c.kind === 'Self-financing').map((c) => c.name).join('; ') +
        '. Deemed-to-be universities are private too but are not in this matrix at all, because they award their own degrees rather than the university\u2019s.',
    },
    {
      question: 'What is the BDS fee structure in private colleges in Tamilnadu?',
      voice: 'Private college-la BDS fees evlo?',
      answer:
        'In every self-financing (private) dental college in Tamil Nadu, the Government Quota fee is As Per Government Norm: one fee for all of them, fixed by the Fee Committee and confirmed at counselling. In government dental colleges the fee is As Per Government Norm. Management Quota fees are also fixed by the Fee Committee but differ by college; at JKKN Dental College they are Rs. 4,50,000 a year for day scholars and Rs. 5,50,000 a year with hostel for 2026-27. Source: DME Selection Committee prospectus 2025-26 (G.O.(D) No.601, 05-06-2025).',
    },
    {
      // 2026-12-10 (Dental Medium, file data): "private dental colleges in tamilnadu with low fees" (22 @ 9.91).
      // No amounts here: the fee answer above carries the sourced figures.
      question: 'Which private dental college in Tamil Nadu has the lowest fees?',
      voice: 'Tamil Nadu-la fees kammiyana private dental college edhu?',
      answer:
        'On a government-quota seat, no private dental college in Tamil Nadu is cheaper than another: every self-financing college charges the same Government Quota fee, As Per Government Norm, fixed by the Fee Committee. Only management-quota fees differ by college, so compare each college’s published figure; JKKN Dental College’s is in the answer above.',
    },
    {
      question: 'Which are the best or top dental colleges in Tamil Nadu?',
      voice: 'Tamil Nadu-la best dental college edhu?',
      answer:
        'The only published ranking is NIRF, the Ministry of Education\u2019s national framework. Its 2025 dental ranking places nine Tamil Nadu institutions in the national top 40: Saveetha (2), SRM Dental College (8), Sri Ramachandra (13), Amrita Coimbatore (14), Meenakshi (16), Sree Balaji (27), Dr. M.G.R. Educational and Research Institute (30), Chettinad (32) and SRM Kattankulathur (39). NIRF ranks only the institutions that take part, so it is not a list of all 22 affiliated colleges and JKKN is not in it. ' +
        'The Tamil Nadu Dr. M.G.R. Medical University publishes sanctioned intake, not a merit order. No published source ranks all 22 affiliated colleges listed here, which is why a state-wide \u201ctop 10\u201d is an opinion. What the university document does let you compare is factual: whether a college is government or self-financing, how many BDS seats it is sanctioned, where it is, and whether it carries minority status \u2014 all four are in the table above.',
    },
  ];

  const speakable = generateSpeakableWebPageSchema({
    title: 'Dental Colleges in Tamil Nadu — 22 BDS Colleges and 2,100 Seats',
    description: answer,
    url,
    dateModified: TN_BDS_SOURCE.retrieved,
    speakableCssSelectors: ['h1', '.answer-capsule', '.faq-answer'],
  });

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Dental colleges in Tamil Nadu affiliated to ${TN_BDS_SOURCE.authority}, ${TN_BDS_SOURCE.academicYear}`,
    description: answer,
    url,
    numberOfItems: TN_BDS_TOTALS.colleges,
    itemListOrder: 'https://schema.org/ItemListOrderDescending',
    itemListElement: [...TN_BDS_COLLEGES]
      .sort((a, b) => b.intake - a.intake || a.name.localeCompare(b.name))
      .map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'CollegeOrUniversity',
          name: c.name,
          address: { '@type': 'PostalAddress', addressLocality: c.location, addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
        },
      })),
  };

  const jkkn = TN_BDS_COLLEGES.find((c) => c.code === JKKN_BDS_CODE)!;
  const govtColleges = TN_BDS_COLLEGES.filter((c) => c.kind === 'Government');
  const applyUrl = (campaign: string) =>
    `https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=${campaign}`;

  return (
    <main className="overflow-x-hidden bg-white">
      <StructuredData data={speakable} />
      <StructuredData data={generateFAQSchema(faqs)} />
      <StructuredData data={itemListSchema} />
      <Header />

      {/* 1. Opening answer. On laptops the box on the right filters the list below; on phones only its
          button shows here, because the same filters stand right above the list. */}
      <section className="bg-white px-4 pb-8 pt-5 sm:px-6 sm:pb-12 sm:pt-8 lg:pb-14 lg:pt-10">
        <div className="mx-auto grid max-w-7xl items-center gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,1fr)_430px]">
          <div>
            <div className="[&>nav]:!mb-4 [&>nav]:!block [&>nav]:!p-0 [&>nav]:!text-xs sm:[&>nav]:!text-[13px] [&_[aria-hidden]]:!text-[#5f6b66] max-sm:[&_[aria-hidden]]:!ml-0 max-sm:[&_[aria-hidden]]:!mr-1">
              <Breadcrumb
                items={[
                  { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
                  { name: 'Academics', url: 'https://dental.jkkn.ac.in/academics/' },
                  { name: 'BDS', url: 'https://dental.jkkn.ac.in/academics/details-of-academic-programs/bds/' },
                  { name: 'Colleges in Tamil Nadu', url },
                ]}
              />
            </div>
            <p className="mb-4 inline-block rounded-full bg-[#e4f3ea] px-4 py-1.5 text-sm font-semibold text-[#032816]">
              Dental colleges &middot; Academic year {TN_BDS_SOURCE.academicYear}
            </p>
            <h1 className="text-balance text-[clamp(26px,7.4vw,32px)] font-semibold leading-[1.18] tracking-[-0.018em] text-[#032816] md:text-[36px] lg:text-[44px]">
              Dental Colleges in <span className="whitespace-nowrap">Tamil Nadu</span> &mdash;{' '}
              <span className="text-[#0b6d41]">
                All {TN_BDS_TOTALS.colleges} Affiliated Colleges and{' '}
                {TN_BDS_TOTALS.seats.toLocaleString('en-IN')} BDS Seats
              </span>
            </h1>
            <p className="answer-capsule hero-description mt-3 max-w-3xl text-[15px] leading-[1.6] text-[#46564d] sm:mt-4 sm:text-base sm:leading-[1.65] lg:text-lg">
              {answer}
            </p>
          </div>

          <div className="lg:rounded-[20px] lg:border lg:border-[#d9e4dc] lg:bg-white lg:p-6 lg:shadow-[0_20px_48px_-24px_rgba(3,40,22,0.28)]">
            <div className="hidden lg:block">
              <p className="text-xl font-semibold leading-snug text-[#032816]">Which colleges do you want to see?</p>
              <ul className="mb-5 mt-4 space-y-2">
                {PICKS.map(([k, label, count]) => (
                  <li key={k}>
                    <a
                      href="#list"
                      onClick={() => setFilter(k)}
                      className={`flex min-h-[48px] items-center justify-between gap-4 rounded-[10px] border px-4 font-semibold transition-colors ${
                        filter === k
                          ? 'border-[#0b6d41] bg-[#0b6d41] text-white'
                          : 'border-[#d9e4dc] bg-white text-[#032816] hover:border-[#0b6d41]'
                      }`}
                    >
                      {label}{' '}
                      <span className={`text-lg tabular-nums ${filter === k ? 'text-white' : 'text-[#0b6d41]'}`}>{count}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mb-2.5 text-base font-semibold text-[#032816]">JKKN Dental: {jkkn.intake} BDS seats</p>
            <EnquiryButton
              sourcePage="bds-colleges-in-tamil-nadu-hero-btn"
              programmeId={DEFAULT_PROGRAMME_BY_PAGE['bds']}
              fallbackHref={applyUrl('bds-colleges-in-tamil-nadu-hero-btn')}
              fallbackLabel="Apply Now"
              className={`${YELLOW_BUTTON} w-full sm:w-auto lg:w-full`}
            >
              Get BDS Fee &amp; Admission Details
            </EnquiryButton>
          </div>
        </div>
      </section>

      {/* 2. The list. A reader who searched for the list gets the list first (2026-11-06). */}
      <section id="list" className={`${MINT} scroll-mt-16 lg:scroll-mt-24`}>
        <div className="mx-auto max-w-7xl">
          <h2 className={H2}>
            {TN_BDS_TOTALS.colleges} dental colleges and their BDS seats
          </h2>

          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter">
            {FILTERS.map(([k, label]) => (
              <button
                key={k}
                type="button"
                aria-pressed={filter === k}
                onClick={() => setFilter(k)}
                className={`min-h-[44px] rounded-full border px-4 text-sm font-semibold transition-colors ${
                  filter === k
                    ? 'border-[#0b6d41] bg-[#0b6d41] text-white'
                    : 'border-[#9fc4b0] bg-white text-[#0b6d41] hover:border-[#0b6d41]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="mb-2 mt-2 flex items-center justify-between gap-4">
            <p aria-live="polite" className="text-sm text-[#46564d]">
              Showing {rows.length} of {TN_BDS_TOTALS.colleges}
            </p>
            <button
              type="button"
              onClick={() => setSort(sort === 'intake' ? 'name' : 'intake')}
              className="min-h-[44px] text-sm font-semibold text-[#0b6d41] underline underline-offset-[3px] hover:no-underline"
            >
              {sort === 'intake' ? 'Sorted by seats' : 'Sorted by name'}
            </button>
          </div>

          {/* One table for every screen. Below 1024 px a row is a small card: the name and the seats on
              top, place and type under the name. The cells and their words are the same. */}
          <div className="overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white">
            <table className="w-full text-[15px] max-lg:block [&>*>tr>*]:max-lg:border-0">
              <caption className="sr-only">
                Sanctioned BDS intake for {TN_BDS_SOURCE.academicYear} in dental colleges
                affiliated to {TN_BDS_SOURCE.authority}
              </caption>
              <thead className="max-lg:sr-only">
                <tr className="bg-[#e4f3ea] text-left text-[#032816]">
                  <th scope="col" className="py-3 pl-5 pr-3 font-semibold">College</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Location</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Type</th>
                  <th scope="col" className="whitespace-nowrap px-3 py-3 font-semibold">Minority status</th>
                  <th scope="col" className="whitespace-nowrap py-3 pl-3 pr-5 text-right font-semibold">BDS seats</th>
                </tr>
              </thead>
              <tbody className="max-lg:block">
                {rows.map((c) => (
                  <tr key={c.code} className={`${ROW} ${c.code === JKKN_BDS_CODE ? 'bg-[#e4f3ea]' : 'bg-white lg:hover:bg-[#f3f9f5]'}`}>
                    <th scope="row" className={ROW_NAME}>{c.name}</th>
                    <td className={`${ROW_CELL} ${DOT}`}>{c.location}</td>
                    <td className={`${ROW_CELL} ${WHOLE} ${c.minority ? DOT : ''}`}>
                      {c.kind === 'Government' ? 'Government' : (
                        <>Private<span className="max-xl:hidden"> (self-financing)</span></>
                      )}
                    </td>
                    <td className={`${ROW_CELL} ${c.minority ? WHOLE : 'max-lg:hidden'}`}>
                      {c.minority ? 'Minority' : 'Non-minority'}
                    </td>
                    <td className={ROW_SEATS}>
                      {c.intake}{' '}
                      <span aria-hidden="true" className="block text-xs font-medium text-[#5f6b66] lg:hidden">seats</span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="max-lg:block">
                <tr className={`${ROW} !border-t-2 !border-t-[#0b6d41] bg-[#f3f9f5]`}>
                  <th scope="row" className={ROW_NAME}>Tamil Nadu total</th>
                  <td className="max-lg:hidden" />
                  <td className={`${ROW_CELL} ${DOT}`}>
                    {TN_BDS_TOTALS.governmentColleges} government +{' '}
                    {TN_BDS_TOTALS.selfFinancingColleges} self-financing
                  </td>
                  <td className={`${ROW_CELL} ${WHOLE}`}>{TN_BDS_TOTALS.minorityColleges} minority</td>
                  <td className={ROW_SEATS}>
                    {TN_BDS_TOTALS.seats.toLocaleString('en-IN')}{' '}
                    <span aria-hidden="true" className="block text-xs font-medium text-[#5f6b66] lg:hidden">seats</span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="mt-4 grid gap-x-12 gap-y-2 lg:grid-cols-2">
            <p className={SMALL}>
              Every figure here is read from {TN_BDS_SOURCE.authority}&rsquo;s own sanctioned-intake
              document. <strong>Source:</strong>{' '}
              <a href={TN_BDS_SOURCE.url} target="_blank" rel="noopener noreferrer" className={LINK}>
                {TN_BDS_SOURCE.document}
              </a>
              . Retrieved <span className="whitespace-nowrap">{TN_BDS_SOURCE.retrieved}</span>. {TN_BDS_SOURCE.scopeNote}
            </p>
            <p className={SMALL}>
              This is the complete affiliated list, not a shortlist and not a ranking. Sort it by
              seat count or by name, or filter it to the three government colleges. Where a page
              elsewhere quotes &ldquo;30+ dental colleges in Tamil Nadu&rdquo;, it is usually adding
              the deemed universities to this list without saying so &mdash; both counts are below.
            </p>
          </div>
        </div>
      </section>

      {/* 3. JKKN: the fee and the form, straight after the list (moved up from the foot of the page,
          2026-12-29). Fee = the management-quota figures of /bds/ and /fees-structure/; change all of
          them together. On phones the form follows the fee and the paragraph comes after it. */}
      <section id="admission" className={`${WHITE} scroll-mt-16 lg:scroll-mt-24`}>
        <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-4 lg:grid-cols-[minmax(0,1fr)_440px] lg:items-start">
          <div className="max-lg:contents">
            <h2 className={H2}>
              BDS admission <span className="whitespace-nowrap">2027-28</span> at JKKN Dental College
            </h2>
            <p className={`${TEXT} max-lg:order-3 lg:mt-4`}>
              JKKN holds {jkkn.intake} of the {TN_BDS_TOTALS.seats.toLocaleString('en-IN')} sanctioned
              BDS seats in the university&rsquo;s matrix, at Komarapalayam in Namakkal district. Send
              an enquiry, then call or WhatsApp the admissions office for the current fee structure and
              counselling dates.
            </p>
            <div className="lg:mt-6">
              <dl className="grid grid-cols-2 max-[429px]:grid-cols-[repeat(auto-fit,minmax(min(100%,8.6rem),1fr))] gap-3">
                {[
                  ['Rs 4,50,000', 'a year, day scholar'],
                  ['Rs 5,50,000', 'a year, with hostel'],
                ].map(([amount, who]) => (
                  <div key={who} className="flex flex-col-reverse justify-end rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] px-3.5 py-3 lg:px-5 lg:py-4">
                    <dt className="text-[13px] text-[#46564d] sm:text-sm">{who}</dt>
                    <dd className="whitespace-nowrap text-[min(1.25rem,5.8vw)] leading-7 font-semibold tabular-nums text-[#0b6d41] lg:text-[28px] lg:leading-tight">{amount}</dd>
                  </div>
                ))}
              </dl>
              <p className={`mt-2 ${SMALL}`}>
                BDS fee 2026-27, management quota, with instruments. Government quota: As Per Government Norm.
              </p>
            </div>
            <ul className="space-y-2.5 text-base text-[#032816] max-lg:order-4 lg:mt-5">
              {[
                `${jkkn.intake} BDS seats at Komarapalayam, Namakkal district`,
                "NAAC 'A' Grade, NDC (formerly DCI) Approved",
                'Since 1987, with 200+ dental chairs',
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <svg className="mt-1 h-5 w-5 shrink-0 text-[#0b6d41]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 12.5l5 5L20 6.5" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
            <div className="relative mt-7 hidden h-[250px] overflow-hidden rounded-[20px] bg-[#e4f3ea] lg:block">
              <Image
                src="/images/JKKN-Dental-Clinical-Training.webp"
                alt="Clinical training in the JKKN dental hospital, Komarapalayam"
                fill
                sizes="(max-width: 1023px) 1px, 780px"
                className="object-cover"
              />
            </div>
          </div>
          <div className="max-lg:order-2 max-lg:mt-1">
            <BlogEnquiryBox sourcePage="bds-colleges-in-tamil-nadu-table" variant="bds" programmeKey="bds" flush />
          </div>
        </div>
      </section>

      {/* 4. "best / top dental colleges in tamilnadu": the only published ranking. JKKN is not in it and
          the text says so. Moved up from 10.8 phone screens (2026-12-29). */}
      <section id="nirf" className={`${MINT} scroll-mt-16 lg:scroll-mt-24`}>
        <div className={TWO}>
          <div>
            <h2 className={H2}>Best dental colleges in Tamil Nadu &mdash; what the NIRF 2025 ranking says</h2>
            <p className={`answer-capsule mt-4 ${TEXT}`}>
              {TN_BDS_SOURCE.authority} publishes sanctioned intake, not a merit order, so the
              table above is a list and not a ranking. The only published ranking of dental
              institutions is NIRF, the Ministry of Education&rsquo;s national framework. Its 2025
              dental ranking places {NIRF_2025_DENTAL_TN.length} Tamil Nadu institutions in the
              national top {NIRF_2025_DENTAL_SOURCE.topN}, listed below in NIRF order. NIRF ranks
              only the institutions that take part in it, so this is neither a list of all{' '}
              {TN_BDS_TOTALS.colleges} affiliated colleges nor a ranking of BDS seats &mdash; and
              JKKN is not in the 2025 top {NIRF_2025_DENTAL_SOURCE.topN}. Most of these nine are
              deemed-to-be universities, which is why they do not appear in the affiliated table
              above.
            </p>
          </div>
          <div>
            <div className="overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white">
              <table className="w-full text-[15px] max-sm:block">
                <thead className="max-sm:sr-only">
                  <tr className="bg-[#e4f3ea] text-left text-[#032816]">
                    <th scope="col" className="whitespace-nowrap py-3 pl-5 pr-3 font-semibold">NIRF 2025 rank</th>
                    <th scope="col" className="px-3 py-3 font-semibold">Institution</th>
                    <th scope="col" className="px-3 py-3 font-semibold">City</th>
                    <th scope="col" className="py-3 pl-3 pr-5 text-right font-semibold">Score</th>
                  </tr>
                </thead>
                <tbody className="max-sm:block">
                  {NIRF_2025_DENTAL_TN.map((r) => (
                    <tr key={r.rank} className="border-t border-[#d9e4dc] first:border-t-0 max-sm:grid max-sm:grid-cols-[44px_minmax(0,1fr)_auto] max-sm:gap-x-2 max-sm:px-4 max-sm:py-3 sm:first:border-t">
                      <td className="font-semibold tabular-nums text-[#0b6d41] max-sm:row-span-2 sm:py-2.5 sm:pl-5 sm:pr-3">#{r.rank}</td>
                      <td className="font-semibold leading-snug text-[#032816] sm:px-3 sm:py-2.5">{r.name}</td>
                      <td className="text-[#46564d] max-sm:col-start-2 max-sm:row-start-2 max-sm:text-sm sm:px-3 sm:py-2.5">{r.city}</td>
                      <td className="text-right font-semibold tabular-nums text-[#0b6d41] max-sm:col-start-3 max-sm:row-span-2 max-sm:row-start-1 sm:py-2.5 sm:pl-3 sm:pr-5">{r.score.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={NOTE}>
              Source:{' '}
              <a href={NIRF_2025_DENTAL_SOURCE.url} target="_blank" rel="noopener noreferrer" className={LINK}>
                {NIRF_2025_DENTAL_SOURCE.name}
              </a>
              , {NIRF_2025_DENTAL_SOURCE.publisher}. Retrieved <span className="whitespace-nowrap">{NIRF_2025_DENTAL_SOURCE.retrieved}</span>.
              The 2026 dental ranking had not been published on that date. For a candidate choosing
              on NEET rank, the four sourced columns in the table above &mdash; government or
              self-financing, sanctioned seats, location and minority status &mdash; decide more
              than a national rank does.
            </p>
          </div>
        </div>
      </section>

      {/* 5. 2026-11-30 quick win: "government dental colleges in tamilnadu" sat at 8.08 (GSC mobile 90 days)
          with no heading for it. Seats from the university matrix; closing marks from the Selection
          Committee's own Round 1 allotment list. */}
      <section id="government" className={`${WHITE} scroll-mt-16 lg:scroll-mt-24`}>
        <div className={TWO}>
          <div>
            <h2 className={H2}>
              Government dental colleges in Tamil Nadu &mdash; {TN_BDS_TOTALS.governmentColleges} colleges,{' '}
              {TN_BDS_TOTALS.governmentSeats} BDS seats
            </h2>
            <p className={`answer-capsule mt-4 ${TEXT}`}>
              Tamil Nadu has {TN_BDS_TOTALS.governmentColleges} government dental colleges affiliated to{' '}
              {TN_BDS_SOURCE.authority}:{' '}
              {govtColleges.map((c) => `${c.name}, ${c.location} (${c.intake} seats)`).join('; ')}. Together
              they hold {TN_BDS_TOTALS.governmentSeats} of the {TN_BDS_TOTALS.seats.toLocaleString('en-IN')}{' '}
              sanctioned BDS seats for {TN_BDS_SOURCE.academicYear}. Their seats are filled through Tamil Nadu
              state counselling on NEET marks.
            </p>
            <p className="mt-4 text-base">
              <Link href="/blog/campus/neet-cutoff-for-bds-2026-category-wise-marks-college-list/" className={`font-semibold ${LINK}`}>
                BDS cut off 2026 for government and private colleges &rarr;
              </Link>
            </p>
          </div>
          <div>
            <p id="cutoff-title" className="mb-3 text-base font-semibold text-[#032816]">
              BDS cut off 2026 for government colleges &mdash; Round 1 (allotted {TN_BDS_CUTOFF_2026_SOURCE.allottedOn})
            </p>
            <div className="overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white">
              <table aria-labelledby="cutoff-title" className="w-full text-[15px]">
                <thead>
                  <tr className="bg-[#e4f3ea] text-left align-bottom text-[#032816]">
                    <th scope="col" className="py-3 pl-4 pr-2 font-semibold sm:pl-5">Community</th>
                    <th scope="col" className="px-2 py-3 text-right font-semibold">Lowest NEET mark allotted</th>
                    <th scope="col" className="py-3 pl-2 pr-4 text-right font-semibold sm:pr-5">BDS seats allotted</th>
                  </tr>
                </thead>
                <tbody>
                  {TN_BDS_GOVT_ROUND1_2026.map((r) => (
                    <tr key={r.community} className="border-t border-[#d9e4dc]">
                      <td className="py-2.5 pl-4 pr-2 font-semibold text-[#032816] sm:pl-5">{r.community}</td>
                      <td className="px-2 py-2.5 text-right font-semibold tabular-nums text-[#0b6d41]">{r.lowestMark}</td>
                      <td className="py-2.5 pl-2 pr-4 text-right tabular-nums text-[#46564d] sm:pr-5">{r.allotted}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={NOTE}>
              Government Quota (92.5%), by the candidate&rsquo;s community. The 7.5% government-school
              reservation, special categories and the 15% All India Quota are allotted separately and are not
              in this table; seats left after Round 1 went to lower marks in later rounds. Source:{' '}
              <a href={TN_BDS_CUTOFF_2026_SOURCE.url} target="_blank" rel="noopener noreferrer" className={LINK}>
                {TN_BDS_CUTOFF_2026_SOURCE.authority}, {TN_BDS_CUTOFF_2026_SOURCE.document}
              </a>
              . Read <span className="whitespace-nowrap">{TN_BDS_CUTOFF_2026_SOURCE.retrieved}</span>.
            </p>
          </div>
        </div>
      </section>

      {/* 6. 2026-12-09: "private dental colleges in tamilnadu" (39 mobile impr @ 12.13) and "self financing
          dental colleges in tamilnadu" (27 @ 5.85) had no heading. The names repeat the table above, so
          on phones they open with a tap; they are in the HTML either way. */}
      <section id="self-financing" className={`${MINT} scroll-mt-16 lg:scroll-mt-24`}>
        <div className="mx-auto max-w-7xl">
          <h2 className={`${H2} max-w-4xl`}>
            Private (self-financing) dental colleges in Tamil Nadu &mdash;{' '}
            {TN_BDS_TOTALS.selfFinancingColleges} colleges,{' '}
            {TN_BDS_TOTALS.selfFinancingSeats.toLocaleString('en-IN')} BDS seats
          </h2>
          <p className={`answer-capsule mt-4 max-w-4xl ${TEXT}`}>
            Tamil Nadu has {TN_BDS_TOTALS.selfFinancingColleges} self-financing dental colleges
            affiliated to {TN_BDS_SOURCE.authority} &mdash; the colleges most people mean by private
            dental colleges. Together they hold{' '}
            {TN_BDS_TOTALS.selfFinancingSeats.toLocaleString('en-IN')} of the{' '}
            {TN_BDS_TOTALS.seats.toLocaleString('en-IN')} sanctioned BDS seats for{' '}
            {TN_BDS_SOURCE.academicYear}, split between government-quota and management-quota seats.
            Deemed-to-be universities are private too, but they are not in this list.
          </p>
          <button
            type="button"
            aria-expanded={showPrivate}
            aria-controls="private-names"
            onClick={() => setShowPrivate(!showPrivate)}
            className="mt-5 flex min-h-[52px] w-full items-center justify-between gap-4 rounded-[10px] border border-[#9fc4b0] bg-white px-4 text-left text-base font-semibold text-[#0b6d41] sm:hidden"
          >
            {showPrivate ? 'Hide the names' : `See all ${TN_BDS_TOTALS.selfFinancingColleges} private colleges`}
            <Chevron className={showPrivate ? 'rotate-180' : ''} />
          </button>
          <ul
            id="private-names"
            className={`${showPrivate ? 'max-sm:block' : 'max-sm:hidden'} mt-4 gap-x-10 text-[15px] leading-[1.55] text-[#46564d] sm:mt-6 sm:grid sm:grid-cols-2 lg:grid-cols-3 [&>li]:border-t [&>li]:border-[#d9e4dc] [&>li]:py-2.5`}
          >
            {TN_BDS_COLLEGES.filter((c) => c.kind === 'Self-financing')
              .sort((a, b) => a.name.localeCompare(b.name))
              .map((c) => (
                <li key={c.code} className={c.code === JKKN_BDS_CODE ? 'font-semibold text-[#0b6d41]' : undefined}>
                  {c.name}, {c.location} &mdash; {c.intake} seats{c.minority ? ' (minority)' : ''}
                </li>
              ))}
          </ul>
          <p className={NOTE}>
            Source: {TN_BDS_SOURCE.authority}, {TN_BDS_SOURCE.document}. Retrieved{' '}
            <span className="whitespace-nowrap">{TN_BDS_SOURCE.retrieved}</span>.
          </p>
        </div>
      </section>

      {/* 7. A-05: says "BDS colleges in Tamil Nadu" in words (215 mobile impressions for that query landed on
          the homepage and /bds/ instead of here), and names the deemed universities. No seat count for
          them: they are not in the university's matrix, and inventing one is the failure this page
          exists to correct. Heading 2026-12-09: "deemed dental colleges in tamilnadu", 37 @ 5.70. */}
      <section className={WHITE}>
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
            <div>
              <h2 className={H2}>BDS Colleges in Tamil Nadu</h2>
              <p className={`answer-capsule mt-4 ${TEXT}`}>
                BDS colleges in Tamil Nadu and dental colleges in Tamil Nadu &mdash; spelt Tamilnadu in
                most searches &mdash; are the same {TN_BDS_TOTALS.colleges} institutions. Bachelor of Dental Surgery is the only
                undergraduate dental degree recognised in India, so every affiliated dental college
                here is a BDS college. They hold{' '}
                {TN_BDS_TOTALS.seats.toLocaleString('en-IN')} sanctioned BDS seats for{' '}
                {TN_BDS_SOURCE.academicYear}, and the table above lists all of them with location,
                type, minority status and intake. A BDS college is a dental college, not a medical
                college: MBBS is taught in medical colleges and BDS in dental colleges, though both are
                entered through NEET UG.
              </p>
            </div>
            <div id="deemed" className="scroll-mt-16 lg:scroll-mt-24">
              <h2 className={H2}>Deemed dental colleges in Tamil Nadu, and why they are not in the table</h2>
              <p className={`mt-4 ${TEXT}`}>
                Several well-known Tamil Nadu dental institutions are deemed-to-be universities.
                They award their own degrees rather than the university&rsquo;s, so they do not
                appear in its sanctioned-intake document at all &mdash; among them Saveetha,
                SRM, Sri Ramachandra, Meenakshi Ammal, Sathyabama, Bharath, Sree Balaji and
                Vinayaka Mission&rsquo;s.
              </p>
              <p className={`mt-3 ${TEXT}`}>
                <strong>No seat count is given for them on this page.</strong> The university
                document does not carry one, and quoting an unsourced figure beside sourced ones
                would make the whole table less trustworthy. That is also why the totals above say
                &ldquo;affiliated&rdquo; rather than &ldquo;all of Tamil Nadu&rdquo; &mdash; a
                distinction most pages on this query skip.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3 sm:gap-5 lg:mt-10">
            <div className={CARD}>
              <p className={CARD_NUMBER}>{TN_BDS_TOTALS.governmentColleges}</p>
              <p className={CARD_TITLE}>Government BDS colleges</p>
              <p className={CARD_TEXT}>
                Holding {TN_BDS_TOTALS.governmentSeats} of the{' '}
                {TN_BDS_TOTALS.seats.toLocaleString('en-IN')} seats. Filled through Tamil Nadu
                state counselling on NEET rank, which is why their cutoffs run highest.
              </p>
            </div>
            <div className={CARD}>
              <p className={CARD_NUMBER}>{TN_BDS_TOTALS.selfFinancingColleges}</p>
              <p className={CARD_TITLE}>Private (self-financing) BDS colleges</p>
              <p className={CARD_TEXT}>
                Self-financing, holding{' '}
                {TN_BDS_TOTALS.selfFinancingSeats.toLocaleString('en-IN')} seats between them
                across government-quota and management-quota routes.
              </p>
            </div>
            <div className={CARD}>
              <p className={CARD_NUMBER}>{TN_BDS_TOTALS.minorityColleges}</p>
              <p className={CARD_TITLE}>Minority BDS colleges</p>
              <p className={CARD_TEXT}>
                Marked in the university document, JKKN among them. Minority status changes how
                the management quota is filled, not the sanctioned intake or the NEET requirement.
              </p>
            </div>
          </div>

          <div className="mt-3 grid gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-5">
            <Link href="/academics/details-of-academic-programs/bds/" className={LINK_CARD}>
              <span className="text-[17px] font-semibold leading-snug text-[#0b6d41]">
                BDS admission 2027-28 at JKKN
              </span>
              <span className="mt-1 block text-sm leading-[1.55] sm:mt-1.5 sm:text-[15px] text-[#46564d]">
                Fees, seats, eligibility and the NEET counselling route for the {jkkn.intake}-seat
                programme at Komarapalayam.
              </span>
            </Link>
            <Link href="/academics/details-of-academic-programs/mds/colleges-in-tamil-nadu/" className={LINK_CARD}>
              <span className="text-[17px] font-semibold leading-snug text-[#0b6d41]">
                Looking for MDS instead?
              </span>
              <span className="mt-1 block text-sm leading-[1.55] sm:mt-1.5 sm:text-[15px] text-[#46564d]">
                The postgraduate list is a separate matrix &mdash; 19 affiliated colleges and 435
                MDS seats across nine specialities.
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Every answer stays in the HTML (<details>, no script needed); a tap opens it. */}
      <section className={MINT}>
        <div className="mx-auto max-w-7xl">
          <h2 className={`${H2} mb-6 lg:mb-10`}>Questions parents and NEET candidates ask</h2>
          <div className="grid max-sm:overflow-hidden max-sm:rounded-[14px] max-sm:border max-sm:border-[#d9e4dc] sm:gap-3 lg:grid-cols-2 lg:items-start lg:gap-x-6 lg:[&>*:last-child:nth-child(odd)]:col-span-2">
            {faqs.map((f) => (
              <details key={f.question} className="group overflow-hidden border-[#d9e4dc] bg-white max-sm:[&:not(:first-child)]:border-t sm:rounded-[14px] sm:border">
                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-[#f3f9f5] sm:px-6 sm:py-4 [&::-webkit-details-marker]:hidden">
                  <span>
                    <h3 className="text-[15px] font-semibold leading-snug text-[#032816] sm:text-base">{f.question}</h3>
                    {f.voice ? (
                      <span className="mt-0.5 block text-[13px] leading-snug text-[#5f6b66] sm:mt-1 sm:text-sm">Also asked: {f.voice}</span>
                    ) : null}
                  </span>
                  <Chevron className="group-open:rotate-180" />
                </summary>
                <p className="faq-answer border-t border-[#d9e4dc] px-4 pb-5 pt-4 text-[15px] leading-[1.65] text-[#46564d] sm:px-6 sm:text-base">
                  {f.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. The second form became this button (2026-12-29); it opens the site's enquiry form and keeps the
          lead tag that form had. */}
      <section className={WHITE}>
        <div className="mx-auto grid max-w-7xl items-center gap-x-12 gap-y-5 rounded-[20px] bg-[#0b6d41] px-5 py-7 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h2 className="text-balance text-2xl font-semibold leading-[1.2] tracking-[-0.018em] text-white lg:text-[34px]">
              Want the BDS fee and counselling steps?
            </h2>
            <p className="mt-2 text-base leading-[1.65] text-white lg:text-lg">
              Fill your details, then call or WhatsApp our admission team right away.
            </p>
          </div>
          <EnquiryButton
            sourcePage="bds-colleges-in-tamil-nadu"
            programmeId={DEFAULT_PROGRAMME_BY_PAGE['bds']}
            fallbackHref={applyUrl('bds-colleges-in-tamil-nadu')}
            fallbackLabel="Apply Now"
            className={`${YELLOW_BUTTON} w-full sm:w-auto sm:justify-self-start`}
          >
            Get BDS Fee &amp; Admission Details
          </EnquiryButton>
        </div>
      </section>

      <FloatingWhatsApp />
      <Footer />
    </main>
  );
}
