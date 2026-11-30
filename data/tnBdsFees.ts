// BDS fees in Tamil Nadu as published by the State, not by any college.
//
// Source: Government of Tamil Nadu, Selection Committee (Directorate of Medical Education and
// Research), "Prospectus for admission to MBBS / BDS degree courses ... 2025-2026 session",
// G.O.(D) No.601, Health and Family Welfare Department, dated 05-06-2025. Read 2026-09-30.
//   p.53  - Government Quota fee, all self-financing dental colleges, "as fixed by the Fee Committee".
//           The figure is NOT published on this site: user's choice 2026-10-29, the site says
//           "As Per Government Norm" for the Government Quota fee everywhere (wording: user, 2026-11-13).
//   p.53  - Government dental colleges, amount paid at allotment: Rs 16,073 (OC/BC/BCM/MBC),
//           Rs 12,073 (SC/SCA/ST).
//   p.146 - Seat split in self-financing colleges: non-minority 65:35, minority 50:50
//           (Government : Management). JKKN is a minority institution (TNMGRMU seat matrix).
//
// This is the 2025-26 prospectus. Say "2025-26" wherever a figure from it is shown.
// 2026-11-30: the 2026-27 prospectus is out (https://tnmedicalselection.net/news/30062026003157.pdf,
// G.O.(D) No.667, 05-06-2026). Re-read there: Government dental college allotment Rs 16,073
// (OC/BC/BCM/MBC) and Rs 12,073 (SC/SCA/ST) - unchanged. The seat split (65:35 / 50:50) was NOT found
// in it, so the link below stays on 2025-26, the document that prints the split the fee page quotes.
// Management Quota fees differ by college; publish only JKKN's own (see the fee-structure page).

export const TN_BDS_FEES = {
  source: {
    authority: 'Selection Committee, Directorate of Medical Education and Research, Government of Tamil Nadu',
    document: 'Prospectus for admission to MBBS / BDS degree courses, 2025-2026 session',
    order: 'G.O.(D) No.601, Health and Family Welfare Department, dated 05-06-2025',
    url: 'https://tnmedicalselection.net/archives/21052026022251051.pdf',
    session: '2025-26',
    retrieved: '2026-09-30',
  },
  governmentCollegeAllotment: { general: 16073, scSt: 12073 },
  seatSplit: { nonMinority: '65:35', minority: '50:50' },
} as const;
