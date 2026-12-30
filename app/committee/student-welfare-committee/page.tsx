import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { User } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: '/committee/student-welfare-committee/' },
  title: 'Learner Welfare Committee | JKKN Dental College',
  description: 'Dedicated to learner well-being, academic support, and overall welfare. View committee members committed to learner success.',
  keywords: 'learner welfare committee, learner wellbeing, academic support, learner care, welfare programs, JKKN dental college, learner services',
  openGraph: {
    title: 'Learner Welfare Committee | JKKN Dental College',
    description: 'Dedicated to learner well-being, academic support, and overall welfare. View committee members committed to learner success.',
    url: 'https://dental.jkkn.ac.in/committee/student-welfare-committee/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function StudentWelfareCommittee() {
  const breadcrumbSchema = generateBreadcrumbSchema('/committee/student-welfare-committee');
  const webPageSchema = generateWebPageSchema({
    title: 'Learner Welfare Committee - JKKN Dental College',
    description: 'Dedicated to learner well-being, academic support, and overall welfare. View committee members committed to learner success.',
    url: 'https://dental.jkkn.ac.in/committee/student-welfare-committee/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Learner Welfare Committee | JKKN Dental College',
    description: 'Dedicated to learner well-being, academic support, and overall welfare. View committee members committed to learner success.',
    url: 'https://dental.jkkn.ac.in/committee/student-welfare-committee/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  const members = [
    '1 .Managing Director-Mr.Ommsharravana (Chair)',
    '2. C hief Administrative Offi cer- Mr. K. M. Raj endiran',
    '3. Principal-Prof. Dr. Dhanasekar B-( Member secretary)',
    '4. Prof.Dr.Sasirekha',
    '5. Prof.Sai Sadan',
    '6.Dr. Jagadeesh',
    'T.Dr.Chris Susan',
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
            LEARNER WELFARE COMMITTEE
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
