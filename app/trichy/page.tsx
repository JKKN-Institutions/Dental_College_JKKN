import Link from 'next/link';
import EnquirySection from '@/components/lead/EnquirySection';
import { Hospital, Stethoscope, Microscope, TrendingUp, Users, Bus, Route, Train, Plane, Home, MapPin, BookOpen, Award, Wifi, GraduationCap, Target, Sparkles, Shield } from 'lucide-react';
import { ScrollToTop } from '@/components/ScrollToTop';
import { faqs } from './faqs';
import { TN_BDS_SOURCE } from '@/data/tnBdsSeatMatrix';
import { TN_MDS_SOURCE } from '@/data/tnMdsSeatMatrix';

export default function TrichyPage() {


  const whyFeatures = [
    { icon: <Hospital className="w-6 h-6 text-[#0b6d41]" />, title: 'Own Hospital', desc: 'NDC-approved dental college with attached hospital for hands-on clinical training' },
    { icon: <Stethoscope className="w-6 h-6 text-[#0b6d41]" />, title: 'Real Patient Exposure', desc: 'Own dental hospital on campus — learners get real patient exposure in the college hospital' },
    { icon: <Microscope className="w-6 h-6 text-[#0b6d41]" />, title: 'Advanced Learning Labs', desc: 'Advanced dental learning labs, simulation equipment, and digital dentistry training' },
    { icon: <TrendingUp className="w-6 h-6 text-[#0b6d41]" />, title: 'MDS Outcomes', desc: '7 of 7 MDS graduates placed in 2024-25, median salary Rs 6.0 lakh (NIRF 2026)' },
    { icon: <Users className="w-6 h-6 text-[#0b6d41]" />, title: 'Community Service', desc: 'Hospital serves the community — builds trust and clinical experience' },
    { icon: <Home className="w-6 h-6 text-[#0b6d41]" />, title: 'Residential Campus', desc: 'Separate boys and girls hostels — comfortable stay for learners from Trichy' },
  ];

  const programmes = [
    { title: 'BDS (Bachelor of Dental Surgery)', duration: '4 years + 1 year internship', level: 'UG', intake: '100 seats', eligibility: '10+2 with Physics, Chemistry, Biology; NEET qualified', href: '/academics/details-of-academic-programs/bds/' },
    { title: 'MDS (Master of Dental Surgery)', duration: '3 years', level: 'PG', intake: '18 seats', eligibility: 'BDS degree; NEET MDS qualified', href: '/academics/details-of-academic-programs/mds/' },
  ];

  const placementStats = [
    { value: '93.9%', label: 'PLACED OR IN HIGHER STUDIES 2024-25' },
    { value: 'Rs 3.6L', label: 'BDS MEDIAN SALARY' },
    { value: 'Rs 6.0L', label: 'MDS MEDIAN SALARY' },
    { value: '75 of 99', label: 'BDS GRADUATES PLACED 2024-25' },
  ];


  const transportRows = [
    { icon: <Route className="w-6 h-6 text-[#0b6d41]" />, label: 'ROUTE', text: 'NH-44 from Trichy to Namakkal (~90 km), then via Tiruchengode to Komarapalayam (~55 km) — approximately 145 km total' },
    { icon: <Bus className="w-6 h-6 text-[#0b6d41]" />, label: 'BY BUS', text: 'Frequent government buses from Trichy Central Bus Stand towards Salem and Erode via Namakkal; get down at Komarapalayam or connect from Erode' },
    { icon: <Train className="w-6 h-6 text-[#0b6d41]" />, label: 'BY TRAIN', text: 'Trains from Tiruchchirappalli Junction towards Erode Junction via Karur — Erode Junction is ~18 km from campus' },
    { icon: <Plane className="w-6 h-6 text-[#0b6d41]" />, label: 'NEAREST AIRPORT', text: 'Coimbatore International Airport (Code: CJB) (~108 km from campus); Trichy International Airport (TRZ) serves the Trichy side' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, label: 'CAMPUS ADDRESS', text: 'JKKN Institutions, Natarajapuram, NH-544, Komarapalayam (TK), Namakkal (DT), Tamil Nadu - 638183' },
  ];

  const facilities = [
    { icon: <Microscope className="w-6 h-6 text-[#0b6d41]" />, title: 'Modern Learning Labs', desc: 'State-of-the-art learning labs and smart learning studios' },
    { icon: <BookOpen className="w-6 h-6 text-[#0b6d41]" />, title: 'Digital Learning Commons', desc: 'Well-stocked learning commons with digital access and journals' },
    { icon: <Home className="w-6 h-6 text-[#0b6d41]" />, title: 'Hostel', desc: 'Separate hostels for boys and girls with mess facility' },
    { icon: <Bus className="w-6 h-6 text-[#0b6d41]" />, title: 'Transport', desc: 'College buses connecting to Erode, Salem and surrounding areas' },
    { icon: <Award className="w-6 h-6 text-[#0b6d41]" />, title: 'Sports', desc: 'Playground, indoor games, gym, and annual sports events' },
    { icon: <Wifi className="w-6 h-6 text-[#0b6d41]" />, title: 'WiFi Campus', desc: 'High-speed internet across the entire campus' },
  ];

  const cities = [
    { icon: <Home className="w-6 h-6 text-[#0b6d41]" />, name: 'Namakkal', dist: '~65 km', href: '/namakkal/' },
    { icon: <Bus className="w-6 h-6 text-[#0b6d41]" />, name: 'Salem', dist: '~60 km', href: '/salem/' },
    { icon: <Target className="w-6 h-6 text-[#0b6d41]" />, name: 'Madurai', dist: '~215 km', href: '/madurai/' },
    { icon: <Sparkles className="w-6 h-6 text-[#0b6d41]" />, name: 'Erode', dist: '~18 km', href: '/erode/' },
    { icon: <Train className="w-6 h-6 text-[#0b6d41]" />, name: 'Karur', dist: '~75 km', href: '/karur/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Kerala', dist: 'Palakkad ~165 km', href: '/kerala/' },
  ];

  return (
    <>
      <main className="overflow-x-hidden w-full">

      {/* ── Breadcrumb ── */}
      <nav aria-label="Breadcrumb" className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 py-3">
          <ol className="flex items-center gap-2 text-sm text-gray-500">
            <li><Link href="/" className="hover:text-[#0b6d41] transition-colors">Home</Link></li>
            <li className="text-gray-300">/</li>
            <li className="text-gray-900 font-medium">Dental College near Trichy</li>
          </ol>
        </div>
      </nav>

      {/* ── Top Announcement Bar ── */}
      <div className="bg-[#032816] text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 sm:gap-6 flex-wrap">
          <span className="flex items-center gap-2 text-sm font-medium">
            <span className="w-2 h-2 bg-[#0f8f56] rounded-full inline-block" />
            BDS &amp; MDS Admission Enquiry
          </span>
          <a href="tel:+919345855001" className="bg-[#0b6d41] hover:bg-[#085032] text-white text-sm font-semibold px-4 py-1.5 rounded-full border border-white/20 transition-colors">
            Call Us
          </a>
        </div>
      </div>

      {/* ── Hero ── */}
      <section
        className="relative flex flex-col items-center justify-center text-center px-4 py-16 sm:py-24"
        style={{ background: 'linear-gradient(135deg, #0b6d41 0%, #032816 100%)', minHeight: '88vh' }}
      >
        <div className="mb-6 inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 text-white text-sm font-medium px-5 py-2 rounded-full">
          <Shield className="w-4 h-4" /> NAAC Accredited (A) · NDC Approved
        </div>
        <h1 className="text-white font-extrabold leading-tight mb-3 max-w-4xl" style={{ fontSize: 'clamp(2rem, 5vw + 0.5rem, 3.5rem)' }}>
          Dental College near <span className="text-[#ffde59]">Trichy</span>
        </h1>
        <p className="text-white/60 text-sm font-medium tracking-wide mb-6">Established NDC-Approved Dental College — JKKN Dental College &amp; Hospital, Komarapalayam</p>
        <p className="text-white/80 max-w-2xl mb-10 leading-relaxed" style={{ fontSize: 'clamp(0.9rem, 1vw + 0.5rem, 1.1rem)' }}>
          Trichy has very few dental college options — JKKN Dental College &amp; Hospital at Komarapalayam is a straight
          NH-44 ride via Namakkal. BDS with 100 seats, MDS in 5 specialisations, and a 200+ chair teaching hospital with 93.9% placed or in higher studies (2024-25 batch).
        </p>
        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-10 w-full max-w-2xl list-none p-0 m-0">
          {[
            { value: '93.9%', label: 'PLACED OR IN HIGHER STUDIES 2024-25' },
            { value: 'Rs 3.6L', label: 'BDS MEDIAN SALARY' },
            { value: '~145km', label: 'FROM TRICHY' },
            { value: '2', label: 'PROGRAMMES' },
          ].map((stat) => (
            <li key={stat.label} className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl px-4 py-4 text-white">
              <div className="font-extrabold text-white" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>{stat.value}</div>
              <div className="text-xs font-semibold tracking-widest text-white/70 mt-1">{stat.label}</div>
            </li>
          ))}
        </ul>
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=trichy" target="_blank" rel="nofollow noopener noreferrer" className="bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] font-bold px-8 py-4 rounded-full transition-all transform hover:scale-105 shadow-lg text-base">
            Enquire for 2027-28
          </a>
          <a href="tel:+919345855001" className="bg-[#0b6d41] hover:bg-[#032816] text-white font-bold px-8 py-4 rounded-full transition-all transform hover:scale-105 shadow-lg text-base">Call Us</a>
        </div>
      </section>

      {/* ── Trust Bar ── */}
      <div className="bg-white border-b border-gray-100 py-4 px-4">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="flex items-center gap-1.5 bg-[#FBFBEE] border border-[#0f8f56] text-[#0b6d41] text-sm font-semibold px-3 py-1.5 rounded-full whitespace-nowrap">✓ NAAC Accredited (A)</span>
            <span className="flex items-center gap-1.5 bg-[#FBFBEE] border border-[#0f8f56] text-[#0b6d41] text-sm font-semibold px-3 py-1.5 rounded-full whitespace-nowrap">✓ NDC Approved</span>
          </div>
          <span className="hidden sm:block text-gray-300">|</span>
          <p className="text-gray-500 text-sm text-center">Affiliated to The Tamil Nadu Dr. M.G.R. Medical University, Chennai</p>
        </div>
      </div>

      {/* ── Speakable Summary (Voice Search Target) ── */}
      <div className="speakable-summary sr-only" id="speakable-intro">
        JKKN Dental College and Hospital is an established NDC-approved dental college accessible from Trichy, located approximately one hundred and forty-five kilometres away at Komarapalayam, Namakkal, via NH-44. The college offers BDS with one hundred seats and MDS with five specialisations, affiliated to TN Dr. MGR Medical University.
      </div>

      {/* ── Snippet Answer Section (AEO Target) ── */}
      <section className="bg-white py-12 px-4" id="dental-colleges-trichy">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-extrabold text-gray-900 mb-4" style={{ fontSize: 'clamp(1.4rem, 2.5vw + 0.5rem, 2rem)' }}>
            Are There Any Dental Colleges in Trichy?
          </h2>
          <div className="snippet-answer voice-answer">
            <p className="text-gray-700 leading-relaxed mb-4" style={{ fontSize: 'clamp(0.95rem, 1vw + 0.4rem, 1.1rem)' }}>
              {/* 2026-12-02 (GL6-401): the old text said Trichy had "very limited" options and that most
                  aspirants "look towards western Tamil Nadu" - unsourced, and silent on the college Google
                  shows first for Trichy (Dhanalakshmi Srinivasan, on the Trichy-Chennai highway). */}
              The Tamil Nadu Dr. M.G.R. Medical University&apos;s BDS list has no college inside Tiruchirappalli district. On the same list, Dhanalakshmi Srinivasan Dental College is at Siruvachur, Perambalur district, on the Trichy–Chennai highway (NH-45), and Government Dental College is at Pudukottai. <strong>JKKN Dental College &amp; Hospital</strong> at Komarapalayam, Namakkal — approximately 145 km from Trichy via NH-44 — offers both BDS and MDS. Founded in 1987 and affiliated to TN Dr. MGR Medical University, Chennai, it has 100 BDS seats and 18 MDS seats in 5 specialisations, and operates a 200-chair teaching hospital treating 500+ patients daily.
            </p>
          </div>
          <h2 id="bds-colleges-trichy" className="font-bold text-gray-900 mb-3 text-xl">Dental Colleges near Trichy — Compared (2026)</h2>
          <p className="text-gray-700 mb-4" style={{ fontSize: 'clamp(0.9rem, 1vw + 0.4rem, 1.05rem)' }}>
            Three colleges to compare from Trichy: Dhanalakshmi Srinivasan Dental College on the Trichy–Chennai highway, Government Dental College at Pudukottai, and JKKN in Namakkal district. Of the three, only JKKN is on the university&apos;s 2025-2026 MDS list.
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse bg-white rounded-xl shadow-sm overflow-hidden text-sm">
              <caption className="sr-only">Dental colleges near Trichy, 2026</caption>
              <thead>
                <tr className="bg-[#0b6d41] text-white">
                  <th className="px-4 py-3 text-left font-semibold">College</th>
                  <th className="px-4 py-3 text-left font-semibold">Where</th>
                  <th className="px-4 py-3 text-left font-semibold">Type</th>
                  <th className="px-4 py-3 text-left font-semibold">BDS seats</th>
                  <th className="px-4 py-3 text-left font-semibold">MDS</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="px-4 py-3 font-semibold text-gray-900">JKKN Dental College &amp; Hospital</td>
                  <td className="px-4 py-3 text-gray-700">Komarapalayam, Namakkal district — ~145 km from Trichy via NH-44</td>
                  <td className="px-4 py-3 text-gray-700">Self-financing</td>
                  <td className="px-4 py-3 text-gray-700">100</td>
                  <td className="px-4 py-3 text-gray-700">Yes — 18 seats, 5 specialisations</td>
                </tr>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <td className="px-4 py-3 font-semibold text-gray-900">Dhanalakshmi Srinivasan Dental College</td>
                  <td className="px-4 py-3 text-gray-700">Siruvachur, Perambalur district — on the Trichy–Chennai highway (NH-45)</td>
                  <td className="px-4 py-3 text-gray-700">Self-financing</td>
                  <td className="px-4 py-3 text-gray-700">100</td>
                  <td className="px-4 py-3 text-gray-700">Not on the 2025-2026 MDS list</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-gray-900">Government Dental College, Pudukottai</td>
                  <td className="px-4 py-3 text-gray-700">Pudukottai</td>
                  <td className="px-4 py-3 text-gray-700">Government</td>
                  <td className="px-4 py-3 text-gray-700">50</td>
                  <td className="px-4 py-3 text-gray-700">Not on the 2025-2026 MDS list</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-500 text-sm">All three are affiliated to The Tamil Nadu Dr. M.G.R. Medical University and admit students through NEET UG counselling. Seats, type and MDS availability are from the university&apos;s sanctioned-intake documents for 2025-2026, read 2 December 2026; the Siruvachur address is as printed in the BDS document.</p>
          <p className="text-gray-500 text-sm mb-6 flex flex-wrap gap-x-4">
            <a href={TN_BDS_SOURCE.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center underline">BDS seat list 2025-2026 (PDF)</a>
            <a href={TN_MDS_SOURCE.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center underline">MDS seat list 2025-2026 (PDF)</a>
          </p>
          <h3 className="font-bold text-gray-900 mb-3 text-lg">Why Trichy Students Look Towards Namakkal District</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4" style={{ fontSize: 'clamp(0.9rem, 1vw + 0.4rem, 1.05rem)' }}>
            <li>Direct NH-44 connectivity — Trichy to Namakkal is a smooth ~90 km highway drive</li>
            <li>Namakkal district hosts established NDC-approved dental colleges with both BDS and MDS</li>
            <li>Full residential campus at JKKN — separate hostels, mess, and weekend travel home is easy</li>
          </ul>
          <p className="text-gray-500 text-sm">All NDC-approved dental colleges in Tamil Nadu admit students through NEET UG counselling conducted by DME Tamil Nadu.</p>
        </div>
      </section>

      {/* ── Distance Card ── */}
      <section className="bg-[#FBFBEE] py-10 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6 justify-between">
            <div className="flex items-start gap-5">
              <div className="text-[#0b6d41] font-extrabold leading-none" style={{ fontSize: 'clamp(3rem, 6vw, 4rem)' }}>
                145<span className="text-xl sm:text-2xl font-bold">km</span>
              </div>
              <div>
                <p className="font-bold text-gray-900 text-base sm:text-lg">From Trichy to JKKN Dental</p>
                <p className="text-gray-500 text-sm mt-1">3–3.5 hours via NH-44 through Namakkal</p>
              </div>
            </div>
            <a
              href="https://maps.google.com/?q=JKKN+Dental+College+Komarapalayam"
              target="_blank" rel="nofollow noopener noreferrer"
              className="flex-shrink-0 bg-[#0b6d41] hover:bg-[#032816] text-white font-semibold px-5 py-3 rounded-xl flex flex-col items-center gap-1 transition-colors min-w-[110px] text-center"
            >
              <MapPin className="w-5 h-5" />
              <span className="text-sm">View on Map</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── Why Choose JKKN ── */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-extrabold text-gray-900 mb-4" style={{ fontSize: 'clamp(1.6rem, 3vw + 0.5rem, 2.4rem)' }}>
            Why Trichy Learners Choose JKKN Dental
          </h2>
          <p className="text-gray-500 max-w-3xl mx-auto mb-2 leading-relaxed" style={{ fontSize: 'clamp(0.875rem, 1vw + 0.4rem, 1.05rem)' }}>
            Trichy is central Tamil Nadu&apos;s education hub, but dedicated dental colleges in the city are scarce. JKKN Dental at Komarapalayam gives Trichy learners an established teaching hospital, hostel life on a full residential campus, and a straight NH-44 route home for weekends.
          </p>
          <p className="text-gray-400 max-w-3xl mx-auto mb-4 text-sm leading-relaxed">
            Founded in 1987, JKKN Dental College &amp; Hospital brings nearly four decades of dental education excellence, backed by the JKKN Institutions legacy since 1952. Approved by the National Dental Commission (NDC), formerly the Dental Council of India and affiliated to TN Dr. MGR Medical University, Chennai, the institution operates a 200+ chair teaching hospital treating 500+ patients daily.
          </p>
          <div className="w-14 h-1 bg-[#ffde59] rounded mx-auto mb-12" />
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 list-none p-0 m-0">
            {whyFeatures.map((item) => (
              <li key={item.title} className="bg-[#FBFBEE] rounded-2xl p-6 text-center hover:shadow-md transition-shadow">
                <div className="flex justify-center mb-4">{item.icon}</div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── BDS and MDS Programs ── */}
      <section className="bg-[#FBFBEE] py-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-extrabold text-gray-900 mb-3" style={{ fontSize: 'clamp(1.6rem, 3vw + 0.5rem, 2.4rem)' }}>
            BDS and MDS Programs at JKKN Dental College Near Trichy
          </h2>
          <p className="text-gray-500 text-base mb-4">Choose the right programme for your career goals</p>
          <div className="w-14 h-1 bg-[#ffde59] rounded mx-auto mb-12" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {programmes.map((prog) => (
              <div key={prog.title} className="bg-white rounded-2xl p-6 sm:p-8 text-left shadow-sm">
                <div className="mb-4"><GraduationCap className="w-8 h-8 text-[#0b6d41]" /></div>
                <h3 className="text-lg font-bold text-gray-900 mb-5">
                  <Link href={prog.href} className="hover:text-[#0b6d41] transition-colors">{prog.title}</Link>
                </h3>
                <dl className="space-y-3 mb-4">
                  {[
                    { label: 'Duration', value: prog.duration },
                    { label: 'Level', value: prog.level },
                    { label: 'Intake', value: prog.intake },
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between items-center border-b border-gray-100 pb-2">
                      <dt className="text-[#0b6d41] text-sm">{row.label}</dt>
                      <dd className="text-gray-900 text-sm font-semibold">{row.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="text-gray-400 text-sm mb-4">{prog.eligibility}</p>
                <Link href={prog.href} className="text-[#0b6d41] hover:underline text-sm font-medium block mb-4">
                  {prog.level === 'UG' ? 'View Bachelor of Dental Surgery (BDS) Details →' : 'View Master of Dental Surgery (MDS) Specializations →'}
                </Link>
                <Link href="/admissions/" className="block text-center bg-[#FBFBEE] hover:bg-[#d4f1e4] text-[#0b6d41] font-semibold py-3 rounded-xl transition-colors text-sm">
                  Enquire About This Course
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/fees-structure/" className="inline-block bg-white border border-[#0f8f56] hover:bg-[#d4f1e4] text-[#0b6d41] font-semibold px-6 py-3 rounded-xl transition-colors text-sm">
              View Fees Structure
            </Link>
            <Link href="/admissions/" className="inline-block bg-[#0b6d41] hover:bg-[#032816] text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm">
              Admission Process
            </Link>
          </div>
        </div>
      </section>

      {/* ── BDS Admission Guide ── */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-extrabold text-gray-900 mb-3 text-center" style={{ fontSize: 'clamp(1.6rem, 3vw + 0.5rem, 2.4rem)' }}>
            BDS Admission 2027-28 — How to Apply from Trichy
          </h2>
          <p className="text-gray-500 text-base mb-4 text-center">Step-by-step admission process for Trichy learners</p>
          <div className="w-14 h-1 bg-[#ffde59] rounded mx-auto mb-10" />
          <ol className="space-y-4 list-none p-0 m-0">
            {[
              { step: 'Step 1', title: 'Qualify NEET UG 2027', desc: 'NTA has not announced NEET UG 2027 dates yet; the qualifying percentile is given in its official notice.' },
              { step: 'Step 2', title: 'Register for TN State Counselling', desc: 'Register on the DME Tamil Nadu portal for Government Quota seat allotment.' },
              { step: 'Step 3', title: 'Apply for Management Quota (Optional)', desc: 'Contact JKKN Dental College directly at +91 9345855001 or apply via www.jkkn.ai/apply/jkkn-admission-2026.' },
              { step: 'Step 4', title: 'Document Verification', desc: 'Submit 10+2 marksheets, NEET scorecard, community certificate, and transfer certificate.' },
              { step: 'Step 5', title: 'Confirm Admission', desc: 'Pay the first year fee and confirm your seat. Hostel registration available separately for learners from Trichy.' },
            ].map((item) => (
              <li key={item.step} className="flex gap-4 items-start bg-[#FBFBEE] rounded-xl p-5">
                <span className="bg-[#0b6d41] text-white text-xs font-bold px-3 py-1.5 rounded-lg flex-shrink-0 mt-0.5">{item.step}</span>
                <div>
                  <p className="font-bold text-gray-900 text-sm mb-1">{item.title}</p>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 text-center">
            <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=trichy" target="_blank" rel="nofollow noopener noreferrer" className="inline-block bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] font-bold px-8 py-4 rounded-full transition-all transform hover:scale-105 shadow-lg text-sm">
              Enquire — BDS/MDS 2027-28
            </a>
          </div>
        </div>
      </section>

      {/* ── Placement Highlights ── */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-extrabold text-gray-900 mb-3" style={{ fontSize: 'clamp(1.6rem, 3vw + 0.5rem, 2.4rem)' }}>
            Placement Highlights
          </h2>
          <p className="text-gray-500 text-base mb-4">Outcomes of the 2024-25 batch, as filed in JKKN&apos;s <a href="/pdf/NIRF-2026-Dental.pdf" target="_blank" rel="noopener noreferrer" className="text-[#0b6d41] hover:underline font-medium">NIRF 2026 submission</a></p>
          <div className="w-14 h-1 bg-[#ffde59] rounded mx-auto mb-12" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
            {placementStats.map((stat) => (
              <div key={stat.label} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                <div className="font-extrabold text-[#0b6d41]" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>{stat.value}</div>
                <div className="text-xs font-semibold tracking-widest text-gray-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
          <ul className="text-left max-w-xl mx-auto space-y-2 mb-8 list-none p-0">
            <li className="flex items-start gap-2 text-sm text-gray-600"><span className="text-[#0b6d41] font-bold mt-0.5">✓</span> Dedicated TNPSC coaching for government dental officer exams</li>
          </ul>
        </div>
      </section>

      {/* ── How to Reach ── */}
      <section className="bg-[#FBFBEE] py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-extrabold text-gray-900 mb-3" style={{ fontSize: 'clamp(1.6rem, 3vw + 0.5rem, 2.4rem)' }}>
            How Far Is JKKN Dental College from Trichy?
          </h2>
          <p className="snippet-answer text-gray-700 text-base mb-4">JKKN Dental College &amp; Hospital is approximately 145 km from Trichy via NH-44 through Namakkal, a journey of approximately 3 to 3.5 hours by road. Trains from Tiruchchirappalli Junction towards Erode Junction (via Karur) bring you within 18 km of the campus.</p>
          <div className="w-14 h-1 bg-[#ffde59] rounded mx-auto mb-10" />
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm text-left">
            <div className="bg-[#0b6d41] text-white px-6 py-5 flex items-center gap-3">
              <MapPin className="w-6 h-6" />
              <div>
                <p className="font-bold text-lg">Trichy → JKKN Dental Campus</p>
                <p className="text-white/80 text-sm">~145 km • 3–3.5 hours via NH-44</p>
              </div>
            </div>
            <ul className="list-none p-0 m-0">
              {transportRows.map((row, i) => (
                <li key={row.label} className={`flex items-start gap-4 px-6 py-5 ${i < transportRows.length - 1 ? 'border-b border-gray-100' : ''}`}>
                  <div className="w-10 h-10 rounded-xl bg-[#FBFBEE] flex items-center justify-center text-xl flex-shrink-0">{row.icon}</div>
                  <div>
                    <p className="text-xs font-semibold tracking-widest text-gray-400 mb-1">{row.label}</p>
                    <p className="text-gray-800 text-sm leading-relaxed">{row.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Campus & Facilities ── */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-extrabold text-gray-900 mb-3" style={{ fontSize: 'clamp(1.6rem, 3vw + 0.5rem, 2.4rem)' }}>
            Campus &amp; Facilities
          </h2>
          <p className="text-gray-500 text-base mb-4">Everything you need for a world-class education experience</p>
          <div className="w-14 h-1 bg-[#ffde59] rounded mx-auto mb-12" />
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0 m-0">
            {facilities.map((item) => (
              <li key={item.title} className="flex items-start gap-3 bg-[#FBFBEE] rounded-2xl p-4 text-left">
                <div className="w-10 h-10 rounded-xl bg-[#d4f1e4] flex items-center justify-center text-xl flex-shrink-0">{item.icon}</div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{item.title}</p>
                  <p className="text-gray-500 text-xs mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Link href="/facilities/" className="text-[#0b6d41] hover:underline text-sm font-medium">
              Explore campus facilities and hostel at JKKN Dental College →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Key Facts (AI Citation Target) ── */}
      <section className="bg-white py-16 px-4" id="about-jkkn-trichy">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-extrabold text-gray-900 mb-3 text-center" style={{ fontSize: 'clamp(1.6rem, 3vw + 0.5rem, 2.4rem)' }}>
            JKKN Dental College &amp; Hospital — Key Facts
          </h2>
          <p className="text-gray-500 text-base mb-4 text-center">Essential information for Trichy learners considering dental education</p>
          <div className="w-14 h-1 bg-[#ffde59] rounded mx-auto mb-10" />
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Location', value: 'Natarajapuram, NH-544, Komarapalayam, Namakkal, Tamil Nadu 638183' },
              { label: 'Distance from Trichy', value: 'Approximately 145 km via NH-44 — 3–3.5 hours by road' },
              { label: 'Founded', value: '1987 (part of JKKN Institutions, est. 1952)' },
              { label: 'Programmes', value: 'BDS (100 seats) + MDS (5 specialisations)' },
              { label: 'Hospital', value: '200+ dental chairs, 100+ beds, 500+ patients daily (confirmed by the college office, 2026)' },
              { label: 'Approval', value: 'National Dental Commission (NDC)' },
              { label: 'Affiliation', value: 'TN Dr. MGR Medical University, Chennai' },
              { label: 'Contact', value: '+91 9345855001 | dental@jkkn.ac.in' },
            ].map((item) => (
              <div key={item.label} className="bg-[#FBFBEE] rounded-xl p-4 border border-gray-100">
                <dt className="text-xs font-semibold tracking-widest text-[#0b6d41] uppercase mb-1">{item.label}</dt>
                <dd className="text-gray-800 text-sm font-medium">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-[#FBFBEE] py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-extrabold text-gray-900 mb-3" style={{ fontSize: 'clamp(1.6rem, 3vw + 0.5rem, 2.4rem)' }}>
            Frequently Asked Questions
          </h2>
          <p className="text-gray-500 text-base mb-4">Common questions about dental education options for Trichy learners</p>
          <div className="w-14 h-1 bg-[#ffde59] rounded mx-auto mb-12" />
          <div className="text-left space-y-3">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="rounded-xl overflow-hidden border border-gray-200 group open:border-[#0f8f56]"
              >
                <summary className="flex items-center justify-between px-5 py-4 text-left font-semibold text-gray-900 text-sm sm:text-base bg-white hover:bg-gray-50 transition-colors cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span>{faq.q}</span>
                  <svg className="w-5 h-5 text-[#0b6d41] flex-shrink-0 ml-4 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-5 pb-5 pt-2 text-gray-500 text-sm leading-relaxed border-t border-[#0f8f56]/20 bg-white">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Explore More Cities ── */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-extrabold text-gray-900 mb-3" style={{ fontSize: 'clamp(1.6rem, 3vw + 0.5rem, 2.4rem)' }}>
            Explore More Cities
          </h2>
          <p className="text-gray-500 text-base mb-4">Find the best dental college near your city</p>
          <div className="w-14 h-1 bg-[#ffde59] rounded mx-auto mb-10" />
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4 list-none p-0">
            {cities.slice(0, 3).map((city) => (
              <li key={city.name}>
                <Link href={city.href} className="bg-[#FBFBEE] rounded-2xl px-5 py-4 flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                  <span className="flex-shrink-0">{city.icon}</span>
                  <span className="font-bold text-gray-900 text-base flex-1 text-left">{city.name}</span>
                  <span className="text-gray-400 text-sm">{city.dist}</span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 list-none p-0">
            {cities.slice(3).map((city) => (
              <li key={city.name} className="sm:col-span-1">
                <Link href={city.href} className="bg-[#FBFBEE] rounded-2xl px-5 py-4 flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                  <span className="flex-shrink-0">{city.icon}</span>
                  <span className="font-bold text-gray-900 text-base flex-1 text-left">{city.name}</span>
                  <span className="text-gray-400 text-sm">{city.dist}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <Link href="/academics/" className="inline-block bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] font-bold px-10 py-4 rounded-full transition-all transform hover:scale-105 shadow-lg text-base">
              View All Programmes
            </Link>
          </div>
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <Link href="/admissions/" className="text-[#0b6d41] hover:underline text-sm">Admission Process</Link>
            <Link href="/fees-structure/" className="text-[#0b6d41] hover:underline text-sm">Fee Structure</Link>
            <Link href="/contact-us/" className="text-[#0b6d41] hover:underline text-sm">Contact JKKN Dental College &amp; Hospital</Link>
          </div>
        </div>
      </section>


      {/* Enquiry form (marketing audit L3, 2026-10-21): the city pages had none. */}
      <EnquirySection sourcePage="city-trichy" />

      <ScrollToTop />

      </main>
    </>
  );
}
