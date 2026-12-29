import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { User } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: '/committee/library-and-learning-resources-committee/' },
  title: 'Library & Learning Resources Committee | JKKN Dental',
  description: 'Managing library resources and learning facilities. View committee members responsible for academic resources and student learning support.',
  keywords: 'library committee, learning resources, academic library, library management, student resources, JKKN dental college, educational materials',
  openGraph: {
    title: 'Library & Learning Resources Committee | JKKN Dental',
    description: 'Managing library resources and learning facilities. View committee members responsible for academic resources and student learning support.',
    url: 'https://dental.jkkn.ac.in/committee/library-and-learning-resources-committee/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function LibraryAndLearningResourcesCommittee() {
  const breadcrumbSchema = generateBreadcrumbSchema('/committee/library-and-learning-resources-committee');
  const webPageSchema = generateWebPageSchema({
    title: 'Library & Learning Resources Committee - JKKN Dental College',
    description: 'Managing library resources and learning facilities. View committee members responsible for academic resources and student learning support.',
    url: 'https://dental.jkkn.ac.in/committee/library-and-learning-resources-committee/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Library & Learning Resources Committee | JKKN Dental',
    description: 'Managing library resources and learning facilities. View committee members responsible for academic resources and student learning support.',
    url: 'https://dental.jkkn.ac.in/committee/library-and-learning-resources-committee/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  const members = [
    '1 .CONVENER – Principal.Prof.Dr.Dhanasekar B',
    '2. Prof.Dr.B. Sasirekha',
    '3.Dr.Vignesh Kumar ( Member secretary)',
    '4.Dr.T. Dhinesh Kumar',
    '5.Dr. Kalaranjani',
    '6.Librarian-Miss’Kiruthika',
    '7.Dr. Linda',
  ];

  return (
    <main>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={webPageSchema} />
      <StructuredData data={speakableSchema} />
      <Header />

      {/* Hero Banner */}
      <section className="bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance">
            LIBRARY AND LEARNING RESOURCES COMMITTEE
          </h1>
        </div>
      </section>

      {/* Members */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {members.map((member) => (
              <div key={member} className="flex items-center gap-4 p-4 sm:p-5 bg-white rounded-[14px] border border-[#d9e4dc]">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                  <User className="w-6 h-6 text-[#0b6d41]" />
                </div>
                <p className="min-w-0 text-base font-semibold leading-snug text-[#032816] [overflow-wrap:anywhere]">{member}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
