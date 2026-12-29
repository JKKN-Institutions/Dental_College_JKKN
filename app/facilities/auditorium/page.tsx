import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Image from 'next/image';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { Eye, Volume2, Monitor, Lightbulb, Layers, Award } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: '/facilities/auditorium/' },
  title: 'Auditorium | JKKN Dental Campus',
  description: 'JKKN auditorium features advanced AV technology, superior acoustics, unobstructed seating, and customized lighting for lectures and cultural performances.',
  keywords: 'JKKN auditorium, dental college auditorium, campus auditorium facility, state-of-the-art auditorium, event venue JKKN, cultural performances, academic lectures',
  openGraph: {
    title: 'Auditorium | JKKN Dental Campus',
    description: 'JKKN auditorium features advanced AV technology, superior acoustics, unobstructed seating, and customized lighting for lectures and cultural performances.',
    url: 'https://dental.jkkn.ac.in/facilities/auditorium/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

const features = [
  {
    icon: Eye,
    title: 'Uncompromising Viewing Experience:',
    description: 'Thoughtfully designed seating configurations provide an unobstructed view from every angle, thereby enriching the attendee experience.',
  },
  {
    icon: Volume2,
    title: 'Sound Quality, Elevated:',
    description: 'State-of-the-art acoustics amplify clarity and depth, ensuring that each word or note resonates with the audience.',
  },
  {
    icon: Monitor,
    title: 'Advanced Technical Capabilities:',
    description: 'Featuring cutting-edge audio-visual technologies, the stage is versatile enough for both academic learning sessions and high-octane cultural performances.',
  },
  {
    icon: Lightbulb,
    title: 'Distinctive Atmosphere:',
    description: 'The interior fuses contemporary and classic design elements, creating a harmonious yet dynamic atmosphere. Customized lighting schemes further elevate the ambience for different events.',
  },
  {
    icon: Layers,
    title: 'Resourceful & Adaptable:',
    description: 'Beyond performances and learning sessions, the auditorium serves as a communal asset for various campus activities, from workshops to ceremonies.',
  },
  {
    icon: Award,
    title: 'Commitment to Excellence:',
    description: "Regular maintenance by our dedicated team assures optimal functionality, reflecting JKKN Institutions' overarching standards of excellence.",
  },
];

export default function Auditorium() {
  const breadcrumbSchema = generateBreadcrumbSchema('/facilities/auditorium');
  const webPageSchema = generateWebPageSchema({
    title: 'Auditorium | JKKN Dental Campus',
    description: 'JKKN auditorium features advanced AV technology, superior acoustics, unobstructed seating, and customized lighting for lectures and cultural performances.',
    url: 'https://dental.jkkn.ac.in/facilities/auditorium/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Auditorium | JKKN Dental Campus',
    description: 'JKKN auditorium features advanced AV technology, superior acoustics, unobstructed seating, and customized lighting for lectures and cultural performances.',
    url: 'https://dental.jkkn.ac.in/facilities/auditorium/',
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
            Auditorium
          </h1>
          
        </div>
      </section>

      {/* Image Gallery */}
      <section className="bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 [&>*:first-child]:col-span-2 md:[&>*:first-child]:col-span-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/Auditorium-1.webp"
                alt="Auditorium decorated for event"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/Auditorium-2.webp"
                alt="Auditorium event ceremony"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/Auditorium-3.webp"
                alt="Cultural performance in auditorium"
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
            <strong>Our auditorium is not just a venue—it&apos;s a testament to JKKN Institutions&apos; commitment to fostering a rich educational and cultural landscape. Here&apos;s why this space sets new standards:</strong>
          </p>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto card-grid">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]"
            >
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Icon className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <h2 className="text-lg font-semibold leading-snug text-[#032816]">{title}</h2>
              <p className="text-[15px] leading-[1.6] text-[#46564d] [&_strong]:font-normal"><strong>{description}</strong></p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
