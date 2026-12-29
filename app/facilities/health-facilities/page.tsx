import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { Stethoscope, Building2, Cross, ShieldCheck, Zap, Heart, Users } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: '/facilities/health-facilities/' },
  title: 'Health Facilities - Medical Care at JKKN Dental Campus',
  description: 'JKKN offers comprehensive health facilities including on-duty doctors, multidisciplinary dental hospital, and upcoming 100-bed multi-specialty hospital.',
  keywords: 'health facilities JKKN, campus medical care, dental emergency services, multi-specialty hospital, on-campus healthcare, student health services, medical emergency preparedness',
  openGraph: {
    title: 'Health Facilities - Medical Care at JKKN Dental Campus',
    description: 'JKKN offers comprehensive health facilities including on-duty doctors, multidisciplinary dental hospital, and upcoming 100-bed multi-specialty hospital.',
    url: 'https://dental.jkkn.ac.in/facilities/health-facilities/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

const features = [
  {
    icon: Stethoscope,
    title: 'Immediate Medical Attention:',
    content: (
      <>
        <p>On-duty Doctors: Highly-trained medical professionals are available to provide first aid and preliminary care.</p>
        <p>Connectivity:</p>
        <p>Strategic Location: Our campus is strategically located near national highways, providing rapid access to specialized care at nearby hospitals.</p>
      </>
    ),
  },
  {
    icon: Building2,
    title: 'Upcoming Facilities:',
    content: (
      <p>In-Construction Multi-Speciality Hospital: We are currently building a state-of-the-art, 100-bed multi-speciality hospital to offer comprehensive healthcare services on campus.</p>
    ),
  },
  {
    icon: Cross,
    title: 'Dental Emergency:',
    content: (
      <p>Multidisciplinary Dental Hospital: An advanced facility for all kinds of dental emergencies, staffed by specialized dentists and oral healthcare experts.</p>
    ),
  },
  {
    icon: ShieldCheck,
    title: 'Preparedness:',
    content: (
      <p>Training and Drills: Regular training for team members and learners to handle various kinds of medical emergencies efficiently.</p>
    ),
  },
  {
    icon: Zap,
    title: 'Future-Ready:',
    content: (
      <p>Investment in Advanced Medical Technologies: As part of our commitment to healthcare excellence, our upcoming hospital will feature the latest medical technologies.</p>
    ),
  },
  {
    icon: Heart,
    title: 'Comfort and Care:',
    content: (
      <p>Soothing Environment: Our existing and upcoming healthcare facilities aim to offer a comforting environment to ease stress during medical situations.</p>
    ),
  },
  {
    icon: Users,
    title: 'Accessibility:',
    content: (
      <p>Affordable Care: Upholding our commitment to community service, we strive to make healthcare accessible to all.</p>
    ),
  },
];

export default function HealthFacilities() {
  const breadcrumbSchema = generateBreadcrumbSchema('/facilities/health-facilities');
  const webPageSchema = generateWebPageSchema({
    title: 'Health Facilities - Medical Care at JKKN Dental Campus',
    description: 'JKKN offers comprehensive health facilities including on-duty doctors, multidisciplinary dental hospital, and upcoming 100-bed multi-specialty hospital.',
    url: 'https://dental.jkkn.ac.in/facilities/health-facilities/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Health Facilities - Medical Care at JKKN Dental Campus',
    description: 'JKKN offers comprehensive health facilities including on-duty doctors, multidisciplinary dental hospital, and upcoming 100-bed multi-specialty hospital.',
    url: 'https://dental.jkkn.ac.in/facilities/health-facilities/',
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
            HEALTH FACILITIES
          </h1>
          
        </div>
      </section>

      {/* Intro Paragraph */}
      <section className="bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]">
        <div className="max-w-7xl mx-auto">
          <p className="max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6]">
            At JKKN Institutions, the safety and well-being of our community are of paramount importance. While our on-campus facilities are centered around our multidisciplinary dental hospital, we are well-prepared for various emergency situations through a multi-tiered approach.
          </p>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto card-grid">
          {features.map(({ icon: Icon, title, content }) => (
            <div
              key={title}
              className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]"
            >
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Icon className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <h2 className="text-lg font-semibold leading-snug text-[#032816]">{title}</h2>
              <div className="text-[15px] leading-[1.6] text-[#46564d] flex flex-col gap-2 [&>p]:text-[15px] [&>p]:leading-[1.6]">
                {content}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Closing Statement */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <p className="max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6]">
            At JKKN Institutions, we are diligently working to create a holistic healthcare ecosystem that aligns with our institutional values and vision. As we construct our new hospital, we continue to enhance our existing medical preparedness to ensure the safety and well-being of our community.
          </p>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
