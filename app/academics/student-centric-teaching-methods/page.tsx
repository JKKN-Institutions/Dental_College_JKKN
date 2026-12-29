import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { generateSpeakableWebPageSchema } from '@/lib/metadata';
import StructuredData from '@/components/StructuredData';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';

export const metadata: Metadata = {
  alternates: { canonical: '/academics/student-centric-teaching-methods/' },
  title: 'Student-Centric Teaching Methods - JKKN Dental College',
  description: 'Innovative student-centric teaching methods at JKKN Dental College. Active learning, AI integration, and personalized instruction for excellence. Learn more.',
  keywords: 'student-centric teaching, active learning, AI integrated education, experiential learning, problem-based learning, personalized instruction, dental education',
  openGraph: {
    title: 'Student-Centric Teaching Methods - JKKN Dental College',
    description: 'Innovative student-centric teaching methods at JKKN Dental College. Active learning, AI integration, and personalized instruction for excellence. Learn more.',
    url: 'https://dental.jkkn.ac.in/academics/student-centric-teaching-methods/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

const teachingMethods = [
  {
    number: 1,
    title: 'Active Learning Strategies:',
    body: 'At JKKN Dental College & Hospital, passive learning sessions are complemented with active learning strategies such as problem-based learning (PBL) . These methods encourage learners to apply theoretical knowledge to practical scenarios, enhancing their problem-solving abilities and critical reasoning skills. An innovative teaching method DESIGN THINKING which is a Problem solving methodology is implemented in learning session classes which enables the learners to enhance critical thinking and innovation skills. The programs in JKKN Dental College & Hospital is Conducted on following categories -DISE ( Driven by Innovation solutions and Experiences),Learner led conference and Unconference which helps the learners take ownership and improves the communication skills of the learners.',
  },
  {
    number: 2,
    title: 'Experiential Learning:',
    body: 'Hands-on experiences are central to the learning framework at JKK N Dental College & Hospital. Learners have opportunities to engage in clinical rotations, internships, and community outreach programs, gaining practical skills and real-world exposure.',
  },
  {
    number: 3,
    title: 'Interdisciplinary Education:',
    body: 'To prepare learners for multidisciplinary collaboration in healthcare, JKKN Dental College & Hospital promotes interdisciplinary education. Interactions with learners and senior learners from other departments enrich the learning environment and broaden learners\' perspectives.',
  },
  {
    number: 4,
    title: 'Emphasis on Self-Directed Learning:',
    body: 'The institution encourages self-directed learning by providing resources for independent study and research. Learners are empowered to take ownership of their educational journey, fostering lifelong learning habits.',
  },
  {
    number: 5,
    title: 'Collaborative Learning:',
    body: 'The institution emphasizes collaborative learning through group projects, discussions, and peer-to-peer teaching. By working together, learners gain diverse perspectives, develop communication skills, and learn the value of teamwork – essential qualities for future dental professionals.',
  },
  {
    number: 6,
    title: 'Technology Integration:',
    body: 'JKKN Dental College & Hospital leverages technology to facilitate learner learning. Virtual simulations, advanced instruments for patient care and research , and online resources are integrated into the learning framework to make learning more interactive, accessible, and engaging for learners.AI tools are frequently used to enhance learning experience.',
  },
  {
    number: 7,
    title: 'Personalized Instruction:',
    body: 'Recognizing the unique learning needs of each learner, senior learners at JKKN Dental College & Hospital provide personalized instruction and mentoring. This tailored approach supports individual learner growth and allows for targeted interventions when needed.',
  },
  {
    number: 8,
    title: 'Learner Feedback and Reflection:',
    body: 'Learner feedback is valued and utilized to enhance teaching methodologies continuously. Regular assessments, feedback surveys, and reflection exercises empower learners to participate in the improvement of their learning experiences. JKKN Dental College & Hospital exemplifies a commitment to learner-centric teaching methods that prioritize active engagement, personalized learning, and holistic development. By nurturing a culture of innovation and collaboration, the institution equips learners with the skills and competencies needed to excel in the dynamic field of dentistry. This learner-focused approach not only enhances academic performance but also cultivates a passion for lifelong learning and excellence among future dental professionals.',
  },
  {
    number: 9,
    title: 'INTERACTIVE MODELS:',
    body: 'At JKKN Dental College & Hospital, interactive teaching models revolutionize the learning experience by seamlessly integrating advanced technology with collaborative approaches. Virtual simulations bring complex dental procedures to life, while gamified learning platforms foster engagement and motivation. Smart learning studios equipped with AI-driven systems enable personalized learning pathways, ensuring each learner\'s unique needs are met. Case-based discussions and peer-led teaching encourage critical thinking, teamwork, and communication skills. Interactive models bridge theoretical knowledge with real-world practice. These innovative methods cultivate a dynamic, learner-centered environment, shaping future-ready dental professionals equipped with expertise and confidence.',
  },
  {
    number: 10,
    title: 'AI Integrated teaching and learning methodology:',
    body: 'AI-integrated teaching and learning methods at JKKN Dental College & Hospital revolutionize dental education through advanced technology and personalized approaches. AI-driven analytics provide real-time insights into learner performance, enabling targeted interventions and support. Virtual simulations enhances hands-on training, enhancing clinical skills and bridging theory with practice. AI-powered chatbots streamline learning by delivering instant feedback and addressing learner queries effectively. AI tools for research has Streamlined research process, improved academic quality, enhanced clinical insights, and efficient data management for innovative projects . These innovative methods foster ,learning outcome ,active engagement, critical thinking, and skill development, creating a dynamic, future-ready learning environment tailored to producing competent and confident dental professionals.',
  },
];

const sectionTitles = [
  'EXPERIENTIAL LEARNING USING SIMULATION MODELS',
  'GROUP DISCUSSION BY LEARNERS FOR COLLABORATIVE LEARNING',
  'LEARNERS PERFORMING DENTAL TREATMENT',
  'SEMINAR PRESENTATION BY LEARNER USING SMART TV',
  'TOBACCO CESATION COUNSELLING',
  'LEARNERS ACTIVELY PARTICIPATING IN LEARNER LED CONFERENCE, UNCONFERENCE AND DISE BASED PROGRAMS',
];

export default function StudentCentricTeachingMethods() {
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Student-Centric Teaching Methods - JKKN Dental College',
    description: 'Innovative student-centric teaching methods at JKKN Dental College. Active learning, AI integration, and personalized instruction for excellence. Learn more.',
    url: 'https://dental.jkkn.ac.in/academics/student-centric-teaching-methods/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main className="overflow-x-hidden w-full">
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://dental.jkkn.ac.in/' },
        { name: 'Academics', url: 'https://dental.jkkn.ac.in/academics/' },
        { name: 'Student Centric Teaching Methods', url: 'https://dental.jkkn.ac.in/academics/student-centric-teaching-methods/' },
      ]} />
      <StructuredData data={speakableSchema} />
      <Header />

      {/* Hero Banner */}
      <section className="px-4 sm:px-6 py-9 sm:py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance uppercase mb-4">
            STUDENT-CENTRIC TEACHING METHODS
          </h1>
          
          <p className="hero-description max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6]">
            JKKN Dental College &amp; Hospital has embraced a progressive approach to education by implementing learner-centric teaching methods. This transformative approach places learners at the center of the learning experience, fostering engagement, critical thinking, and skill development.
          </p>
        </div>
      </section>

      {/* Teaching Methods */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
            {teachingMethods.map((method) => (
              <article
                key={method.number}
                className="rounded-[14px] border border-[#d9e4dc] bg-white p-5 sm:flex sm:gap-5 sm:p-7"
              >
                {/* Number Badge */}
                <div className="flex-shrink-0">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#0b6d41] text-[15px] font-bold leading-none text-white sm:mb-0">
                    {method.number}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold leading-snug text-[#032816] mb-2">
                    {method.title}
                  </h3>
                  <p className="text-base leading-[1.7] text-[#46564d]">
                    {method.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section Titles */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="card-grid">
            {sectionTitles.map((title, index) => (
              <div
                key={index}
                className="rounded-[14px] border border-[#d9e4dc] bg-[#f3f9f5] p-4 sm:p-5"
              >
                <h2 className="text-[15px] font-semibold leading-[1.45] text-[#032816]">
                  {title}
                </h2>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
