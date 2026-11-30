// Tamil Nadu BDS closing marks, 2026-27 session, as allotted by the State - not by any college.
//
// Source: Government of Tamil Nadu, Selection Committee (Directorate of Medical Education and
// Research), "Provisional List of Candidates allotted for MBBS/BDS (Government Quota) Course,
// Session 2026-2027", allotted on 27.08.2026 (Round 1). Read 2026-11-30.
//
// How each figure was made: every BDS row of that list was read, and for each community the
// LOWEST NEET mark among candidates allotted a BDS seat in Round 1 is kept. Community = the
// candidate's own community as printed in the list. Only counts and marks were kept - no names.
// Not in these figures: the 7.5% government-school reservation and the special categories (they
// have their own lists), the 15% All India Quota (MCC), and later rounds (seats left vacant in
// Round 2, Round 3 and the stray rounds went to lower marks).

export const TN_BDS_CUTOFF_2026_SOURCE = {
  authority: 'Selection Committee, Directorate of Medical Education and Research, Government of Tamil Nadu',
  document: 'Provisional list of candidates allotted for MBBS/BDS (Government Quota), 2026-2027 session, Round 1',
  allottedOn: '27.08.2026',
  url: 'https://tnmedicalselection.net/news/27082026021010.pdf',
  retrieved: '2026-11-30',
} as const;

/** Round 1, Government Quota (92.5%), BDS in the 3 government dental colleges. */
export const TN_BDS_GOVT_ROUND1_2026: { community: string; lowestMark: number; allotted: number }[] = [
  { community: 'OC', lowestMark: 523, allotted: 9 },
  { community: 'BC', lowestMark: 513, allotted: 96 },
  { community: 'BCM', lowestMark: 510, allotted: 6 },
  { community: 'MBC & DNC', lowestMark: 512, allotted: 46 },
  { community: 'SC', lowestMark: 456, allotted: 30 },
  { community: 'SCA', lowestMark: 421, allotted: 5 },
  { community: 'ST', lowestMark: 397, allotted: 2 },
];

/** Round 1 (27.08.2026), seats allotted to JKKN Dental College: Government Quota by community, and Management Quota. */
export const JKKN_BDS_ROUND1_2026 = {
  governmentQuota: {
    highestMark: 471,
    lowestMark: 375,
    byCommunity: [
      { community: 'BC', lowestMark: 411, allotted: 22 },
      { community: 'BCM', lowestMark: 420, allotted: 2 },
      { community: 'MBC & DNC', lowestMark: 405, allotted: 13 },
      { community: 'SC', lowestMark: 392, allotted: 8 },
      { community: 'SCA', lowestMark: 375, allotted: 1 },
    ],
  },
  managementQuota: { allotted: 50, lowestMark: 278 },
  managementQuotaSource: 'https://tnmedicalselection.net/news/27082026020858.pdf',
} as const;

const jg = JKKN_BDS_ROUND1_2026.governmentQuota;
/** The one answer to "What is the NEET cutoff for JKKN Dental College?" - homepage, FAQ page, BDS page, admission criteria. */
export const JKKN_BDS_CUTOFF_2026_ANSWER =
  `In 2026, Round 1 of Tamil Nadu counselling (Selection Committee allotment lists, ${TN_BDS_CUTOFF_2026_SOURCE.allottedOn}) ` +
  `filled JKKN's government-quota BDS seats at NEET marks from ${jg.highestMark} down to ${jg.lowestMark} - lowest by community: ` +
  jg.byCommunity.map((c) => `${c.community} ${c.lowestMark}`).join(', ') +
  `. Management-quota seats went down to ${JKKN_BDS_ROUND1_2026.managementQuota.lowestMark}. ` +
  `Seats left after Round 1 went to lower marks in later rounds.`;
