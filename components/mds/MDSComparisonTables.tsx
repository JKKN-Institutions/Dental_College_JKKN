"use client";

import { TN_MDS_FEES, TN_MDS_FEE_SOURCE } from '@/data/tnMdsFees';

/**
 * MDS Comparison Tables — SEO + AEO featured snippet bait
 *
 * Includes 2 tables:
 * 1. MDS Specializations & Seat Matrix at JKKN
 * 2. MDS Fees Breakdown (Year-wise)
 *
 * FEE DATA IS NO LONGER FROM AGGREGATORS. Table 2 reads data/tnMdsFees.ts, which is
 * GENERATED from the Tamil Nadu Selection Committee's own MDS prospectuses for
 * 2026-2027. The previous table came from aggregator benchmarks (Shiksha,
 * CollegeDunia, Careers360) and was measurably wrong: it published Rs 50,000 to
 * Rs 1,00,000 as government MDS tuition where the prospectus says Rs 30,000, and its
 * prose claimed private fees reach Rs 52 lakh a year against its own table's
 * Rs 18,00,000 maximum. Table 1, JKKN's own seat matrix, is unchanged.
 */

export default function MDSComparisonTables() {
  return (
    <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]" aria-labelledby="mds-comparison-heading">
      <div className="max-w-7xl mx-auto">
        {/* Badge */}
        <div>
          <div className="mb-3">
            <span className="text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em]">MDS Tamil Nadu Data</span>
          </div>
        </div>

        <h2
          id="mds-comparison-heading"
          className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4"
        >
          How JKKN&rsquo;s MDS Seats and Fees Compare
        </h2>
        <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-4">
          JKKN&rsquo;s own seats, speciality by speciality, and what an MDS costs by quota
          across Tamil Nadu. Fees are from the 2026-27 MDS notice.
        </p>
        {/* The full Tamil Nadu list lives on its own page. This heading deliberately does NOT
            say "MDS colleges in Tamil Nadu" - that phrase belongs to the child page, and the
            hub was bidding against it (A-03, redefined 2026-08-24). */}
        <p className="text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
          <a
            href="/academics/details-of-academic-programs/mds/colleges-in-tamil-nadu/"
            className="inline-flex items-center gap-2 text-[#0b6d41] font-semibold underline hover:no-underline"
          >
            See the full list of all 19 MDS colleges in Tamil Nadu &rarr;
          </a>
        </p>

        {/* Table 1: MDS Seat Matrix at JKKN */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-[#0b6d41] mb-4">
            JKKN&rsquo;s 18 MDS Seats, Speciality by Speciality
          </h3>
          <p className="text-[#46564d] mb-6">
            JKKN Dental College offers 18 MDS seats across 5 specialities permitted by the National Dental Commission (NDC), 
            specializations. All programs are 3 years, full-time, and affiliated
            to The Tamil Nadu Dr. M.G.R. Medical University.
          </p>
          <div className="overflow-x-auto rounded-[14px] border border-[#d9e4dc] bg-white">
            <table className="phone-cards w-full text-left border-collapse bg-white text-xs sm:text-base">
              <thead className="bg-[#e4f3ea] text-[#032816]">
                <tr>
                  <th className="p-4 font-bold">Specialization</th>
                  <th className="p-4 font-bold">Seats</th>
                  <th className="p-4 font-bold">Duration</th>
                  <th className="p-4 font-bold">Degree Awarded</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-[#f3f9f5] border-b border-[#d9e4dc]">
                  <td className="p-4 font-semibold">
                    Conservative Dentistry &amp; Endodontics
                  </td>
                  <td data-label="Seats" className="p-4">5</td>
                  <td data-label="Duration" className="p-4">3 Years</td>
                  <td data-label="Degree Awarded" className="p-4">MDS</td>
                </tr>
                <tr className="border-b border-[#d9e4dc]">
                  <td className="p-4 font-semibold">
                    Prosthodontics, Crown &amp; Bridge
                  </td>
                  <td data-label="Seats" className="p-4">3</td>
                  <td data-label="Duration" className="p-4">3 Years</td>
                  <td data-label="Degree Awarded" className="p-4">MDS</td>
                </tr>
                <tr className="bg-[#f3f9f5] border-b border-[#d9e4dc]">
                  <td className="p-4 font-semibold">
                    Periodontics &amp; Oral Implantology
                  </td>
                  <td data-label="Seats" className="p-4">2</td>
                  <td data-label="Duration" className="p-4">3 Years</td>
                  <td data-label="Degree Awarded" className="p-4">MDS</td>
                </tr>
                <tr className="border-b border-[#d9e4dc]">
                  <td className="p-4 font-semibold">
                    Oral Medicine &amp; Radiology
                  </td>
                  <td data-label="Seats" className="p-4">3</td>
                  <td data-label="Duration" className="p-4">3 Years</td>
                  <td data-label="Degree Awarded" className="p-4">MDS</td>
                </tr>
                <tr className="bg-[#f3f9f5] border-b border-[#d9e4dc]">
                  <td className="p-4 font-semibold">
                    Orthodontics &amp; Dentofacial Orthopedics
                  </td>
                  <td data-label="Seats" className="p-4">5</td>
                  <td data-label="Duration" className="p-4">3 Years</td>
                  <td data-label="Degree Awarded" className="p-4">MDS</td>
                </tr>
                <tr className="font-bold bg-[#e4f3ea] text-[#032816]">
                  <td className="p-4">Total MDS Seats</td>
                  <td data-label="Seats" className="p-4">18</td>
                  <td data-label="Duration" className="phone-skip p-4">—</td>
                  <td data-label="Degree Awarded" className="phone-skip p-4">—</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Table 2: MDS Fees Breakdown */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-[#0b6d41] mb-4">
            MDS Course Fees Structure in Tamil Nadu
          </h3>
          <p className="text-[#46564d] mb-4">
            Tamil Nadu&rsquo;s MDS admission prospectuses put the fee in Government Institutions at As Per Government Norm. For every self-financing seat, government quota and
            management or NRI alike, both prospectuses say the tuition is
            &ldquo;as prescribed by the {TN_MDS_FEE_SOURCE.committee}&rdquo; and
            publish no figure at all. The table below therefore carries the
            government&rsquo;s own numbers and nothing else. The self-financing amounts came out
            separately on 28.08.2026, in the{' '}
            <a href="https://tnmedicalselection.net/news/30082026222317.pdf" target="_blank" rel="noopener noreferrer"
               className="text-[#0b6d41] underline hover:no-underline">
              Selection Committee&rsquo;s MDS fee structure notice 2026-27 (PDF)
            </a>
            .
          </p>
          <div className="overflow-x-auto rounded-[14px] border border-[#d9e4dc] bg-white">
            <table className="phone-cards w-full text-left border-collapse bg-white text-xs sm:text-base">
              <thead className="bg-[#e4f3ea] text-[#032816]">
                <tr>
                  <th className="p-4 font-bold">Seat Type</th>
                  <th className="p-4 font-bold">Annual Tuition</th>
                  <th className="p-4 font-bold">Security Deposit</th>
                  <th className="p-4 font-bold">Application Fee</th>
                </tr>
              </thead>
              <tbody>
                {TN_MDS_FEES.map((r, i) => (
                  <tr
                    key={r.id}
                    className={`border-b border-[#d9e4dc] ${
                      i % 2 === 0 ? 'bg-[#f3f9f5]' : ''
                    }`}
                  >
                    <td className="p-4 font-semibold">
                      {r.category}
                      <span className="block mt-0.5 text-xs font-normal text-[#46564d]">
                        {r.seatCategory}
                      </span>
                    </td>
                    <td data-label="Annual Tuition" className="p-4">
                      {r.tuitionIsOfficial ? (
                        <span className="font-semibold">{r.tuitionPerYear}</span>
                      ) : (
                        <span className="text-[#46564d]">{r.tuitionPerYear}</span>
                      )}
                      <span className="block mt-0.5 text-xs text-[#46564d]">
                        {r.clause}
                      </span>
                    </td>
                    <td data-label="Security Deposit" className="p-4">{r.securityDeposit}</td>
                    <td data-label="Application Fee" className="p-4">
                      {r.applicationFee}
                      {r.registrationFee && (
                        <span className="block mt-0.5 text-xs text-[#46564d]">
                          plus {r.registrationFee} at counselling registration
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#46564d] mt-3">
            <strong>Source:</strong> {TN_MDS_FEE_SOURCE.authority} &mdash;{' '}
            {TN_MDS_FEE_SOURCE.gq.label} ({TN_MDS_FEE_SOURCE.gq.order}) and{' '}
            {TN_MDS_FEE_SOURCE.mq.label} ({TN_MDS_FEE_SOURCE.mq.order}).
            Retrieved {TN_MDS_FEE_SOURCE.retrieved} from{' '}
            {TN_MDS_FEE_SOURCE.site}. Security deposit is refundable to
            candidates who get no seat, per the prospectus.
          </p>
          <p className="text-sm text-[#46564d] mt-3 italic">
            No per-college private tuition figure is quoted here because none is
            published in these orders &mdash; the {TN_MDS_FEE_SOURCE.committee}{' '}
            fixes it for each year. JKKN&rsquo;s own Management Quota MDS tuition for
            2026-27 is &#8377;8,50,000 a year, the same in all five specialities, as published
            on its <a href="/fees-structure/" className="underline text-[#0b6d41]">fee structure page</a>;
            its Government Quota fee is As Per Government Norm. Questions: +91 9345855001
            or dental@jkkn.ac.in.
          </p>
        </div>
      </div>
    </section>
  );
}
