import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ArrowRight } from 'lucide-react';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

type HubLink = { label: string; href: string; description: string; external?: boolean };

const infoLinks: HubLink[] = [
  {
    label: 'Right to Information (RTI)',
    href: '/information-center/right-to-information-rti',
    description: 'The RTI disclosure published by the college, with the officers a request is addressed to.',
  },
  {
    label: 'Blog',
    href: '/blog',
    description: 'Articles on BDS and MDS admission, counselling, fees, campus life and dental careers.',
  },
  {
    label: 'FAQs',
    href: '/faq',
    description: 'Answers to the questions asked most often by applicants and parents.',
  },
  {
    label: 'Careers',
    href: '/careers',
    description: 'Current openings at JKKN Dental College & Hospital.',
  },
];

export const metadata: Metadata = {
  alternates: { canonical: '/information-center/' },
  title: 'Information Center | JKKN Dental College & Hospital',
  description: 'Information Center for JKKN Dental College & Hospital - right to information, blog articles, frequently asked questions and current career openings.',
  keywords: 'information center, right to information, RTI, blog, FAQ, careers, JKKN dental college',
  openGraph: {
    title: 'Information Center | JKKN Dental College & Hospital',
    description: 'Right to information, blog articles, frequently asked questions and current career openings.',
    url: 'https://dental.jkkn.ac.in/information-center/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function InformationCenterHub() {
  const breadcrumbSchema = generateBreadcrumbSchema('/information-center');
  const webPageSchema = generateWebPageSchema({
    title: 'Information Center - JKKN Dental College & Hospital',
    description: 'Right to information, blog articles, frequently asked questions and current career openings.',
    url: 'https://dental.jkkn.ac.in/information-center/',
    dateModified: '2026-09-01',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Information Center | JKKN Dental College & Hospital',
    description: 'Right to information, blog articles, frequently asked questions and current career openings.',
    url: 'https://dental.jkkn.ac.in/information-center/',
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
            INFORMATION CENTER
          </h1>

          <p className="hero-description max-w-[760px] text-base leading-[1.65] text-[#46564d] sm:text-lg mb-8 lg:mb-10">
            This page collects the information JKKN Dental College &amp; Hospital publishes for
            learners, parents and visitors. Choose a section below.
          </p>

          <ul className="card-grid m-0 list-none p-0">
            {infoLinks.map((item) => (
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
