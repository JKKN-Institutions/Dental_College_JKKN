import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { User } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: '/committee/physical-infrastructure-and-purchase-maintenance-committee/' },
  title: 'Physical Infrastructure & Maintenance | JKKN Dental',
  description: 'Managing campus infrastructure, maintenance, and upgrades. Ensuring modern, safe, and functional facilities for quality education.',
  keywords: 'infrastructure committee, campus maintenance, facility management, building upgrades, JKKN dental college, campus facilities',
  openGraph: {
    title: 'Physical Infrastructure & Maintenance | JKKN Dental',
    description: 'Managing campus infrastructure, maintenance, and upgrades. Ensuring modern, safe, and functional facilities for quality education.',
    url: 'https://dental.jkkn.ac.in/committee/physical-infrastructure-and-purchase-maintenance-committee/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function PhysicalInfrastructureCommittee() {
  const breadcrumbSchema = generateBreadcrumbSchema('/committee/physical-infrastructure-and-purchase-maintenance-committee');
  const webPageSchema = generateWebPageSchema({
    title: 'Infrastructure & Maintenance Committee | JKKN Dental',
    description: 'Managing campus infrastructure, maintenance, and upgrades. Ensuring modern, safe, and functional facilities for quality education.',
    url: 'https://dental.jkkn.ac.in/committee/physical-infrastructure-and-purchase-maintenance-committee/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Physical Infrastructure & Maintenance | JKKN Dental',
    description: 'Managing campus infrastructure, maintenance, and upgrades. Ensuring modern, safe, and functional facilities for quality education.',
    url: 'https://dental.jkkn.ac.in/committee/physical-infrastructure-and-purchase-maintenance-committee/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={webPageSchema} />
      <StructuredData data={speakableSchema} />
      <Header />

      {/* Hero Banner */}
      <section className="bg-white px-4 sm:px-6 pt-9 pb-5 sm:pt-12 sm:pb-7 lg:pt-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance">
            PHYSICAL INFRASTRUCTURE AND PURCHASE &amp; MAINTENANCE COMMITTEE
          </h1>
        </div>
      </section>

      {/* Description */}
      <section className="bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-[900px] space-y-5">
            <p className="hero-description text-base text-[#46564d] leading-[1.7] sm:text-[17px]">
              Physical infrastructure refers to the built environment and facilities that support an institution or organization&apos;s operations. This includes buildings, learning studios, learning labs, learning commons, sports facilities, dormitories, and other physical structures.
            </p>
            <p className="text-base leading-[1.7] text-[#46564d] sm:text-[17px]">
              Maintenance and Upgradation of physical infrastructure are essential to ensure the safety, functionality, and efficiency of the facilities. It involves ongoing inspections, repairs, and improvements to keep the infrastructure in optimal condition. Regular maintenance includes tasks like plumbing and electrical repairs, HVAC (heating, ventilation, and air conditioning) system checks, structural inspections, and general upkeep.
            </p>
            <p className="text-base leading-[1.7] text-[#46564d] sm:text-[17px]">
              Upgradation, on the other hand, focuses on enhancing the infrastructure to meet changing needs and technological advancements. This may involve renovating existing buildings, upgrading equipment and technology, improving energy efficiency, or expanding facilities to accommodate a growing population.
            </p>
            <p className="text-base leading-[1.7] text-[#46564d] sm:text-[17px]">
              Efficient maintenance and strategic upgradation of physical infrastructure contribute to creating a conducive environment for learning, research, and other institutional activities. It also reflects the institution&apos;s commitment to providing a high-quality and modern learning environment for its community. Proper planning and allocation of resources are essential to ensure that physical infrastructure remains functional, safe, and up-to-date.
            </p>
          </div>
        </div>
      </section>

      {/* Committee Members */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {[
              '1 .Chairperson- Mrs. Senthamarai',
              '2.Managing Director- Mr.Ommsharravana',
              '3.Trustee-Mrs.O.Isvarya Lakshmi- (chair)',
              '4. Chief Administrative Offi cer-Mr.Rajendiran',
              '5.Principal-Prof.Dr.Dhanasekar B (Member secretary)',
              '6. Members-Vice Principal-Prof.Dr.B.Sasirekha',
              '7.Members- Prof.Dr.C.Vignesh Kumar',
              '8..Members- Dr.Sakthi Saranya Devi',
              '9..Members-Mr.Suresh',
            ].map((member) => (
              <div key={member} className="flex items-center gap-4 p-4 sm:p-5 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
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
