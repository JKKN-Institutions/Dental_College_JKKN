'use client';

import MdsClusterPage from '@/components/mds/MdsClusterPage';
import { TN_MDS_COLLEGES, TN_MDS_TOTALS } from '@/data/tnMdsSeatMatrix';
import { NIRF_2025_DENTAL_SOURCE, NIRF_2025_DENTAL_TN } from '@/data/nirf2025DentalTN';
import { TN_MDS_MATRIX_STATUS } from '@/data/tnMdsSeatMatrixStatus';

export default function MdsCollegesInTamilNadu() {
  const faqs = [
    {
      question: 'How many MDS colleges are there in Tamil Nadu?',
      answer:
        'There are 19 MDS colleges in Tamil Nadu affiliated to The Tamil Nadu Dr. M.G.R. Medical University for 2025-26 — two government and 17 self-financing — holding 435 sanctioned seats between them. Deemed-to-be universities such as Saveetha and SRM are separate and are not part of this list.',
    },
    {
      question: 'Is there a 2026-27 list of MDS colleges in Tamil Nadu?',
      answer: `Not from the university yet. On ${TN_MDS_MATRIX_STATUS.checkedOn}, The Tamil Nadu Dr. M.G.R. Medical University's affiliated-institutions page listed seat matrices for ${TN_MDS_MATRIX_STATUS.yearsListed} only, so the ${TN_MDS_MATRIX_STATUS.latestPublishedYear} list of 19 colleges on this page is the latest it has published. The 2026-27 counselling seats appear in the Selection Committee's round-wise MDS vacancy lists.`,
    },
    {
      question: 'Which are the government MDS colleges in Tamil Nadu?',
      answer:
        'Two: Tamil Nadu Government Dental College and Hospital, Chennai with 42 seats, and Government Dental College & Hospital, Cuddalore with 37 seats. Together they hold 79 of the 435 sanctioned MDS seats.',
    },
    {
      question: 'Which MDS colleges are in the Kongu belt near Erode and Salem?',
      answer:
        'Three of the 19 affiliated colleges sit in Namakkal district: JKKN Dental College & Hospital at Komarapalayam with 18 seats, K.S.R. Institute of Dental Science & Research at Tiruchengode with 20 seats, and Vivekanandha Dental College for Women at Elayampalayam, Tiruchengode with 29 seats.',
    },
    {
      question: 'How do I choose between MDS colleges in Tamil Nadu?',
      answer:
        'Start with the speciality you want, because not every college offers all nine. Then check seat count in that speciality, whether the seat is government or management quota, the distance from home for a three-year full-time course, and the patient load of the attached teaching hospital, since MDS is a clinical degree.',
    },
    {
      question: 'Which are the best or top MDS colleges in Tamil Nadu?',
      answer:
        'No published source ranks MDS programmes. The only published ranking of dental institutions is NIRF, the Ministry of Education\u2019s national framework, and it ranks the institution as a whole, not its MDS course. Its 2025 dental ranking places nine Tamil Nadu institutions in the national top 40: Saveetha (2), SRM Dental College (8), Sri Ramachandra (13), Amrita Coimbatore (14), Meenakshi (16), Sree Balaji (27), Dr. M.G.R. Educational and Research Institute (30), Chettinad (32) and SRM Kattankulathur (39). Most are deemed-to-be universities, which is why they are not in the affiliated table on this page, and JKKN is not in the 2025 list. What is comparable for an MDS candidate is sourced and on this page: how many seats a college holds in the speciality you want, whether it is government or self-financing, and where it is.',
    },
    {
      question: 'Does JKKN Dental College offer MDS?',
      answer:
        'Yes. JKKN Dental College & Hospital, Komarapalayam is one of the 19 affiliated MDS colleges, with 18 sanctioned seats across five specialities — Conservative Dentistry and Endodontics, Orthodontics and Dentofacial Orthopaedics, Prosthodontics and Crown & Bridge, Oral Medicine & Radiology, and Periodontology.',
    },
  ];

  const byDistrictish = [...TN_MDS_COLLEGES]
    .filter((c) => c.location)
    .reduce<Record<string, number>>((acc, c) => {
      const key = c.location.split(',').pop()!.trim();
      acc[key] = (acc[key] || 0) + c.total;
      return acc;
    }, {});
  const areas = Object.entries(byDistrictish).sort((a, b) => b[1] - a[1]);

  return (
    <MdsClusterPage
      slug="colleges-in-tamil-nadu"
      kicker="MDS colleges"
      h1="MDS Colleges in Tamil Nadu — All 19 Affiliated Colleges, 2025-26"
      answer="Nineteen dental colleges in Tamil Nadu are affiliated to The Tamil Nadu Dr. M.G.R. Medical University and sanctioned to run MDS in 2025-26. Two are government colleges with 79 seats; 17 are self-financing with 356. Together they hold 435 seats across nine specialities. JKKN Dental College & Hospital at Komarapalayam, Namakkal district, which publishes this page, is one of the 17 self-financing colleges, with 18 seats in five specialities."
      intro="This is the complete affiliated list, not a shortlist. Each row shows where the college is, whether it is government or self-financing, and how many seats it holds in each of the nine MDS specialities — so a candidate can see at a glance which colleges actually run the branch they want. MDS colleges in Tamil Nadu, MDS colleges in Tamilnadu (the spelling most searches use) and dental colleges in Tamilnadu for MDS are the same list."
      faqs={faqs}
      showSpecialities
      topEnquiry
    >
      <div className="mt-10">
        <h2 className="mb-4 text-[22px] sm:text-[26px] font-semibold text-[#032816] leading-[1.25] tracking-[-0.014em] text-balance">
          Where the {TN_MDS_TOTALS.seats} seats sit
        </h2>
        <p className="mb-5 max-w-3xl text-base text-[#46564d] leading-[1.65]">
          Grouped by the city or district printed in the university&rsquo;s document. One college
          in the matrix carries no address in the source, so it is left out of this grouping
          rather than being placed by guesswork.
        </p>
        <div className="overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white">
          <table className="w-full border-separate border-spacing-0 text-sm sm:text-[15px] [&>tbody>tr:not(:last-child)>*]:border-b [&>tbody>tr>*]:border-[#e3ece6]">
            <thead>
              <tr className="bg-[#e4f3ea] text-left text-[#032816]">
                <th scope="col" className="px-4 py-3 font-semibold">
                  Area
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-right">
                  MDS seats
                </th>
              </tr>
            </thead>
            <tbody>
              {areas.map(([area, seats]) => (
                <tr key={area} className="bg-white hover:bg-[#f3f9f5]">
                  <th scope="row" className="px-4 py-3 text-left font-semibold text-[#032816]">
                    {area}
                  </th>
                  <td className="px-4 py-3 text-right tabular-nums font-semibold text-[#0b6d41]">
                    {seats}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div id="nirf" className="mt-10 scroll-mt-24 rounded-[14px] border border-[#d9e4dc] bg-white p-5 sm:p-7">
        <h2 className="mb-3 text-[22px] sm:text-[26px] font-semibold text-[#032816] leading-[1.25] tracking-[-0.014em] text-balance">
          Best MDS colleges in Tamil Nadu &mdash; what the NIRF 2025 ranking says
        </h2>
        <p className="answer-capsule mb-5 max-w-4xl text-base text-[#46564d] leading-[1.65]">
          No published source ranks MDS programmes. NIRF, the Ministry of Education&rsquo;s national
          framework, ranks the dental institution as a whole and only those that take part in it.
          Its 2025 dental ranking places {NIRF_2025_DENTAL_TN.length} Tamil Nadu institutions in the
          national top {NIRF_2025_DENTAL_SOURCE.topN}, listed below in NIRF order. Most are
          deemed-to-be universities, which is why they are not in the affiliated table on this page,
          and JKKN is not in the 2025 list. For an MDS candidate the comparable figures are the ones
          above: seats in the speciality you want, government or self-financing, and location.
        </p>
        <div className="overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white">
          <table className="phone-cards phone-split w-full border-separate border-spacing-0 text-sm sm:text-[15px] [&>tbody>tr:not(:last-child)>*]:border-b [&>tbody>tr>*]:border-[#e3ece6]">
            <thead>
              <tr className="bg-[#e4f3ea] text-left text-[#032816]">
                <th scope="col" className="px-4 py-3 font-semibold">
                  NIRF 2025 rank
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Institution
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  City
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-right">
                  Score
                </th>
              </tr>
            </thead>
            <tbody>
              {NIRF_2025_DENTAL_TN.map((r) => (
                <tr key={r.rank} className="bg-white hover:bg-[#f3f9f5]">
                  <th scope="row" className="phone-num px-4 py-3 text-left font-semibold text-[#0b6d41]">
                    #{r.rank}
                  </th>
                  <td className="phone-title px-4 py-3 font-semibold text-[#032816]">{r.name}</td>
                  <td data-label="City" className="phone-line px-4 py-3 text-[#46564d]">{r.city}</td>
                  <td data-label="Score" className="phone-line px-4 py-3 text-right tabular-nums text-[#46564d]">
                    {r.score.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-[#5f6b66] leading-relaxed">
          Source:{' '}
          <a
            href={NIRF_2025_DENTAL_SOURCE.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0b6d41] underline underline-offset-[3px] hover:no-underline"
          >
            {NIRF_2025_DENTAL_SOURCE.name}
          </a>
          , {NIRF_2025_DENTAL_SOURCE.publisher}. Retrieved {NIRF_2025_DENTAL_SOURCE.retrieved}. The
          2026 dental ranking had not been published on that date.
        </p>
      </div>
    </MdsClusterPage>
  );
}
