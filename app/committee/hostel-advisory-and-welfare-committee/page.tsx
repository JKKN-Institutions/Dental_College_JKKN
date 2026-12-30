import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { User } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: '/committee/hostel-advisory-and-welfare-committee/' },
  title: 'Hostel Advisory & Welfare Committee | JKKN Dental College',
  description: 'Ensuring safe and conducive living environment for hostel students. View boys and girls hostel staff in-charge and welfare initiatives.',
  keywords: 'hostel advisory committee, hostel welfare, student accommodation, hostel staff, student safety, JKKN dental college, hostel facilities',
  openGraph: {
    title: 'Hostel Advisory & Welfare Committee | JKKN Dental College',
    description: 'Ensuring safe and conducive living environment for hostel students. View boys and girls hostel staff in-charge and welfare initiatives.',
    url: 'https://dental.jkkn.ac.in/committee/hostel-advisory-and-welfare-committee/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function HostelAdvisoryWelfareCommittee() {
  const breadcrumbSchema = generateBreadcrumbSchema('/committee/hostel-advisory-and-welfare-committee');
  const webPageSchema = generateWebPageSchema({
    title: 'Hostel Advisory & Welfare Committee - JKKN Dental College',
    description: 'Ensuring safe and conducive living environment for hostel students. View boys and girls hostel staff in-charge and welfare initiatives.',
    url: 'https://dental.jkkn.ac.in/committee/hostel-advisory-and-welfare-committee/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Hostel Advisory & Welfare Committee | JKKN Dental College',
    description: 'Ensuring safe and conducive living environment for hostel students. View boys and girls hostel staff in-charge and welfare initiatives.',
    url: 'https://dental.jkkn.ac.in/committee/hostel-advisory-and-welfare-committee/',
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
            HOSTEL ADVISORY &amp; WELFARE COMMITTEE
          </h1>
        </div>
      </section>

      {/* Description */}
      <section className="bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-[900px]">
            <p className="hero-description text-base text-[#46564d] leading-[1.7] sm:text-[17px]">
              The Hostel Advisory and Welfare Committee is a significant body within educational institutions responsible for overseeing the welfare and well-being of learners residing in hostels. Comprising senior learner members, hostel wardens, and learner representatives, the committee addresses hostel-related concerns and ensures a safe and conducive living environment. It formulates and enforces hostel rules and regulations, promoting discipline and mutual respect. The committee also organizes recreational and cultural activities, fostering a sense of community and camaraderie among hostel residents. In addition, it addresses grievances and provides support to learners facing challenges, striving to create a comfortable and supportive home-away-from-home experience for learners living in the hostels.
            </p>
          </div>
        </div>
      </section>

      {/* Boys Hostel Staff */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mb-6">
            Boys Hostel Team Members Incharge
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {[
              'Dr. N. Jegadeesan',
              'Dr. P.K. Sasikumar',
              'Dr. J. Vijaythiyagarajan',
              'Dr. N.S. Naveenraj',
              'Dr. S. Sivasuiryan',
            ].map((name) => (
              <div key={name} className="flex items-center gap-4 p-4 sm:p-5 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                  <User className="w-6 h-6 text-[#0b6d41]" />
                </div>
                <p className="min-w-0 text-base font-semibold leading-snug text-[#032816] [overflow-wrap:anywhere]">{name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Girls Hostel Staff */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mb-6">
            Girls Hostel Team Members Incharge
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {[
              'Dr. M. Rekha',
              'Dr. K. Sakthisaranyadevi',
              'Dr. Linda Christabel',
              'Dr. R. Dhivya',
              'Dr. N. Kalaranjeni',
            ].map((name) => (
              <div key={name} className="flex items-center gap-4 p-4 sm:p-5 bg-white rounded-[14px] border border-[#d9e4dc]">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                  <User className="w-6 h-6 text-[#0b6d41]" />
                </div>
                <p className="min-w-0 text-base font-semibold leading-snug text-[#032816] [overflow-wrap:anywhere]">{name}</p>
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
