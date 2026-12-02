// NEET (UG) 2026 qualifying marks - national, set by NTA, not by any state or college.
//
// Source: National Testing Agency, "Key Data Points of NEET (UG) over Years" (signed by the Director,
// NEET, uploaded 16-07-2026), table 8 "category-wise number of candidates qualified". The PDF is a
// scan; the figures were read from its page images on 2026-12-02.
//   2026: UR/EWS (>= 50th percentile) 715-213, OBC / SC / ST (>= 40th percentile) 212-177,
//         UR/EWS & PwBD (>= 45th) 212-194, OBC / SC / ST & PwBD (>= 40th) 193-177.
//   For comparison, 2025 was 686-144 and 143-113 - the figures /namakkal/ wrongly labelled "NEET 2026"
//   until 2026-12-02.
// The exam that counted in 2026 was the re-examination of 21 June 2026 (NTA notice
// Notice_20260621193322.pdf). The qualifying mark changes every year - never reuse it for 2027.

export const NEET_UG_2026_QUALIFYING = {
  generalEws: 213,
  obcScSt: 177,
  examDate: '21 June 2026',
  source: {
    name: 'NTA — Key Data Points of NEET (UG) over Years (2026)',
    url: 'https://cdnbbsr.s3waas.gov.in/s37bc1ec1d9c3426357e69acd5bf320061/uploads/2026/07/202607161539405935.pdf',
    published: '16 July 2026',
  },
  reExamNotice: 'https://nta.ac.in/Download/Notice/Notice_20260621193322.pdf',
} as const;

export const NEET_UG_2026_QUALIFYING_LINE =
  `NEET (UG) 2026 qualifying marks, set by NTA: General / EWS ${NEET_UG_2026_QUALIFYING.generalEws} and above ` +
  `(50th percentile), OBC / SC / ST ${NEET_UG_2026_QUALIFYING.obcScSt} and above (40th percentile). ` +
  `The exam that counted was the re-examination held on ${NEET_UG_2026_QUALIFYING.examDate}.`;
