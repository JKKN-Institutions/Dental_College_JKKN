import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import StructuredData from '@/components/StructuredData';
import { generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/research/collaboration/' },
  title: 'Research Collaboration | JKKN Dental College',
  description: 'Strategic partnerships with industry leaders, academic institutions, and research organizations for cutting-edge dental research.',
  keywords: 'dental research collaboration, academic partnerships, research organizations, dental innovation, JKKN Dental College, healthcare collaboration',
  openGraph: {
    title: 'Research Collaboration | JKKN Dental College',
    description: 'Strategic partnerships with industry leaders, academic institutions, and research organizations for cutting-edge dental research.',
    url: 'https://dental.jkkn.ac.in/research/collaboration/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function Collaboration() {
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Research Collaboration | JKKN Dental College',
    description: 'Strategic partnerships with industry leaders, academic institutions, and research organizations for cutting-edge dental research.',
    url: 'https://dental.jkkn.ac.in/research/collaboration/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main>
      <StructuredData data={speakableSchema} />
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
        { name: 'Research', url: 'https://dental.jkkn.ac.in/research/' },
        { name: 'Collaboration', url: 'https://dental.jkkn.ac.in/research/collaboration/' },
      ]} />
      <Header />

      {/* Hero Banner */}
      <section className="bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="mb-4 text-sm text-[#46564d]">
            <span>Home</span>
            <span className="mx-2">›</span>
            <span>COLLABORATION</span>
          </div>
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance">
            COLLABORATION
          </h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div>
            <div>
              <p className="hero-description max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6]">
                JKKN Dental College, we believe in the power of collaboration and research to drive innovation and excellence in the field of dentistry. Through strategic partnerships with industry leaders, academic institutions, and research organizations, we provide our learners and senior learners with unparalleled opportunities to engage in cutting-edge research projects and initiatives. By fostering a culture of collaboration, we aim to create a vibrant ecosystem where ideas flourish, knowledge is shared, and breakthroughs are made. Our commitment to collaboration and research not only enhances the academic experience for our learners but also contributes to advancements in dental education and patient care. Join us at JKKNDental College and embark on a journey of discovery and innovation in the world of dentistry.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
