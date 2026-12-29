import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema } from '@/lib/metadata';
import { ShieldCheck, Wifi, Utensils, Home as HomeIcon } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Hostel Facilities - JKKN Dental College',
  description:
    'Separate boys and girls hostels at JKKN Dental College, Komarapalayam — 24/7 security, Wi-Fi, hygienic mess, laundry and study-friendly rooms near campus.',
  keywords:
    'JKKN dental college hostel, boys hostel, girls hostel, dental college accommodation Komarapalayam, student hostel Namakkal',
  alternates: {
    canonical: 'https://dental.jkkn.ac.in/facilities/hostel/',
  },
  openGraph: {
    title: 'Hostel Facilities - JKKN Dental College',
    description:
      'Separate boys and girls hostels at JKKN Dental College, Komarapalayam — 24/7 security, Wi-Fi, hygienic mess, laundry and study-friendly rooms near campus.',
    url: 'https://dental.jkkn.ac.in/facilities/hostel/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function HostelFacilities() {
  const breadcrumbSchema = generateBreadcrumbSchema('/facilities/hostel');
  const webPageSchema = generateWebPageSchema({
    title: 'Hostel Facilities - JKKN Dental College',
    description:
      'Separate boys and girls hostels at JKKN Dental College, Komarapalayam — 24/7 security, Wi-Fi, hygienic mess, laundry and study-friendly rooms near campus.',
    url: 'https://dental.jkkn.ac.in/facilities/hostel/',
    dateModified: '2026-07-02',
  });

  return (
    <main>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={webPageSchema} />
      <Header />

      {/* Hero Banner */}
      <section className="bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Hostel Facilities
          </h1>
          
          <p className="mt-4 max-w-[760px] text-base leading-[1.65] text-[#46564d] sm:text-lg">
            JKKN Dental College &amp; Hospital provides separate hostels for boys and girls
            within walking distance of the campus, offering a safe, comfortable and
            study-focused residential experience for learners.
          </p>
        </div>
      </section>

      {/* Hostel Cards */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
          <Link
            href="/facilities/hostel/boys-hostel/"
            className="group overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white transition-colors hover:border-[#0b6d41]"
          >
            <div className="relative aspect-[16/9] bg-[#e4f3ea]">
              <Image
                src="/images/boys-hostel-1.jpg"
                alt="Boys hostel building at JKKN Dental College"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="p-5 sm:p-6">
              <h2 className="mb-2 text-xl font-semibold leading-snug text-[#032816] sm:text-2xl">Boys Hostel</h2>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                Well-ventilated rooms a short walk from campus with high-speed internet,
                round-the-clock security and a quiet, study-focused environment.
              </p>
              <span className="mt-4 inline-block font-semibold text-[#0b6d41] underline-offset-4 group-hover:underline">
                View Boys Hostel →
              </span>
            </div>
          </Link>

          <Link
            href="/facilities/hostel/girls-hostel/"
            className="group overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white transition-colors hover:border-[#0b6d41]"
          >
            <div className="relative aspect-[16/9] bg-[#e4f3ea]">
              <Image
                src="/images/girls-hostel-1.jpg"
                alt="Girls hostel building at JKKN Dental College"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="p-5 sm:p-6">
              <h2 className="mb-2 text-xl font-semibold leading-snug text-[#032816] sm:text-2xl">Girls Hostel</h2>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                Safe on-campus accommodation for girls with 24/7 security, Wi-Fi
                connectivity, hygienic mess and dedicated warden support.
              </p>
              <span className="mt-4 inline-block font-semibold text-[#0b6d41] underline-offset-4 group-hover:underline">
                View Girls Hostel →
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Common Amenities */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="mb-6 sm:mb-8 text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">
            Common Hostel Amenities
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            <div className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 sm:p-6">
              <ShieldCheck className="w-8 h-8 text-[#0b6d41] mb-3" />
              <h3 className="mb-1 text-lg font-semibold leading-snug text-[#032816]">24/7 Security</h3>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                Round-the-clock security measures and committed staff support.
              </p>
            </div>
            <div className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 sm:p-6">
              <Wifi className="w-8 h-8 text-[#0b6d41] mb-3" />
              <h3 className="mb-1 text-lg font-semibold leading-snug text-[#032816]">Wi-Fi Connectivity</h3>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                High-speed internet across hostel blocks for study and research.
              </p>
            </div>
            <div className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 sm:p-6">
              <Utensils className="w-8 h-8 text-[#0b6d41] mb-3" />
              <h3 className="mb-1 text-lg font-semibold leading-snug text-[#032816]">Hygienic Mess</h3>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                Vegetarian and non-vegetarian meals with laundry and hot water services.
              </p>
            </div>
            <div className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 sm:p-6">
              <HomeIcon className="w-8 h-8 text-[#0b6d41] mb-3" />
              <h3 className="mb-1 text-lg font-semibold leading-snug text-[#032816]">Near Campus</h3>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                Minutes from academic buildings, labs and the dental hospital on NH-544.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* No page form here (user's call 2026-11-13): a facility page, like transport. The header
          "Enquire Now" button still opens the form. */}

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
