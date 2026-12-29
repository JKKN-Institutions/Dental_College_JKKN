import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Image from 'next/image';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/facilities/ambulance-services/' },
  title: 'Ambulance Service | JKKN Dental College',
  description: 'JKKN Institutions offers round-the-clock free ambulance services with expert EMTs and advanced medical equipment for emergency medical transportation.',
  keywords: 'free ambulance service JKKN, 24/7 emergency ambulance, dental college ambulance, medical emergency transportation, JKKN institutions ambulance, emergency medical care',
  openGraph: {
    title: 'Ambulance Service | JKKN Dental College',
    description: 'JKKN Institutions offers round-the-clock free ambulance services with expert EMTs and advanced medical equipment for emergency medical transportation.',
    url: 'https://dental.jkkn.ac.in/facilities/ambulance-services/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function AmbulanceServices() {
  const breadcrumbSchema = generateBreadcrumbSchema('/facilities/ambulance-services');
  const webPageSchema = generateWebPageSchema({
    title: 'Ambulance Service | JKKN Dental College',
    description: 'JKKN Institutions offers round-the-clock free ambulance services with expert EMTs and advanced medical equipment for emergency medical transportation.',
    url: 'https://dental.jkkn.ac.in/facilities/ambulance-services/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Ambulance Service | JKKN Dental College',
    description: 'JKKN Institutions offers round-the-clock free ambulance services with expert EMTs and advanced medical equipment for emergency medical transportation.',
    url: 'https://dental.jkkn.ac.in/facilities/ambulance-services/',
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
            AMBULANCE SERVICES
          </h1>
          
        </div>
      </section>

      {/* Banner Image */}
      <section className="bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="relative aspect-[4/3] max-w-[640px] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
            <Image
              src="/images/ambulance.webp"
              alt="JKKN Free Ambulance Service"
              fill
              sizes="(max-width: 767px) 100vw, 640px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Content Paragraphs */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto flex flex-col gap-3 sm:gap-6">
          <p className="max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6] [&_strong]:font-normal">
            <strong>JKKN Institutions, we are dedicated to delivering excellent education to our learners, team members, and community. In line with our pledge to the community, we take pride in presenting our exceptional ambulance services, available round-the-clock for emergency responses and medical transportation.</strong>
          </p>
          <p className="max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6] [&_strong]:font-normal">
            <strong>Our ambulance services are managed by expert emergency medical technicians who are certified and experienced in handling diverse medical emergencies. To ensure our patients receive the highest quality of care, our ambulances are equipped with advanced medical equipment and supplies.</strong>
          </p>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
