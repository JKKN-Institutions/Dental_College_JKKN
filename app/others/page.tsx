import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ArrowRight } from 'lucide-react';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

type HubLink = { label: string; href: string; description: string; external?: boolean };

const otherLinks: HubLink[] = [
  {
    label: 'Careers',
    href: '/careers/',
    description: 'Current openings at JKKN Dental College & Hospital.',
  },
  {
    label: 'Patient Safety Manual',
    href: '/pdf/PATIENT-SAFETY-MANUAL.pdf',
    description: 'The patient safety manual published by the college hospital.',
    external: true,
  },
  {
    label: 'Outreach',
    href: 'https://outreach.dental.jkkn.ac.in/',
    description: 'Community outreach activities run by the college hospital.',
    external: true,
  },
];

export const metadata: Metadata = {
  alternates: { canonical: '/others/' },
  title: 'Others | JKKN Dental College & Hospital',
  description: 'Other sections of JKKN Dental College & Hospital - senior learners, careers, the patient safety manual and community outreach.',
  keywords: 'senior learners, careers, patient safety manual, outreach, JKKN dental college',
  openGraph: {
    title: 'Others | JKKN Dental College & Hospital',
    description: 'Senior learners, careers, the patient safety manual and community outreach.',
    url: 'https://dental.jkkn.ac.in/others/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function OthersHub() {
  const breadcrumbSchema = generateBreadcrumbSchema('/others');
  const webPageSchema = generateWebPageSchema({
    title: 'Others - JKKN Dental College & Hospital',
    description: 'Senior learners, careers, the patient safety manual and community outreach.',
    url: 'https://dental.jkkn.ac.in/others/',
    dateModified: '2026-09-01',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Others | JKKN Dental College & Hospital',
    description: 'Senior learners, careers, the patient safety manual and community outreach.',
    url: 'https://dental.jkkn.ac.in/others/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  const cardClass =
    'block h-full rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 transition-colors hover:border-[#0b6d41] sm:p-6';

  return (
    <main>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={webPageSchema} />
      <StructuredData data={speakableSchema} />
      <Header />

      <div className="px-4 sm:px-6 py-9 sm:py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto">

          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            OTHERS
          </h1>

          <p className="hero-description max-w-[760px] text-base leading-[1.65] text-[#46564d] sm:text-lg mb-8 lg:mb-10">
            This page groups the sections of the JKKN Dental College &amp; Hospital site that do not
            sit under academics, admissions or facilities.
          </p>

          <ul className="card-grid m-0 list-none p-0">
            {otherLinks.map((item) => (
              <li key={item.href} className="w-full">
                {item.external ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className={cardClass}>
                    <span className="mb-1.5 flex items-start justify-between gap-3 text-lg font-semibold leading-snug text-[#0b6d41]">{item.label}<ArrowRight className="mt-1 h-4 w-4 flex-shrink-0 text-[#0b6d41]" aria-hidden="true" /></span>
                    <span className="block text-[15px] leading-[1.6] text-[#46564d]">{item.description}</span>
                  </a>
                ) : (
                  <Link href={item.href} className={cardClass}>
                    <span className="mb-1.5 flex items-start justify-between gap-3 text-lg font-semibold leading-snug text-[#0b6d41]">{item.label}<ArrowRight className="mt-1 h-4 w-4 flex-shrink-0 text-[#0b6d41]" aria-hidden="true" /></span>
                    <span className="block text-[15px] leading-[1.6] text-[#46564d]">{item.description}</span>
                  </Link>
                )}
              </li>
            ))}
          </ul>

        </div>
      </div>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
