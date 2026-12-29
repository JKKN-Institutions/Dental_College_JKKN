import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { User } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: '/committee/mentoring-committee/' },
  title: 'Mentoring Committee | JKKN Dental College',
  description: 'Providing guidance, support, and mentorship to students and faculty. Fostering personal development and academic excellence.',
  keywords: 'mentoring committee, student mentorship, faculty guidance, personal development, academic support, JKKN dental college, mentor program',
  openGraph: {
    title: 'Mentoring Committee | JKKN Dental College',
    description: 'Providing guidance, support, and mentorship to students and faculty. Fostering personal development and academic excellence.',
    url: 'https://dental.jkkn.ac.in/committee/mentoring-committee/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function MentoringCommittee() {
  const breadcrumbSchema = generateBreadcrumbSchema('/committee/mentoring-committee');
  const webPageSchema = generateWebPageSchema({
    title: 'Mentoring Committee - JKKN Dental College',
    description: 'Providing guidance, support, and mentorship to students and faculty. Fostering personal development and academic excellence.',
    url: 'https://dental.jkkn.ac.in/committee/mentoring-committee/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Mentoring Committee | JKKN Dental College',
    description: 'Providing guidance, support, and mentorship to students and faculty. Fostering personal development and academic excellence.',
    url: 'https://dental.jkkn.ac.in/committee/mentoring-committee/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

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
            MENTORING COMMITTEE
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">

          {/* Description */}
          <div className="max-w-[900px] mb-10">
            <p className="hero-description text-base text-[#46564d] leading-[1.7] sm:text-[17px]">
              The Mentoring Committee is a crucial body within educational institutions focused on providing guidance, support, and mentorship to learners and senior learner members. Comprising experienced senior learners, administrators, and sometimes external experts, the committee fosters a culture of mentorship and personal development. The committee also oversees , promoting professional growth and teaching excellence. It plays a pivotal role in nurturing a positive learning environment, fostering individual growth, and building strong relationships within the educational community. Through mentorship, the committee aims to empower individuals to achieve their full potential and succeed in their academic and professional pursuit.
            </p>
          </div>

          {/* Committee Members */}
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {[
              { label: '1.Chairman', name: 'Dr. B . Dhanasekar' },
              { label: '2.Co-Chairman', name: 'Dr.B. Sasirekha' },
              { label: '3.Executive members', name: 'Dr. Sai Sadan' },
              { label: '4.', name: 'Dr. Santhosh' },
              { label: '5.', name: 'Dr. Dhinesh Kumar.T' },
              { label: '6.', name: 'Dr. Karkuzhali' },
              { label: '7.', name: 'Dr. Venilla' },
            ].map(({ label, name }) => (
              <div key={name} className="flex items-center gap-4 p-4 sm:p-5 bg-white rounded-[14px] border border-[#d9e4dc]">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                  <User className="w-6 h-6 text-[#0b6d41]" />
                </div>
                <div>
                  <p className="mb-0.5 text-[13px] font-semibold uppercase tracking-[0.04em] text-[#0b6d41]">{label}</p>
                  <p className="text-base font-semibold leading-snug text-[#032816]">{name}</p>
                </div>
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
