/**
 * Admission-cycle wording for posts that are written in MyJKKN (2026-12-23).
 *
 * Tamil Nadu's 2026-27 BDS / MDS counselling ended on 28 November 2026, so posts that tell a
 * reader what to do next now speak about 2027-28. The posts live in MyJKKN, not in this repo, so
 * the wording is corrected when a post is read. A pair whose old text is no longer in the post
 * (because someone edited it in MyJKKN) simply does nothing.
 *
 * Deliberately NOT touched: marks, cut-offs, fees and other published 2026 figures - above all the
 * "NEET cutoff for BDS 2026" post, whose numbers are the real 2026 allotment.
 */
type Pair = readonly [from: string, to: string];

const mds = (title: string, career: string): Pair[] => [
  [`${title} 2026: `, `${title} 2027: `],
  ['NEET-MDS Cutoff 2026', 'NEET-MDS 2027 Qualifying Percentile'],
  ['before 31 Mar 2026', 'before 31 March of the admission year'],
  ['Valid NEET-MDS 2026 score', 'Valid NEET-MDS 2027 score'],
  ['Admission Process 2026', 'Admission Process 2027-28'],
  ['Appear for NEET-MDS 2026', 'Appear for NEET-MDS 2027'],
  [`Career &amp; Salary After ${career} 2026`, `Career &amp; Salary After ${career}`],
];

export const ADMISSION_YEAR_FIXES: Readonly<Record<string, readonly Pair[]>> = {
  'mds-oral-medicine-radiology-2026-complete-course-guide': mds('MDS Oral Medicine & Radiology', 'MDS Oral Medicine'),
  'mds-conservative-dentistry-endodontics-2026-complete-guide': mds('MDS Conservative Dentistry & Endodontics', 'MDS Endodontics'),
  'mds-periodontics-2026-eligibility-fees-career-guide': mds('MDS Periodontics', 'MDS Periodontics'),
  'mds-prosthodontics-2026-eligibility-fees-career-guide': mds('MDS Prosthodontics', 'MDS Prosthodontics'),
  'mds-orthodontics-2026-eligibility-fees-syllabus-career-guide': [
    ...mds('MDS Orthodontics', 'MDS Orthodontics'),
    ['lucrative dental specialisation in 2026.', 'lucrative dental specialisation.'],
  ],
  'bds-course-2026-eligibility-fees-syllabus-career-a-complete-guide': [
    ['BDS Course 2026: ', 'BDS Course 2027: '],
    ['(BDS) program in 2026', '(BDS) program in 2027'],
    ['NEET-UG Cutoff 2026', 'NEET-UG 2027 Qualifying Percentile'],
    [
      'To be eligible for BDS in 2026 you need',
      'To be eligible for BDS in 2027 you need',
    ],
    [
      'age 17 by 31 December 2026, and a NEET (UG) 2026 qualifying score: 213 for General / EWS or 177 for OBC / SC / ST, set by NTA.',
      'age 17 by 31 December of the admission year, and a NEET (UG) 2027 qualifying score. In 2026 the qualifying marks set by NTA were 213 for General / EWS and 177 for OBC / SC / ST.',
    ],
    ['eligible for BDS admission in 2026,', 'eligible for BDS admission in 2027,'],
    ['Valid NEET-UG 2026 score', 'Valid NEET-UG 2027 score'],
    ['on or before 31 Dec 2026', 'on or before 31 December of the admission year'],
    ['Admission Process 2026', 'Admission Process 2027-28'],
    ['Appear for NEET-UG 2026', 'Appear for NEET-UG 2027'],
    ['attempt NEET-UG (typically held in May 2026)', 'attempt NEET-UG 2027 (NTA announces the exam date)'],
    ['Career &amp; Salary After BDS in 2026', 'Career &amp; Salary After BDS'],
  ],
  'bds-admission-counselling-process-tamil-nadu-2026': [
    ['BDS Admission 2026', 'BDS Admission 2027-28'],
    ['after NEET-UG 2026', 'after NEET-UG 2027'],
    ['When does BDS counselling 2026 start', 'When does BDS counselling 2027 start'],
  ],
  'dental-implant-courses-in-india-training-fees-career-scope': [
    ['available for 2026 admissions', 'available for 2027-28 admission'],
    ['Admission 2026 —', 'Admission 2027-28 —'],
  ],
  'dental-college-near-erode-salem-admission-fees-comparison': [
    ['Admission Timeline (2026)', 'Admission Timeline (usual months; official 2027 dates come from NTA and the Selection Committee)'],
    ['<p>May 2026</p>', '<p>May</p>'],
    ['<p>June 2026</p>', '<p>June</p>'],
    ['<p>July 2026</p>', '<p>July</p>'],
    ['<p>July-August 2026</p>', '<p>July-August</p>'],
    ['<p>August-September 2026</p>', '<p>August-September</p>'],
    ['<p>September 2026</p>', '<p>September</p>'],
  ],
  'bds-vs-mbbs-salary-scope-which-is-better-after-neet': [
    ['Admission details for 2026 are', 'Admission details for 2027-28 are'],
  ],
  'why-study-bds-12-reasons-dentistry-is-a-smart-career-choice': [
    ['Is BDS Worth Studying in 2026?', 'Is BDS Worth Studying in 2027?'],
    ['strong career choice in 2026.', 'strong career choice in 2027.'],
    ['choosing BDS makes sense in 2026,', 'choosing BDS makes sense in 2027,'],
  ],
  'neet-cutoff-for-bds-2026-category-wise-marks-college-list': [
    // the link to our own admission page and the "how to apply" steps; every mark stays 2026
    ['>BDS admission 2026-27 at JKKN</a>', '>BDS admission 2027-28 at JKKN</a>'],
    [
      'from the beginning of the exam year.</p>',
      'from the beginning of the exam year. The months below are the usual ones; the official 2027 dates come from NTA, MCC and the Selection Committee.</p>',
    ],
    ['Examination (January – May 2026)', 'Examination (usually January – May)'],
    ['Appear for the exam in May 2026.', 'Appear for the exam on the date NTA announces.'],
    ['Score Download (June 2026)', 'Score Download (usually June)'],
    ['MCC (July – August 2026)', 'MCC (usually July – August)'],
    ['DME Tamil Nadu (August – September 2026)', 'DME Tamil Nadu (usually August – September)'],
  ],
};

/** The same text with the admission cycle moved to 2027-28; null / undefined stay as they are. */
export function withAdmissionYear<T extends string | null | undefined>(slug: string, text: T): T {
  const pairs = ADMISSION_YEAR_FIXES[slug];
  if (!pairs || !text) return text;
  return pairs.reduce<string>((out, [from, to]) => out.split(from).join(to), text) as T;
}
