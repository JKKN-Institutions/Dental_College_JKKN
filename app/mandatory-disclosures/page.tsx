import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ArrowRight } from 'lucide-react';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

type HubLink = { label: string; href: string; external?: boolean };

const disclosureLinks: HubLink[] = [
  { label: 'Guidelines on Public Disclosure by HEIs', href: '/pdf/Guidelines-on-Public-Disclosure-by-HEIs-MD.pdf', external: true },
  { label: 'Letter of Undertaking', href: '/pdf/Letter-of-Undertaking-MD.pdf', external: true },
];

const relatedLinks: HubLink[] = [
  { label: 'Annual Report', href: '/about/annual-report' },
  { label: 'Annual Account Statement', href: '/about/annual-account-statement' },
  { label: 'Acts & Statutes', href: '/about/act-statutes' },
  { label: 'IQAC', href: '/iqac' },
];

export const metadata: Metadata = {
  alternates: { canonical: '/mandatory-disclosures/' },
  title: 'Mandatory Disclosures | JKKN Dental College & Hospital',
  description: 'Public disclosure documents published by JKKN Dental College & Hospital, including the guidelines on public disclosure by HEIs and the letter of undertaking.',
  keywords: 'mandatory disclosures, public disclosure, letter of undertaking, HEI guidelines, JKKN dental college',
  openGraph: {
    title: 'Mandatory Disclosures | JKKN Dental College & Hospital',
    description: 'Public disclosure documents published by JKKN Dental College & Hospital.',
    url: 'https://dental.jkkn.ac.in/mandatory-disclosures/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function MandatoryDisclosuresHub() {
  const breadcrumbSchema = generateBreadcrumbSchema('/mandatory-disclosures');
  const webPageSchema = generateWebPageSchema({
    title: 'Mandatory Disclosures - JKKN Dental College & Hospital',
    description: 'Public disclosure documents published by JKKN Dental College & Hospital.',
    url: 'https://dental.jkkn.ac.in/mandatory-disclosures/',
    dateModified: '2026-09-01',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Mandatory Disclosures | JKKN Dental College & Hospital',
    description: 'Public disclosure documents published by JKKN Dental College & Hospital.',
    url: 'https://dental.jkkn.ac.in/mandatory-disclosures/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  const cardClass =
    'flex h-full items-start justify-between gap-3 rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 text-base font-semibold leading-snug text-[#0b6d41] transition-colors hover:border-[#0b6d41]';

  return (
    <main>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={webPageSchema} />
      <StructuredData data={speakableSchema} />
      <Header />

      <div className="px-4 sm:px-6 py-9 sm:py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto">

          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            MANDATORY DISCLOSURES
          </h1>

          <p className="hero-description max-w-[760px] text-base leading-[1.65] text-[#46564d] sm:text-lg mb-8 lg:mb-10">
            This page carries the public disclosure documents published by JKKN Dental College &amp;
            Hospital. Open a document below to read or download it.
          </p>

          <ul className="m-0 mb-12 grid list-none gap-3 p-0 md:grid-cols-2 md:gap-5">
            {disclosureLinks.map((item) => (
              <li key={item.href} className="w-full">
                <a href={item.href} target="_blank" rel="noopener noreferrer" className={cardClass}>
                  {item.label}
                  <ArrowRight className="mt-1 h-4 w-4 flex-shrink-0 text-[#0b6d41]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <h2 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mb-5">
            Related institutional documents
          </h2>

          <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {relatedLinks.map((item) => (
              <li key={item.href} className="w-full">
                <Link href={item.href} className={cardClass}>
                  {item.label}
                  <ArrowRight className="mt-1 h-4 w-4 flex-shrink-0 text-[#0b6d41]" aria-hidden="true" />
                </Link>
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
