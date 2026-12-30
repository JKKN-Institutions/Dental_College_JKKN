'use client';

import { useState } from 'react';
import { homeFaqs } from '@/data/homeFaqs';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = homeFaqs;
  // Two fixed columns on a laptop, one list on a phone. Not CSS `columns`: that re-balances when an answer
  // opens, and the question just clicked jumps to the other side (seen in the Design 1 check, 2026-12-28).
  const half = Math.ceil(faqs.length / 2);
  const columns = [faqs.slice(0, half), faqs.slice(half)];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="[content-visibility:auto] [contain-intrinsic-height:auto_1578px] md:[contain-intrinsic-height:auto_1457px] lg:[contain-intrinsic-height:auto_910px] px-4 sm:px-6 py-14 sm:py-[72px] lg:py-24 bg-[#f3f9f5]">

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 lg:mb-12">
          <span className="block text-[#0b6d41] text-[13px] leading-[1.4] font-bold uppercase tracking-[0.08em] mb-3">FAQS</span>
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] mb-4 text-balance">
            Frequently Asked Questions
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty">
            Find answers to common questions about admissions, programs, and campus life.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="grid gap-3 lg:grid-cols-2 lg:items-start lg:gap-x-6">
          {columns.map((column, side) => (
            <div key={side} className="grid gap-3">
              {column.map((faq, i) => {
                const index = side * half + i;
                return (
                  <div
                    key={index}
                    className="bg-white border border-[#d9e4dc] rounded-[14px] overflow-hidden"
                  >
                    {/* Question */}
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full flex items-center justify-between p-4 sm:p-5 md:p-6 text-left hover:bg-gray-50 active:bg-gray-100 transition-colors duration-200 min-h-[56px] sm:min-h-[64px] touch-manipulation"
                    >
                      <h4 className="text-base font-semibold text-[#032816] pr-3 sm:pr-4 leading-snug">
                        {faq.question}
                      </h4>
                      <div className="flex-shrink-0">
                        {openIndex === index ? (
                          <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                          </svg>
                        ) : (
                          <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#0b6d41]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        )}
                      </div>
                    </button>

                    {/* Answer — always in DOM for SEO crawlers, collapsed visually when closed */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                    >
                      <div className="px-4 sm:px-5 md:px-6 pb-4 sm:pb-5 md:pb-6">
                        <p className="text-[#46564d] leading-relaxed text-sm sm:text-base">
                          {faq.answer}
                          {faq.link && (
                            <>
                              {' '}
                              <a href={faq.link.href} className="text-[#0b6d41] hover:underline font-medium">
                                {faq.link.label}
                              </a>
                              .
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
