import { Metadata } from 'next';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/committee/student-council/' },
  title: 'Learner Council | JKKN Dental College',
  description: 'Learner representatives fostering campus life, organizing events, and bridging learners with administration at JKKN Dental College.',
  keywords: 'learner council, learner representatives, campus events, learner leadership, learner activities, JKKN dental college, learner body',
  openGraph: {
    title: 'Learner Council | JKKN Dental College',
    description: 'Learner representatives fostering campus life, organizing events, and bridging learners with administration at JKKN Dental College.',
    url: 'https://dental.jkkn.ac.in/committee/student-council/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function StudentCouncil() {
  const breadcrumbSchema = generateBreadcrumbSchema('/committee/student-council');
  const webPageSchema = generateWebPageSchema({
    title: 'Learner Council - JKKN Dental College',
    description: 'Learner representatives fostering campus life, organizing events, and bridging learners with administration at JKKN Dental College.',
    url: 'https://dental.jkkn.ac.in/committee/student-council/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Learner Council | JKKN Dental College',
    description: 'Learner representatives fostering campus life, organizing events, and bridging learners with administration at JKKN Dental College.',
    url: 'https://dental.jkkn.ac.in/committee/student-council/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={webPageSchema} />
      <StructuredData data={speakableSchema} />
      <Header />

      {/* Page Content */}
      <div className="px-4 sm:px-6 py-9 sm:py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto">

          {/* Page Title */}
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            LEARNER COUNCIL
          </h1>

          {/* View Document Button */}
          <div className="mb-8">
            <a
              href="/pdf/Student-Council-ViewDocument.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              View Document
            </a>
          </div>

          {/* Image Grid */}
          <div className="card-grid">
            {/* Image 1 */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/student-council-1.jpg"
                alt="Learner Council 1"
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 640px"
                className="object-cover"
              />
            </div>

            {/* Image 2 */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/student-council-2.webp"
                alt="Learner Council 2"
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 640px"
                className="object-cover"
              />
            </div>

            {/* Image 3 */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/student-council-3.webp"
                alt="Learner Council 3"
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 640px"
                className="object-cover"
              />
            </div>

            {/* Image 4 */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/student-council-4.jpg"
                alt="Learner Council 4"
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 640px"
                className="object-cover"
              />
            </div>

            {/* Image 5 */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/student-council-5.jpeg"
                alt="Learner Council 5"
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 640px"
                className="object-cover"
              />
            </div>
          </div>

        </div>
      </div>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
