// One line + one button under the opening answer of the BDS / MDS list pages (2026-12-28).
//
// WHY. CRM website leads and GA4, 2026-11-13..12-24: the three list pages had 169 views and 1 lead. On a
// phone their first form sits 4.0-4.3 screens down, after the table, and stays there: whoever searched for
// the list gets the list first (user's rule, 2026-11-06). The Post Basic B.Sc Nursing page took 11 of its
// 29 leads from the button beside its heading, so these pages get such a button too.
// It opens the site's own enquiry form. No fee figure here; the seat counts are JKKN's own rows in the tables.

import EnquiryButton from "@/components/lead/EnquiryButton"

type Props = {
  /** Tags the lead in the CRM as utm_campaign dental-<sourcePage>. */
  sourcePage: string
  /** JKKN's own seats, the same numbers as its row in the table below. */
  text: string
  /** Button label. */
  label: string
  /** Pre-selects the course; leave out when the reader must pick (MDS has 5 specialities). */
  programmeId?: string
}

export default function ListEnquiryLine({ sourcePage, text, label, programmeId }: Props) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2.5">
      <p className="text-[15px] font-semibold text-white">{text}</p>
      <EnquiryButton
        sourcePage={sourcePage}
        programmeId={programmeId}
        fallbackHref={`https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=${sourcePage}`}
        fallbackLabel="Apply Now"
        className="inline-flex min-h-[44px] items-center rounded-lg bg-[#ffde59] px-6 py-2.5 font-semibold text-[#032816] transition-colors duration-300 hover:bg-[#e6c64d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {label}
      </EnquiryButton>
    </div>
  )
}
