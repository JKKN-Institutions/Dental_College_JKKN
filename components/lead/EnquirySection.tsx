// The 3-box enquiry form as a page section (marketing audit L3, 2026-10-21). The 2026-10-21 scan
// of 342 pages found the form on the rival-list pages but not on the pages a parent reads while
// deciding: the 11 city pages, placements, testimonials, gallery, hostel and the AI campus page.
// One component so every one of them shows the same section, tagged by its own sourcePage.

import DentalEnquiryForm from "@/components/lead/DentalEnquiryForm"

type Props = {
  /** Tags the lead in the CRM as utm_campaign dental-<sourcePage>. */
  sourcePage: string
  heading?: string
  subheading?: string
  /** Pre-selected programme id (see lib/dental-programmes.ts). */
  programmeId?: string
  /** Homepage look: a green card on white (2026-12-28). Off = the full-width green band. */
  clean?: boolean
  /** The block above is white too: no second gap on top. */
  tight?: boolean
}

export default function EnquirySection({
  sourcePage,
  heading = "Get BDS / MDS Fee & Admission Details",
  subheading = "Fill your details, then call or WhatsApp our admission team right away.",
  programmeId,
  clean = false,
  tight = false,
}: Props) {
  const head = (
    <>
      <h2 className={clean ? "text-white font-semibold text-2xl lg:text-[38px] leading-[1.18] tracking-[-0.018em] text-balance mb-2 lg:mb-4" : "text-white text-2xl md:text-3xl font-bold text-center mb-2"}>{heading}</h2>
      <p className={clean ? "text-white/80 text-sm sm:text-base lg:text-lg leading-[1.65] text-pretty mb-6 lg:mb-0" : "text-white/80 text-center text-sm mb-8"}>{subheading}</p>
    </>
  )

  return (
    <section className={clean ? (tight ? "bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]" : "bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]") : "bg-gradient-to-br from-[#0b6d41] to-[#0f8f56] py-16"}>
      <div className={clean ? "max-w-7xl mx-auto rounded-[20px] bg-[#0b6d41] p-4 sm:p-8 lg:p-12 lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-center lg:gap-x-14" : "max-w-3xl mx-auto px-4"}>
        {clean ? <div>{head}</div> : head}
        <DentalEnquiryForm sourcePage={sourcePage} defaultProgrammeId={programmeId} />
      </div>
    </section>
  )
}
