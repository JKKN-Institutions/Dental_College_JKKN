import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { User } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: '/committee/disciplinary-committee/' },
  title: 'Disciplinary Committee | JKKN Dental College',
  description: 'Maintaining discipline and enforcing codes of conduct to create a safe and respectful learning environment at JKKN Dental College.',
  keywords: 'disciplinary committee, student discipline, code of conduct, institutional rules, student accountability, JKKN dental college',
  openGraph: {
    title: 'Disciplinary Committee | JKKN Dental College',
    description: 'Maintaining discipline and enforcing codes of conduct to create a safe and respectful learning environment at JKKN Dental College.',
    url: 'https://dental.jkkn.ac.in/committee/disciplinary-committee/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function DisciplinaryCommittee() {
  const breadcrumbSchema = generateBreadcrumbSchema('/committee/disciplinary-committee');
  const webPageSchema = generateWebPageSchema({
    title: 'Disciplinary Committee - JKKN Dental College',
    description: 'Maintaining discipline and enforcing codes of conduct to create a safe and respectful learning environment at JKKN Dental College.',
    url: 'https://dental.jkkn.ac.in/committee/disciplinary-committee/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Disciplinary Committee | JKKN Dental College',
    description: 'Maintaining discipline and enforcing codes of conduct to create a safe and respectful learning environment at JKKN Dental College.',
    url: 'https://dental.jkkn.ac.in/committee/disciplinary-committee/',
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
            DISCIPLINARY COMMITTEE
          </h1>
        </div>
      </section>

      {/* Description */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-[900px] mb-10">
            <p className="hero-description text-base text-[#46564d] leading-[1.7] sm:text-[17px]">
              The Disciplinary Committee is a crucial body within educational institutions tasked with maintaining discipline and enforcing codes of conduct among learners and team members. Comprising senior learner members, administrators, and sometimes learner representatives, the committee handles disciplinary issues and violations of institutional rules. It conducts impartial investigations, provides fair hearings to individuals involved, and imposes appropriate disciplinary actions when necessary. The committee aims to create a safe and respectful learning environment, instilling a sense of responsibility and accountability among the learner community. By upholding disciplinary standards and promoting ethical behavior, the committee fosters a conducive atmosphere for academic growth, character development, and overall well-being within the institution.
            </p>
          </div>

          {/* Committee Members */}
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            <div className="flex items-center gap-4 p-4 sm:p-5 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <User className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <div>
                <p className="mb-0.5 text-[13px] font-semibold uppercase tracking-[0.04em] text-[#0b6d41]">Chairman</p>
                <p className="text-base font-semibold leading-snug text-[#032816]">Dr. Vignesh Kumar</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 sm:p-5 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <User className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <div>
                <p className="mb-0.5 text-[13px] font-semibold uppercase tracking-[0.04em] text-[#0b6d41]">Co-Chairman</p>
                <p className="text-base font-semibold leading-snug text-[#032816]">Mr.Rozario Cyril</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 sm:p-5 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <User className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <div>
                <p className="mb-0.5 text-[13px] font-semibold uppercase tracking-[0.04em] text-[#0b6d41]">Executive members</p>
                <p className="text-base font-semibold leading-snug text-[#032816]">Dr.Dhivya, Dr.Arunima</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
