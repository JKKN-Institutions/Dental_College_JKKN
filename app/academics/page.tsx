import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FaqAccordion from '@/components/FaqAccordion';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import EnquirySection from '@/components/lead/EnquirySection';
import { BookOpen, Target, Calendar, Trophy, Handshake, Plus, Gem, MessageCircle, LucideIcon } from 'lucide-react';
import { generateSpeakableWebPageSchema } from '@/lib/metadata';
import StructuredData from '@/components/StructuredData';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What academic programs does JKKN Dental College offer?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'JKKN Dental College offers two programmes approved by the National Dental Commission (NDC): BDS (Bachelor of Dental Surgery) — a 5-year undergraduate program with 100 seats — and MDS (Master of Dental Surgery) — a 3-year postgraduate program with 5 specializations including Periodontics, Orthodontics, Prosthodontics, Conservative Dentistry & Endodontics, and Oral Medicine & Radiology.',
      },
    },
    {
      '@type': 'Question',
      name: 'How many seats are available in the BDS program at JKKN Dental College?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The BDS program at JKKN Dental College has 100 seats. The 5-year program includes 4 years of academic and clinical training followed by 1 year of compulsory rotatory internship.',
      },
    },
    {
      '@type': 'Question',
      name: 'What are the MDS specializations offered at JKKN Dental College?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'JKKN Dental College offers 5 MDS specializations: Periodontics (2 seats), Orthodontics & Dentofacial Orthopedics (5 seats), Prosthodontics Crown & Bridge (3 seats), Conservative Dentistry & Endodontics (5 seats), and Oral Medicine & Radiology (3 seats) — totaling 18 MDS seats.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the eligibility requirement for BDS admission at JKKN?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Admission to the BDS program at JKKN Dental College requires a valid NEET-UG score. The college is affiliated to TN Dr. MGR Medical University and follows NDC-prescribed admission norms.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the placement rate for dental graduates from JKKN?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'JKKN Dental College maintains a 93.9% placed-or-higher-studies rate (2024-25 batch) across all programs. Of 99 BDS graduates in 2024-25, 75 were placed and 18 went on to higher studies, per the JKKN NIRF 2026 filing.',
      },
    },
  ],
};

export const metadata: Metadata = {
  title: 'Academics - JKKN Dental College & Hospital',
  description: 'Explore academic programs at JKKN Dental College. BDS (100 seats), 5 MDS specializations, NDC-approved curriculum, and excellence in dental education.',
  keywords: 'JKKN academics, BDS program, MDS specializations, dental education, curriculum, postgraduate dental courses, undergraduate dentistry, NDC approved programs',
  alternates: {
    canonical: '/academics/',
  },
  openGraph: {
    title: 'Academics - JKKN Dental College & Hospital',
    description: 'Explore academic programs at JKKN Dental College. BDS (100 seats), 5 MDS specializations, NDC-approved curriculum, and excellence in dental education.',
    url: 'https://dental.jkkn.ac.in/academics/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Academics - JKKN Dental College & Hospital',
    description: 'Explore academic programs at JKKN Dental College. BDS (100 seats), 5 MDS specializations, NDC-approved curriculum, and excellence in dental education.',
  },
};

export default function Academics() {
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Academics - JKKN Dental College & Hospital',
    description: 'Explore academic programs at JKKN Dental College. BDS (100 seats), 5 MDS specializations, NDC-approved curriculum, and excellence in dental education.',
    url: 'https://dental.jkkn.ac.in/academics/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main>
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
        { name: 'Academics', url: 'https://dental.jkkn.ac.in/academics/' },
      ]} />
      <StructuredData data={speakableSchema} />
      <StructuredData data={faqSchema} />
      <Header />

      {/* Hero Section */}
      <section className="relative bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto">
          <div>
            <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
              Academic Programs
            </h1>
            <p className="max-w-[760px] text-base leading-[1.65] text-[#46564d] sm:text-lg">
              Comprehensive dental education with NDC-approved programs designed to create skilled dental professionals
            </p>
          </div>
        </div>
      </section>

      {/* Programs Overview */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            {/* BDS Program */}
            <Link href="/academics/details-of-academic-programs/bds" className="group">
              <div className="h-full rounded-[14px] border border-[#d9e4dc] bg-white p-5 transition-colors group-hover:border-[#0b6d41] sm:p-7">
                <div className="mb-4 flex items-center gap-4">
                  <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#0b6d41] text-lg font-bold text-white">
                    BDS
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Bachelor of Dental Surgery</h2>
                    <p className="mt-0.5 text-[15px] leading-snug text-[#46564d]">5-Year Undergraduate Program</p>
                  </div>
                </div>
                <p className="mb-5 text-base leading-[1.65] text-[#46564d]">
                  Comprehensive undergraduate program with 100 seats. Includes 4 years of academic training plus 1-year compulsory rotatory internship. NDC approved learning framework with extensive clinical exposure.
                </p>
                <div className="text-[15px] font-semibold text-[#0b6d41] underline-offset-4 group-hover:underline">
                  Learn More →
                </div>
              </div>
            </Link>

            {/* MDS Programs */}
            <Link href="/academics/details-of-academic-programs/mds" className="group">
              <div className="h-full rounded-[14px] border border-[#d9e4dc] bg-white p-5 transition-colors group-hover:border-[#0b6d41] sm:p-7">
                <div className="mb-4 flex items-center gap-4">
                  <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#0b6d41] text-lg font-bold text-white">
                    MDS
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Master of Dental Surgery</h2>
                    <p className="mt-0.5 text-[15px] leading-snug text-[#46564d]">3-Year Postgraduate Programs</p>
                  </div>
                </div>
                <p className="mb-5 text-base leading-[1.65] text-[#46564d]">
                  5 NDC-permitted MDS specializations with 18 total seats. Advanced postgraduate training in specialized fields with research, dissertation, and comprehensive clinical practice.
                </p>
                <div className="text-[15px] font-semibold text-[#0b6d41] underline-offset-4 group-hover:underline">
                  Explore Specializations →
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* MDS Specializations */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-8 lg:mb-10">
            MDS Specializations
          </h2>
          <div className="card-grid">
            {[
              {
                name: 'Periodontics',
                seats: 4,
                href: '/academics/details-of-academic-programs/mds/periodontics',
                description: 'Gum diseases, dental implants, and periodontal surgery'
              },
              {
                name: 'Orthodontics & Dentofacial Orthopedics',
                seats: 4,
                href: '/academics/details-of-academic-programs/mds/orthodontics-and-dentofacial-orthopedics',
                description: 'Teeth alignment, malocclusion correction, and facial aesthetics'
              },
              {
                name: 'Prosthodontics Crown & Bridge',
                seats: 4,
                href: '/academics/details-of-academic-programs/mds/prosthodontics-crown-and-bridge',
                description: 'Dental prosthetics, crowns, bridges, and implantology'
              },
              {
                name: 'Conservative Dentistry & Endodontics',
                seats: 3,
                href: '/academics/details-of-academic-programs/mds/conservative-dentistry-and-endodontics',
                description: 'Root canal treatment, tooth preservation, and aesthetic dentistry'
              },
              {
                name: 'Oral Medicine & Radiology',
                seats: 3,
                href: '/academics/details-of-academic-programs/mds/oral-medicine',
                description: 'Oral diagnosis, dental imaging, and radiology'
              },
            ].map((spec, index) => (
              <Link key={index} href={spec.href} className="group">
                <div className="h-full rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 transition-colors group-hover:border-[#0b6d41] sm:p-6">
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <h3 className="text-[min(1.125rem,5.4vw)] font-semibold leading-snug text-[#032816]">
                      {spec.name}
                    </h3>
                    <span className="shrink-0 whitespace-nowrap rounded-full bg-[#e4f3ea] px-3 py-1 text-sm font-semibold text-[#0b6d41]">
                      {spec.seats} Seats
                    </span>
                  </div>
                  <p className="text-[15px] leading-[1.6] text-[#46564d]">
                    {spec.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Resources */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-8 lg:mb-10">
            Academic Resources
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {[
              {
                title: 'Curriculum & Syllabus',
                href: '/academics/statutes-pertaining-to-academic-departments/bds-syllabus',
                icon: BookOpen,
                description: 'Comprehensive learning framework details'
              },
              {
                title: 'Learning Outcomes',
                href: '/academics/learning-outcomes',
                icon: Target,
                description: 'Program learning objectives'
              },
              {
                title: 'Academic Calendar',
                href: '/academic-calendar-2023-2024-2024-2025',
                icon: Calendar,
                description: 'Important dates and schedules'
              },
              {
                title: 'Faculty Achievements',
                href: '/academics/faculty-achievements/webinar-conferences-attended',
                icon: Trophy,
                description: 'Senior learner recognition and awards'
              },
              {
                title: 'Mentor-Mentee Program',
                href: '/academics/mentor-mentee-program',
                icon: Handshake,
                description: 'Learner guidance and support'
              },
              {
                title: 'Add-On Courses',
                href: '/academics/courses/add-on-courses',
                icon: Plus,
                description: 'Additional skill development'
              },
              {
                title: 'Value-Added Courses',
                href: '/academics/courses/value-added-courses',
                icon: Gem,
                description: 'Enhanced learning programs'
              },
              {
                title: 'Curriculum Feedback',
                href: '/academics/curriculum-feedback',
                icon: MessageCircle,
                description: 'Learner and stakeholder input'
              },
            ].map((resource, index) => (
              <Link key={index} href={resource.href} className="group">
                <div className="flex h-full gap-4 rounded-[14px] border border-[#d9e4dc] bg-white p-4 transition-colors group-hover:border-[#0b6d41] sm:block sm:p-6">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea] sm:mb-4"><resource.icon className="h-6 w-6 text-[#0b6d41]" /></div>
                  <div className="min-w-0"><h3 className="text-lg font-semibold leading-snug text-[#032816] mb-1">
                    {resource.title}
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#46564d]">
                    {resource.description}
                  </p></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#e4f3ea] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Ready to Begin Your Dental Education Journey?
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Join JKKN Dental College and embark on a rewarding career in dentistry with comprehensive academic programs and excellent clinical training.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=academics"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 sm:px-8 py-3.5 rounded-[10px] text-base transition-colors text-center bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] font-bold"
            >
              Apply Now
            </a>
            <Link
              href="/contact"
              className="font-bold px-6 sm:px-8 py-3.5 rounded-[10px] text-base transition-colors text-center border-[1.5px] border-[#0b6d41] text-[#0b6d41] hover:bg-[#0b6d41] hover:text-white"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Enquiry form (user's call 2026-11-13): the course hub had only jkkn.ai Apply links, which
          leave the site (70 India views 2026-05-12..11-11, GA4). */}
      <EnquirySection clean sourcePage="academics" />

      <FaqAccordion clean tight schema={faqSchema} />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
