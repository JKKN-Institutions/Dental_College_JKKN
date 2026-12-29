import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Image from 'next/image';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { Landmark, Mail } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: '/facilities/bank-and-post-office/' },
  title: 'Bank & Post Office | JKKN Dental Campus',
  description: 'JKKN campus features 24/7 ATM, on-campus post office, and complete banking services including domestic/international mail and savings schemes for students.',
  keywords: 'on-campus banking JKKN, ATM facility dental college, campus post office, Indian Bank ATM, postal services, student banking, on-campus financial services',
  openGraph: {
    title: 'Bank & Post Office | JKKN Dental Campus',
    description: 'JKKN campus features 24/7 ATM, on-campus post office, and complete banking services including domestic/international mail and savings schemes for students.',
    url: 'https://dental.jkkn.ac.in/facilities/bank-and-post-office/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function BankPostOffice() {
  const breadcrumbSchema = generateBreadcrumbSchema('/facilities/bank-and-post-office');
  const webPageSchema = generateWebPageSchema({
    title: 'Bank & Post Office | JKKN Dental Campus',
    description: 'JKKN campus features 24/7 ATM, on-campus post office, and complete banking services including domestic/international mail and savings schemes for students.',
    url: 'https://dental.jkkn.ac.in/facilities/bank-and-post-office/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Bank & Post Office | JKKN Dental Campus',
    description: 'JKKN campus features 24/7 ATM, on-campus post office, and complete banking services including domestic/international mail and savings schemes for students.',
    url: 'https://dental.jkkn.ac.in/facilities/bank-and-post-office/',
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
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            BANK & POST OFFICE
          </h1>
          
        </div>
      </section>

      {/* Image Gallery */}
      <section className="bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 [&>*:first-child]:col-span-2 md:[&>*:first-child]:col-span-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/bank_postoffice-1.webp"
                alt="Post office on campus"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/bank_postoffice-2.webp"
                alt="Indian Bank ATM 24 Hours"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/bank_postoffice-3.webp"
                alt="Indian Bank ATM"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Intro Paragraph */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <p className="max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6]">
            At JKKN Institutions, we are committed to providing our learners and team members with a range of convenient services to make campus life easier. This includes banking and postal services designed to meet your daily needs without requiring you to step off campus.
          </p>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">

          {/* On-Campus ATM Kiosk */}
          <div className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <Landmark className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h2 className="text-lg font-semibold leading-snug text-[#032816]">On-Campus ATM Kiosk:</h2>
            <p className="text-[15px] leading-[1.6] text-[#46564d]">
              For your immediate banking needs, we have an ATM kiosk right on campus. Whether it&apos;s withdrawing cash or checking account balances, you can do it all in a secure environment, without the need to travel off-site.
            </p>
            <ul className="flex flex-col gap-2">
              {[
                'Easy withdrawals and balance checks',
                'Conveniently located within the campus',
                'Available 24/7 to meet your banking needs',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[15px] leading-[1.55] text-[#46564d]">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#0b6d41] flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Campus Post Office */}
          <div className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <Mail className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h2 className="text-lg font-semibold leading-snug text-[#032816]">Campus Post Office:</h2>
            <p className="text-[15px] leading-[1.6] text-[#46564d]">
              Our on-campus post office serves as a one-stop solution for all your postal requirements. From mailing packages to availing savings schemes, everything is just a step away.
            </p>
            <ul className="flex flex-col gap-2">
              {[
                'Domestic and international mail services',
                'Speed post and registered post options',
                'Additional facilities like savings schemes and postal life insurance',
                'Efficient and reliable service to keep you connected',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[15px] leading-[1.55] text-[#46564d]">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#0b6d41] flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>

      {/* Closing Statement */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <p className="max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6]">
            By offering these financial and postal services, JKKN Institutions ensures that you can manage your transactions and communications conveniently, allowing you more time to focus on your academic and professional growth.
          </p>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
