import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Image from 'next/image';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { Monitor, Wind, Wifi, Wrench, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: '/facilities/seminar-hall/' },
  title: 'Seminar Hall - Conference Facility at JKKN Dental College',
  description: 'JKKN seminar hall features high-tech AV equipment, air conditioning, ergonomic seating, high-speed WiFi, and expert technical support for presentations.',
  keywords: 'seminar hall JKKN, conference facility dental college, presentation hall, academic seminars, workshop venue, AV equipment, event space',
  openGraph: {
    title: 'Seminar Hall - Conference Facility at JKKN Dental College',
    description: 'JKKN seminar hall features high-tech AV equipment, air conditioning, ergonomic seating, high-speed WiFi, and expert technical support for presentations.',
    url: 'https://dental.jkkn.ac.in/facilities/seminar-hall/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

const features = [
  {
    icon: Monitor,
    label: 'High-Tech Infrastructure:',
    description: 'The hall includes top-notch audio-visual equipment and a dedicated stage, perfect for any presentation.',
  },
  {
    icon: Wind,
    label: 'Comfort:',
    description: 'Air-conditioned and designed with ergonomic seating to ensure a relaxed atmosphere for attendees.',
  },
  {
    icon: Wifi,
    label: 'Connectivity:',
    description: 'High-speed Wi-Fi supports seamless digital engagement during events.',
  },
  {
    icon: Wrench,
    label: 'Expert Support:',
    description: 'Our skilled technicians are readily available to ensure smooth event execution.',
  },
  {
    icon: ShieldCheck,
    label: 'Safety & Hygiene:',
    description: 'Maintaining strict standards, we prioritize the well-being of each participant.',
  },
];

export default function SeminarHall() {
  const breadcrumbSchema = generateBreadcrumbSchema('/facilities/seminar-hall');
  const webPageSchema = generateWebPageSchema({
    title: 'Seminar Hall - Conference Facility at JKKN Dental College',
    description: 'JKKN seminar hall features high-tech AV equipment, air conditioning, ergonomic seating, high-speed WiFi, and expert technical support for presentations.',
    url: 'https://dental.jkkn.ac.in/facilities/seminar-hall/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Seminar Hall - Conference Facility at JKKN Dental College',
    description: 'JKKN seminar hall features high-tech AV equipment, air conditioning, ergonomic seating, high-speed WiFi, and expert technical support for presentations.',
    url: 'https://dental.jkkn.ac.in/facilities/seminar-hall/',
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
            Seminar Hall
          </h1>
          
        </div>
      </section>

      {/* Image Gallery */}
      <section className="bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 [&>*:first-child]:col-span-2 md:[&>*:first-child]:col-span-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/Seminar-hall-1.avif"
                alt="Seminar hall with audience"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/Seminar-hall-2.avif"
                alt="JKKN Dental College seminar hall interior with ergonomic seating and AV equipment"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/Seminar-hall-3.avif"
                alt="JKKN Dental College air-conditioned seminar hall set up for academic workshop"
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
          <p className="max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6] [&_strong]:font-normal">
            <strong>Our Seminar Hall is designed as an inviting environment equipped for both learning and networking. We blend modern technology with thoughtful amenities to make every event a success.</strong>
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="mb-6 text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">Features:</h2>
          <div className="card-grid">
            {features.map(({ icon: Icon, label, description }) => (
              <div
                key={label}
                className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]"
              >
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                  <Icon className="w-6 h-6 text-[#0b6d41]" />
                </div>
                <p className="text-[15px] leading-[1.6] text-[#46564d]">
                  <strong>{label}</strong> {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <p className="max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6] [&_strong]:font-normal">
            <strong>JKKN Institutions takes pride in offering a Seminar Hall that combines functionality, comfort, and cutting-edge technology to create an enriching experience for all.</strong>
          </p>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
