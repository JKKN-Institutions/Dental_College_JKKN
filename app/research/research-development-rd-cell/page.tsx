import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import StructuredData from '@/components/StructuredData';
import { generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/research/research-development-rd-cell/' },
  title: 'Research & Development (R&D) Cell | JKKN Dental College',
  description: 'Promoting innovation, interdisciplinary research, and scientific advancement in dentistry, biomedical sciences, and healthcare excellence.',
  keywords: 'R&D cell, research development, dental research, scientific innovation, biomedical research, research funding, JKKN Dental College',
  openGraph: {
    title: 'Research & Development (R&D) Cell | JKKN Dental College',
    description: 'Promoting innovation, interdisciplinary research, and scientific advancement in dentistry, biomedical sciences, and healthcare excellence.',
    url: 'https://dental.jkkn.ac.in/research/research-development-rd-cell/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

const objectives = [
  'Encourage Research & Innovation – Foster a research-driven academic environment by facilitating high-quality scientific studies.',
  'Support Senior Learner & Learner Research – Provide necessary guidance, funding assistance, and access to advanced research facilities.',
  'Enhance Industry & Academic Collaborations – Strengthen partnerships with universities, research institutions, and healthcare industries.',
  'Promote Publications & Patents – Encourage the publication of research in reputed journals and the development of innovative patents.',
  'Facilitate Ethical Research Practices – Ensure research adheres to national and international ethical guidelines.',
];

const pdfLinks = [
  {
    href: '/pdf/RD-Reimbursement-Policy.pdf',
    label: 'R&D Reimbursement Policy',
  },
  {
    href: '/pdf/RD-Solution-Oriented-Research-and-Entrepreneurship-Policy-BDS.pdf',
    label: 'Solution-Oriented Research and Entrepreneurship Policy BDS',
  },
  {
    href: '/pdf/RD-Solution-Oriented-Research-and-Entrepreneurship-Policy-MDS.pdf',
    label: 'Solution-Oriented Research and Entrepreneurship Policy MDS',
  },
  {
    href: '/pdf/RD-UGC-Guidelines.pdf',
    label: 'UGC Guidelines',
  },
];

export default function ResearchDevelopmentRDCell() {
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Research & Development (R&D) Cell | JKKN Dental College',
    description: 'Promoting innovation, interdisciplinary research, and scientific advancement in dentistry, biomedical sciences, and healthcare excellence.',
    url: 'https://dental.jkkn.ac.in/research/research-development-rd-cell/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main className="overflow-x-hidden w-full">
      <StructuredData data={speakableSchema} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
        { name: 'Research', url: 'https://dental.jkkn.ac.in/research/' },
        { name: 'R&D Cell', url: 'https://dental.jkkn.ac.in/research/research-development-rd-cell/' },
      ]} />
      <Header />

      {/* Hero Banner */}
      <section className="px-4 sm:px-6 py-9 sm:py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="mb-3 text-[13px] font-bold uppercase leading-[1.4] tracking-[0.08em] text-[#0b6d41]">
            JKKN Dental College &amp; Hospital
          </h2>
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4 uppercase">
            RESEARCH &amp; DEVELOPMENT (R&amp;D) CELL
          </h1>
          
          <p className="mb-4 text-base font-medium text-[#032816] sm:text-lg">
            Fostering Innovation &amp; Excellence in Research
          </p>
          <p className="hero-description max-w-[760px] text-base leading-[1.65] text-[#46564d] sm:text-lg">
            At JKKN Dental College &amp; Hospital, research is the driving force behind academic excellence and scientific advancement. Our Research and Development (R&amp;D) Cell is committed to promoting a culture of innovation, interdisciplinary collaboration, and impactful research in dentistry, biomedical sciences, and healthcare. By supporting senior learner and learner-led research initiatives, the R&amp;D Cell plays a vital role in advancing knowledge, improving patient care, and contributing to global scientific progress.
          </p>
        </div>
      </section>

      <div className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto space-y-10">

          {/* Objectives */}
          <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
              <h3 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">
                Objectives of the R&amp;D Cell
              </h3>
            </div>
            <ul className="px-5 py-5 sm:px-7 sm:py-6 space-y-4">
              {objectives.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-base leading-[1.6] text-[#46564d]">
                  <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-[13px] font-bold bg-[#0b6d41] text-white">
                    {i + 1}
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Key Initiatives & Facilities */}
          <div>
            <h3 className="mb-5 text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">
              Key Initiatives &amp; Facilities
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              {pdfLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-[14px] border border-[#d9e4dc] bg-white p-4 text-[#032816] transition-colors hover:border-[#0b6d41] hover:text-[#0b6d41]"
                >
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                    <svg className="h-6 w-6 text-[#0b6d41]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <span className="text-base font-semibold leading-snug">{link.label}</span>
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
