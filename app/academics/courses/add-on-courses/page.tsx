import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { Check } from 'lucide-react';
import { generateBreadcrumbSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import StructuredData from '@/components/StructuredData';

export const metadata: Metadata = {
  alternates: { canonical: '/academics/courses/add-on-courses/' },
  title: 'Add-On Courses - JKKN Dental College',
  description: 'Explore specialized add-on courses in implantology, laser aesthetics, and composite restoration at JKKN Dental College. Enhance your expertise today.',
  keywords: 'add-on courses, dental specialization courses, implantology course, laser aesthetics, composite restoration, dental certification, advanced dental training',
  openGraph: {
    title: 'Add-On Courses - JKKN Dental College',
    description: 'Explore specialized add-on courses in implantology, laser aesthetics, and composite restoration at JKKN Dental College. Enhance your expertise today.',
    url: 'https://dental.jkkn.ac.in/academics/courses/add-on-courses/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

const keyHighlights = [
  'Implantology basics, case selection, and treatment planning',
  'Hands-on training in implant placement',
  'CBCT imaging for precise implant placement',
  'Implant-supported prosthetics and impression techniques',
  'Complication management and patient communication',
];

const expectedOutcomes = [
  'Enhanced knowledge of composite materials and their applications.',
  'Improved problem-solving and critical thinking skills.',
  'Practical application of layering and finishing techniques.',
  'Increased confidence in clinical decision-making and communication.',
];

const whyChoose = [
  'Hands-on Training with Experts',
  'Certification upon Completion',
  'Access to Advanced Equipment & Technology',
  'Enhances Career Prospects',
];

const enrollmentSteps = [
  'Choose your desired course(s)',
  'Fill out the online registration form',
  'Submit the required documents',
  'Confirmation and payment',
];

const modules = [
  {
    number: 1,
    title: 'Introduction to Composite',
    duration: '2-3 hours',
    objective: 'Develop a foundational understanding of composite materials, their properties, and essential clinical protocols for effective restorative outcomes.',
  },
  {
    number: 2,
    title: 'Learning Session and Hands-On',
    duration: '6 hours',
    objective: 'Provide an in-depth understanding of advanced composite restoration techniques through a combination of learning session and hands-on practice.',
  },
  {
    number: 3,
    title: 'Quiz & Post-Debate',
    duration: '3 hours',
    objective: 'Assess participants & knowledge, encourage critical thinking, and facilitate discussion on clinical decision-making in composite restorations.',
  },
];

export default function AddOnCourses() {
  const breadcrumbSchema = generateBreadcrumbSchema('/academics/courses/add-on-courses/');
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Add-On Courses - JKKN Dental College',
    description: 'Explore specialized add-on courses in implantology, laser aesthetics, and composite restoration at JKKN Dental College. Enhance your expertise today.',
    url: 'https://dental.jkkn.ac.in/academics/courses/add-on-courses/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main className="overflow-x-hidden w-full">
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={speakableSchema} />
      <Header />

      {/* Hero Banner */}
      <section className="px-4 sm:px-6 py-9 sm:py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance uppercase mb-4">
            ADD-ON COURSES
          </h1>
          
          <h2 className="text-lg sm:text-xl font-semibold leading-snug text-[#0b6d41] mb-5">
            Expand Your Expertise in Dentistry
          </h2>
          <p className="hero-description max-w-[760px] text-base leading-[1.65] text-[#46564d] sm:text-lg">
            Our add-on courses provide BDS learners with advanced clinical skills, hands-on training, and exposure to the latest advancements in dentistry. These courses help learners stay ahead in their careers by offering specialized knowledge beyond the standard learning framework.
          </p>
        </div>
      </section>

      <div className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="mx-auto max-w-7xl space-y-10 sm:space-y-12">

          {/* Completed Course */}
          <section>
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">Completed Course</h3>
              <span className="rounded-full bg-[#e4f3ea] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#0b6d41]">
                Completed
              </span>
            </div>

            <div className="p-5 sm:p-7 bg-white rounded-[14px] border border-[#d9e4dc]">
              <div className="flex items-start gap-3 mb-4">
                <div className="flex-shrink-0">
                  <Check className="mt-1 h-5 w-5 text-[#0b6d41]" />
                </div>
                <p className="text-lg font-semibold leading-snug text-[#032816]">
                  Workshop on Laser Aesthetics (Successfully Conducted – December 2024)
                </p>
              </div>
              <div className="pl-8">
                <p className="text-[#46564d] leading-relaxed text-sm md:text-base">
                  <span className="font-bold text-[#0b6d41]">Venue:</span>{' '}
                  Senthuraja Hall and Brainstorm Room, JKKN Dental College &amp; Hospital Certification Provided This workshop provided participants with comprehensive training on laser applications in dentistry, including clinical applications, patient safety, and hands-on skill development. The course included brainstorming sessions, live demonstrations, and assessments to ensure practical learning outcomes.
                </p>
              </div>
            </div>
          </section>

          {/* Past Courses */}
          <section>
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">Past Courses</h3>
              <span className="rounded-full border border-[#d9e4dc] bg-white px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#46564d]">
                Conducted
              </span>
            </div>

            {/* Course 1: Implantology */}
            <div className="overflow-hidden mb-6 bg-white rounded-[14px] border border-[#d9e4dc]">
              {/* Course Header */}
              <div className="flex items-start gap-3 border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-4 sm:gap-4 sm:px-7">
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[10px] bg-white text-base font-bold text-[#0b6d41]">
                  1
                </div>
                <div>
                  <p className="text-lg font-semibold leading-snug text-[#032816]">
                    Implantology – A Deep Dive with the Prostho Squad (April 16, 23, 24 and 25, 2025)
                  </p>
                  <p className="mt-1 text-[15px] leading-[1.5] text-[#46564d]">Venue: JKKN Dental College &amp; Hospital &nbsp;·&nbsp; Certification Included</p>
                </div>
              </div>

              <div className="p-5 sm:p-7 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {/* Coordinators */}
                <div>
                  <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#0b6d41] mb-3">Course coordinator:</p>
                  <ul className="space-y-1 text-base leading-[1.6] text-[#46564d] mb-4">
                    <li>Dr. Rekha (Oral Surgery),</li>
                    <li>Dr. Sasikumar(Periodontics),</li>
                    <li>Dr. Dhinesh Kumar (Prosthodontics),</li>
                  </ul>
                  <p className="text-base leading-[1.6] text-[#46564d]">
                    <span className="font-bold text-[#0b6d41]">co-coordinator:</span> Dr.Nivethitha
                  </p>

                  <div className="mt-6 p-4 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                    <p className="text-sm font-bold text-[#0b6d41] mb-2">For Registration &amp; Inquiries:</p>
                    <p className="font-bold text-[#032816] text-sm">+91 9443236200 | +91 9842796293</p>
                    <p className="text-[#46564d] text-sm break-words">hodprosthodontics@jkkn.ac.in</p>
                  </div>
                </div>

                {/* Key Highlights */}
                <div>
                  <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#0b6d41] mb-3">Key Highlights:</p>
                  <ul className="space-y-2">
                    {keyHighlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-base leading-[1.6] text-[#46564d]">
                        <div className="flex-shrink-0">
                          <Check className="mt-1 h-4 w-4 flex-shrink-0 text-[#0b6d41]" />
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Dental Photography Course */}
            <div className="p-5 sm:p-7 mb-6 bg-white rounded-[14px] border border-[#d9e4dc]">
              <p className="text-lg font-semibold leading-snug text-[#032816] mb-3">Dental photography course — dates to be announced</p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-bold text-[#0b6d41] mb-2">Course coordinator:</p>
                  <p className="text-base leading-[1.6] text-[#46564d]">Dr. Dhinesh HOD Prosthodontics,</p>
                </div>
                <div>
                  <p className="text-base leading-[1.6] text-[#46564d]">
                    <span className="font-bold text-[#0b6d41]">co-coordinator:</span> Dr.Vijay Thiyagarajan Oral Surgery
                  </p>
                </div>
              </div>
            </div>

            {/* Course 2: Composite Restoration */}
            <div className="overflow-hidden mb-8 bg-white rounded-[14px] border border-[#d9e4dc]">
              {/* Course Header */}
              <div className="flex items-start gap-3 border-b border-[#d9e4dc] bg-[#e4f3ea] px-5 py-4 sm:gap-4 sm:px-7">
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[10px] bg-white text-base font-bold text-[#0b6d41]">
                  2
                </div>
                <div>
                  <p className="text-lg font-semibold leading-snug text-[#032816]">
                    Composite Restoration: A Blueprint for Success (May 2025)
                  </p>
                  <p className="mt-1 text-[15px] leading-[1.5] text-[#46564d]">
                    <span className="font-bold">Venue:</span> JKKN Dental College &amp; Hospital &nbsp;·&nbsp; Certification Upon Completion
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-7">
                {/* Course Structure */}
                <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#0b6d41] mb-4">Course Structure:</p>
                <div className="grid md:grid-cols-3 gap-4 mb-8">
                  {modules.map((mod) => (
                    <div key={mod.number} className="p-4 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 bg-[#0b6d41] text-white">
                          <span className="text-white text-xs font-bold">{mod.number}</span>
                        </div>
                        <p className="text-base font-semibold leading-snug text-[#032816]">Module {mod.number}: {mod.title}</p>
                      </div>
                      <p className="mb-2 text-sm font-semibold text-[#0b6d41]">Duration: {mod.duration}</p>
                      <p className="text-[15px] leading-[1.55] text-[#46564d]">
                        <span className="font-semibold">Objective:</span> {mod.objective}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Overall Expected Outcomes */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex-shrink-0">
                      <Check className="h-5 w-5 text-[#0b6d41]" />
                    </div>
                    <p className="text-lg font-semibold leading-snug text-[#032816]">Overall Expected Outcomes:</p>
                  </div>
                  <ul className="space-y-2 pl-2">
                    {expectedOutcomes.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-base leading-[1.6] text-[#46564d]">
                        <Check className="mt-1 h-4 w-4 flex-shrink-0 text-[#0b6d41]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contact */}
                <div className="p-4 inline-block bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <p className="text-sm font-bold text-[#0b6d41] mb-1">For Registration &amp; Inquiries:</p>
                  <p className="font-bold text-[#032816] text-sm">Dr. Chris Susan – +91 9895223882</p>
                </div>
              </div>
            </div>
          </section>

          {/* Why Choose / Eligibility / Enrollment — 3-column info grid */}
          <section className="grid gap-4 md:grid-cols-3 md:gap-6">

            {/* Why Choose */}
            <div className="p-6 bg-white rounded-[14px] border border-[#d9e4dc]">
              <p className="text-lg font-semibold leading-snug text-[#032816] mb-3">Why Choose Our Add-On Courses?</p>
              <ul className="space-y-2">
                {whyChoose.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-[15px] leading-[1.55] text-[#46564d]">
                    <Check className="mt-1 h-4 w-4 flex-shrink-0 text-[#0b6d41]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Eligibility */}
            <div className="p-6 bg-white rounded-[14px] border border-[#d9e4dc]">
              <p className="text-lg font-semibold leading-snug text-[#032816] mb-3">Eligibility</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-[15px] leading-[1.55] text-[#46564d]">
                  
                  Open to BDS learners and Interns
                </li>
                <li className="flex items-start gap-2 text-[15px] leading-[1.55] text-[#46564d]">
                  
                  Some courses may require prior clinical experience
                </li>
              </ul>
            </div>

            {/* Enrollment Process */}
            <div className="p-6 bg-white rounded-[14px] border border-[#d9e4dc]">
              <p className="text-lg font-semibold leading-snug text-[#032816] mb-3">Enrollment Process</p>
              <ol className="space-y-3">
                {enrollmentSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-[15px] leading-[1.55] text-[#46564d]">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold bg-[#0b6d41] text-white">
                      {i + 1}
                    </div>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

          </section>

          {/* PDF Button */}
          <div>
            <a
              href="/pdf/Add-on-Course-Implant-program-2025.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              Implant program-2025
            </a>
          </div>

        </div>
      </div>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
