'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import Breadcrumb from '@/components/Breadcrumb';
import DentalEnquiryForm from '@/components/lead/DentalEnquiryForm';
import BlogEnquiryBox from '@/components/lead/BlogEnquiryBox';
import ListEnquiryLine from '@/components/lead/ListEnquiryLine';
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

export default function DentalCollegesInTamilNadu() {
  const [sort, setSort] = useState<SortKey>('intake');
  const [filter, setFilter] = useState<'all' | 'Government' | 'Self-financing' | 'minority'>('all');

  const rows = useMemo(() => {
    const r = TN_BDS_COLLEGES.filter((c) =>
      filter === 'all' ? true : filter === 'minority' ? c.minority : c.kind === filter,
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
      // its split. TNMGRMU's seat-matrix pages still listed nothing newer than 2025-26 on 2026-12-09.
      question: 'How many BDS seats are there in Tamil Nadu?',
      voice: 'Tamil Nadu-la motham evlo BDS seats?',
      answer:
        `Tamil Nadu has a total of ${TN_BDS_TOTALS.seats.toLocaleString('en-IN')} sanctioned BDS seats for 2025-26 in the ${TN_BDS_TOTALS.colleges} affiliated colleges listed on this page: ${TN_BDS_TOTALS.governmentSeats} in the ${TN_BDS_TOTALS.governmentColleges} government colleges and ${TN_BDS_TOTALS.selfFinancingSeats.toLocaleString('en-IN')} in the ${TN_BDS_TOTALS.selfFinancingColleges} self-financing colleges. Most colleges are sanctioned 100 seats each; Government Dental College Pudukottai and Sree Mookambika Institute of Dental Sciences are sanctioned 50 each. The university had not published a 2026-27 BDS seat matrix when this page was last checked on 9 December 2026.`,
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

  return (
    <main className="overflow-x-hidden bg-[#FBFBEE]">
      <StructuredData data={speakable} />
      <StructuredData data={generateFAQSchema(faqs)} />
      <StructuredData data={itemListSchema} />
      <Header />

      <section className="bg-[#0b6d41] text-white pt-10 pb-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <Breadcrumb variant="onDark"
            items={[
              { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
              { name: 'Academics', url: 'https://dental.jkkn.ac.in/academics/' },
              { name: 'BDS', url: 'https://dental.jkkn.ac.in/academics/details-of-academic-programs/bds/' },
              { name: 'Colleges in Tamil Nadu', url },
            ]}
          />
          <p className="mt-6 text-[#d4f1e4] font-semibold uppercase tracking-wider text-xs sm:text-sm">
            Dental colleges &middot; Academic year {TN_BDS_SOURCE.academicYear}
          </p>
          <h1 className="mt-2 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            Dental Colleges in Tamil Nadu &mdash; All {TN_BDS_TOTALS.colleges} Affiliated Colleges
            and {TN_BDS_TOTALS.seats.toLocaleString('en-IN')} BDS Seats
          </h1>
          <p className="answer-capsule hero-description mt-5 max-w-3xl text-base sm:text-lg text-gray-100 leading-relaxed">
            {answer}
          </p>
          <ListEnquiryLine
            sourcePage="bds-colleges-in-tamil-nadu-hero-btn"
            text="JKKN Dental: 100 BDS seats"
            label="Get BDS Fee & Admission Details"
            programmeId={DEFAULT_PROGRAMME_BY_PAGE['bds']}
          />
          <p className="mt-4 text-xs sm:text-sm text-[#d4f1e4]">
            Every figure here is read from {TN_BDS_SOURCE.authority}&rsquo;s own sanctioned-intake
            document, retrieved {TN_BDS_SOURCE.retrieved}. {TN_BDS_SOURCE.scopeNote}
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed max-w-3xl mb-8">
            This is the complete affiliated list, not a shortlist and not a ranking. Sort it by
            seat count or by name, or filter it to the three government colleges. Where a page
            elsewhere quotes &ldquo;30+ dental colleges in Tamil Nadu&rdquo;, it is usually adding
            the deemed universities to this list without saying so &mdash; both counts are below.
          </p>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              Filter
            </span>
            {([
              ['all', 'All 22'],
              ['Government', 'Government only'],
              ['Self-financing', 'Self-financing'],
              ['minority', 'Minority status'],
            ] as const).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setFilter(k)}
                className={`text-xs sm:text-sm px-3 py-1.5 rounded-full border transition-colors ${
                  filter === k
                    ? 'bg-[#0b6d41] text-white border-[#0b6d41]'
                    : 'bg-white text-[#0b6d41] border-[#0b6d41]/30 hover:border-[#0b6d41]'
                }`}
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setSort(sort === 'intake' ? 'name' : 'intake')}
              className="ml-auto text-xs sm:text-sm px-3 py-1.5 rounded-full border border-[#0b6d41]/30 text-[#0b6d41] hover:border-[#0b6d41]"
            >
              {sort === 'intake' ? 'Sorted by seats' : 'Sorted by name'}
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
            <table className="min-w-full text-sm">
              <caption className="sr-only">
                Sanctioned BDS intake for {TN_BDS_SOURCE.academicYear} in dental colleges
                affiliated to {TN_BDS_SOURCE.authority}
              </caption>
              <thead>
                <tr className="bg-[#0b6d41] text-white text-left">
                  <th scope="col" className="px-3 py-3 font-semibold">College</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Location</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Type</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Minority status</th>
                  <th scope="col" className="px-3 py-3 font-semibold text-right">BDS seats</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((c) => {
                  const isJkkn = c.code === JKKN_BDS_CODE;
                  return (
                    <tr
                      key={c.code}
                      className={
                        isJkkn
                          ? 'bg-[#d4f1e4] font-semibold'
                          : 'odd:bg-white even:bg-gray-50 hover:bg-[#FBFBEE]'
                      }
                    >
                      <th scope="row" className="px-3 py-2.5 text-left font-medium text-gray-900">
                        {c.name}
                      </th>
                      <td className="px-3 py-2.5 text-gray-600 whitespace-nowrap">{c.location}</td>
                      <td className="px-3 py-2.5 text-gray-600 whitespace-nowrap">{c.kind}</td>
                      <td className="px-3 py-2.5 text-gray-600 whitespace-nowrap">
                        {c.minority ? 'Minority' : 'Non-minority'}
                      </td>
                      <td className="px-3 py-2.5 text-right tabular-nums font-bold text-[#0b6d41]">
                        {c.intake}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="bg-[#FBFBEE] font-bold border-t-2 border-[#0b6d41]">
                  <th scope="row" className="px-3 py-3 text-left">Tamil Nadu total</th>
                  <td className="px-3 py-3" />
                  <td className="px-3 py-3 text-gray-600">
                    {TN_BDS_TOTALS.governmentColleges} government +{' '}
                    {TN_BDS_TOTALS.selfFinancingColleges} self-financing
                  </td>
                  <td className="px-3 py-3 text-gray-600">
                    {TN_BDS_TOTALS.minorityColleges} minority
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums text-[#0b6d41]">
                    {TN_BDS_TOTALS.seats.toLocaleString('en-IN')}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <p className="mt-3 text-xs sm:text-sm text-gray-600 leading-relaxed">
            <strong>Source:</strong> {TN_BDS_SOURCE.authority} &mdash;{' '}
            <a
              href={TN_BDS_SOURCE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0b6d41] underline hover:no-underline"
            >
              {TN_BDS_SOURCE.document}
            </a>
            . Retrieved {TN_BDS_SOURCE.retrieved}. {TN_BDS_SOURCE.scopeNote}
          </p>

          {/* Enquiry box right after the list (lead options round 2, 2026-11-06). Not above the table:
              a parent who searched for the list gets the list first. Before this the page's only form
              sat 12.8 phone screens down, after the FAQ. */}
          <BlogEnquiryBox sourcePage="bds-colleges-in-tamil-nadu-table" variant="counselling" programmeKey="bds" />

          {/* The deemed universities. They are NOT in the university's matrix, so no seat count
              is published for them here - inventing one to look complete is the exact failure
              this page exists to correct. */}
          <div id="deemed" className="mt-10 rounded-xl border border-[#d4af37]/40 bg-white p-5 sm:p-6">
            {/* 2026-12-09: heading names the search ("deemed dental colleges in tamilnadu", 37 @ 5.70). */}
            <h2 className="text-lg sm:text-xl font-bold text-[#0b6d41] mb-2">
              Deemed dental colleges in Tamil Nadu, and why they are not in the table
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-3">
              Several well-known Tamil Nadu dental institutions are deemed-to-be universities.
              They award their own degrees rather than the university&rsquo;s, so they do not
              appear in its sanctioned-intake document at all &mdash; among them Saveetha,
              SRM, Sri Ramachandra, Meenakshi Ammal, Sathyabama, Bharath, Sree Balaji and
              Vinayaka Mission&rsquo;s.
            </p>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              <strong>No seat count is given for them on this page.</strong> The university
              document does not carry one, and quoting an unsourced figure beside sourced ones
              would make the whole table less trustworthy. That is also why the totals above say
              &ldquo;affiliated&rdquo; rather than &ldquo;all of Tamil Nadu&rdquo; &mdash; a
              distinction most pages on this query skip.
            </p>
          </div>

          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            <Link
              href="/academics/details-of-academic-programs/bds/"
              className="block rounded-xl border border-gray-200 bg-white p-5 hover:border-[#0b6d41] hover:shadow-sm transition-all"
            >
              <span className="font-semibold text-[#0b6d41] text-sm sm:text-base">
                BDS admission 2027-28 at JKKN
              </span>
              <span className="block mt-1.5 text-xs sm:text-sm text-gray-600 leading-relaxed">
                Fees, seats, eligibility and the NEET counselling route for the {jkkn.intake}-seat
                programme at Komarapalayam.
              </span>
            </Link>
            <Link
              href="/academics/details-of-academic-programs/mds/colleges-in-tamil-nadu/"
              className="block rounded-xl border border-gray-200 bg-white p-5 hover:border-[#0b6d41] hover:shadow-sm transition-all"
            >
              <span className="font-semibold text-[#0b6d41] text-sm sm:text-base">
                Looking for MDS instead?
              </span>
              <span className="block mt-1.5 text-xs sm:text-sm text-gray-600 leading-relaxed">
                The postgraduate list is a separate matrix &mdash; 19 affiliated colleges and 435
                MDS seats across nine specialities.
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* A-05. The table above already answers "BDS colleges in Tamil Nadu" - it just never
          used the words, which is why 215 mobile impressions for that query land on the homepage
          and the /bds/ hub instead of here. This section says it plainly and splits the list the
          three ways the measured query family actually asks for: government, private, and
          "best". The last is answered by refusing to rank, because the university publishes no
          merit order and inventing one would be the unsourced claim this page exists against. */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0b6d41] mb-3">
            BDS Colleges in Tamil Nadu
          </h2>
          <p className="answer-capsule text-sm sm:text-base text-gray-700 leading-relaxed max-w-3xl mb-6">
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

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-gray-200 bg-[#FBFBEE] p-5">
              <p className="text-2xl font-bold text-[#0b6d41]">
                {TN_BDS_TOTALS.governmentColleges}
              </p>
              <p className="mt-1 font-semibold text-gray-900 text-sm sm:text-base">
                Government BDS colleges
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Holding {TN_BDS_TOTALS.governmentSeats} of the{' '}
                {TN_BDS_TOTALS.seats.toLocaleString('en-IN')} seats. Filled through Tamil Nadu
                state counselling on NEET rank, which is why their cutoffs run highest.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-[#FBFBEE] p-5">
              <p className="text-2xl font-bold text-[#0b6d41]">
                {TN_BDS_TOTALS.selfFinancingColleges}
              </p>
              <p className="mt-1 font-semibold text-gray-900 text-sm sm:text-base">
                Private (self-financing) BDS colleges
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Self-financing, holding{' '}
                {TN_BDS_TOTALS.selfFinancingSeats.toLocaleString('en-IN')} seats between them
                across government-quota and management-quota routes.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-[#FBFBEE] p-5">
              <p className="text-2xl font-bold text-[#0b6d41]">
                {TN_BDS_TOTALS.minorityColleges}
              </p>
              <p className="mt-1 font-semibold text-gray-900 text-sm sm:text-base">
                Minority BDS colleges
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-gray-700 leading-relaxed">
                Marked in the university document, JKKN among them. Minority status changes how
                the management quota is filled, not the sanctioned intake or the NEET requirement.
              </p>
            </div>
          </div>

          {/* 2026-11-30 quick win: "government dental colleges in tamilnadu" sat at 8.08 (GSC mobile 90 days)
              with no heading for it - the answer lived only in the FAQ and the filter. Seats from the
              university matrix; closing marks from the Selection Committee's own Round 1 allotment list. */}
          <div id="government" className="mt-8 rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0b6d41] mb-2">
              Government dental colleges in Tamil Nadu &mdash; {TN_BDS_TOTALS.governmentColleges} colleges,{' '}
              {TN_BDS_TOTALS.governmentSeats} BDS seats
            </h2>
            <p className="answer-capsule text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
              Tamil Nadu has {TN_BDS_TOTALS.governmentColleges} government dental colleges affiliated to{' '}
              {TN_BDS_SOURCE.authority}:{' '}
              {govtColleges.map((c) => `${c.name}, ${c.location} (${c.intake} seats)`).join('; ')}. Together
              they hold {TN_BDS_TOTALS.governmentSeats} of the {TN_BDS_TOTALS.seats.toLocaleString('en-IN')}{' '}
              sanctioned BDS seats for {TN_BDS_SOURCE.academicYear}. Their seats are filled through Tamil Nadu
              state counselling on NEET marks.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm">
                <caption className="text-left text-gray-700 font-semibold mb-2">
                  BDS cut off 2026 for government colleges &mdash; Round 1 (allotted {TN_BDS_CUTOFF_2026_SOURCE.allottedOn})
                </caption>
                <thead>
                  <tr className="bg-[#0b6d41] text-white text-left">
                    <th className="px-3 py-2">Community</th>
                    <th className="px-3 py-2">Lowest NEET mark allotted</th>
                    <th className="px-3 py-2">BDS seats allotted</th>
                  </tr>
                </thead>
                <tbody>
                  {TN_BDS_GOVT_ROUND1_2026.map((r) => (
                    <tr key={r.community} className="border-b border-gray-200">
                      <td className="px-3 py-2 font-semibold text-gray-900">{r.community}</td>
                      <td className="px-3 py-2 text-gray-900">{r.lowestMark}</td>
                      <td className="px-3 py-2 text-gray-700">{r.allotted}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs sm:text-sm text-gray-600 leading-relaxed">
              Government Quota (92.5%), by the candidate&rsquo;s community. The 7.5% government-school
              reservation, special categories and the 15% All India Quota are allotted separately and are not
              in this table; seats left after Round 1 went to lower marks in later rounds. Source:{' '}
              <a
                href={TN_BDS_CUTOFF_2026_SOURCE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0b6d41] underline hover:no-underline"
              >
                {TN_BDS_CUTOFF_2026_SOURCE.authority}, {TN_BDS_CUTOFF_2026_SOURCE.document}
              </a>
              . Read {TN_BDS_CUTOFF_2026_SOURCE.retrieved}.
            </p>
            <p className="mt-3 text-sm sm:text-base">
              <Link
                href="/blog/campus/neet-cutoff-for-bds-2026-category-wise-marks-college-list/"
                className="font-semibold text-[#0b6d41] underline hover:no-underline"
              >
                BDS cut off 2026 for government and private colleges &rarr;
              </Link>
            </p>
          </div>

          {/* 2026-12-09 (Dental Medium top 30): "private dental colleges in tamilnadu" (39 mobile impr @ 12.13,
              page 2) and "self financing dental colleges in tamilnadu" (27 @ 5.85) had no heading - the
              answer sat in a stat card and an FAQ. Same shape as the government block above; names and
              seats from the university matrix, no fee figure (fees: Fee Committee, see the FAQ). */}
          <div id="self-financing" className="mt-8 rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0b6d41] mb-2">
              Private (self-financing) dental colleges in Tamil Nadu &mdash;{' '}
              {TN_BDS_TOTALS.selfFinancingColleges} colleges,{' '}
              {TN_BDS_TOTALS.selfFinancingSeats.toLocaleString('en-IN')} BDS seats
            </h2>
            <p className="answer-capsule text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
              Tamil Nadu has {TN_BDS_TOTALS.selfFinancingColleges} self-financing dental colleges
              affiliated to {TN_BDS_SOURCE.authority} &mdash; the colleges most people mean by private
              dental colleges. Together they hold{' '}
              {TN_BDS_TOTALS.selfFinancingSeats.toLocaleString('en-IN')} of the{' '}
              {TN_BDS_TOTALS.seats.toLocaleString('en-IN')} sanctioned BDS seats for{' '}
              {TN_BDS_SOURCE.academicYear}, split between government-quota and management-quota seats.
              Deemed-to-be universities are private too, but they are not in this list.
            </p>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-gray-800">
              {TN_BDS_COLLEGES.filter((c) => c.kind === 'Self-financing')
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((c) => (
                  <li key={c.code} className={c.code === JKKN_BDS_CODE ? 'font-semibold text-[#0b6d41]' : undefined}>
                    {c.name}, {c.location} &mdash; {c.intake} seats{c.minority ? ' (minority)' : ''}
                  </li>
                ))}
            </ul>
            <p className="mt-3 text-xs sm:text-sm text-gray-600 leading-relaxed">
              Source: {TN_BDS_SOURCE.authority}, {TN_BDS_SOURCE.document}. Retrieved{' '}
              {TN_BDS_SOURCE.retrieved}.
            </p>
          </div>

          <div id="nirf" className="mt-8 rounded-xl border border-[#d4af37]/40 bg-white p-5 sm:p-6">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0b6d41] mb-2">
              Best dental colleges in Tamil Nadu &mdash; what the NIRF 2025 ranking says
            </h2>
            <p className="answer-capsule text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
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
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#0b6d41] text-white text-left">
                    <th className="px-3 py-2">NIRF 2025 rank</th>
                    <th className="px-3 py-2">Institution</th>
                    <th className="px-3 py-2">City</th>
                    <th className="px-3 py-2">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {NIRF_2025_DENTAL_TN.map((r) => (
                    <tr key={r.rank} className="border-b border-gray-200">
                      <td className="px-3 py-2 font-semibold text-[#0b6d41]">#{r.rank}</td>
                      <td className="px-3 py-2 text-gray-900">{r.name}</td>
                      <td className="px-3 py-2 text-gray-700">{r.city}</td>
                      <td className="px-3 py-2 text-gray-700">{r.score.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs sm:text-sm text-gray-600 leading-relaxed">
              Source:{' '}
              <a
                href={NIRF_2025_DENTAL_SOURCE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0b6d41] underline hover:no-underline"
              >
                {NIRF_2025_DENTAL_SOURCE.name}
              </a>
              , {NIRF_2025_DENTAL_SOURCE.publisher}. Retrieved {NIRF_2025_DENTAL_SOURCE.retrieved}.
              The 2026 dental ranking had not been published on that date. For a candidate choosing
              on NEET rank, the four sourced columns in the table above &mdash; government or
              self-financing, sanctioned seats, location and minority status &mdash; decide more
              than a national rank does.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0b6d41] mb-6">
            Questions parents and NEET candidates ask
          </h2>
          <div className="space-y-5">
            {faqs.map((f) => (
              <div key={f.question} className="border-l-4 border-[#0f8f56] pl-4">
                <h3 className="font-semibold text-gray-900 text-base sm:text-lg mb-1.5">
                  {f.question}
                </h3>
                {f.voice ? (
                  <p className="text-sm text-gray-500 mb-1.5">Also asked: {f.voice}</p>
                ) : null}
                <p className="faq-answer text-gray-700 text-sm sm:text-base leading-relaxed">
                  {f.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-[#d4f1e4]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0b6d41] mb-2">
            BDS admission 2027-28 at JKKN Dental College
          </h2>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
            JKKN holds {jkkn.intake} of the {TN_BDS_TOTALS.seats.toLocaleString('en-IN')} sanctioned
            BDS seats in the university&rsquo;s matrix, at Komarapalayam in Namakkal district. Send
            an enquiry, then call or WhatsApp the admissions office for the current fee structure and
            counselling dates.
          </p>
          <DentalEnquiryForm sourcePage="bds-colleges-in-tamil-nadu" />
        </div>
      </section>

      <FloatingWhatsApp />
      <Footer />
    </main>
  );
}
