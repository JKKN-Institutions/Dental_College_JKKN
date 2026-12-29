import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FaqAccordion from '@/components/FaqAccordion';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { generateBreadcrumbSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import StructuredData from '@/components/StructuredData';

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is the Capability Enhancement Program at JKKN Dental College?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Capability Enhancement Program at JKKN Dental College is a comprehensive development scheme designed to complement dental education with essential life and professional skills. It includes soft skill development, language and communication training, yoga and wellness, analytical skill development, human value development, personality development, and employability skill development.',
      },
    },
    {
      '@type': 'Question',
      name: 'What skills are developed under the Capability Enhancement Program?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Capability Enhancement Program at JKKN Dental College develops 7 key areas: (1) Soft skills, (2) Language and communication skills, (3) Yoga and wellness, (4) Analytical thinking, (5) Human values, (6) Personality and professional development, and (7) Employability skills. These complement the core BDS and MDS dental curriculum.',
      },
    },
    {
      '@type': 'Question',
      name: 'Why is the Capability Enhancement Program important for dental students?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Dental professionals need more than clinical expertise — effective communication, professional conduct, analytical thinking, and wellness management are critical for patient care and career success. The Capability Enhancement Program at JKKN Dental College ensures graduates are well-rounded professionals, contributing to the college\'s 93.9% placed or in higher studies (2024-25 batch).',
      },
    },
    {
      '@type': 'Question',
      name: 'Is the Capability Enhancement Program mandatory for BDS students?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Capability Enhancement Program is integrated into the student development framework at JKKN Dental College. It is designed to support all students enrolled in the BDS (100 seats) and MDS programs, preparing them for both clinical practice and professional careers.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does the Capability Enhancement Program improve employability?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'By developing communication, analytical, and professional skills alongside dental expertise, the Capability Enhancement Program makes JKKN Dental College graduates more competitive in the job market. The college maintains a 93.9% placed-or-higher-studies rate (2024-25 batch), with graduates placed in leading hospitals and healthcare organizations across India and internationally.',
      },
    },
  ],
};

export const metadata: Metadata = {
  alternates: { canonical: '/academics/capability-enhancement-program/' },
  title: 'Capability Enhancement Program - JKKN Dental College',
  description: 'Comprehensive capability enhancement programs at JKKN Dental College. Soft skills, analytical thinking, and professional development for students. Explore now.',
  keywords: 'capability enhancement, soft skill development, dental student training, professional development, analytical skills, communication skills, employability skills',
  openGraph: {
    title: 'Capability Enhancement Program - JKKN Dental College',
    description: 'Comprehensive capability enhancement programs at JKKN Dental College. Soft skills, analytical thinking, and professional development for students. Explore now.',
    url: 'https://dental.jkkn.ac.in/academics/capability-enhancement-program/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

const programs = [
  'Soft skill development',
  'Language and communication skill development',
  'Yoga and wellness',
  'Analytical skill development',
  'Human value development',
  'Personality and professional development',
  'Employability skill development',
];

export default function CapabilityEnhancementProgram() {
  const breadcrumbSchema = generateBreadcrumbSchema('/academics/capability-enhancement-program/');
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Capability Enhancement Program - JKKN Dental College',
    description: 'Comprehensive capability enhancement programs at JKKN Dental College. Soft skills, analytical thinking, and professional development for students. Explore now.',
    url: 'https://dental.jkkn.ac.in/academics/capability-enhancement-program/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main className="overflow-x-hidden w-full">
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={speakableSchema} />
      <StructuredData data={faqSchema} />
      <Header />

      {/* Hero Banner */}
      <section className="px-4 sm:px-6 py-9 sm:py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="mb-4 flex flex-wrap items-center gap-x-2 text-sm text-[#46564d]">
            <span>Home</span>
            <span>›</span>
            <span className="text-[#032816]">Capability enhancement Program</span>
          </div>

          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-5">
            Capability enhancement Program
          </h1>
          
          <p className="hero-description max-w-[760px] text-base leading-[1.65] text-[#46564d] sm:text-lg">
            1.2 Capability enhancement and development schemes employed by the Institution for learners:
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="card-grid mb-8 lg:mb-10">
            {programs.map((program, index) => (
              <div
                key={index}
                className="flex items-center gap-4 rounded-[14px] border border-[#d9e4dc] bg-white p-4 sm:p-5"
              >
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#0b6d41] text-[15px] font-bold leading-none text-white">
                  {index + 1}
                </div>
                <p className="text-base font-semibold leading-snug text-[#032816]">
                  {program}
                </p>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <a
              href="/pdf/Capability-Enhancement-Program-ViewDocument.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              View Document
            </a>
            <a
              href="/pdf/Capability-Enhancement-Program-NeetQualifiers.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              Neet Qualifiers
            </a>
          </div>
        </div>
      </section>

      <FaqAccordion clean schema={faqSchema} />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
