import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FaqAccordion from '@/components/FaqAccordion';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Image from 'next/image';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { MapPin, Wifi, ShieldCheck, Heart } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: '/facilities/hostel/girls-hostel/' },
  title: 'Girls Hostel | JKKN Dental Campus',
  description: 'JKKN girls hostel features 24/7 security, CCTV surveillance, attached bathrooms, gym, yoga room, and on-campus convenience for female dental students.',
  keywords: 'girls hostel JKKN, safe hostel for girls, women hostel dental college, secure accommodation, female students housing, on-campus girls hostel, CCTV hostel',
  openGraph: {
    title: 'Girls Hostel | JKKN Dental Campus',
    description: 'JKKN girls hostel features 24/7 security, CCTV surveillance, attached bathrooms, gym, yoga room, and on-campus convenience for female dental students.',
    url: 'https://dental.jkkn.ac.in/facilities/hostel/girls-hostel/',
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
      "name": "Is the girls hostel at JKKN Dental College safe and secure?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, the Girls Hostel at JKKN Dental College maintains the highest security standards. The hostel features 24/7 security personnel, comprehensive CCTV surveillance, and access control systems. A strict no-visitor policy is enforced for added safety. The hostel is located within the JKKN campus itself, providing an additional layer of security and peace of mind for both students and parents."
      }
    },
    {
      "@type": "Question",
      "name": "What facilities are available in the girls hostel at JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The Girls Hostel at JKKN Dental College offers on-campus accommodation with rooms featuring comfortable beds, study tables, and ample storage. Air-conditioned rooms are available upon request. Each room has an attached bathroom for privacy. Additional facilities include high-speed internet connectivity, 24/7 electricity and water supply, a well-equipped gymnasium, a yoga room, a sports complex, and round-the-clock staff support."
      }
    },
    {
      "@type": "Question",
      "name": "Is there a separate mess for the girls hostel at JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "JKKN Dental College provides dining facilities for girls hostel residents. Mess is billed separately from the room: Classic ₹42,500 or Premium ₹62,500 a year. For meal timings, contact the hostel office at +91 93458 55001."
      }
    },
    {
      "@type": "Question",
      "name": "Are visitors allowed in the JKKN Dental College girls hostel?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The JKKN Dental College Girls Hostel enforces a strict no-visitor policy to ensure the safety and security of all residents. This policy is part of the hostel's comprehensive security measures, which also include 24/7 CCTV surveillance and access control systems. Parents may be permitted to visit during designated hours — contact the hostel warden for current visitor guidelines."
      }
    },
    {
      "@type": "Question",
      "name": "What is the girls hostel fee at JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Girls hostel fees at JKKN Dental College are separate from tuition, and the hostel is optional. Room fees per year: Classic ₹27,500, Deluxe ₹35,000, Deluxe Plus ₹37,500, Premium ₹42,500, Premium with AC ₹72,500. Mess per year: Classic ₹42,500 or Premium ₹62,500."
      }
    }
  ]
};

export default function GirlsHostel() {
  const breadcrumbSchema = generateBreadcrumbSchema('/facilities/hostel/girls-hostel');
  const webPageSchema = generateWebPageSchema({
    title: 'Girls Hostel | JKKN Dental Campus',
    description: 'JKKN girls hostel features 24/7 security, CCTV surveillance, attached bathrooms, gym, yoga room, and on-campus convenience for female dental students.',
    url: 'https://dental.jkkn.ac.in/facilities/hostel/girls-hostel/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Girls Hostel | JKKN Dental Campus',
    description: 'JKKN girls hostel features 24/7 security, CCTV surveillance, attached bathrooms, gym, yoga room, and on-campus convenience for female dental students.',
    url: 'https://dental.jkkn.ac.in/facilities/hostel/girls-hostel/',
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
            Girls Hostel
          </h1>
          
        </div>
      </section>

      {/* Image Gallery */}
      <section className="bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 [&>*:first-child]:col-span-2 md:[&>*:first-child]:col-span-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/girls-hostel-1.jpg"
                alt="Girls hostel building exterior"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/girls-hostel-2.jpg"
                alt="Girls hostel campus view"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/girls-hostel-3.jpg"
                alt="Girls hostel dining area"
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
            <strong>Nestled within the vibrant JKKN campus, our Girls Hostel offers an inviting and secure environment that is meticulously designed to support the unique needs of our female learners. Equipped with modern amenities, the hostel serves as a sanctuary where academic dreams and personal well-being flourish in harmony.</strong>
          </p>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">

          {/* Location and Facilities */}
          <div className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <MapPin className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h2 className="text-lg font-semibold leading-snug text-[#032816]">Location and Facilities:</h2>
            <div className="text-[15px] leading-[1.6] text-[#46564d] flex flex-col gap-2 [&>p]:text-[15px] [&>p]:leading-[1.6]">
              <p><strong>On-Campus Convenience:</strong> Located within the JKKN campus, the hostel ensures that learners have immediate access to educational and recreational facilities.</p>
              <p><strong>Choice and Comfort:</strong> Rooms come with essential furnishings—comfortable beds, study tables, and ample storage. Air-conditioned rooms are available upon request.</p>
              <p><strong>Self-Contained Living:</strong> Each room boasts an attached bathroom, providing a personal space that respects privacy.</p>
            </div>
          </div>

          {/* Academic and Personal Support */}
          <div className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <Wifi className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h2 className="text-lg font-semibold leading-snug text-[#032816]">Academic and Personal Support:</h2>
            <div className="text-[15px] leading-[1.6] text-[#46564d] flex flex-col gap-2 [&>p]:text-[15px] [&>p]:leading-[1.6]">
              <p><strong>Round-the-Clock Utilities:</strong> Continuous electricity and water supply mean you&apos;re never left without essential services.</p>
              <p><strong>Internet Connectivity:</strong> Robust high-speed internet aids in uninterrupted research and study, aligning with our mission of academic excellence.</p>
            </div>
          </div>

          {/* Security and Wellness */}
          <div className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <ShieldCheck className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h2 className="text-lg font-semibold leading-snug text-[#032816]">Security and Wellness:</h2>
            <p className="text-[15px] leading-[1.6] text-[#46564d]">
              <strong>Impenetrable Security:</strong> The hostel features 24/7 security, CCTV surveillance, and access control systems. A strict no-visitor policy is enforced for added safety.
            </p>
          </div>

          {/* Holistic Wellness */}
          <div className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
              <Heart className="w-6 h-6 text-[#0b6d41]" />
            </div>
            <h2 className="text-lg font-semibold leading-snug text-[#032816]">Holistic Wellness:</h2>
            <div className="text-[15px] leading-[1.6] text-[#46564d] flex flex-col gap-2 [&>p]:text-[15px] [&>p]:leading-[1.6]">
              <p className="[&_strong]:font-normal"><strong>Committed to promoting a balanced lifestyle, we offer a well-equipped gymnasium, yoga room, and sports complex within the hostel premises.</strong></p>
              <p className="[&_strong]:font-normal"><strong>Step into our Girls Hostel and become part of a growing community of empowered female learners who embody JKKN&apos;s values of academic rigor, personal growth, and mutual respect.</strong></p>
            </div>
          </div>

        </div>
      </section>

      <FaqAccordion clean tight schema={faqSchema} />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
