import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FaqAccordion from '@/components/FaqAccordion';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Image from 'next/image';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { Home, BookOpen, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: '/facilities/hostel/boys-hostel/' },
  title: "Boys Hostel",
  description: 'JKKN boys hostel offers spacious rooms, high-speed internet, 24/7 security, study-focused ambiance, and modern amenities just 5 minutes from campus.',
  keywords: 'boys hostel JKKN, dental college hostel, student accommodation, hostel facilities, on-campus housing, AC rooms, safe hostel, boys dormitory',
  openGraph: {
    title: 'Boys Hostel - Accommodation at JKKN Dental College',
    description: 'JKKN boys hostel offers spacious rooms, high-speed internet, 24/7 security, study-focused ambiance, and modern amenities just 5 minutes from campus.',
    url: 'https://dental.jkkn.ac.in/facilities/hostel/boys-hostel/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is hostel accommodation mandatory for students at JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No, hostel accommodation is not mandatory at JKKN Dental College. It is an optional facility available for students who prefer to stay on or near campus. The Boys Hostel is situated just a 5-minute walk from the JKKN campus, offering convenience and easy access to classes and facilities. Students may choose to stay at the hostel or arrange their own accommodation."
      }
    },
    {
      "@type": "Question",
      "name": "What facilities are available in the Boys Hostel at JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The Boys Hostel at JKKN Dental College offers well-ventilated single and shared rooms, air-conditioned rooms (available on request), high-speed internet connectivity, a study-focused quiet environment, 24/7 committed staff support, and round-the-clock security measures. The hostel fosters a community environment and provides a safe, well-maintained living space designed to support academic focus and personal growth."
      }
    },
    {
      "@type": "Question",
      "name": "Is food included in the boys hostel fee at JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Mess or dining facilities are available for hostel residents at JKKN Dental College. Mess is billed separately from the room: Classic ₹42,500 or Premium ₹62,500 a year."
      }
    },
    {
      "@type": "Question",
      "name": "What is the distance from the boys hostel to JKKN Dental College campus?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The Boys Hostel at JKKN Dental College is situated approximately a 5-minute walk from the heart of the JKKN campus. This close proximity ensures students have quick and easy access to classrooms, clinical labs, the hospital, library, and other campus facilities without the need for transportation."
      }
    },
    {
      "@type": "Question",
      "name": "What are the hostel fees at JKKN Dental College boys hostel?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Boys hostel at JKKN Dental College: hostel accommodation is optional and charged separately from tuition fees. Room fees per year: Classic ₹27,500, Deluxe ₹35,000, Deluxe Plus ₹37,500, Premium ₹42,500, Premium with AC ₹72,500."
      }
    }
  ]
};

export default function BoysHostel() {
  const breadcrumbSchema = generateBreadcrumbSchema('/facilities/hostel/boys-hostel');
  const webPageSchema = generateWebPageSchema({
    title: 'Boys Hostel - Accommodation at JKKN Dental College',
    description: 'JKKN boys hostel offers spacious rooms, high-speed internet, 24/7 security, study-focused ambiance, and modern amenities just 5 minutes from campus.',
    url: 'https://dental.jkkn.ac.in/facilities/hostel/boys-hostel/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Boys Hostel - Accommodation at JKKN Dental College',
    description: 'JKKN boys hostel offers spacious rooms, high-speed internet, 24/7 security, study-focused ambiance, and modern amenities just 5 minutes from campus.',
    url: 'https://dental.jkkn.ac.in/facilities/hostel/boys-hostel/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={webPageSchema} />
      <StructuredData data={speakableSchema} />
      <StructuredData data={faqSchema} />
      <Header />

      {/* Hero Banner */}
      <section className="bg-white px-4 sm:px-6 pt-9 pb-5 sm:pt-12 sm:pb-7 lg:pt-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Boys Hostel
          </h1>
          
        </div>
      </section>

      {/* Image Gallery */}
      <section className="bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 [&>*:first-child]:col-span-2 md:[&>*:first-child]:col-span-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/boys-hostel-1.jpg"
                alt="Boys hostel building exterior"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/boys-hostel-2.jpg"
                alt="Boys hostel dining area"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/boys-hostel-3.jpg"
                alt="Boys hostel exterior view"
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
            <strong>Situated a mere 5-minute walk from the heart of JKKN campus, our Boys Hostel offers a perfect blend of convenience and comfort. Designed to foster both academics and camaraderie, the hostel embodies the holistic approach of JKKN Institutions.</strong>
          </p>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto card-grid">

          {/* Convenience and Comfort */}
          <div className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <Home className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h2 className="text-lg font-semibold leading-snug text-[#032816]">Convenience and Comfort:</h2>
            <div className="text-[15px] leading-[1.6] text-[#46564d] flex flex-col gap-2 [&>p]:text-[15px] [&>p]:leading-[1.6]">
              <p>
                <strong>Short Commute:</strong> Positioned just a 5-minute walk from the campus, the hostel ensures an easy and quick access to classes and facilities. <strong>Spacious Living:</strong> Choose from well-ventilated single and shared rooms, thoughtfully designed to provide a pleasant living experience. Air conditioned rooms are available upon request.
              </p>
              <p>
                <strong>Well-Maintained Environment:</strong> Enjoy state-of-the-art amenities coupled with continuous upkeep to cater to your daily needs.
              </p>
            </div>
          </div>

          {/* Academic Support */}
          <div className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <BookOpen className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h2 className="text-lg font-semibold leading-snug text-[#032816]">Academic Support:</h2>
            <p className="text-[15px] leading-[1.6] text-[#46564d]">
              <strong>Study-Focused Ambiance:</strong> Our hostel emphasizes a peaceful and quiet atmosphere, facilitating uninterrupted study hours. <strong>High-Speed Internet Connectivity:</strong> Seamlessly access online resources and complete academic tasks with our robust internet service.
            </p>
          </div>

          {/* Community and Safety */}
          <div className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <ShieldCheck className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h2 className="text-lg font-semibold leading-snug text-[#032816]">Community and Safety:</h2>
            <p className="text-[15px] leading-[1.6] text-[#46564d]">
              <strong>Lifelong Connections:</strong> Forge friendships and create cherished memories within a supportive community of peers. <strong>Committed Team Members:</strong> Rest assured with our dedicated team members available around the clock to assist and ensure a smooth stay. <strong>Safety First:</strong> Experience peace of mind with security measures that prioritize your well-being. Our Boys Hostel stands as a testament to JKKN&apos;s commitment to providing an enriching, safe, and nurturing environment. Join us in this vibrant living space that complements your academic journey and personal growth.
            </p>
          </div>

        </div>
      </section>

      <FaqAccordion clean tight schema={faqSchema} />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
