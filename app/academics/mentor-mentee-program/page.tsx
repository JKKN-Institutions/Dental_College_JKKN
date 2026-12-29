import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FaqAccordion from '@/components/FaqAccordion';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { generateSpeakableWebPageSchema } from '@/lib/metadata';
import StructuredData from '@/components/StructuredData';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is the Mentor-Mentee Program at JKKN Dental College?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Mentor-Mentee Program at JKKN Dental College is a structured initiative where experienced faculty mentors guide and empower students across various disciplines to excel academically and professionally. It fosters a supportive learning environment, strengthens faculty-student relationships, and helps students develop discipline, communication, and professional skills.',
      },
    },
    {
      '@type': 'Question',
      name: 'What are the objectives of the Mentor-Mentee Program?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Mentor-Mentee Program at JKKN Dental College aims to cultivate a sense of belonging among students, enhance academic discipline and punctuality, provide personalized guidance for professional development, and support students in navigating challenges during their dental education journey.',
      },
    },
    {
      '@type': 'Question',
      name: 'Who participates in the Mentor-Mentee Program at JKKN?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The program is designed for all students enrolled in the BDS and MDS programs at JKKN Dental College. Experienced faculty members serve as mentors, providing guidance on academic, clinical, and professional development matters.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does the Mentor-Mentee Program benefit dental students?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The program provides dental students with personalized academic support, career guidance, and mentorship from experienced faculty. It helps students build confidence, develop professionalism, and improve both their clinical and interpersonal skills, contributing to a 93.9% placed-or-higher-studies rate (2024-25 batch) for JKKN graduates.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is the Mentor-Mentee Program available for both BDS and MDS students?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. The Mentor-Mentee Program at JKKN Dental College is available to all students — both BDS (100 seats, 5-year program) and MDS (postgraduate, 3-year specializations). The program is designed to support students at every stage of their dental education.',
      },
    },
  ],
};

export const metadata: Metadata = {
  alternates: { canonical: '/academics/mentor-mentee-program/' },
  title: 'Mentor-Mentee Program - JKKN Dental College',
  description: 'Discover our supportive mentor-mentee program at JKKN Dental College. Personalized guidance for academic and professional excellence. Join now.',
  keywords: 'mentor-mentee program, student mentorship, academic guidance, professional development, student support, JKKN mentoring, faculty-student relationship',
  openGraph: {
    title: 'Mentor-Mentee Program - JKKN Dental College',
    description: 'Discover our supportive mentor-mentee program at JKKN Dental College. Personalized guidance for academic and professional excellence. Join now.',
    url: 'https://dental.jkkn.ac.in/academics/mentor-mentee-program/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function MentorMenteeProgram() {
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Mentor-Mentee Program - JKKN Dental College',
    description: 'Discover our supportive mentor-mentee program at JKKN Dental College. Personalized guidance for academic and professional excellence. Join now.',
    url: 'https://dental.jkkn.ac.in/academics/mentor-mentee-program/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main>
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
        { name: 'Academics', url: 'https://dental.jkkn.ac.in/academics/' },
        { name: 'Mentor Mentee Program', url: 'https://dental.jkkn.ac.in/academics/mentor-mentee-program/' },
      ]} />
      <StructuredData data={speakableSchema} />
      <StructuredData data={faqSchema} />
      <Header />

      {/* Hero Section */}
      <section className="bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
          <div className="mx-auto max-w-7xl">
            <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance">
              MENTOR-MENTEE PROGRAM
            </h1>
          </div>
        </section>

      {/* Content Section */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 sm:gap-6 lg:grid-cols-2 lg:[&>*:last-child]:col-span-2">

            {/* Program Vision Card */}
            <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
              
              <div className="p-5 sm:p-7">
                <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl mb-4">
                  Program Vision:
                </h2>
                <p className="text-base leading-[1.7] text-[#46564d]">
                  Our vision for the Mentor-Mentee Program is to nurture a culture of mentorship and support that empowers learners across diverse fields to achieve excellence in their respective domains. We firmly believe that mentorship is an integral part of the educational journey, facilitating both mentees&apos; growth and mentors&apos; professional development.
                </p>
              </div>
            </div>

            {/* Program Overview Card */}
            <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
              
              <div className="p-5 sm:p-7">
                <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl mb-4">
                  Program Overview:
                </h2>
                <p className="text-base leading-[1.7] text-[#46564d]">
                  The Mentor-Mentee Program at JKKN Educational Institution is designed to foster a supportive learning environment where experienced mentors guide and empower learners (mentees) across various disciplines to excel academically and professionally. This program reflects our institution&apos;s commitment to providing holistic education and nurturing future leaders and professionals.
                </p>
              </div>
            </div>

            {/* Mentorship Objectives Card */}
            <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
              
              <div className="p-5 sm:p-7">
                <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl mb-6">
                  Mentorship Objectives:
                </h2>
                <div className="grid gap-3 md:grid-cols-2 md:gap-4">
                  <div className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-4 sm:p-5">
                    <p className="text-base leading-[1.6] text-[#46564d]">
                      • Cultivate a Sense of Belonging: Create an inclusive atmosphere where mentees feel an integral part of the JKKN educational community, enhancing senior learner-learner relationships.
                    </p>
                  </div>
                  <div className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-4 sm:p-5">
                    <p className="text-base leading-[1.6] text-[#46564d]">
                      • Enhance Discipline and Excellence: Conduct mentoring sessions to install discipline, punctuality, and commitment to academic and personal growth among learners.
                    </p>
                  </div>
                  <div className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-4 sm:p-5">
                    <p className="text-base leading-[1.6] text-[#46564d]">
                      • Customized Learning: Tailor mentorship to learners based on their academic performance and individual needs, fostering optimal learning outcomes.
                    </p>
                  </div>
                  <div className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-4 sm:p-5">
                    <p className="text-base leading-[1.6] text-[#46564d]">
                      • Personalized Growth: Identify and leverage the strengths and weaknesses of each learner, assisting them in setting career goals and strategies for achievement.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <FaqAccordion clean schema={faqSchema} />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
