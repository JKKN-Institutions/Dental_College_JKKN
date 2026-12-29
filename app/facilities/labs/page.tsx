import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FaqAccordion from '@/components/FaqAccordion';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Image from 'next/image';
import { Metadata } from 'next';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { Eye, Monitor, Smile, Scissors, Users, ShieldCheck, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: '/facilities/labs/' },
  title: 'Laboratory Facilities | Modern Dental Labs | JKKN Dental',
  description: 'State-of-the-art dental laboratories at JKKN Dental College with advanced equipment for preclinical training, research, and hands-on learning.',
  keywords: 'dental labs, laboratory facilities, preclinical labs, dental equipment, dental training labs',
  openGraph: {
    title: 'Laboratory Facilities | Modern Dental Labs | JKKN Dental',
    description: 'State-of-the-art dental laboratories at JKKN Dental College with advanced equipment for preclinical training, research, and hands-on learning.',
    url: 'https://dental.jkkn.ac.in/facilities/labs/',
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
      "name": "What lab facilities are available at JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "JKKN Dental College has world-class dental laboratories equipped with cutting-edge technologies. Available labs include: Anatomy, Histology, Radiology and Imaging Labs; Preclinical Simulation and Digital Dentistry Labs (with CAD/CAM technology and lifelike mannequins); Prosthodontics, Restorative, Orthodontics and Endodontics Labs; Periodontics and Oral Surgery Labs; and interdisciplinary collaboration spaces. All labs are NDC approved and designed to provide hands-on clinical training through the BDS program."
      }
    },
    {
      "@type": "Question",
      "name": "How many dental chairs are there at JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "JKKN Dental College & Hospital has over 200 dental chairs, providing extensive clinical training capacity for students. The hospital serves 500+ patients daily, giving BDS and MDS students significant hands-on clinical exposure. The hospital also has 100+ beds for inpatient dental and maxillofacial care."
      }
    },
    {
      "@type": "Question",
      "name": "Do students get hands-on clinical training at JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, JKKN Dental College provides clinical exposure through the BDS program. Students begin with preclinical lab training using simulation mannequins and advanced equipment, progressing to real patient care under faculty supervision in the attached teaching hospital. This early clinical exposure ensures students develop confidence and competence in dental procedures throughout their 5-year BDS program."
      }
    },
    {
      "@type": "Question",
      "name": "What advanced equipment is available in the labs at JKKN Dental College?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "JKKN Dental College labs are equipped with advanced dental technology including digital X-ray and 3D scanning systems for the radiology lab, CAD/CAM technology for digital dentistry and prosthodontics, simulation mannequins for preclinical practice, microscopic examination equipment for histology, instruments for endodontics, orthodontics, periodontics, and oral surgery training, and research-grade equipment for faculty and student research projects."
      }
    },
    {
      "@type": "Question",
      "name": "Are the labs at JKKN Dental College NDC approved?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, JKKN Dental College & Hospital is approved by the National Dental Commission (NDC), formerly the Dental Council of India. All laboratory and clinical facilities meet NDC standards for dental education. The college is affiliated with TN Dr. MGR Medical University and maintains compliance with NDC inspection requirements for both the BDS (100 seats) and MDS programs across 5 specializations."
      }
    }
  ]
};

const features = [
  {
    icon: Eye,
    title: 'Anatomy, Histology, Radiology & Imaging Learning Labs:',
    description: 'From exploring the intricate details of oral structures to mastering dental imaging, these learning labs form the bedrock of clinical expertise. Learn diagnosis and planning through X-rays, 3D scans, and microscopic examinations.',
  },
  {
    icon: Monitor,
    title: 'Preclinical Simulation & Digital Dentistry:',
    description: 'Perfect dental techniques on lifelike mannequins and embrace CAD/CAM technologies. Gain experience in design, fabrication, and aesthetics through advanced digital tools.',
  },
  {
    icon: Smile,
    title: 'Prosthodontics, Restorative, Orthodontics & Endodontics Learning Labs:',
    description: 'Specialized learning labs focusing on restorative practices, braces, and root canal therapies provide hands-on opportunities to develop proficiency in restoring smiles and correcting malocclusions.',
  },
  {
    icon: Scissors,
    title: 'Periodontics & Oral Surgery Learning Labs:',
    description: 'Venture into periodontal health management and minor surgical procedures. Develop confidence and precision in treatments that enhance oral hygiene and surgical excellence.',
  },
  {
    icon: Users,
    title: 'Interdisciplinary Collaborations:',
    description: 'Collaborate with peers across dental specialties for a multidisciplinary approach. Simulate real-world scenarios and learn the value of teamwork in complex cases.',
  },
  {
    icon: ShieldCheck,
    title: 'Ethical Practices & Infection Control:',
    description: 'Uphold the highest standards of professionalism through ethical practices and stringent infection control measures. Prioritize patient safety and integrity.',
  },
  {
    icon: BookOpen,
    title: 'Senior Learner-Guided Learning & Innovative Research:',
    description: "Benefit from our senior learners' mentorship and participate in groundbreaking research. Shape the future of dentistry by contributing to advancements in materials, techniques, and treatment modalities.",
  },
];

export default function Labs() {
  const breadcrumbSchema = generateBreadcrumbSchema('/facilities/labs');
  const webPageSchema = generateWebPageSchema({
    title: 'Laboratory Facilities | Modern Dental Labs | JKKN Dental',
    description: 'State-of-the-art dental laboratories at JKKN Dental College with advanced equipment for preclinical training, research, and hands-on learning.',
    url: 'https://dental.jkkn.ac.in/facilities/labs/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Laboratory Facilities | Modern Dental Labs | JKKN Dental',
    description: 'State-of-the-art dental laboratories at JKKN Dental College with advanced equipment for preclinical training, research, and hands-on learning.',
    url: 'https://dental.jkkn.ac.in/facilities/labs/',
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
            Labs
          </h1>
          
        </div>
      </section>

      {/* Image Gallery */}
      <section className="bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 [&>*:first-child]:col-span-2 md:[&>*:first-child]:col-span-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/lab-1.webp"
                alt="JKKN Dental College preclinical lab with students practicing dental procedures at workbenches"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/lab-2.webp"
                alt="Dental students working with dental materials and impression trays in JKKN preclinical laboratory"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e4f3ea]">
              <Image
                src="/images/lab-3.webp"
                alt="Faculty demonstrating clinical dental procedure to students at JKKN Dental College lab"
                fill
                sizes="(max-width: 767px) 100vw, 420px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Intro — State-of-the-Art Facilities */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="mb-3 text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">State-of-the-Art Facilities:</h2>
          <p className="max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6] [&_strong]:font-normal">
            <strong>Our world-class dental learning labs, equipped with cutting-edge technologies, foster a learning environment where innovation and hands-on skills development thrive.</strong>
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

      {/* Closing Statement */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="mb-3 text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">Join Us at the Dental College Learning Labs:</h2>
          <p className="max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6] [&_strong]:font-normal">
            <strong>Blending theory with practice, our learning labs empower you to become a skilled and compassionate dental professional. Embrace the challenges and emerge as a proficient practitioner, poised to impact oral health positively.</strong>
          </p>
        </div>
      </section>

      <FaqAccordion clean schema={faqSchema} />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
