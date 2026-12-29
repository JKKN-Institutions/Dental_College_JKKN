import { Metadata } from 'next';
import { Mail, Phone } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/finance-officer/' },
  title: 'Finance Officer | JKKN Dental College',
  description: 'Meet Mr. K. Velayutham, MBA, Finance Officer at JKKN Dental College, managing financial planning, budgeting, and institutional growth.',
  keywords: 'Finance Officer, JKKN Dental College, K. Velayutham, financial management, budgeting, financial planning, institutional finance',
  openGraph: {
    title: 'Finance Officer | JKKN Dental College',
    description: 'Meet Mr. K. Velayutham, MBA, Finance Officer at JKKN Dental College, managing financial planning, budgeting, and institutional growth.',
    url: 'https://dental.jkkn.ac.in/finance-officer/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

const breadcrumbSchema = generateBreadcrumbSchema('/finance-officer/');
const speakableSchema = generateSpeakableWebPageSchema({
  title: 'Finance Officer | JKKN Dental College',
  description: 'Meet Mr. K. Velayutham, MBA, Finance Officer at JKKN Dental College, managing financial planning, budgeting, and institutional growth.',
  url: 'https://dental.jkkn.ac.in/finance-officer/',
  speakableCssSelectors: ['h1', '.hero-description', 'article p'],
});

export default function FinanceOfficer() {
  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={speakableSchema} />
      <main className="overflow-x-hidden w-full">
        <Header />

        {/* Hero Section */}
        <section className="bg-white px-4 sm:px-6 pt-9 pb-5 sm:pt-12 sm:pb-7 lg:pt-16">
          <div className="mx-auto max-w-7xl">
            <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance">
              FINANCE OFFICER
            </h1>
          </div>
        </section>

        {/* Profile Card */}
        <section className="bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]">
          <div className="max-w-7xl mx-auto">
            <div>
              <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
                {/* Photo */}
                <div className="w-[160px] flex-shrink-0 overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] sm:w-[200px]">
                  <img
                    src="/images/finance-officer-image.jpg"
                    alt="Mr. K. Velayutham"
                    className="h-auto w-full"
                  />
                </div>

                {/* Info */}
                <div className="flex flex-col items-start md:items-start md:text-left gap-3">
                  <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#0b6d41]">
                    Finance Officer
                  </p>
                  <h2 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">
                    Mr. K. Velayutham, MBA
                  </h2>
                  <span className="inline-block text-sm font-medium px-5 py-1.5 rounded-full bg-[#e4f3ea] text-[#0b6d41]">
                    JKKN Institutions, Komarapalayam
                  </span>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Description & Contact */}
        <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
          <div className="max-w-7xl mx-auto">

            <div className="max-w-[900px] text-[#46564d] [&>p]:text-base [&>p]:leading-[1.7] sm:[&>p]:text-lg">
              <p>
                Mr. K. Velayutham, MBA, serves as the Finance Officer of JKKN Institutions, overseeing financial planning, budgeting, and resource allocation to ensure the institution&apos;s financial stability and growth. With his extensive expertise in financial management, he plays a crucial role in optimizing financial operations, ensuring compliance with regulations, and supporting the institution&apos;s mission of academic excellence.
              </p>
            </div>

            {/* Contact Card */}
            <div className="mt-8 overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
              
              <div className="p-5 sm:p-6">
                <p className="mb-4 text-lg font-semibold text-[#032816]">
                  For any financial queries or assistance, please contact:
                </p>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-x-3">
                    <Phone className="h-5 w-5 flex-shrink-0 text-[#0b6d41]" aria-hidden="true" />
                    <span className="font-semibold text-[#46564d]">Mobile:</span>
                    <a href="tel:+919788285818" className="inline-flex min-h-[44px] items-center text-[#46564d] transition-colors hover:text-[#0b6d41] [overflow-wrap:anywhere]">
                      +91 97882 85818
                    </a>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3">
                    <Mail className="h-5 w-5 flex-shrink-0 text-[#0b6d41]" aria-hidden="true" />
                    <span className="font-semibold text-[#46564d]">Email:</span>
                    <a href="mailto:velayutham.k@jkkn.ac.in" className="inline-flex min-h-[44px] items-center text-[#46564d] transition-colors hover:text-[#0b6d41] [overflow-wrap:anywhere]">
                      velayutham.k@jkkn.ac.in
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        <Footer />
        <FloatingWhatsApp />
      </main>
    </>
  );
}
