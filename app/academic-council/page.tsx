import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/academic-council/' },
  title: 'Academic Council | JKKN Dental College',
  description: 'Learn about the Academic Council at JKKN Dental College, dedicated to shaping curriculum, promoting research, and enhancing dental education.',
  keywords: 'Academic Council, JKKN Dental College, dental curriculum, dental education, faculty development, NDC guidelines, teaching methodology',
  openGraph: {
    title: 'Academic Council | JKKN Dental College',
    description: 'Learn about the Academic Council at JKKN Dental College, dedicated to shaping curriculum, promoting research, and enhancing dental education.',
    url: 'https://dental.jkkn.ac.in/academic-council/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

const breadcrumbSchema = generateBreadcrumbSchema('/academic-council/');
const speakableSchema = generateSpeakableWebPageSchema({
  title: 'Academic Council | JKKN Dental College',
  description: 'Learn about the Academic Council at JKKN Dental College, dedicated to shaping curriculum, promoting research, and enhancing dental education.',
  url: 'https://dental.jkkn.ac.in/academic-council/',
  speakableCssSelectors: ['h1', '.hero-description', 'article p'],
});

export default function AcademicCouncil() {
  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={speakableSchema} />
      <main className="overflow-x-hidden w-full">
        <Header />

        {/* Hero Section */}
        <section className="bg-white px-4 sm:px-6 pt-9 pb-5 sm:pt-12 sm:pb-7 lg:pt-16">
          <div className="mx-auto max-w-7xl">
            <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance">
              ACADEMIC COUNCIL
            </h1>
          </div>
        </section>

        {/* Introduction */}
        <section className="bg-white px-4 sm:px-6 pb-12 sm:pb-16 lg:pb-[72px]">
          <div className="max-w-7xl mx-auto">
            <p className="max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6]">
                  The Academic Council plays a pivotal role in shaping and enhancing the academic framework of our dental college. Committed to excellence in education, the committee ensures that the learning framework remains dynamic, learner-centred, and aligned with contemporary advancements in dental sciences.
                </p>
          </div>
        </section>

        {/* Objectives & Functions */}
        <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6">

            {/* Objectives */}
            <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
              
              <div className="p-5 sm:p-7">
                <div className="mb-5">
                  <h2 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">
                    Objectives
                  </h2>
                </div>
                <div className="space-y-3">
                  {[
                    'To develop and periodically revise the learning framework in accordance with the guidelines of regulatory bodies such as the National Dental Commission (NDC), formerly the Dental Council of India.',
                    'To integrate innovative teaching methodologies, including digital learning and hands on training, for a comprehensive learning experience.',
                    'To promote interdisciplinary and evidence-based education, preparing learners for modern dental practice.',
                    'To encourage research, critical thinking, and problem-solving skills among learners.',
                    'To incorporate community-based learning initiatives to enhance social responsibility and patient-centred care.',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <span className="flex-shrink-0 font-bold leading-[1.6] text-[#0b6d41]">•</span>
                      <p className="text-base leading-[1.6] text-[#46564d]">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Functions */}
            <div className="overflow-hidden bg-white rounded-[14px] border border-[#d9e4dc]">
              
              <div className="p-5 sm:p-7">
                <div className="mb-5">
                  <h2 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">
                    Functions
                  </h2>
                </div>
                <div className="space-y-3">
                  {[
                    'Regular assessment and updating of course content to maintain relevance with industry and academic advancements.',
                    'Organizing senior learner development programs and workshops to improve teaching effectiveness.',
                    'Facilitating collaborations with healthcare institutions and research organizations for academic enrichment.',
                    'Monitoring and evaluating learner feedback to enhance the teaching- learning experience.',
                    'Ensuring adherence to accreditation and quality assurance standards.',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <span className="flex-shrink-0 font-bold leading-[1.6] text-[#0b6d41]">•</span>
                      <p className="text-base leading-[1.6] text-[#46564d]">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Concluding Statement */}
        <section className="bg-white px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
          <div className="max-w-7xl mx-auto">
            <p className="max-w-[900px] text-lg leading-[1.6] text-[#032816] sm:text-xl sm:leading-[1.6]">
                  The Academic Council remains dedicated to fostering an engaging and progressive academic environment that equips future dental professionals with the knowledge, skills, and ethical values necessary for excellence in patient care.
                </p>
          </div>
        </section>

        {/* Members Table */}
        <section className="bg-[#f3f9f5] px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px]">
          <div className="max-w-7xl mx-auto">
            <div>
              <div>
                <div className="mb-5">
                  <h3 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance">
                    Council Members
                  </h3>
                </div>
                <div className="overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white">
                  <table className="phone-cards phone-split w-full border-separate border-spacing-0 text-left text-[15px] leading-[1.5] [&>tbody>tr:not(:last-child)>*]:border-b [&>tbody>tr>*]:border-[#e3ece6] sm:max-md:text-[13px] sm:max-md:[&_td]:px-2 sm:max-md:[&_th]:px-2 sm:max-md:[&_th]:text-[13px]">
                    <thead>
                      <tr>
                        <th scope="col" className="bg-[#e4f3ea] px-3 lg:px-4 py-3 align-bottom text-sm font-semibold text-[#032816]">S.No</th>
                        <th scope="col" className="bg-[#e4f3ea] px-3 lg:px-4 py-3 align-bottom text-sm font-semibold text-[#032816]">Senior Learner Name</th>
                        <th scope="col" className="bg-[#e4f3ea] px-3 lg:px-4 py-3 align-bottom text-sm font-semibold text-[#032816]">Designation</th>
                        <th scope="col" className="bg-[#e4f3ea] px-3 lg:px-4 py-3 align-bottom text-sm font-semibold text-[#032816]">Role</th>
                        <th scope="col" className="bg-[#e4f3ea] px-3 lg:px-4 py-3 align-bottom text-sm font-semibold text-[#032816]">Contact Number</th>
                        <th scope="col" className="bg-[#e4f3ea] px-3 lg:px-4 py-3 align-bottom text-sm font-semibold text-[#032816]">E-Mail Id</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { no: '1.', name: 'Dr. Dhanasekar B', designation: 'Principal', role: 'Chairperson', contact: '9742444184', email: 'dentalprincipl@jkkn.ac.in' },
                        { no: '2.', name: 'Dr. M. Rekha', designation: 'Head Of The Department', role: 'Member Secretary', contact: '9965754937', email: 'hodoralsurgery@jkkn.ac.in' },
                        { no: '3.', name: 'Dr. J. V. Karunakaran', designation: 'Head Of The Department', role: 'Member', contact: '9840215137', email: 'jvkarunak58@jkkn.ac.in' },
                        { no: '4.', name: 'Dr. Ramya', designation: 'Head Of The Department', role: 'Member', contact: '9003795490', email: 'hodorthodontics@jkkn.ac.in' },
                        { no: '5.', name: 'Dr. T.Dineshkumar', designation: 'Head Of The Department', role: 'Member', contact: '8610365007', email: 'hodoralpathology@jkkn.ac.in' },
                        { no: '6.', name: 'Dr. C. DhineshKumar', designation: 'Head Of The Department', role: 'Member', contact: '9443236200', email: 'hodprosthodontics@jkkn.ac.in' },
                        { no: '7.', name: 'Dr. P.K. SasiKumar', designation: 'Head Of The Department', role: 'Member', contact: '9865289991', email: 'hodperiodontics@jkkn.ac.in' },
                        { no: '8.', name: 'Dr. B. Sasirekha', designation: 'Head Of The Department', role: 'Member', contact: '9500606824', email: 'hodoralmedicine@jkkn.ac.in' },
                        { no: '9.', name: 'Dr. Nandhini', designation: 'Head Of The Department', role: 'Member', contact: '9677750616', email: 'hodpedodontics@jkkn.ac.in' },
                        { no: '10.', name: 'Dr.Nazer', designation: 'Head Of The Department', role: 'Member', contact: '9443552172', email: 'nazer@jkkn.ac.in' },
                        { no: '11.', name: 'Dr.Dhanabalan', designation: 'Controller Of Examinations', role: 'Member', contact: '9488826921', email: 'dhanabalan.s@jkkn.ac.in' },
                        { no: '12.', name: 'Dr. Shivakumar', designation: 'Principal - JKKN Engineering College', role: 'Expert/Academician', contact: '9842710606', email: 'principaljkncet@jkkn.ac.in' },
                        { no: '13.', name: 'Mr. Senthil', designation: 'Principal -JKKN Pharmacy College', role: 'Expert/Academician', contact: '9842650602', email: 'pharmacyprincipal@jkkn.ac.in' },
                        { no: '14.', name: 'Mrs. Gowri B', designation: 'Vice Principal – Sre Sakthimaeyil College Of Nursing', role: 'Expert/Academician', contact: '9894302206', email: 'hodmedicalsurgical@jkkn.ac.in' },
                        { no: '15.', name: 'Poonguzhali', designation: 'Vice Principal –JKKN College Of Arts And Science', role: 'Expert/Academician', contact: '9500882792', email: 'viceprincipalcas@jkkn.ac.in' },
                        { no: '16.', name: 'Dr Vinod Thangasamy', designation: 'Professor', role: 'Member', contact: '9791642614', email: 'vinodthangaswamy@jkkn.ac.in' },
                        { no: '17.', name: 'Dr.Sai Sadan', designation: 'Professor', role: 'Member', contact: '9842796493', email: 'saisadan.d@jkkn.ac.in' },
                        { no: '18.', name: 'Dr.Jayaprakash', designation: 'Professor', role: 'Member', contact: '9790235535', email: 'jayaprakash@jkkn.ac.in' },
                        { no: '19.', name: 'Dr. Vignesh Kumar', designation: 'Professor', role: 'Member', contact: '9842325551', email: 'drvigneshkumar@jkkn.ac.in' },
                      ].map((row) => (
                        <tr key={row.no}>
                          <td className="phone-num px-3 lg:px-4 py-3 align-top text-[#46564d]">{row.no}</td>
                          <td className="phone-title px-3 lg:px-4 py-3 align-top font-semibold text-[#032816]">{row.name}</td>
                          <td data-label="Designation" className="phone-line px-3 lg:px-4 py-3 align-top text-[#46564d]">{row.designation}</td>
                          <td data-label="Role" className="phone-line px-3 lg:px-4 py-3 align-top text-[#46564d]">{row.role}</td>
                          <td data-label="Contact Number" className="phone-line px-3 lg:px-4 py-3 align-top text-[#46564d]">{row.contact}</td>
                          <td data-label="E-Mail Id" className="phone-line [overflow-wrap:anywhere] before:flex-shrink-0 lg:whitespace-nowrap px-3 lg:px-4 py-3 align-top text-[#46564d]">{row.email}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
        <FloatingWhatsApp />
      </main>
    </>
  );
}
