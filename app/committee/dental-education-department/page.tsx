import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { User } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: '/committee/dental-education-department/' },
  title: 'Dental Education Department | JKKN Dental College',
  description: 'Enhancing quality dental education through curriculum development, research integration, and modern teaching methodologies at JKKN.',
  keywords: 'dental education department, curriculum development, dental faculty, educational quality, teaching methodology, JKKN dental college',
  openGraph: {
    title: 'Dental Education Department | JKKN Dental College',
    description: 'Enhancing quality dental education through curriculum development, research integration, and modern teaching methodologies at JKKN.',
    url: 'https://dental.jkkn.ac.in/committee/dental-education-department/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function DentalEducationDepartment() {
  const breadcrumbSchema = generateBreadcrumbSchema('/committee/dental-education-department');
  const webPageSchema = generateWebPageSchema({
    title: 'Dental Education Department - JKKN Dental College',
    description: 'Enhancing quality dental education through curriculum development, research integration, and modern teaching methodologies at JKKN.',
    url: 'https://dental.jkkn.ac.in/committee/dental-education-department/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Dental Education Department | JKKN Dental College',
    description: 'Enhancing quality dental education through curriculum development, research integration, and modern teaching methodologies at JKKN.',
    url: 'https://dental.jkkn.ac.in/committee/dental-education-department/',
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
            DENTAL EDUCATION DEPARTMENT
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">

          {/* Description */}
          <div className="max-w-[900px] mb-10">
            <p className="hero-description text-base text-[#46564d] leading-[1.7] sm:text-[17px]">
              The Dental Education Department is a vital entity within dental schools or institutions dedicated to overseeing and enhancing the quality of dental education. Comprising dental senior learners, administrators, and sometimes external experts, the committee collaborates to ensure the learning framework aligns with industry standards and educational objectives. It assesses and updates the dental program regularly, integrating advancements in dental research and technology. The committee also reviews teaching methodologies, assessment strategies, and clinical training to promote effective learning and skill development among dental learners. By fostering a supportive learning environment and continuously improving the educational experience, the Dental Education Committee aims to produce competent and compassionate dental professionals prepared to meet the challenges of the dental field.
            </p>
          </div>

          {/* Committee Members */}
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {[
              { label: 'Chairman', name: 'Dr. B . Dhanasekar' },
              { label: 'Co-Chairman', name: 'Dr.B. Sasirekha' },
              { label: 'Secretary', name: 'Dr.N.S.Naveenraj' },
              { label: 'Coordinator', name: 'Dr. SaiSadan' },
              { label: 'Joint Coordinator', name: 'Dr. Vinod Thangasamy' },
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

          {/* Executive Members */}
          <p className="mb-4 mt-10 text-xl font-semibold text-[#032816]">
            Executive members :
          </p>
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {[
              'Dr. Kumaran',
              'Dr. Linda Christabel',
              'Dr. Swathiraman',
              'Dr. Radhika',
            ].map((name) => (
              <div key={name} className="flex items-center gap-4 p-4 sm:p-5 bg-white rounded-[14px] border border-[#d9e4dc]">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                  <User className="w-6 h-6 text-[#0b6d41]" />
                </div>
                <p className="text-base font-semibold leading-snug text-[#032816]">{name}</p>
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
