import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import EnquirySection from '@/components/lead/EnquirySection';

export const metadata: Metadata = {
  title: 'Student Testimonials | JKKN Dental College & Hospital',
  description:
    'Hear from BDS and MDS graduates of JKKN Dental College & Hospital about their clinical training, placement support, and career outcomes.',
  openGraph: {
    title: 'Student Testimonials | JKKN Dental College & Hospital',
    description:
      'Real experiences from BDS and MDS graduates — clinical exposure, placement support, and career outcomes at JKKN Dental College.',
    url: 'https://dental.jkkn.ac.in/testimonials/',
    siteName: 'JKKN Dental College & Hospital',
    type: 'website',
  },
  alternates: {
    canonical: 'https://dental.jkkn.ac.in/testimonials/',
  },
};

const breadcrumbItems = [
  { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
  { name: 'Testimonials', url: 'https://dental.jkkn.ac.in/testimonials/' },
];


// Alumni testimonials are published only when the CDC holds a consented, verified quote
// on record. Three unverified placeholder testimonials were removed on 2026-09-12.
const testimonials: { quote: string; name: string; role: string; programme: string }[] = [];

export default function TestimonialsPage() {
  return (
    <>
      <BreadcrumbSchema items={breadcrumbItems} />
      <Header />

      <main>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="border-b border-[#d9e4dc] bg-white px-4 sm:px-6">
          <div className="mx-auto max-w-7xl py-3">
            <ol className="flex items-center gap-2 text-sm text-[#46564d]">
              <li>
                <Link href="/" className="hover:text-[#0b6d41] transition-colors">
                  Home
                </Link>
              </li>
              <li className="text-[#46564d]">/</li>
              <li className="text-[#032816] font-medium">Testimonials</li>
            </ol>
          </div>
        </nav>

        {/* Hero */}
        <section className="bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
          <div className="max-w-7xl mx-auto">
            <span className="mb-3 block text-[13px] font-bold uppercase tracking-[0.08em] text-[#0b6d41]">LEARNER VOICES</span>
            <h1
              className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4"
            >
              What Our Graduates Say
            </h1>
            <p className="max-w-[760px] text-base leading-[1.65] text-[#46564d] sm:text-lg">
              Hear directly from BDS and MDS alumni about their experience — clinical training, placement support, and
              the career foundation they built at JKKN Dental College &amp; Hospital.
            </p>
          </div>
        </section>

        {/* Testimonials Grid */}
        <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
          <div className="max-w-7xl mx-auto">
            {testimonials.length === 0 && (
              <p className="rounded-[14px] border border-[#d9e4dc] bg-white p-5 text-base leading-[1.65] text-[#46564d] sm:p-7 sm:text-lg">
                Alumni stories are on the way. Our Career Development Centre is collecting
                consented graduate interviews.
              </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <article
                  key={t.name}
                  className="p-6 flex flex-col bg-white rounded-[14px] border border-[#d9e4dc]"
                >
                  <div className="text-5xl text-[#0b6d41] font-serif leading-none mb-3 select-none">&ldquo;</div>
                  <p className="text-[#46564d] text-sm leading-relaxed italic flex-1 mb-6">{t.quote}</p>
                  <div className="border-t border-[#d9e4dc] pt-4">
                    <p className="font-bold text-[#032816] text-sm">{t.name}</p>
                    <p className="text-[#46564d] text-xs mt-0.5">{t.role}</p>
                    <span className="inline-block mt-2 text-xs font-semibold text-[#0b6d41] bg-[#f3f9f5] border border-[#d9e4dc] rounded-full px-3 py-0.5">
                      {t.programme}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#e4f3ea] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
              Begin Your Journey at JKKN
            </h2>
            <p className="mb-8 max-w-[680px] text-base leading-[1.65] text-[#46564d] lg:text-lg">
              Join a college where clinical exposure, research culture, and placement support work together for your
              career — just as they did for our alumni.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=testimonials"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center font-bold"
              >
                Enquire for 2027-28
              </a>
              <Link
                href="/admissions/"
                className="rounded-[10px] border-[1.5px] border-[#0b6d41] px-6 py-3.5 text-center text-base font-bold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white sm:px-8"
              >
                Admission Process
              </Link>
            </div>
          </div>
        </section>

        {/* Enquiry form (marketing audit L3, 2026-10-21). */}
        <EnquirySection
          clean
          sourcePage="testimonials"
          heading="Talk to Our Admission Team"
          subheading="Ask anything about BDS / MDS, fees or hostel. Call or WhatsApp us right after the form."
        />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
