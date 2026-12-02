// Hand-written - NOT generated (tnMdsSeatMatrix.ts is the generated one).
//
// Records the last check of whether The Tamil Nadu Dr. M.G.R. Medical University had published a
// newer MDS sanctioned intake ("seat matrix") than the 2025-2026 one in tnMdsSeatMatrix.ts, and where
// the 2026-27 counselling seats are published instead. Searchers ask for "tn mds seat matrix 2026";
// this lets the MDS seats and MDS colleges pages answer that honestly instead of staying silent.
//
// Checked 2026-12-02 by two routes: the university's affiliated-institutions page links seat
// matrices for 2024-25 and 2025-26 only, and its 2026-27 seat-matrix URL (same pattern as the
// 2025-26 one) returns 404. RE-CHECK AND RE-DATE `checkedOn` on every review. When a 2026-27 matrix
// appears, regenerate tnMdsSeatMatrix.ts from it and rewrite the copy that uses this file.

export const TN_MDS_MATRIX_STATUS = {
  checkedOn: '2 December 2026',
  latestPublishedYear: '2025-26',
  yearsListed: '2024-25 and 2025-26',
  universityPage: 'https://www.tnmgrmu.ac.in/affiliation/affiliated-institutions/',
  counsellingSite: 'https://tnmedicalselection.net/',
  firstVacancyList2026: {
    title: 'Tentative vacancy position for MDS courses 2026-2027 as on 29-08-2026',
    url: 'https://tnmedicalselection.net/news/29082026040644.pdf',
  },
} as const;

/** One answer, used as visible FAQ text on both MDS pages (and so in their FAQPage JSON-LD). */
export const MDS_2026_27_MATRIX_ANSWER =
  `Not from the university yet. On ${TN_MDS_MATRIX_STATUS.checkedOn}, The Tamil Nadu Dr. M.G.R. ` +
  `Medical University's affiliated-institutions page listed seat matrices for ` +
  `${TN_MDS_MATRIX_STATUS.yearsListed} only, so ${TN_MDS_MATRIX_STATUS.latestPublishedYear} is the ` +
  `latest sanctioned MDS intake it has published. For 2026-27 admission, the state Selection Committee ` +
  `publishes round-wise vacancy lists — the seats still open in each counselling round, by college, ` +
  `speciality and community — not a new sanctioned total.`;
