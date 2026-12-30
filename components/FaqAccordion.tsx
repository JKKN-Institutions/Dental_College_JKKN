import { faqItems, type FaqItem } from '@/lib/faq';

/**
 * The visible half of a page's FAQ, rendered from the same data the JSON-LD is built from.
 *
 * Deliberately a SERVER component built on <details>/<summary>:
 *   - no useState, so there is no render path on which a question is absent from the HTML;
 *   - collapsed answers stay in the DOM, which is what Google's FAQPage guidance asks for and
 *     what a React conditional render silently breaks;
 *   - no max-height, because the accordion this replaces clipped answers over ~384px.
 *
 * That is the point. GL6-178 existed because visibility depended on component state; here it
 * cannot, so the defect cannot come back on this component.
 */
export default function FaqAccordion({
  items,
  schema,
  title = 'Frequently Asked Questions',
  intro,
  id = 'faq',
  clean = false,
  tight = false,
}: {
  items?: FaqItem[];
  schema?: unknown;
  title?: string;
  intro?: string;
  id?: string;
  /** Homepage look (2026-12-28). Off = the look the other pages have. */
  clean?: boolean;
  /** The block above is white too: no second gap on top. */
  tight?: boolean;
}) {
  const faqs = items ?? faqItems(schema);
  if (!faqs.length) return null;

  return (
    <section id={id} className={clean ? (tight ? 'bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]' : 'bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]') : 'bg-[#FBFBEE] py-14 px-4 sm:py-16'}>
      <div className={clean ? 'max-w-7xl mx-auto' : 'max-w-4xl mx-auto'}>
        <div className={clean ? 'mb-8 lg:mb-12' : 'text-center mb-10'}>
          <span className="block text-[#0b6d41] text-xs sm:text-sm font-bold uppercase tracking-wider mb-3">
            FAQs
          </span>
          <h2 className={clean ? 'text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance' : 'text-2xl sm:text-3xl md:text-4xl font-bold text-[#0b6d41] leading-tight'}>
            {title}
          </h2>
          {intro ? (
            <p className={clean ? 'text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] mt-4' : 'text-gray-600 text-sm sm:text-base leading-relaxed mt-4'}>{intro}</p>
          ) : null}
          {clean ? null : <div className="w-14 h-1 bg-[#ffde59] rounded mx-auto mt-6" />}
        </div>

        <div className={clean ? 'grid gap-3 lg:grid-cols-2 lg:items-start lg:gap-x-6 lg:[&>*:last-child:nth-child(odd)]:col-span-2 text-left' : 'space-y-3 text-left'}>
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className={clean ? 'group bg-white border border-[#d9e4dc] rounded-[14px] overflow-hidden' : 'group bg-white border border-gray-200 rounded-xl overflow-hidden open:border-[#0f8f56] hover:shadow-md transition-shadow duration-300'}
            >
              <summary className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 cursor-pointer list-none min-h-[56px] hover:bg-gray-50 transition-colors duration-200 [&::-webkit-details-marker]:hidden">
                <h3 className={clean ? 'text-base font-semibold text-[#032816] leading-snug' : 'text-sm sm:text-base md:text-lg font-bold text-[#0b6d41] leading-snug'}>
                  {faq.q}
                </h3>
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41] flex-shrink-0 transition-transform duration-300 group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 pb-5 pt-2 sm:px-6 sm:pb-6 border-t border-[#0f8f56]/20">
                <p className={clean ? 'text-[#46564d] text-sm sm:text-base leading-relaxed' : 'text-gray-600 text-sm sm:text-base leading-relaxed'}>{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
