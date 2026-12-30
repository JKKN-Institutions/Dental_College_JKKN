import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { Metadata } from 'next';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import {
  Sparkles,
  Brain,
  Microscope,
  GraduationCap,
  Cpu,
  LineChart,
  Users,
  Award,
  CheckCircle2,
  BookOpen,
  Lightbulb,
  Target
} from 'lucide-react';

export const metadata: Metadata = {
  title: "AI-Integrated Dental Campus | JKKN Dental College",
  description: "JKKN Dental College — an AI-integrated dental campus. ChatGPT, AI diagnostics & digital dentistry tools integrated into BDS & MDS curriculum.",
  keywords: "AI dental campus India, artificial intelligence dental education, AI-powered dental college, ChatGPT dental training, digital dentistry AI, smart dental education, AI diagnostic tools dentistry, JKKN AI integration",
  alternates: {
    canonical: '/ai-dental-campus/',
  },
  openGraph: {
    title: "AI-Integrated Dental Campus | JKKN Dental College",
    description: "JKKN Dental College — an AI-integrated dental campus. ChatGPT, AI diagnostics & digital dentistry tools integrated into BDS & MDS curriculum.",
    url: 'https://dental.jkkn.ac.in/ai-dental-campus/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
  twitter: {
    card: 'summary_large_image',
    title: "AI-Integrated Dental Campus | JKKN Dental College",
    description: "JKKN Dental College — an AI-integrated dental campus. ChatGPT, AI diagnostics & digital dentistry tools integrated into BDS & MDS curriculum.",
  },
};

export default function AIDentalCampus() {
  const aiTools = [
    {
      icon: Brain,
      title: "ChatGPT & AI Assistants",
      description: "Students and faculty use ChatGPT for research, case-study discussion and personalized learning; every patient's treatment is planned and supervised by our faculty",
      benefits: [
        "Instant access to latest dental research and protocols",
        "AI-assisted case study analysis and diagnosis",
        "Personalized learning pathways for each student",
        "24/7 intelligent tutoring and doubt resolution"
      ]
    },
    {
      icon: Microscope,
      title: "AI Diagnostic Imaging",
      description: "Advanced AI-powered imaging analysis for accurate diagnosis and treatment planning",
      benefits: [
        "CBCT and OPG imaging with AI-enhanced analysis",
        "Automated detection of dental pathologies",
        "Predictive analytics for treatment outcomes",
        "Digital radiography with AI interpretation"
      ]
    },
    {
      icon: Cpu,
      title: "CAD/CAM Technology",
      description: "Computer-Aided Design and Manufacturing for precision dental restorations",
      benefits: [
        "AI-optimized crown and bridge design",
        "Digital smile design with predictive modeling",
        "Same-day dental restorations",
        "Enhanced accuracy in prosthetic fabrication"
      ]
    },
    {
      icon: LineChart,
      title: "Data Analytics & Research",
      description: "AI-driven data analysis for clinical research and academic excellence",
      benefits: [
        "Big data analysis for treatment trends",
        "AI-assisted research paper writing and review",
        "Predictive models for patient outcomes",
        "Evidence-based treatment protocol development"
      ]
    }
  ];

  const aiCourses = [
    {
      title: "AI in Clinical Dentistry",
      duration: "Integrated in BDS Curriculum",
      topics: [
        "Introduction to AI and Machine Learning in Healthcare",
        "AI-Powered Diagnostic Tools and Imaging Analysis",
        "Digital Workflow in Modern Dental Practice",
        "AI Ethics and Patient Data Privacy"
      ]
    },
    {
      title: "Advanced Digital Dentistry",
      duration: "MDS Specialization Enhancement",
      topics: [
        "Deep Learning for Radiographic Interpretation",
        "AI in Treatment Planning and Outcome Prediction",
        "Smart Materials and IoT in Dentistry",
        "Research Methodology with AI Tools"
      ]
    },
    {
      title: "AI-Enhanced Learning Workshops",
      duration: "Regular Faculty Development Programs",
      topics: [
        "Integrating ChatGPT in Teaching and Learning",
        "AI Tools for Academic Research and Publication",
        "Virtual Patient Simulation with AI",
        "Continuous Learning with AI Platforms"
      ]
    }
  ];

  const advantages = [
    {
      icon: Target,
      title: "Enhanced Learning Outcomes",
      description: "AI-powered personalized learning paths ensure every student achieves their full potential with adaptive content delivery"
    },
    {
      icon: Lightbulb,
      title: "Future-Ready Graduates",
      description: "Students graduate with expertise in cutting-edge AI tools, making them highly competitive in modern dental practice"
    },
    {
      icon: Award,
      title: "Research Excellence",
      description: "AI tools accelerate research capabilities, enabling students and faculty to publish high-quality papers and innovations"
    },
    {
      icon: Users,
      title: "Better Patient Care",
      description: "Digital imaging and AI-assisted analysis support faculty-supervised diagnosis and treatment planning"
    },
    {
      icon: BookOpen,
      title: "Continuous Innovation",
      description: "Regular updates to AI curriculum ensure students learn the latest tools and technologies in dental AI"
    },
    {
      icon: GraduationCap,
      title: "Industry Recognition",
      description: "As AI-Integrated Dental Campus, JKKN graduates are recognized for their advanced technological expertise"
    }
  ];

  const breadcrumbSchema = generateBreadcrumbSchema('/ai-dental-campus');
  const speakableSchema = generateSpeakableWebPageSchema({
    title: "AI-Integrated Dental Campus | JKKN Dental College",
    description: "JKKN Dental College — an AI-integrated dental campus. ChatGPT, AI diagnostics & digital dentistry tools integrated into BDS & MDS curriculum.",
    url: 'https://dental.jkkn.ac.in/ai-dental-campus/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main className="overflow-x-hidden w-full">
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={speakableSchema} />
      <Header />

      {/* Hero Section */}
      <section className="relative bg-white px-4 sm:px-6 py-9 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#e4f3ea] px-4 py-2 text-sm font-semibold text-[#0b6d41]">
              <Sparkles className="h-5 w-5 flex-shrink-0 text-[#0b6d41]" />
              <span>INNOVATION IN DENTAL EDUCATION</span>
            </div>

            <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
              AI-Integrated<br />Dental Campus
            </h1>

            <p className="mb-4 text-lg sm:text-xl font-semibold leading-snug text-[#0b6d41]">
              Transforming Dental Education Through Artificial Intelligence
            </p>

            <p className="max-w-[760px] text-base leading-[1.65] text-[#46564d] sm:text-lg">
              JKKN Dental College & Hospital integrates
               digital dentistry and AI tools
              into every aspect of dental education, clinical practice, and research.
            </p>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
              What Makes JKKN Different?
            </h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              We don't just teach dentistry — we prepare students for the AI-powered future of healthcare
            </p>
          </div>

          <div className="rounded-[14px] border border-[#d9e4dc] bg-white p-5 sm:p-8">
            <div className="max-w-[900px] space-y-4">
              <p className="text-base leading-[1.7] text-[#46564d] sm:text-lg sm:leading-[1.7]">
                <strong className="font-semibold text-[#032816]">JKKN Dental College integrates AI at every level</strong> —
                from how students learn and research, to how they diagnose and treat patients.
              </p>

              <p className="text-base leading-[1.7] text-[#46564d] sm:text-lg sm:leading-[1.7]">
                Our students use <strong className="font-semibold text-[#032816]">ChatGPT and other AI tools</strong> for
                research assistance, case discussion and continuous learning. Every patient&apos;s treatment is
                planned and supervised by our faculty.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Tools & Technologies */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
              AI Tools & Technologies We Use
            </h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Cutting-edge AI integration across education, clinical practice, and research
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            {aiTools.map((tool, index) => (
              <div
                key={index}
                className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 sm:p-7"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                    <tool.icon className="w-6 h-6 text-[#0b6d41]" />
                  </div>
                  <div>
                    <h3 className="mb-1.5 text-lg font-semibold leading-snug text-[#032816]">
                      {tool.title}
                    </h3>
                    <p className="text-base leading-[1.6] text-[#46564d]">
                      {tool.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-2.5 border-t border-[#e3ece6] pt-5">
                  {tool.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#0b6d41]" />
                      <span className="text-[15px] leading-[1.6] text-[#46564d]">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Courses & Curriculum */}
      <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
              AI-Enhanced Curriculum
            </h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Comprehensive AI education integrated into our BDS and MDS programs
            </p>
          </div>

          <div className="card-grid">
            {aiCourses.map((course, index) => (
              <div
                key={index}
                className="rounded-[14px] border border-[#d9e4dc] bg-white p-5 sm:p-6"
              >
                <div className="mb-4">
                  <h3 className="mb-1.5 text-lg font-semibold leading-snug text-[#032816]">
                    {course.title}
                  </h3>
                  <p className="text-[15px] font-medium text-[#0b6d41]">
                    {course.duration}
                  </p>
                </div>

                <div className="space-y-2">
                  {course.topics.map((topic, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#0b6d41]"></div>
                      <span className="text-[15px] leading-[1.6] text-[#46564d]">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
              How AI Integration Benefits You
            </h2>
            <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
              Real advantages for students, faculty, and patients
            </p>
          </div>

          <div className="card-grid">
            {advantages.map((advantage, index) => (
              <div
                key={index}
                className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-5 sm:p-6"
              >
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea] mb-4">
                  <advantage.icon className="h-6 w-6 text-[#0b6d41]" />
                </div>
                <h3 className="mb-1.5 text-lg font-semibold leading-snug text-[#032816]">
                  {advantage.title}
                </h3>
                <p className="text-base leading-[1.6] text-[#46564d]">
                  {advantage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#e4f3ea] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Ready to Be Part of India's AI Dental Revolution?
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Join JKKN Dental College and become a future-ready dental professional
            with expertise in both clinical excellence and AI technology
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="/admissions/prospectus"
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] font-bold"
            >
              View Prospectus
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] px-6 py-3.5 font-bold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white sm:px-8"
            >
              Contact Admissions
            </a>
          </div>
        </div>
      </section>

      {/* No page form here (user's call 2026-11-13): a showcase page, not an admission page. The
          "Contact Admissions" link above and the header "Enquire Now" button stay. */}

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
