import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/admissions/equitable-opportunity-for-sedg-group/' },
  title: 'Equitable Opportunity for SEDG Group - JKKN Dental College',
  description: 'JKKN Dental College\'s commitment to inclusive education through equitable access for Socio-Economically Disadvantaged Groups per UGC 2024.',
  keywords: 'SEDG group, inclusive education, UGC guidelines, reservation policy, SC ST OBC EWS, JKKN Dental College admission, equitable access, NEP 2020',
  openGraph: {
    title: 'Equitable Opportunity for SEDG Group - JKKN Dental College',
    description: 'JKKN Dental College\'s commitment to inclusive education through equitable access for Socio-Economically Disadvantaged Groups per UGC 2024.',
    url: 'https://dental.jkkn.ac.in/admissions/equitable-opportunity-for-sedg-group/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

const sections = [
  {
    number: '1',
    title: 'Inclusive Admission Policy',
    points: [
      'Adheres to government-mandated reservation policies for SC, ST, OBC, and EWS categories.',
      'Ensures transparency through published admission lists and submission of data to government monitoring bodies.',
    ],
  },
  {
    number: '2',
    title: 'Documentation and Monitoring',
    points: [
      'Maintains comprehensive admission records, government directives, and certified institutional reports.',
      'Tracks seat utilization under reserved categories over the past five years for continual assessment.',
    ],
  },
  {
    number: '3',
    title: 'Transparency and Governance',
    points: [
      'Submits annual reports and extracts to state and central social justice departments.',
      'Displays strong institutional governance through compliance documentation and audit trails.',
    ],
  },
  {
    number: '4',
    title: 'Institutional Commitment to Equity',
    points: [
      'Supports underprivileged learners through accessible admission processes and policy implementation.',
      'Focuses on long-term inclusivity aligned with NEP 2020 and NAAC criteria.',
    ],
  },
];

export default function EquitableOpportunityForSEDGGroup() {
  const breadcrumbSchema = generateBreadcrumbSchema('/admissions/equitable-opportunity-for-sedg-group');
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Equitable Opportunity for SEDG Group - JKKN Dental College',
    description: "JKKN Dental College's commitment to inclusive education through equitable access for Socio-Economically Disadvantaged Groups per UGC 2024.",
    url: 'https://dental.jkkn.ac.in/admissions/equitable-opportunity-for-sedg-group/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main className="overflow-x-hidden w-full">
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={speakableSchema} />
      <Header />

      {/* Hero Banner */}
      <section className="px-4 sm:px-6 py-9 sm:py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-4 flex flex-wrap items-center gap-x-2 text-sm text-[#46564d]">
            <span>Home</span>
            <span>›</span>
            <span className="text-[#032816]">EQUITABLE OPPORTUNITY FOR SEDG GROUP</span>
          </div>
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-5 uppercase">
            EQUITABLE OPPORTUNITY FOR SEDG GROUP
          </h1>
          
          <p className="hero-description max-w-[760px] text-base leading-[1.65] text-[#46564d] sm:text-lg">
            JKKN Dental College is committed to inclusive education by providing equitable access to learners from Socio-Economically Disadvantaged Groups (SEDGs). The following initiatives reflect our alignment with the UGC&apos;s 2024 guidelines:
          </p>
        </div>
      </section>

      <div className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="mx-auto max-w-7xl space-y-4 sm:space-y-6">

          {/* 4 Section Cards */}
          {sections.map((section) => (
            <div
              key={section.number}
              className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]"
            >
              <div className="flex items-center gap-3 border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-3.5 sm:px-7 sm:py-4">
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[10px] bg-white text-base font-bold text-[#0b6d41]">
                  {section.number}
                </div>
                <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">
                  {section.title}
                </h2>
              </div>
              <ul className="px-5 py-5 sm:px-7 sm:py-6 space-y-3">
                {section.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-base leading-[1.6] text-[#46564d]">
                    
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Conclusion */}
          <div className="px-5 py-5 sm:px-7 sm:py-6 bg-white rounded-[14px] border border-[#d9e4dc]">
            <p className="text-base leading-[1.7] text-[#46564d]">
              This integrated approach ensures JKKN Dental College&apos;s alignment with UGC&apos;s vision for empowering disadvantaged learners and promoting inclusive education in higher education institutions.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:gap-4">
            <a
              href="/pdf/Equitable-Opportunity-for-SEDG.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              EQUITABLE OPPORTUNITY FOR SEDGs
            </a>
            <a
              href="/pdf/EQUITABLE-OPPORTUNITY-FOR-SEDG-UGC-Guidelines.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              UGC GUIDELINES
            </a>
          </div>

        </div>
      </div>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
