import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateWebPageSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';
import { FileText, Mail, Phone } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: '/committee/placement-cell-cdc/' },
  title: 'Placement Cell (CDC) | JKKN Dental College',
  description: 'Bridging education and employment through training, internships, and placements. Empowering students for successful careers worldwide.',
  keywords: 'placement cell, CDC, career development, campus placements, internships, aptitude training, soft skills, JKKN dental college',
  openGraph: {
    title: 'Placement Cell (CDC) | JKKN Dental College',
    description: 'Bridging education and employment through training, internships, and placements. Empowering students for successful careers worldwide.',
    url: 'https://dental.jkkn.ac.in/committee/placement-cell-cdc/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function PlacementCellCDC() {
  const breadcrumbSchema = generateBreadcrumbSchema('/committee/placement-cell-cdc');
  const webPageSchema = generateWebPageSchema({
    title: 'Placement Cell (CDC) | JKKN Dental College',
    description: 'Bridging education and employment through training, internships, and placements. Empowering students for successful careers worldwide.',
    url: 'https://dental.jkkn.ac.in/committee/placement-cell-cdc/',
    dateModified: '2026-03-18',
  });
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Placement Cell (CDC) | JKKN Dental College',
    description: 'Bridging education and employment through training, internships, and placements. Empowering students for successful careers worldwide.',
    url: 'https://dental.jkkn.ac.in/committee/placement-cell-cdc/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={webPageSchema} />
      <StructuredData data={speakableSchema} />
      <Header />

      {/* Hero Banner */}
      <section className="px-4 sm:px-6 py-9 sm:py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance">
            PLACEMENT CELL / CDC
          </h1>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Vision */}
          <div className="p-5 sm:p-7 bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Vision</h2>
            </div>
            <p className="text-[15px] leading-[1.6] text-[#46564d]">
              To be a leading global provider of innovative solutions that equip learners with skills, knowledge, and exposure for meaningful careers. We envision a future where individuals embrace continuous learning and adapt to society&apos;s evolving needs. Our goal is to empower learners to contribute their best to the nation and the world.
            </p>
          </div>

          {/* Mission */}
          <div className="p-5 sm:p-7 bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-lg font-semibold leading-snug text-[#032816] sm:text-xl">Mission</h2>
            </div>
            <div className="space-y-3 max-w-[900px] text-[#46564d] [&>p]:text-base [&>p]:leading-[1.65]">
              <p className="leading-relaxed">Bridge Education and Employment – Create a dynamic platform that connects learning with career opportunities through bioconvergence, industry collaborations, and hands-on training.</p>
              <p className="leading-relaxed">Foster Innovation and Growth – Develop a learning environment that encourages critical thinking, creativity, and continuous self-improvement.</p>
              <p className="leading-relaxed">Cultivate Top Professionals – Equip learners with essential skills and industry expertise to excel in their respective fields.</p>
              <p className="leading-relaxed">Empower Future Leaders – Provide mentorship and career development programs to help learners seize opportunities and become dynamic leaders.</p>
              <p className="leading-relaxed">Drive Meaningful Change – Enable learners to contribute to society&apos;s progress and global advancements through innovation and leadership.</p>
            </div>
          </div>

        </div>
      </section>

      {/* Managing Director Message */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <h2 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">MESSAGE BY OUR MANAGING DIRECTOR</h2>
          </div>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <h3 className="mb-4 text-lg font-semibold leading-snug text-[#032816]">Dear Learners, Senior Learners, and Industry Partners,</h3>
              <div className="space-y-4 max-w-[900px] text-[#46564d] [&>p]:text-base [&>p]:leading-[1.65]">
                <p>At JKKN Institutions, we believe education extends beyond learning studios—it&apos;s about equipping learners with skills, mindset, and opportunities for real-world success. The Career Development Center (CDC) bridges academic learning with industry needs, fostering career empowerment, entrepreneurship, and leadership.</p>
                <p>By integrating AI-driven learning, automation, and smart technologies, we aim to transform learners into future-ready professionals. AI is not a replacement for human potential but a catalyst for growth, creativity, and innovation. Let&apos;s embrace technology and talent to create endless possibilities.</p>
                <p>Make the most of CDC&apos;s resources—where knowledge meets opportunity, and aspirations turn into achievements!</p>
              </div>
              <div className="mt-6 pt-6 border-t border-[#d9e4dc]">
                <p className="text-base font-semibold leading-snug text-[#032816]">Best regards,</p>
                <p className="text-base font-semibold leading-snug text-[#032816]">Mr. Omm Sharavana</p>
                <p className="mt-0.5 text-[15px] font-semibold text-[#0b6d41]">Managing Director, JKKN Institutions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Head of CDC Message */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <h2 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">MESSAGE BY THE HEAD OF Placement Cell/CDC</h2>
          </div>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <h3 className="mb-4 text-lg font-semibold leading-snug text-[#032816]">Dear Learners and Recruiters,</h3>
              <div className="space-y-4 max-w-[900px] text-[#46564d] [&>p]:text-base [&>p]:leading-[1.65]">
                <p>At JKKN EDUCATIONAL INSTITUTIONS we believe that the essence of education lies in preparing our learners not just for learning assessments, but for the real-world challenges that lie ahead. The Career Development Center (CDC), led by a dedicated team, is committed to honing the skills of our learners and matching them with the right opportunities to embark on successful careers.</p>
                <p>As the Head of CDC, I take immense pride in nurturing a generation that is not only industry-ready but equipped with a holistic development model, ensuring they thrive in any professional environment. Our placement process is designed to match the needs of the industry with the skills and aspirations of our learners, ensuring mutual growth and success.</p>
                <p>Warm regards,</p>
              </div>
              <div className="mt-6 pt-6 border-t border-[#d9e4dc]">
                <p className="text-base font-semibold leading-snug text-[#032816]">A. Robert Maria Vincent</p>
                <p className="mt-0.5 text-[15px] font-semibold text-[#0b6d41]">Head – Career Development Center</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Training Programs */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <h2 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">Training Programs &amp; Placement Process</h2>
          </div>

          {/* In house Training */}
          <div className="mb-10">
            <h3 className="mb-3 text-xl font-semibold leading-snug text-[#032816]">In house Training</h3>
            <p className="text-[#46564d] text-sm mb-6 leading-relaxed">
              Our in house training programs are designed to develop the essential skills learners need to succeed in the <span className="font-bold">modern job market:</span>
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                { num: '1', title: 'Aptitude Training', body: 'Focused on improving problem-solving, numerical reasoning, and analytical skills, this program helps learners excel in aptitude tests, which are a crucial part of the recruitment process.' },
                { num: '2', title: 'Soft Skills Training', body: 'Emphasizing communication, teamwork, leadership, and time management, this program ensures that learners not only meet but exceed the expectations of prospective employers.' },
                { num: '3', title: 'TNPSC Academy', body: 'A specialized academy dedicated to preparing learners to crack state government exams, particularly TNPSC (Tamil Nadu Public Service Commission) exams, equipping them with the necessary strategies and knowledge.' },
                { num: '4', title: 'Golden Hour Training', body: "Golden Hour Training is an intensive, last-minute, company-specific training program designed to maximize a candidate's success in securing a job. This strategic training equips learners with the precise skills, insights, and confidence required to excel in final-stage interviews and assessments. By focusing on real-time industry expectations, employer-specific requirements, and proven success strategies, Golden Hour Training ensures candidates are fully prepared to make a lasting impression and win their desired job opportunities." },
              ].map(({ num, title, body }) => (
                <div key={num} className="p-5 sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-8 rounded-full text-sm font-bold flex items-center justify-center flex-shrink-0 bg-[#0b6d41] text-white">{num}</span>
                    <h4 className="text-base font-semibold leading-snug text-[#032816]">{title}</h4>
                  </div>
                  <p className="text-[15px] leading-[1.6] text-[#46564d]">{body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Outsource Training Partners */}
          <div className="mb-10">
            <h3 className="mb-3 text-xl font-semibold leading-snug text-[#032816]">Outsource Training Partners</h3>
            <p className="text-[#46564d] text-sm mb-6 leading-relaxed">
              In collaboration with leading training foundations, we outsource specialized training programs to ensure our learners get the best industry exposure:
            </p>
            <div className="card-grid">
              {[
                { num: '1', title: 'Magic Bus Foundation', body: 'Provides career guidance and life skills training, focusing on employability and personal development.' },
                { num: '2', title: 'Unnati Foundation', body: 'Offers skill development programs, helping learners bridge the gap between education and employment through comprehensive training modules.' },
                { num: '3', title: 'Bhumi Foundation', body: 'Engages learners with skill development and leadership training, helping them to become socially responsible individuals with a focus on community development.' },
              ].map(({ num, title, body }) => (
                <div key={num} className="p-5 sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-8 rounded-full text-sm font-bold flex items-center justify-center flex-shrink-0 bg-[#0b6d41] text-white">{num}</span>
                    <h4 className="text-base font-semibold leading-snug text-[#032816]">{title}</h4>
                  </div>
                  <p className="text-[15px] leading-[1.6] text-[#46564d]">{body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Our Placement Process */}
          <div>
            <h3 className="mb-6 text-xl font-semibold leading-snug text-[#032816]">Our Placement Process</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <div className="p-5 sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-8 rounded-full text-sm font-bold flex items-center justify-center flex-shrink-0 bg-[#0b6d41] text-white">1</span>
                  <h4 className="text-base font-semibold leading-snug text-[#032816]">Personalized Learner Assessment</h4>
                </div>
                <p className="text-[15px] leading-[1.6] text-[#46564d]">Each learner undergoes a holistic assessment through interactive sessions and feedback collection via the FACE SHEET form. This ensures a deep understanding of their individual career aspirations, allowing us to tailor their placement journey.</p>
              </div>

              <div className="p-5 sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-8 rounded-full text-sm font-bold flex items-center justify-center flex-shrink-0 bg-[#0b6d41] text-white">2</span>
                  <h4 className="text-base font-semibold leading-snug text-[#032816]">Skill Development Programs</h4>
                </div>
                <div className="space-y-1 text-[#46564d] [&>p]:text-[15px] [&>p]:leading-[1.6]">
                  <p>Our training covers essential job skills, including:</p>
                  <p>Soft Skills: Communication, Aptitude, Presentation, and Interview Techniques. Technical Skills: Specific to industry requirements.</p>
                  <p>Mock Interviews &amp; Group Discussions: Conducted by industry experts to prepare learners thoroughly.</p>
                </div>
              </div>

              <div className="p-5 sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-8 rounded-full text-sm font-bold flex items-center justify-center flex-shrink-0 bg-[#0b6d41] text-white">3</span>
                  <h4 className="text-base font-semibold leading-snug text-[#032816]">Campus Recruitment</h4>
                </div>
                <div className="space-y-1 text-[#46564d] [&>p]:text-[15px] [&>p]:leading-[1.6]">
                  <p>Recruiters &amp; Hiring Partners</p>
                  <p>Learner Placement Statistics</p>
                  <p>Placement Policies &amp; Guidelines</p>
                </div>
              </div>

              <div className="p-5 sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-8 rounded-full text-sm font-bold flex items-center justify-center flex-shrink-0 bg-[#0b6d41] text-white">4</span>
                  <h4 className="text-base font-semibold leading-snug text-[#032816]">Internship Opportunities</h4>
                </div>
                <div className="space-y-1 text-[#46564d] [&>p]:text-[15px] [&>p]:leading-[1.6]">
                  <p>Industry Internship Programs</p>
                  <p>Research &amp; Academic Internships</p>
                  <p>Learner Internship Success Stories</p>
                </div>
              </div>

              <div className="p-5 sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-8 rounded-full text-sm font-bold flex items-center justify-center flex-shrink-0 bg-[#0b6d41] text-white">5</span>
                  <h4 className="text-base font-semibold leading-snug text-[#032816]">Industry Collaborations</h4>
                </div>
                <div className="space-y-1 text-[#46564d] [&>p]:text-[15px] [&>p]:leading-[1.6]">
                  <p>Corporate Training Programs</p>
                  <p>Guest Lectures &amp; Webinars</p>
                  <p>MoUs &amp; Partnerships</p>
                </div>
              </div>

              <div className="p-5 sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-8 rounded-full text-sm font-bold flex items-center justify-center flex-shrink-0 bg-[#0b6d41] text-white">6</span>
                  <h4 className="text-base font-semibold leading-snug text-[#032816]">Career Guidance &amp; Counselling</h4>
                </div>
                <div className="space-y-1 text-[#46564d] [&>p]:text-[15px] [&>p]:leading-[1.6]">
                  <p>One-on-One Career Mentorship</p>
                  <p>Career Roadmaps &amp; Planning</p>
                  <p>Psychometric Assessments</p>
                </div>
              </div>

              <div className="p-5 sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-8 rounded-full text-sm font-bold flex items-center justify-center flex-shrink-0 bg-[#0b6d41] text-white">7</span>
                  <h4 className="text-base font-semibold leading-snug text-[#032816]">Events &amp; Activities</h4>
                </div>
                <div className="space-y-1 text-[#46564d] [&>p]:text-[15px] [&>p]:leading-[1.6]">
                  <p>Placement Drives &amp; Job Fairs</p>
                  <p>Hackathons &amp; Competitions</p>
                  <p>Alumni &amp; Industry Networking Meets</p>
                </div>
              </div>

              <div className="p-5 sm:p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-8 rounded-full text-sm font-bold flex items-center justify-center flex-shrink-0 bg-[#0b6d41] text-white">8</span>
                  <h4 className="text-base font-semibold leading-snug text-[#032816]">Resources</h4>
                </div>
                <p className="text-[15px] leading-[1.6] text-[#46564d]">YUVA 2025</p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* SMART Y CLUBS */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-bold text-[#0b6d41]">SMART Y CLUBS</h3>
          </div>
          <h4 className="text-base font-bold text-[#032816] mb-6 ml-5">Learner Clubs</h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 sm:p-7 bg-white rounded-[14px] border border-[#d9e4dc]">
              <h4 className="font-bold text-[#0b6d41] text-base mb-3">SMART Y Leaders Club</h4>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                A platform that fosters leadership skills and encourages innovation among learners. Members work on real-world projects that develop managerial and entrepreneurial capabilities
              </p>
            </div>
            <div className="p-5 sm:p-7 bg-white rounded-[14px] border border-[#d9e4dc]">
              <h4 className="font-bold text-[#0b6d41] text-base mb-3">Gen Z Club</h4>
              <p className="text-[15px] leading-[1.6] text-[#46564d]">
                This club offers MBA learners a chance to explore various career paths, enhance their skills, and prepare for future opportunities through workshops, seminars, and expert talks
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Student Participation */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="p-7 border-l-4 mb-10 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
            <h3 className="mb-3 text-xl font-semibold leading-snug text-[#032816]">Learner Participation and Credits</h3>
            <p className="text-[15px] leading-[1.6] text-[#46564d]">
              All placement events, activities, and clubs are organized by the Career Development Center (CDC) Learner Coordinators, with the efforts being formally creditized as part of their professional development.
            </p>
          </div>

          {/* Contact Us */}
          <div className="p-7 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
            <h3 className="text-lg font-bold text-[#0b6d41] mb-2">Contact Us</h3>
            <p className="text-[#46564d] text-sm mb-5">Career Development Center Office</p>
            <p className="text-base font-semibold leading-snug text-[#032816] mb-4">Contact Details</p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                  <Mail className="w-6 h-6 text-[#0b6d41]" />
                </div>
                <p className="text-[#46564d] text-sm">Email: placements@jkkn.ac.in</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[10px] bg-[#e4f3ea]">
                  <Phone className="w-6 h-6 text-[#0b6d41]" />
                </div>
                <p className="text-[#46564d] text-sm">Mobile : Mr. Robert +91 98948 53480</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Download Button */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <a
            href="/pdf/LIST-OF-EVENTS-PLACEMENT-CELL- CDC.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] py-3 px-6 sm:px-8 rounded-[10px] transition-colors text-sm justify-center font-bold"
          >
            <FileText className="w-4 h-4 flex-shrink-0" />
            LIST OF EVENTS
          </a>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
