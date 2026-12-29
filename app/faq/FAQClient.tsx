'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import EnquirySection from '@/components/lead/EnquirySection';
import { faqCategories } from './faqData';

function CategoryAccordion({ category }: { category: (typeof faqCategories)[0] }) {
  return (
    <div className="grid gap-3 text-left lg:grid-cols-2 lg:items-start lg:gap-x-6 lg:[&>*:last-child:nth-child(odd)]:col-span-2">
      {category.faqs.map((faq) => (
        <details
          key={faq.question}
          className="group overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white"
        >
          <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-200 hover:bg-[#f3f9f5] sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
            <h3 className="text-base font-semibold leading-snug text-[#032816]">
              {faq.question}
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
          <div className="border-t border-[#d9e4dc] px-5 pb-5 pt-3 sm:px-6 sm:pb-6">
            <p className="text-[15px] leading-[1.65] text-[#46564d] sm:text-base">{faq.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

export default function FAQClient() {
  const [activeCategory, setActiveCategory] = useState('about');

  return (
    <main className="overflow-x-hidden w-full">
      <Header />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="border-b border-[#d9e4dc] bg-white px-4 py-3 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <a href="/" className="text-[#46564d] transition-colors hover:text-[#0b6d41]">
                Home
              </a>
            </li>
            <li className="select-none text-[#46564d]">/</li>
            <li className="font-medium text-[#032816]" aria-current="page">
              FAQ
            </li>
          </ol>
        </div>
      </nav>

      {/* Hero Banner */}
      <section className="bg-white px-4 sm:px-6 pt-9 pb-5 sm:pt-12 sm:pb-7 lg:pt-16">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 max-w-[760px] text-base leading-[1.65] text-[#46564d] sm:text-lg">
            Everything you need to know about JKKN Dental College &amp; Hospital — admissions, programs, fees, facilities, and more.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white px-4 pb-12 sm:px-6 sm:pb-16 lg:pb-[72px]">
        <div className="mx-auto max-w-7xl">

          {/* Category Tabs */}
          <div className="mb-8 grid grid-cols-2 gap-2 sm:mb-10 sm:flex sm:flex-wrap sm:gap-2.5">
            {faqCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`min-h-[44px] rounded-[10px] border px-2 py-2 text-sm font-semibold leading-tight transition-colors duration-200 sm:px-4 sm:text-[15px] ${
                  activeCategory === cat.id
                    ? 'bg-[#0b6d41] text-white border-[#0b6d41]'
                    : 'border-[#d9e4dc] bg-[#f3f9f5] text-[#0b6d41] hover:border-[#0b6d41]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Every category is rendered; the tab only chooses which one is SHOWN.
              GL6-178: rendering just the active one kept 43 of 54 declared questions out
              of the served HTML while the FAQPage schema still promised them. */}
          <div>
            {faqCategories.map((cat) => (
              <div key={cat.id} className={cat.id === activeCategory ? 'block' : 'hidden'}>
                <h2 className="mb-5 text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">{cat.label}</h2>
                <CategoryAccordion category={cat} />
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-10 rounded-[14px] bg-[#e4f3ea] p-5 sm:p-8 lg:mt-14 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-x-10">
            <h3 className="mb-1.5 text-lg font-semibold leading-snug text-[#032816] sm:text-xl lg:col-start-1">
              Still have questions?
            </h3>
            <p className="mb-5 text-base leading-[1.6] text-[#46564d] lg:col-start-1 lg:mb-0">
              Our admissions team is available Monday to Saturday, 9:00 AM to 5:00 PM.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <a
                href="tel:+919345855001"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-[#ffde59] px-6 py-2.5 text-center text-base font-bold text-[#032816] transition-colors hover:bg-[#e6c64d]"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +91 93458 55001
              </a>
              <a
                href="mailto:dental@jkkn.ac.in"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                dental@jkkn.ac.in
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* Enquiry form (user's call 2026-11-13): a parent who read the FAQ and still has a question. */}
      <EnquirySection clean tight sourcePage="faq" />

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
