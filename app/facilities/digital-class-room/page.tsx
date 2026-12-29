import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Image from 'next/image';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { Tv, LayoutGrid, Wifi, Palette, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: '/facilities/digital-class-room/' },
  title: 'Digital Classrooms - Smart Technology at JKKN Dental College',
  description: 'JKKN digital classrooms feature smart TVs, AI tools, design thinking integration, high-speed connectivity, and interactive learning for enhanced dental education.',
  keywords: 'digital classroom JKKN, smart classroom dental college, AI-powered education, interactive learning, multimedia projectors, educational technology, modern classroom facilities',
  openGraph: {
    title: 'Digital Classrooms - Smart Technology at JKKN Dental College',
    description: 'JKKN digital classrooms feature smart TVs, AI tools, design thinking integration, high-speed connectivity, and interactive learning for enhanced dental education.',
    url: 'https://dental.jkkn.ac.in/facilities/digital-class-room/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function DigitalClassRoom() {
  const breadcrumbSchema = generateBreadcrumbSchema('/facilities/digital-class-room');
  const webPageSchema = generateWebPageSchema({
    title: 'Digital Classrooms - Smart Technology at JKKN Dental College',
    description: 'JKKN digital classrooms feature smart TVs, AI tools, design thinking integration, high-speed connectivity, and interactive learning for enhanced dental education.',
    url: 'https://dental.jkkn.ac.in/facilities/digital-class-room/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Digital Classrooms - Smart Technology at JKKN Dental College',
    description: 'JKKN digital classrooms feature smart TVs, AI tools, design thinking integration, high-speed connectivity, and interactive learning for enhanced dental education.',
    url: 'https://dental.jkkn.ac.in/facilities/digital-class-room/',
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
            DIGITAL CLASS ROOM
          </h1>
          
        </div>
      </section>

      {/* Image Gallery — 3 images */}
      <section className="bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 [&>*:first-child]:col-span-2 md:[&>*:first-child]:col-span-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/class_room-1.webp"
                alt="JKKN Dental College classroom session with students attentively listening to faculty"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/class_room-2.webp"
                alt="Wide view of JKKN Dental College classroom with students during a lecture"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/class_room-3.webp"
                alt="JKKN Dental College digital classroom with smart technology and modern facilities"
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
            <strong>Digital Learning Studios at JKKN Institutions: Where Technology Meets Excellence At JKKN Institutions, we redefine the learning studio experience by integrating cutting-edge technology and design thinking into our learning spaces. Every detail is meticulously planned to inspire innovation, encourage collaborative learning, and cater to the diverse needs of our learner body.</strong>
          </p>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto card-grid">

          {/* Smart Technology */}
          <div className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <Tv className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h2 className="text-lg font-semibold leading-snug text-[#032816]">Smart Technology:</h2>
            <div className="text-[15px] leading-[1.6] text-[#46564d] flex flex-col gap-2 [&>p]:text-[15px] [&>p]:leading-[1.6]">
              <p className="[&_strong]:font-normal"><strong>Smart TVs and Multimedia Projectors: Tailor-made for interactive and dynamic learning experiences.</strong></p>
              <p className="[&_strong]:font-normal"><strong>Portable Microphones and Speakers: For crystal-clear audio in larger learning studios, ensuring that every word is heard.</strong></p>
              <p><strong>Seamless Integration:</strong></p>
              <p className="[&_strong]:font-normal"><strong>AI Tools: Embedded in daily learning sessions, discussions, and problem-solving sessions to elevate the learning experience.</strong></p>
              <p className="[&_strong]:font-normal"><strong>Design Thinking: Integrated into learning studio activities to foster innovation and critical thinking.</strong></p>
            </div>
          </div>

          {/* Customizable Learning Spaces */}
          <div className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <LayoutGrid className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h2 className="text-lg font-semibold leading-snug text-[#032816]">Customizable Learning Spaces:</h2>
            <div className="text-[15px] leading-[1.6] text-[#46564d] flex flex-col gap-2 [&>p]:text-[15px] [&>p]:leading-[1.6]">
              <p className="[&_strong]:font-normal"><strong>Multiple Learning Studio Settings: From traditional learning auditoriums to collaborative workspaces, we have a layout for every learning style.</strong></p>
              <p className="[&_strong]:font-normal"><strong>Comfortable Seating: Ergonomically designed for optimum focus and minimal distraction.</strong></p>
            </div>
          </div>

          {/* High-Speed Connectivity */}
          <div className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <Wifi className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h2 className="text-lg font-semibold leading-snug text-[#032816]">High-Speed Connectivity:</h2>
            <p className="text-[15px] leading-[1.6] text-[#46564d] [&_strong]:font-normal">
              <strong>Uninterrupted Internet Access: Because the flow of information shouldn&apos;t have to wait.</strong>
            </p>
          </div>

          {/* Inspiring Aesthetics */}
          <div className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <Palette className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h2 className="text-lg font-semibold leading-snug text-[#032816]">Inspiring Aesthetics:</h2>
            <p className="text-[15px] leading-[1.6] text-[#46564d] [&_strong]:font-normal">
              <strong>Vibrant Colors and Motivational Posters: Creating an ambiance that stimulates creativity and enthusiasm.</strong>
            </p>
          </div>

          {/* Clean and Hygienic */}
          <div className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <Sparkles className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h2 className="text-lg font-semibold leading-snug text-[#032816]">Clean and Hygienic:</h2>
            <p className="text-[15px] leading-[1.6] text-[#46564d] [&_strong]:font-normal">
              <strong>Regular Maintenance: To offer a safe and hygienic environment conducive to focused learning.</strong>
            </p>
          </div>

        </div>
      </section>

      {/* Closing Statement */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <p className="max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6] [&_strong]:font-normal">
            <strong>Experience the future of learning today, only at JKKN Institutions.</strong>
          </p>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
