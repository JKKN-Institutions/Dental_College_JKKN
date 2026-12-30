import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Image from 'next/image';
import { Metadata } from 'next';
import StructuredData from '@/components/StructuredData';
import { generateBreadcrumbSchema, generateSpeakableWebPageSchema } from '@/lib/metadata';

export const metadata: Metadata = {
  alternates: { canonical: '/alumni/' },
  title: 'Alumni Network | JKKN Dental College Alumni Association',
  description: 'Join JKKN Dental College Alumni Network "Namaskara". Connect with graduates, attend alumni events, and contribute to college development.',
  keywords: 'alumni network, dental alumni, JKKN alumni, alumni association, dental college alumni',
  openGraph: {
    title: 'Alumni Network | JKKN Dental College Alumni Association',
    description: 'Join JKKN Dental College Alumni Network "Namaskara". Connect with graduates, attend alumni events, and contribute to college development.',
    url: 'https://dental.jkkn.ac.in/alumni/',
    type: 'website',
    siteName: 'JKKN Dental College & Hospital',
  },
};

export default function Alumni() {
  const breadcrumbSchema = generateBreadcrumbSchema('/alumni');
  const speakableSchema = generateSpeakableWebPageSchema({
    title: 'Alumni Network | JKKN Dental College Alumni Association',
    description: 'Join JKKN Dental College Alumni Network "Namaskara". Connect with graduates, attend alumni events, and contribute to college development.',
    url: 'https://dental.jkkn.ac.in/alumni/',
    speakableCssSelectors: ['h1', '.hero-description', 'article p'],
  });

  return (
    <main>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={speakableSchema} />
      <Header />

      {/* Page Content */}
      <div className="px-4 sm:px-6 py-9 sm:py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Main Heading */}
          <h1 className="text-[#032816] text-[clamp(26px,7.2vw,34px)] md:text-[38px] lg:text-[42px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            ALUMNI
          </h1>

          {/* Alumni Logo/Badge */}
          <div className="flex mb-8">
            <div>
              <Image
                src="/images/alumni-logo.png"
                alt="JKKN Dental College Alumni Association Namaskara"
                width={500}
                height={400}
                className="h-auto w-[200px] sm:w-[260px]"
              />
              <p className="mt-3 text-[15px] leading-snug text-[#46564d]">
                The Alumni Association of<br />
                J.K.K. Nattraja Dental College
              </p>
            </div>
          </div>

          {/* Association Name */}
          <h2 className="text-[24px] sm:text-[30px] font-semibold leading-[1.22] tracking-[-0.016em] text-[#032816] text-balance mb-6">
            JKKN DENTAL COLLEGE ALUMNI ASSOCIATION "NAMASKARA"
          </h2>

          {/* Introduction */}
          <div className="mb-8">
            <h3 className="mb-4 text-xl font-semibold leading-snug text-[#032816] sm:text-[22px]">
              INTRODUCTION:
            </h3>
            <p className="max-w-[900px] text-base leading-[1.7] text-[#46564d] mb-4">
              Alumni cell of JKKN Dental College & Hospital nurtures a mutually beneficial relationship with the alumni and leverage their expertise and experience for the growth of institution.
            </p>
            <p className="max-w-[900px] text-base leading-[1.7] text-[#46564d]">
              Alumni association was officially inaugurated in the name "NAMASKARA" by our chairperson and managing director. The association was officially registered as registration act of Tamil Nadu in the name of "NAMASKARA" old students' association in march 2022.
            </p>
          </div>

          {/* Vision */}
          <div className="mb-8">
            <h3 className="mb-4 text-xl font-semibold leading-snug text-[#032816] sm:text-[22px]">
              VISION:
            </h3>
            <ul className="space-y-2 max-w-[900px] text-base leading-[1.65] text-[#46564d] [&>p]:text-base [&>p]:leading-[1.65]">
              <li className="flex items-start">
                <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
                <span>To promote a goodwill and sense of pride to both alumni and learners.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
                <span>To help and support alumnus develop and spread a philanthropic and entrepreneurial mindset among learners.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
                <span>To advise and conduct activities that shall motivate and upgrade learner skill sets, in which both the alumni and the learners are benefited.</span>
              </li>
            </ul>
          </div>

          {/* Mission and Goals */}
          <div className="mb-8">
            <h3 className="mb-4 text-xl font-semibold leading-snug text-[#032816] sm:text-[22px]">
              MISSION AND GOALS:
            </h3>
            <ul className="space-y-2 max-w-[900px] text-base leading-[1.65] text-[#46564d] [&>p]:text-base [&>p]:leading-[1.65]">
              <li className="flex items-start">
                <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
                <span>Recognize that alumni offer a great diversity of talents, skills and abilities, which should be acknowledged and engaged to benefit the College, the Association and one another.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
                <span>The association collects the feedback from the alumni which meets with the demands and standards.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
                <span>To nurture relationships with current and future alumni.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
                <span>To coordinate and promote programs that instill good will and provide opportunities for professional growth and social interaction</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
                <span>To mentor and channelize the efforts of the learners seeking better opportunities to learn and grow.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
                <span>To work with university assets to suggest new technologies and improvements that shall benchmark industrial expectations.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
                <span>To associate with the university management in planning and execution of alumni events.</span>
              </li>
            </ul>
          </div>

          {/* Core Values */}
          <div className="mb-8">
            <h3 className="mb-4 text-xl font-semibold leading-snug text-[#032816] sm:text-[22px]">
              CORE VALUES:
            </h3>
            <div className="space-y-3 max-w-[900px] text-base leading-[1.65] text-[#46564d] [&>p]:text-base [&>p]:leading-[1.65]">
              <p>
                <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
                <span className="font-semibold text-[#032816]">Belonging</span> – We are a welcoming, diverse and inclusive alumni community.
              </p>
              <p>
                <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
                <span className="font-semibold text-[#032816]">Curiosity</span> – We foster a culture of alumni and friends who champion and inspire lifelong learning and growth.
              </p>
              <p>
                <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
                <span className="font-semibold text-[#032816]">Excellence</span> – We aim for the extraordinary, recognizing that personal growth and meaningful accomplishment require bold and innovative aspirations, courageous risk-taking, and focused effort.
              </p>
              <p>
                <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
                <span className="font-semibold text-[#032816]">Flourishing</span> – we promote active engagement in the life of the university through going, giving, and serving.
              </p>
              <p>
                <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
                <span className="font-semibold text-[#032816]">Integrity</span> – We are honorable, equitable, trustworthy, and committed to the highest ethical standards in all that we do.
              </p>
              <p>
                <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
                <span className="font-semibold text-[#032816]">Respect</span> – We treat one another with mutual respect, recognizing and upholding each person's inherent dignity and worth.
              </p>
              <p>
                <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
                <span className="font-semibold text-[#032816]">Service</span> – We engage with alumni and friends both near and far, promoting dedication, commitment, and philanthropy to alma mater and to the greater good.
              </p>
              <p>
                <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
                <span className="font-semibold text-[#032816]">Pride</span> – We are the Alma Mater of the Nation. We celebrate lifelong pride of the alumni community and encourage expressions of pride by our alumni around the world.
              </p>
            </div>
          </div>

          {/* Rules and Responsibilities */}
          <div className="mb-8">
            <h3 className="mb-4 text-xl font-semibold leading-snug text-[#032816] sm:text-[22px]">
              RULES AND RESPONSIBILITIES:
            </h3>
            <p className="mb-3 text-base font-semibold text-[#032816]">
              Our prime focus is to :
            </p>
            <ul className="space-y-2 max-w-[900px] text-base leading-[1.65] text-[#46564d] [&>p]:text-base [&>p]:leading-[1.65] mb-6">
              <li className="flex items-start">
                <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
                <span>To promote the interests of the department and the profession.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
                <span>To organize social events and raise funds, for the organization.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
                <span>To impart the strategic growth and advancement of higher education programs.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
                <span>To Create an alumni-focused recruiting program</span>
              </li>
            </ul>

            <p className="max-w-[900px] text-base leading-[1.65] text-[#46564d] mb-3">
              <span className="font-semibold text-[#032816]">Brand building</span> – one way for an institute to stand out from the domestic and international competition is by promoting its brand. And an institute's alumni are its best bet.
            </p>
            <p className="max-w-[900px] text-base leading-[1.65] text-[#46564d]">
              <span className="mr-3 text-[10px] leading-[2.4] text-[#0b6d41]">●</span>
              <span className="font-semibold text-[#032816]">Grading and giving back</span> – the race for rankings gains more prominence as more institutions throw their hat into the ring. While factors from infrastructure, quality of faculty, curriculum design and research facilities, are taken into consideration, now alumni success and engagement are also increasingly being given weightage for the additional edge.
            </p>
          </div>

          {/* Alumni Engagement Coordination Committee */}
          <div className="mb-8">
            <h3 className="mb-6 text-xl font-semibold leading-snug text-[#032816] sm:text-[22px]">
              Alumni Engagement Coordination Committee
            </h3>

            {/* Committee Table */}
            <div className="mb-8 max-w-[900px] overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white">
              <table className="w-full border-separate border-spacing-0 text-left text-[min(0.875rem,4.4vw)] leading-[1.5] max-sm:[&_td]:px-[min(0.75rem,3.34vw)] max-sm:[&_th]:px-[min(0.75rem,3.34vw)] sm:text-[15px] [&>tbody>tr:not(:last-child)>*]:border-b [&>tbody>tr>*]:border-[#e3ece6]">
                <thead>
                  <tr>
                    <th scope="col" className="bg-[#e4f3ea] px-3 py-3 align-bottom text-[13px] font-semibold text-[#032816] sm:px-5 sm:text-sm">
                      ROLE
                    </th>
                    <th scope="col" className="bg-[#e4f3ea] px-3 py-3 align-bottom text-[13px] font-semibold text-[#032816] sm:px-5 sm:text-sm">
                      PERSON
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-3 py-3 align-top font-semibold text-[#032816] sm:px-5">
                      ADVISORS
                    </td>
                    <td className="px-3 py-3 align-top text-[#46564d] sm:px-5">
                      - MANAGING DIRECTOR-MR. OMMSHARRAVANA<br />
                      - CEO -MR. RANGARAJAN
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-3 align-top font-semibold text-[#032816] sm:px-5">
                      SPECIAL INVITEE
                    </td>
                    <td className="px-3 py-3 align-top text-[#46564d] sm:px-5">
                      -PRINCIPAL- DR. DHANASEKAR BALAKRISHNAN
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-3 align-top font-semibold text-[#032816] sm:px-5">
                      COORDINATOR
                    </td>
                    <td className="px-3 py-3 align-top text-[#46564d] sm:px-5">
                      - DR. D. SAI SADAN
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Alumni engagement coordination committee members */}
            <h4 className="mb-5 text-lg font-semibold text-[#032816]">
              Alumni engagement coordination committee members
            </h4>

            {/* Team 1 */}
            <div className="mb-6">
              <p className="mb-2 text-base font-semibold text-[#032816]">
                Team 1- For Career guidance and Mock interview programs
              </p>
              <ul className="max-w-[900px] text-base leading-[1.65] text-[#46564d] space-y-1">
                <li>Dr. Sasikumar</li>
                <li>Dr. Kumaran</li>
                <li>Dr. Deepak</li>
                <li>Dr. Nandhini & Dr. Sowmya</li>
              </ul>
            </div>

            {/* Team 2 */}
            <div className="mb-6">
              <p className="mb-2 text-base font-semibold text-[#032816]">
                Team 2-For clinical skill workshop &amp; Group Mentoring programs
              </p>
              <ul className="max-w-[900px] text-base leading-[1.65] text-[#46564d] space-y-1">
                <li>Dr. Sai sadan</li>
                <li>Dr. Dhivya R</li>
                <li>Dr. Shruthy</li>
                <li>Dr. Venakatesh Praveen</li>
                <li>Dr. Jothilaxmi & Dr. Jenifer</li>
              </ul>
            </div>

            {/* Team 3 */}
            <div className="mb-6">
              <p className="mb-2 text-base font-semibold text-[#032816]">
                Team 3-For Research Collaborations
              </p>
              <ul className="max-w-[900px] text-base leading-[1.65] text-[#46564d] space-y-1">
                <li>Dr. Dinesh Kumar T</li>
                <li>Dr. Chris Susan</li>
                <li>Dr. Santhosh Kumar</li>
                <li>Dr. Jasmine & Dr. Keerthana</li>
              </ul>
            </div>

            {/* Team 4 */}
            <div className="mb-6">
              <p className="mb-2 text-base font-semibold text-[#032816]">
                Team 4- For Alumni Shadowing
              </p>
              <ul className="max-w-[900px] text-base leading-[1.65] text-[#46564d] space-y-1">
                <li>Dr.Saisadan</li>
                <li>Dr.Sasikumar</li>
                <li>Dr.Jayaprakash</li>
                <li>Dr.Muthukumaran & Dr.Harish</li>
              </ul>
            </div>
          </div>

          {/* Alumni Statistics Table */}
          <div className="mb-8 max-w-[900px] overflow-hidden rounded-[14px] border border-[#d9e4dc] bg-white">
            <table className="w-full border-separate border-spacing-0 text-left text-sm leading-[1.5] sm:text-[15px] [&>tbody>tr:not(:last-child)>*]:border-b [&>tbody>tr>*]:border-[#e3ece6]">
              <thead>
                <tr>
                  <th scope="col" className="bg-[#e4f3ea] px-3 py-3 align-bottom text-[13px] font-semibold text-[#032816] sm:px-5 sm:text-sm">
                    PERIOD
                  </th>
                  <th scope="col" className="bg-[#e4f3ea] px-3 py-3 align-bottom text-[13px] font-semibold text-[#032816] sm:px-5 sm:text-sm">
                    NUMBER OF SEATS PER YEAR
                  </th>
                  <th scope="col" className="bg-[#e4f3ea] px-3 py-3 align-bottom text-[13px] font-semibold text-[#032816] sm:px-5 sm:text-sm">
                    TOTAL ALUMNI PASSED OUT
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-3 py-3 align-top font-semibold text-[#032816] sm:px-5">
                    1987 TO 2005
                  </td>
                  <td className="px-3 py-3 align-top font-semibold text-[#032816] sm:px-5">
                    40 SEATS
                  </td>
                  <td className="px-3 py-3 align-top font-semibold text-[#032816] sm:px-5">
                    720
                  </td>
                </tr>
                <tr>
                  <td className="px-3 py-3 align-top font-semibold text-[#032816] sm:px-5">
                    2006 TO 2007
                  </td>
                  <td className="px-3 py-3 align-top font-semibold text-[#032816] sm:px-5">
                    40 — 60 SEATS
                  </td>
                  <td className="px-3 py-3 align-top font-semibold text-[#032816] sm:px-5">
                    120
                  </td>
                </tr>
                <tr>
                  <td className="px-3 py-3 align-top font-semibold text-[#032816] sm:px-5">
                    2008 TO TILL DATE
                  </td>
                  <td className="px-3 py-3 align-top font-semibold text-[#032816] sm:px-5">
                    100 SEATS
                  </td>
                  <td className="px-3 py-3 align-top font-semibold text-[#032816] sm:px-5">
                    1600
                  </td>
                </tr>
                <tr>
                  <td className="px-3 py-3 align-top font-semibold text-[#032816] sm:px-5" colSpan={2}>
                    TOTAL
                  </td>
                  <td className="px-3 py-3 align-top font-semibold text-[#032816] sm:px-5">
                    2240
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <a
              href="/alumni-association-activities"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              ALUMNI ASSOCIATION ACTIVITIES
            </a>
            <a
              href="/alumni-registration-certificate"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#0b6d41] bg-white px-6 py-2.5 text-center text-base font-semibold text-[#0b6d41] transition-colors hover:bg-[#0b6d41] hover:text-white"
            >
              ALUMNI REGISTRATION CERTIFICATE
            </a>
          </div>
        </div>
      </div>

      {/* Footer Section with Three Columns */}
      <div className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Column 1: JKKN Dental College & Hospital */}
            <div>
              <h3 className="border-b border-[#bfd9ca] pb-3 text-lg font-semibold text-[#032816]">
                JKKN Dental College & Hospital
              </h3>
              <div className="mt-6">
                {/* Map placeholder */}
                <div className="flex h-28 items-center justify-center rounded-[14px] bg-[#e4f3ea] p-4 text-[#46564d] sm:h-32">
                  <p className="text-center text-base font-semibold">Google Map<br/>(Komarapalayam)</p>
                </div>
              </div>
            </div>

            {/* Column 2: OUR INSTITUTIONS */}
            <div>
              <h3 className="border-b border-[#bfd9ca] pb-3 text-lg font-semibold text-[#032816]">
                OUR INSTITUTIONS
              </h3>
              <ul className="mt-4 space-y-2 text-[15px]">
                <li>
                  <a href="#" className="text-[#46564d] transition-colors hover:text-[#0b6d41]">
                    JKKN Dental College & Hospital
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#46564d] transition-colors hover:text-[#0b6d41]">
                    JKKN College of Allied Health Science
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#46564d] transition-colors hover:text-[#0b6d41]">
                    JKKN College of Pharmacy
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: CONTACT US */}
            <div>
              <h3 className="border-b border-[#bfd9ca] pb-3 text-lg font-semibold text-[#032816]">
                CONTACT US
              </h3>
              <div className="mt-4 space-y-3 [&>p]:text-[15px]">
                <p>
                  <span className="font-semibold text-[#032816]">Call:</span> +91 93458 55001
                </p>
                <p>
                  <span className="font-semibold text-[#032816]">Email:</span> dental@jkkn.ac.in
                </p>
                <p className="text-xs leading-relaxed">
                  <span className="font-semibold text-[#032816]">WWW:</span> Dental.jkkn.ac.in | www.jkkn.org
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
