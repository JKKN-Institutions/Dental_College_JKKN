import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Image from 'next/image';
import { Bus, UserCheck, Banknote, Shield, Clock, Users } from 'lucide-react';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/facilities/transport/' },
  title: 'Transport Services - Bus Facility at JKKN Dental College',
  description: 'JKKN Dental College transport: AC buses, GPS tracking, CCTV monitoring, trained drivers, wheelchair accessibility, and affordable distance-based pricing.',
  keywords: 'college bus transport JKKN, student bus service, campus transportation, GPS tracked buses, safe college bus, wheelchair accessible transport, AC buses',
  openGraph: {
    title: 'Transport Services - Bus Facility at JKKN Dental College',
    description: 'JKKN Dental College transport: AC buses, GPS tracking, CCTV monitoring, trained drivers, wheelchair accessibility, and affordable distance-based pricing.',
    url: 'https://dental.jkkn.ac.in/facilities/transport/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function Transport() {
  const breadcrumbSchema = generateBreadcrumbSchema('/facilities/transport');
  const webPageSchema = generateWebPageSchema({
    title: 'Transport Services - Bus Facility at JKKN Dental College',
    description: 'JKKN Dental College transport: AC buses, GPS tracking, CCTV monitoring, trained drivers, wheelchair accessibility, and affordable distance-based pricing.',
    url: 'https://dental.jkkn.ac.in/facilities/transport/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Transport Services - Bus Facility at JKKN Dental College',
    description: 'JKKN Dental College transport: AC buses, GPS tracking, CCTV monitoring, trained drivers, wheelchair accessibility, and affordable distance-based pricing.',
    url: 'https://dental.jkkn.ac.in/facilities/transport/',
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
            TRANSPORT
          </h1>
        </div>
      </section>

      {/* Images + Intro */}
      <section className="bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 [&>*:first-child]:col-span-2 md:[&>*:first-child]:col-span-1 mb-8 sm:mb-10">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/transport-1.webp"
                alt="JKKN college buses"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/transport-2.webp"
                alt="College bus fleet"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/transport-3.webp"
                alt="JKKN buses parked"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
          </div>
          <p className="hero-description max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6] [&_strong]:font-normal">
              <strong>Navigating your way to academic excellence should be as smooth as possible, and that&apos;s precisely what our transport services at JKKN Institutions aim to provide. From the quality of our fleet to the training of our drivers, every aspect has been carefully curated to offer you not just a ride, but a journey you can count on.</strong>
            </p>
        </div>
      </section>

      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-7xl card-grid">
            <div className="rounded-[14px] border border-[#d9e4dc] flex flex-col gap-3 bg-white p-5 sm:p-6">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Bus className="h-6 w-6 text-[#0b6d41]" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-semibold leading-snug text-[#032816]">Well-Equipped Fleet:</h2>
              <p className="text-[15px] leading-[1.6] text-[#46564d] [&_strong]:font-normal">
                <strong>Our vehicles are more than just a means of transport; they&apos;re an extension of the high-quality experience we provide on campus. Regular servicing and cleanliness checks ensure that each bus is in optimal condition. Features like air conditioning, plush seating, and advanced GPS tracking systems redefine the concept of comfortable commuting.</strong>
              </p>
            </div>
            <div className="rounded-[14px] border border-[#d9e4dc] flex flex-col gap-3 bg-white p-5 sm:p-6">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <UserCheck className="h-6 w-6 text-[#0b6d41]" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-semibold leading-snug text-[#032816]">Expert Drivers:</h2>
              <p className="text-[15px] leading-[1.6] text-[#46564d] [&_strong]:font-normal">
                <strong>Behind every wheel is a highly trained professional who is well-versed in local routes and traffic conditions. Frequent skill-upgradation sessions make sure our drivers are always equipped to get you safely and efficiently to your destination.</strong>
              </p>
            </div>
            <div className="rounded-[14px] border border-[#d9e4dc] flex flex-col gap-3 bg-white p-5 sm:p-6">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Banknote className="h-6 w-6 text-[#0b6d41]" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-semibold leading-snug text-[#032816]">Cost-Efficiency:</h2>
              <p className="text-[15px] leading-[1.6] text-[#46564d] [&_strong]:font-normal">
                <strong>Accessibility and affordability go hand-in-hand at JKKN Institutions. The pricing structure is transparent and is calculated based on the distance from your residence to the campus, making sure that premium service does not come with a premium price tag.</strong>
              </p>
            </div>
            <div className="rounded-[14px] border border-[#d9e4dc] flex flex-col gap-3 bg-white p-5 sm:p-6">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Shield className="h-6 w-6 text-[#0b6d41]" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-semibold leading-snug text-[#032816]">Safety Measures:</h2>
              <p className="text-[15px] leading-[1.6] text-[#46564d] [&_strong]:font-normal">
                <strong>We have a zero-compromise policy when it comes to safety. Each bus is monitored via CCTV, and designated female attendants are in place to assist female passengers. A stringent set of guidelines ensures a secure commute for everyone aboard.</strong>
              </p>
            </div>
            <div className="rounded-[14px] border border-[#d9e4dc] flex flex-col gap-3 bg-white p-5 sm:p-6">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Clock className="h-6 w-6 text-[#0b6d41]" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-semibold leading-snug text-[#032816]">Timely Operation:</h2>
              <p className="text-[15px] leading-[1.6] text-[#46564d] [&_strong]:font-normal">
                <strong>Time is of the essence, especially in an academic setting. Our transport services adhere to a strict timetable, facilitating punctuality that allows you to optimize your academic and personal schedules.</strong>
              </p>
            </div>
            <div className="rounded-[14px] border border-[#d9e4dc] flex flex-col gap-3 bg-white p-5 sm:p-6">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Users className="h-6 w-6 text-[#0b6d41]" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-semibold leading-snug text-[#032816]">Inclusive Accessibility:</h2>
              <p className="text-[15px] leading-[1.6] text-[#46564d] [&_strong]:font-normal">
                <strong>We believe in inclusivity and offer buses equipped with wheelchair ramps and other assistive features, ensuring that every learner, irrespective of physical capabilities, can easily use our services.</strong>
              </p>
            </div>
        </div>
      </section>

      {/* Final Statement */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div>
            <p className="max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6] [&_strong]:font-normal">
              <strong>In essence, JKKN Institutions&apos; transport services are an embodiment of our core values—offering a safe, reliable, and comfortable comm</strong>
            </p>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
