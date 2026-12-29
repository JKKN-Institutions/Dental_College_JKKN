import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Image from 'next/image';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { Zap, Radio, Lock, BookOpen, Music, Database, Leaf, Clock, Stethoscope, Link2, MapPin, TrendingUp } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: '/facilities/wi-fi-campus/' },
  title: 'Wi-Fi Campus - High-Speed Internet at JKKN Dental College',
  description: 'JKKN campus offers high-speed WiFi coverage in lecture halls, libraries, labs, and outdoor spaces with multi-layered security and reliable connectivity.',
  keywords: 'WiFi campus JKKN, high-speed internet dental college, campus connectivity, wireless network, secure WiFi, free campus internet, student WiFi access',
  openGraph: {
    title: 'Wi-Fi Campus - High-Speed Internet at JKKN Dental College',
    description: 'JKKN campus offers high-speed WiFi coverage in lecture halls, libraries, labs, and outdoor spaces with multi-layered security and reliable connectivity.',
    url: 'https://dental.jkkn.ac.in/facilities/wi-fi-campus/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

const wifiFeatures = [
  {
    icon: Zap,
    title: 'High-Speed Access:',
    content: (
      <p>Enjoy blazing-fast internet speeds that allow for effortless streaming of educational videos, quick downloads of academic resources, and smooth video conferencing.</p>
    ),
  },
  {
    icon: Radio,
    title: 'All-encompassing Coverage:',
    content: (
      <p>Our strategically placed routers ensure WiFi coverage in learning auditoriums, learning commons, learning labs, common areas, and even outdoor spaces.</p>
    ),
  },
  {
    icon: Lock,
    title: 'Secure and Reliable:',
    content: (
      <p>Multi-layered security protocols protect your data and privacy, making our network not just fast but also secure.</p>
    ),
  },
  {
    icon: BookOpen,
    title: 'Resourceful Connectivity:',
    content: (
      <p>Our WiFi network serves as a backbone for academic resources, enabling quick access to course materials, research databases, and collaboration tools.</p>
    ),
  },
  {
    icon: Music,
    title: 'Beyond Academics:',
    content: (
      <p>Whether you&apos;re streaming your favorite playlist or gaming during breaks, our network supports your recreational needs without compromising speed and performance.</p>
    ),
  },
  {
    icon: Database,
    title: 'Data Savings:',
    content: (
      <p>Utilize our campus-wide WiFi to save on your personal data consumption.</p>
    ),
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly:',
    content: (
      <>
        <p>Our WiFi network is part of our sustainable tech infrastructure, reducing the need for paper and facilitating digital forms of communication and data storage.</p>
        <p>At JKKN Institutions, we offer a holistic digital experience that aligns perfectly with our educational vision and lifestyle aspirations. It&apos;s not just WiFi; it&apos;s your gateway to accessing and fulfilling campus life.</p>
      </>
    ),
  },
];

const ambulanceFeatures = [
  {
    icon: Clock,
    title: 'Swift and Efficient:',
    content: (
      <p>Our round-the-clock ambulance services guarantee that emergency medical care is just a call away, reducing response time in critical situations.</p>
    ),
  },
  {
    icon: Stethoscope,
    title: 'Highly-Skilled Emergency Medical Technicians:',
    content: (
      <>
        <p>Staffed by certified and experienced EMTs, our ambulances ensure that you are in capable hands from the moment you board.</p>
        <p className="font-bold">Advanced Medical Facilities On-the-Go:</p>
        <p>Equipped with state-of-the-art medical equipment, our ambulances are essentially mobile ICUs, ready to deliver critical care when every second counts.</p>
      </>
    ),
  },
  {
    icon: Link2,
    title: 'Seamless Integration with Dental Hospital:',
    content: (
      <p>Our ambulance services are closely integrated with our on-campus dental hospital, allowing for quick patient transfer and ensuring that medical records and care plans are immediately accessible to healthcare providers.</p>
    ),
  },
  {
    icon: MapPin,
    title: 'Highway Proximity for Extended Reach:',
    content: (
      <p>Conveniently located near national highways, our ambulance services can swiftly reach neighboring healthcare facilities for specialized treatments.</p>
    ),
  },
  {
    icon: TrendingUp,
    title: 'Future-Forward:',
    content: (
      <>
        <p>In line with our commitment to Bioconvergence and technological advancements, we are continuously upgrading our ambulance services with cutting-edge technologies and AI capabilities for diagnostics and telemedicine.</p>
        <p>Our ambulance services are more than a safety measure; they are a cornerstone of our institutional healthcare infrastructure, designed to provide swift, comprehensive, and cutting-edge medical care to our community.</p>
      </>
    ),
  },
];

export default function WiFiCampus() {
  const breadcrumbSchema = generateBreadcrumbSchema('/facilities/wi-fi-campus');
  const webPageSchema = generateWebPageSchema({
    title: 'Wi-Fi Campus - High-Speed Internet at JKKN Dental College',
    description: 'JKKN campus offers high-speed WiFi coverage in lecture halls, libraries, labs, and outdoor spaces with multi-layered security and reliable connectivity.',
    url: 'https://dental.jkkn.ac.in/facilities/wi-fi-campus/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Wi-Fi Campus - High-Speed Internet at JKKN Dental College',
    description: 'JKKN campus offers high-speed WiFi coverage in lecture halls, libraries, labs, and outdoor spaces with multi-layered security and reliable connectivity.',
    url: 'https://dental.jkkn.ac.in/facilities/wi-fi-campus/',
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
            WI-FI CAMPUS
          </h1>
          
        </div>
      </section>

      {/* Image Gallery */}
      <section className="bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 [&>*:first-child]:col-span-2 md:[&>*:first-child]:col-span-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/class_room-2.webp"
                alt="JKKN students working at the computers in a digital classroom"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/library-1.webp"
                alt="Students reading in the library at JKKN Dental College"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/Our_Institution.webp"
                alt="Main gate of the JKKN campus, Komarapalayam"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* WiFi Intro */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <p className="max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6]">
            At JKKN Institutions, we recognize the indispensable role of robust internet connectivity in modern education and lifestyle. That&apos;s why we&apos;ve gone beyond merely offering WiFi access; we provide a seamless, high-speed, and secure internet experience throughout our sprawling campus.
          </p>
        </div>
      </section>

      {/* WiFi Feature Cards */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto card-grid">
          {wifiFeatures.map(({ icon: Icon, title, content }) => (
            <div
              key={title}
              className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]"
            >
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Icon className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <h2 className="text-lg font-semibold leading-snug text-[#032816]">{title}</h2>
              <div className="text-[15px] leading-[1.6] text-[#46564d] flex flex-col gap-2 [&>p]:text-[15px] [&>p]:leading-[1.6]">{content}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Ambulance Services Intro */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 pt-12 sm:pt-16 lg:pt-[72px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="mb-4 text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">
            Ready to Respond, Ready to Serve: 24/7 Ambulance Services at JKKN Institutions
          </h2>
          <p className="max-w-[900px] text-base leading-[1.65] text-[#46564d] sm:text-lg">
            At JKKN Institutions, our commitment to the health and well-being of our community is unwavering. Our 24/7 ambulance services are an embodiment of this pledge, designed to provide rapid, professional, and advanced medical care during emergencies.
          </p>
        </div>
      </section>

      {/* Ambulance Feature Cards */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 pt-6 sm:pt-8 pb-12 sm:pb-16 lg:pb-[72px]">
        <div className="max-w-7xl mx-auto card-grid">
          {ambulanceFeatures.map(({ icon: Icon, title, content }) => (
            <div
              key={title}
              className="flex flex-col gap-3 p-5 transition-colors sm:p-6 bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]"
            >
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                <Icon className="w-6 h-6 text-[#0b6d41]" />
              </div>
              <h2 className="text-lg font-semibold leading-snug text-[#032816]">{title}</h2>
              <div className="text-[15px] leading-[1.6] text-[#46564d] flex flex-col gap-2 [&>p]:text-[15px] [&>p]:leading-[1.6]">{content}</div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
