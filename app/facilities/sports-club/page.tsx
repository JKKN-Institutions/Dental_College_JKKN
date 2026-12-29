import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Image from 'next/image';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { Star, Trophy, Dumbbell, Shield, Heart, Users } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: '/facilities/sports-club/' },
  title: 'Sports Facilities | JKKN Dental Campus',
  description: 'JKKN sports club features 100m track, multipurpose indoor stadium, basketball, tennis, football, wrestling, kabaddi arenas, and state-of-the-art gym equipment.',
  keywords: 'sports club JKKN, campus sports facilities, athletic center, gym facilities, indoor stadium, basketball court, wrestling arena, kabaddi, student sports',
  openGraph: {
    title: 'Sports Facilities | JKKN Dental Campus',
    description: 'JKKN sports club features 100m track, multipurpose indoor stadium, basketball, tennis, football, wrestling, kabaddi arenas, and state-of-the-art gym equipment.',
    url: 'https://dental.jkkn.ac.in/facilities/sports-club/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

const features = [
  {
    icon: Star,
    title: 'World-class Amenities:',
    description:
      'From our 100m track field to the multipurpose indoor stadium, our outdoor and indoor facilities are top-tier. Basketball, tennis, football, and specialized arenas for wrestling and kabaddi are some of the highlights.',
  },
  {
    icon: Trophy,
    title: 'Championship Legacy:',
    description:
      "Our sporting arenas frequently host wrestling, kabaddi, badminton, and volleyball championships, allowing learners to gain competitive exposure. JKKN Institutions' teams have set benchmarks in various sports categories.",
  },
  {
    icon: Dumbbell,
    title: 'Cutting-edge Equipment:',
    description:
      'Our facilities are complemented by state-of-the-art gym equipment, ensuring that your fitness regimen is backed by the best available technology.',
  },
  {
    icon: Shield,
    title: 'Experienced Senior Learners:',
    description:
      "Our certified senior learners bring years of expertise to guide, motivate, and refine your skills. Whether you're a novice or a pro, you're in safe hands.",
  },
  {
    icon: Heart,
    title: 'Inclusive Membership:',
    description:
      'Learners, team members, and community members are welcomed to join. We believe that quality fitness facilities should be accessible to all, which is why our membership options are flexible and diverse.',
  },
  {
    icon: Users,
    title: 'Community Building:',
    description:
      "Sports at JKKN Institutions isn't just about competition; it's about community. Regular events and tournaments provide a platform for healthy competition and foster a spirit of camaraderie.",
  },
];

export default function SportsClub() {
  const breadcrumbSchema = generateBreadcrumbSchema('/facilities/sports-club');
  const webPageSchema = generateWebPageSchema({
    title: 'Sports Facilities | JKKN Dental Campus',
    description: 'JKKN sports club features 100m track, multipurpose indoor stadium, basketball, tennis, football, wrestling, kabaddi arenas, and state-of-the-art gym equipment.',
    url: 'https://dental.jkkn.ac.in/facilities/sports-club/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Sports Facilities | JKKN Dental Campus',
    description: 'JKKN sports club features 100m track, multipurpose indoor stadium, basketball, tennis, football, wrestling, kabaddi arenas, and state-of-the-art gym equipment.',
    url: 'https://dental.jkkn.ac.in/facilities/sports-club/',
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
            Sports club
          </h1>
          
        </div>
      </section>

      {/* Image Gallery */}
      <section className="bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-3 gap-2 md:gap-5">
            <div className="relative aspect-square md:aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/sports-1.avif"
                alt="Student with rugby ball"
                fill
                sizes="(max-width: 767px) 33vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-square md:aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/sports-2.avif"
                alt="Student athlete"
                fill
                sizes="(max-width: 767px) 33vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-square md:aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/sports-3.avif"
                alt="Sports team"
                fill
                sizes="(max-width: 767px) 33vw, 420px"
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
            We take sports seriously, making fitness an integral part of life on campus. Our sports facility is where champions are made, friendships are forged, and a healthier you is discovered. Here&apos;s what sets our sports club apart:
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
              <p className="text-[15px] leading-[1.6] text-[#46564d]">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing Statement */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <p className="max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6]">
            Whether you aim to set a new record, stay fit, or forge lasting friendships, our sports club at JKKN Institutions is the place to be.
          </p>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
