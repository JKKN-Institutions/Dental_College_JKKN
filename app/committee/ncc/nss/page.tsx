import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/committee/ncc/nss/' },
  title: 'NCC/NSS - National Service Scheme | JKKN Dental College',
  description: 'NSS unit instilling social responsibility through community service, dental camps, health awareness drives, and sustainability projects.',
  keywords: 'NSS, national service scheme, community service, social responsibility, dental camps, health awareness, JKKN dental college',
  openGraph: {
    title: 'NCC/NSS - National Service Scheme | JKKN Dental College',
    description: 'NSS unit instilling social responsibility through community service, dental camps, health awareness drives, and sustainability projects.',
    url: 'https://dental.jkkn.ac.in/committee/ncc/nss/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function NCCNSSPage() {
  const breadcrumbSchema = generateBreadcrumbSchema('/committee/ncc/nss');
  const webPageSchema = generateWebPageSchema({
    title: 'NCC/NSS - National Service Scheme - JKKN Dental College',
    description: 'NSS unit instilling social responsibility through community service, dental camps, health awareness drives, and sustainability projects.',
    url: 'https://dental.jkkn.ac.in/committee/ncc/nss/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'NCC/NSS - National Service Scheme | JKKN Dental College',
    description: 'NSS unit instilling social responsibility through community service, dental camps, health awareness drives, and sustainability projects.',
    url: 'https://dental.jkkn.ac.in/committee/ncc/nss/',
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
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            NCC/NSS
          </h1>
          <h2 className="text-base font-semibold text-[#46564d] sm:text-lg">
            JKKN DENTAL COLLEGE &amp; HOSPITAL
          </h2>
        </div>
      </section>

      {/* National Service Scheme */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mb-6">
            NATIONAL SERVICE SCHEME
          </h3>
          <div className="p-6 bg-white rounded-[14px] border border-[#d9e4dc]">
            <p className="text-base font-semibold leading-snug text-[#032816] sm:text-lg">
              NSS COORDINATOR: DR NS NAVEENRAJ, MDS
            </p>
          </div>
        </div>
      </section>

      {/* Self Financing Unit */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mb-6">
            SELF FINANCING UNIT
          </h3>
          <div className="p-5 sm:p-7 space-y-5 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
            <p className="text-base font-semibold leading-snug text-[#032816] sm:text-lg">
              National Service Scheme (NSS) at JKKN Dental College &amp; Hospital
            </p>
            <p className="hero-description text-base leading-[1.7] text-[#46564d] sm:text-[17px]">
              The National Service Scheme (NSS) unit of JKKN Dental College is committed to instilling a sense of social responsibility and community service among learners. Through various outreach programs, awareness campaigns, and health initiatives, our NSS volunteers actively engage in serving underprivileged communities. Emphasizing the importance of public health and social welfare, the unit conducts dental screening camps, oral health awareness drives, Swachh Bharat initiatives, and environmental sustainability projects. By fostering teamwork and leadership, the NSS unit plays a vital role in shaping socially responsible dental professionals dedicated to holistic community development.
            </p>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
