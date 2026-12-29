import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { User } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: '/committee/examination-committee/' },
  title: 'Examination Committee | JKKN Dental College',
  description: 'Overseeing fair and smooth conduct of examinations. Formulating policies, designing question papers, and ensuring credible assessments.',
  keywords: 'examination committee, exam policies, question papers, fair examination, result evaluation, JKKN dental college, academic assessment',
  openGraph: {
    title: 'Examination Committee | JKKN Dental College',
    description: 'Overseeing fair and smooth conduct of examinations. Formulating policies, designing question papers, and ensuring credible assessments.',
    url: 'https://dental.jkkn.ac.in/committee/examination-committee/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function ExaminationCommittee() {
  const breadcrumbSchema = generateBreadcrumbSchema('/committee/examination-committee');
  const webPageSchema = generateWebPageSchema({
    title: 'Examination Committee - JKKN Dental College',
    description: 'Overseeing fair and smooth conduct of examinations. Formulating policies, designing question papers, and ensuring credible assessments.',
    url: 'https://dental.jkkn.ac.in/committee/examination-committee/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Examination Committee | JKKN Dental College',
    description: 'Overseeing fair and smooth conduct of examinations. Formulating policies, designing question papers, and ensuring credible assessments.',
    url: 'https://dental.jkkn.ac.in/committee/examination-committee/',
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
            EXAMINATION COMMITTEE
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">

          {/* Description */}
          <div className="max-w-[900px] mb-10">
            <p className="hero-description text-base text-[#46564d] leading-[1.7] sm:text-[17px]">
              The Examination Committee is a vital body within educational institutions responsible for overseeing all aspects related to learning assessments. Comprising senior learner members, administrators, and sometimes external experts, the committee ensures the smooth and fair conduct of learning assessments. It formulates learning assessment policies, schedules, and guidelines, adhering to academic regulations and standards. The committee designs question papers, coordinates learning assessment logistics, and arranges invigilation teams. After the learning assessments, it oversees the evaluation process, results compilation, and grade allocation. Additionally, the Examination Committee handles learner grievances related to learning assessments and works diligently to uphold the integrity and credibility of the learning assessment system, contributing to a robust and reliable assessment process.
            </p>
          </div>

          {/* Chairman */}
          <div className="flex items-center gap-4 p-4 sm:p-5 w-full md:w-96 bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <User className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <div>
              <p className="mb-0.5 text-[13px] font-semibold uppercase tracking-[0.04em] text-[#0b6d41]">Chairman</p>
              <p className="text-base font-semibold leading-snug text-[#032816]">Dr.Dhanabal</p>
            </div>
          </div>

        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
