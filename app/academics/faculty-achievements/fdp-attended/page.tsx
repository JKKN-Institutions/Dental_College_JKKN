import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { generateBreadcrumbSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import StructuredData from '@/components/StructuredData';

export const metadata: Metadata = {
  alternates: { canonical: '/academics/faculty-achievements/fdp-attended/' },
  title: 'Faculty Development Programs Attended - JKKN Dental College',
  description: 'View FDP attended by JKKN Dental College faculty members. Committed to continuous professional development and educational excellence. Learn more.',
  keywords: 'faculty development program, FDP attended, faculty training, professional development, dental faculty achievements, JKKN faculty, academic excellence',
  openGraph: {
    title: 'Faculty Development Programs Attended - JKKN Dental College',
    description: 'View FDP attended by JKKN Dental College faculty members. Committed to continuous professional development and educational excellence. Learn more.',
    url: 'https://dental.jkkn.ac.in/academics/faculty-achievements/fdp-attended/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function FdpAttended() {
  const breadcrumbSchema = generateBreadcrumbSchema('/academics/faculty-achievements/fdp-attended/');
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Faculty Development Programs Attended - JKKN Dental College',
    description: 'View FDP attended by JKKN Dental College faculty members. Committed to continuous professional development and educational excellence. Learn more.',
    url: 'https://dental.jkkn.ac.in/academics/faculty-achievements/fdp-attended/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main className="overflow-x-hidden w-full">
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={speakableSchema} />
      <Header />

      {/* Page Content */}
      <div className="px-4 sm:px-6 py-9 sm:py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Title */}
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            FDP ATTENDED
          </h1>

          {/* View Document Button */}
          <a
            href="#"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
          >
            View Document
          </a>
        </div>
      </div>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
