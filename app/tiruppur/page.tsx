import Link from 'next/link';
import EnquirySection from '@/components/lead/EnquirySection';
import { Hospital, Stethoscope, Microscope, TrendingUp, Users, Bus, Route, Train, Plane, Home, MapPin, BookOpen, Award, Wifi, GraduationCap, Target, Sparkles, Shield } from 'lucide-react';
import { ScrollToTop } from '@/components/ScrollToTop';
import { faqs } from './faqs';

export default function TiruppurPage() {


  const whyFeatures = [
    { icon: <Hospital className="w-6 h-6 text-[#0b6d41]" />, title: 'Own Hospital', desc: 'NDC-approved dental college with attached hospital for hands-on clinical training' },
    { icon: <Stethoscope className="w-6 h-6 text-[#0b6d41]" />, title: 'Real Patient Exposure', desc: 'Own dental hospital on campus — learners get real patient exposure in the college hospital' },
    { icon: <Microscope className="w-6 h-6 text-[#0b6d41]" />, title: 'Advanced Learning Labs', desc: 'Advanced dental learning labs, simulation equipment, and digital dentistry training' },
    { icon: <TrendingUp className="w-6 h-6 text-[#0b6d41]" />, title: 'MDS Outcomes', desc: '7 of 7 MDS graduates placed in 2024-25, median salary Rs 6.0 lakh (NIRF 2026)' },
    { icon: <Users className="w-6 h-6 text-[#0b6d41]" />, title: 'Community Service', desc: 'Hospital serves the community — builds trust and clinical experience' },
    { icon: <Bus className="w-6 h-6 text-[#0b6d41]" />, title: 'Well-Connected', desc: '67 km from Tiruppur via NH-544. Comfortable on-campus hostel with all amenities — feel at home from day one.' },
  ];

  const programmes = [
    { title: 'BDS (Bachelor of Dental Surgery)', href: '/academics/details-of-academic-programs/bds/', duration: '4 years + 1 year internship', level: 'UG', intake: '100 seats', eligibility: '10+2 with Physics, Chemistry, Biology; NEET qualified' },
    { title: 'MDS (Master of Dental Surgery)', href: '/academics/details-of-academic-programs/mds/', duration: '3 years', level: 'PG', intake: '18 seats', eligibility: 'BDS degree; NEET MDS qualified' },
  ];

  const placementStats = [
    { value: '93.9%', label: 'PLACED OR IN HIGHER STUDIES 2024-25' },
    { value: 'Rs 3.6L', label: 'BDS MEDIAN SALARY' },
    { value: 'Rs 6.0L', label: 'MDS MEDIAN SALARY' },
    { value: '75 of 99', label: 'BDS GRADUATES PLACED 2024-25' },
  ];


  const transportRows = [
    { icon: <Route className="w-6 h-6 text-[#0b6d41]" />, label: 'ROUTE', text: 'Via State Highway to Erode, then NH-544 to Komarapalayam' },
    { icon: <Bus className="w-6 h-6 text-[#0b6d41]" />, label: 'BY BUS', text: 'Inter-city buses from Tiruppur to Komarapalayam/Erode available regularly. Private bus services also available.' },
    { icon: <Train className="w-6 h-6 text-[#0b6d41]" />, label: 'NEAREST RAILWAY STATION', text: 'Tiruppur Junction (~67 km from campus)' },
    { icon: <Plane className="w-6 h-6 text-[#0b6d41]" />, label: 'NEAREST AIRPORT', text: 'Coimbatore International Airport (Code: CJB) (~100 km)' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, label: 'CAMPUS ADDRESS', text: 'JKKN Institutions, Natarajapuram, NH-544, Komarapalayam (TK), Namakkal (DT), Tamil Nadu - 638183' },
  ];

  const facilities = [
    { icon: <Microscope className="w-6 h-6 text-[#0b6d41]" />, title: 'Modern Learning Labs', desc: 'State-of-the-art learning labs and smart learning studios' },
    { icon: <BookOpen className="w-6 h-6 text-[#0b6d41]" />, title: 'Digital Learning Commons', desc: 'Well-stocked learning commons with digital access and journals' },
    { icon: <Home className="w-6 h-6 text-[#0b6d41]" />, title: 'Hostel', desc: 'Separate hostels for boys and girls with mess facility' },
    { icon: <Bus className="w-6 h-6 text-[#0b6d41]" />, title: 'Transport', desc: 'College buses connecting to Tiruppur and surrounding areas' },
    { icon: <Award className="w-6 h-6 text-[#0b6d41]" />, title: 'Sports', desc: 'Playground, indoor games, gym, and annual sports events' },
    { icon: <Wifi className="w-6 h-6 text-[#0b6d41]" />, title: 'WiFi Campus', desc: 'High-speed internet across the entire campus' },
  ];

  const cities = [
    { icon: <Home className="w-6 h-6 text-[#0b6d41]" />, name: 'Namakkal', dist: '~65 km', href: '/namakkal/' },
    { icon: <Bus className="w-6 h-6 text-[#0b6d41]" />, name: 'Salem', dist: '~60 km', href: '/salem/' },
    { icon: <Route className="w-6 h-6 text-[#0b6d41]" />, name: 'Erode', dist: '~18 km', href: '/erode/' },
    { icon: <Target className="w-6 h-6 text-[#0b6d41]" />, name: 'Coimbatore', dist: '~108 km', href: '/coimbatore/' },
    { icon: <Train className="w-6 h-6 text-[#0b6d41]" />, name: 'Trichy', dist: '~145 km', href: '/trichy/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Madurai', dist: '~215 km', href: '/madurai/' },
    { icon: <Plane className="w-6 h-6 text-[#0b6d41]" />, name: 'Chennai', dist: '~380 km', href: '/chennai/' },
    { icon: <Wifi className="w-6 h-6 text-[#0b6d41]" />, name: 'Hosur', dist: '~245 km', href: '/hosur/' },
  ];

  return (
    <>
      <main className="overflow-x-hidden w-full">

      {/* ── Breadcrumb UI ── */}
      <nav aria-label="Breadcrumb" className="px-4 sm:px-6 bg-white border-b border-[#d9e4dc]">
        <div className="max-w-7xl mx-auto py-3">
          <ol className="flex items-center gap-2 text-sm text-[#46564d]">
            <li><Link href="/" className="hover:text-[#0b6d41] transition-colors">Home</Link></li>
            <li className="text-[#46564d]">/</li>
            <li className="text-[#032816] font-medium">Dental Colleges in Tiruppur</li>
          </ol>
        </div>
      </nav>

      {/* ── Top Announcement Bar ── */}
      <div className="text-[#032816] py-2 px-4 sm:px-6 bg-[#e4f3ea]">
        <div className="max-w-7xl mx-auto flex items-center justify-between sm:justify-start gap-3 sm:gap-6 flex-wrap">
          <span className="flex items-center gap-2 text-sm font-medium">
            <span className="w-2 h-2 bg-[#0f8f56] rounded-full inline-block" />
            BDS &amp; MDS Admission Enquiry
          </span>
          <a href="tel:+919345855001" className="bg-[#0b6d41] hover:bg-[#085032] text-white text-sm font-semibold px-5 rounded-full transition-colors inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px]">
            Call Us
          </a>
        </div>
      </div>

      {/* ── Hero ── */}
      <section
        className="relative flex flex-col items-start text-left px-4 sm:px-6 xl:px-[max(24px,calc((100%-1280px)/2))] pt-8 pb-12 md:pt-12 lg:pb-16 bg-white lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-x-14 lg:justify-items-start lg:[&>*]:col-start-1"
      >
        <div className="mb-6 inline-flex items-center gap-2 text-sm font-medium px-5 py-2 rounded-full bg-[#e4f3ea] text-[#032816]">
          <Shield className="w-4 h-4" /> NAAC Accredited (A) · NDC Approved
        </div>
        <h1 className="text-[#032816] text-[clamp(24px,7vw,32px)] md:text-[34px] font-semibold leading-[1.18] tracking-[-0.018em] text-balance max-w-4xl mb-4 lg:text-[46px]">
          Dental Colleges in <span className="text-[#0b6d41]">Tiruppur</span>
        </h1>
        <p className="text-[#46564d] text-sm font-medium tracking-wide mb-6">NDC-Approved Dental College about 67 km from Tiruppur — JKKN Dental College &amp; Hospital, Komarapalayam</p>
        <p className="text-[#46564d] max-w-2xl mb-10 leading-relaxed text-sm sm:text-base">
          Tiruppur learners — world-class education without the big-city hassle.
          JKKN Dental College &amp; Hospital offers top-tier dental programmes with
          93.9% placed or in higher studies (2024-25 batch) — no need to go to Coimbatore — quality
          education is closer than you think.
        </p>
        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-10 w-full max-w-2xl list-none p-0 m-0 lg:!col-start-2 lg:[grid-row:1/span_12] lg:self-center lg:max-w-none lg:grid-cols-2 lg:mb-0 lg:p-6 lg:rounded-[20px] lg:border lg:border-[#d9e4dc] lg:bg-[#f3f9f5]">
          {[
            { value: '93.9%', label: 'PLACED OR IN HIGHER STUDIES 2024-25' },
            { value: 'Rs 3.6L', label: 'BDS MEDIAN SALARY' },
            { value: '67km', label: 'FROM TIRUPPUR' },
            { value: '2', label: 'PROGRAMMES' },
          ].map((stat) => (
            <li key={stat.label} className="px-4 py-4 text-[#032816] bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px] lg:bg-white lg:p-6">
              <div className="text-2xl font-semibold text-[#0b6d41] leading-[1.1] lg:text-[36px] lg:tracking-[-0.018em]">{stat.value}</div>
              <div className="text-xs font-semibold text-[#46564d] tracking-wide mt-1 lg:mt-2">{stat.label}</div>
            </li>
          ))}
        </ul>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=tiruppur" target="_blank" rel="nofollow noopener noreferrer" className="bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center font-bold">
            Enquire for 2027-28
          </a>
          <a href="tel:+919345855001" className="border-[1.5px] border-[#0b6d41] hover:bg-[#0b6d41] hover:text-white active:bg-[#085032] text-[#0b6d41] font-bold px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center">Call Us</a>
        </div>
      </section>

      {/* ── Trust Bar ── */}
      <div className="bg-white border-b border-[#d9e4dc] py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8">
          <div className="flex flex-wrap items-center gap-3 sm:shrink-0">
            <span className="flex items-center gap-1.5 bg-[#f3f9f5] border border-[#d9e4dc] text-[#0b6d41] text-sm font-semibold px-3 py-1.5 rounded-full whitespace-nowrap">✓ NAAC Accredited (A)</span>
            <span className="flex items-center gap-1.5 bg-[#f3f9f5] border border-[#d9e4dc] text-[#0b6d41] text-sm font-semibold px-3 py-1.5 rounded-full whitespace-nowrap">✓ NDC Approved</span>
          </div>
          <span className="hidden sm:block text-[#46564d]">|</span>
          <p className="text-[#46564d] text-sm">Affiliated to The Tamil Nadu Dr. M.G.R. Medical University, Chennai</p>
        </div>
      </div>

      {/* ── Speakable Summary (Voice Search Target) ── */}
      <div className="speakable-summary sr-only" id="speakable-intro">
        JKKN Dental College and Hospital is located approximately sixty-seven kilometres from Tiruppur, at Komarapalayam, Namakkal, on NH-544. The college offers BDS with one hundred seats and MDS with five specialisations, affiliated to TN Dr. MGR Medical University.
      </div>

      {/* ── Snippet Answer Section (AEO Target) ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]" id="dental-colleges-tiruppur">
        <div className="max-w-7xl mx-auto">
          <div className="lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-14 lg:items-start lg:mb-8">
<h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Are There Any Dental Colleges in Tiruppur?
          </h2>
          <div className="lg:[&>*:last-child]:mb-0">
<div className="snippet-answer voice-answer">
            <p className="text-[#46564d] leading-relaxed mb-4 max-w-[860px] text-sm sm:text-base">
              There are no dental colleges located inside Tiruppur district as of 2026. <strong>JKKN Dental College &amp; Hospital</strong>, an NDC-approved dental college, is located at Komarapalayam, Namakkal, approximately 67 km from Tiruppur via NH-544 (Salem–Coimbatore Highway). JKKN Dental College offers BDS with 100 government-sanctioned seats and MDS in 5 specializations, is affiliated to TN Dr. MGR Medical University, Chennai, and operates a 200-chair teaching hospital treating 500+ patients daily.
            </p>
          </div>
</div>
</div>
          <h3 className="font-bold text-[#032816] mb-3 text-lg">Dental Colleges Near Tiruppur</h3>
          <ol className="list-decimal list-inside space-y-2 text-[#46564d] mb-4 max-w-[860px] text-sm sm:text-base">
            <li><strong>JKKN Dental College &amp; Hospital</strong> — Komarapalayam, Namakkal — approximately 67 km via NH-544</li>
            <li><strong>RVS Dental College &amp; Hospital</strong> — Kannampalayam, Coimbatore — approximately 55 km</li>
            <li><strong>Sri Ramakrishna Dental College &amp; Hospital</strong> — Coimbatore — approximately 60 km</li>
          </ol>
          <p className="text-[#46564d] text-sm max-w-[860px]">All three colleges are affiliated to TN Dr. MGR Medical University and admit students through NEET UG counselling conducted by DME Tamil Nadu.</p>
        </div>
      </section>

      {/* ── Distance Card ── */}
      <section className="px-4 sm:px-6 bg-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto">
          <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6 justify-between bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="flex items-start gap-5">
              <div className="text-[#0b6d41] font-bold leading-none text-[28px] lg:text-[42px] leading-[1.1]">
                67<span className="text-xl sm:text-2xl font-bold">km</span>
              </div>
              <div>
                <p className="font-bold text-[#032816] text-base sm:text-lg">From Tiruppur to JKKN Dental</p>
                <p className="text-[#46564d] text-sm mt-1">~1.5 hours via NH-544</p>
              </div>
            </div>
            <a
              href="https://maps.google.com/?q=JKKN+Dental+College+Komarapalayam"
              target="_blank" rel="nofollow noopener noreferrer"
              className="flex-shrink-0 inline-flex items-center justify-center gap-2 border-[1.5px] border-[#0b6d41] hover:bg-[#0b6d41] hover:text-white active:bg-[#085032] text-[#0b6d41] font-bold px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center"
            >
              <MapPin className="w-5 h-5" />
              <span>View on Map</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── Why Choose JKKN ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-14 lg:items-start lg:mb-8">
<h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Why Tiruppur Learners Choose JKKN Dental
          </h2>
          <div className="lg:[&>*:last-child]:mb-0">
<p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-4">
            Tiruppur learners no longer need to travel all the way to Coimbatore or Chennai for quality professional education. JKKN offers an excellent alternative with comfortable hostel facilities, strong placements, and a peaceful campus environment ideal for focused learning.
          </p>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Founded in 1987, JKKN Dental College &amp; Hospital brings nearly four decades of dental education excellence, backed by the JKKN Institutions legacy since 1952. Approved by the National Dental Commission (NDC), formerly the Dental Council of India and affiliated to TN Dr. MGR Medical University, Chennai, the institution operates a 200+ chair teaching hospital treating 500+ patients daily from across western Tamil Nadu.
          </p>
</div>
</div>
          
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 list-none p-0 m-0">
            {whyFeatures.map((item) => (
              <li key={item.title} className="p-6 transition-shadow bg-white rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
                <div className="flex mb-4">{item.icon}</div>
                <h3 className="text-base font-bold text-[#032816] mb-2">{item.title}</h3>
                <p className="text-[#46564d] text-sm leading-relaxed">{item.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Programmes Offered ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Programmes Offered
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Choose the right programme for your career goals</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {programmes.map((prog) => (
              <div key={prog.title} className="p-6 sm:p-8 text-left bg-white rounded-[14px] border border-[#d9e4dc] flex flex-col [&>*:last-child]:mt-auto">
                <div className="mb-4"><GraduationCap className="w-8 h-8 text-[#0b6d41]" /></div>
                <h3 className="text-lg font-bold text-[#032816] mb-5">
                  <Link href={prog.href} className="hover:text-[#0b6d41] transition-colors">{prog.title}</Link>
                </h3>
                <dl className="space-y-3 mb-4">
                  {[
                    { label: 'Duration', value: prog.duration },
                    { label: 'Level', value: prog.level },
                    { label: 'Intake', value: prog.intake },
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between items-center gap-4 border-b border-[#d9e4dc] pb-2">
                      <dt className="text-[#0b6d41] text-sm">{row.label}</dt>
                      <dd className="text-[#032816] text-sm font-semibold text-right">{row.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="text-[#46564d] text-sm mb-6">{prog.eligibility}</p>
                <Link href="/admissions/" className="block border-[1.5px] border-[#0b6d41] hover:bg-[#0b6d41] hover:text-white active:bg-[#085032] text-[#0b6d41] font-bold px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center">
                  Enquire About This Course
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link href="/fees-structure/" className="inline-block border-[1.5px] border-[#0b6d41] hover:bg-[#0b6d41] hover:text-white active:bg-[#085032] text-[#0b6d41] font-bold px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center">
              View Fees Structure
            </Link>
            <Link href="/admissions/" className="inline-block border-[1.5px] border-[#0b6d41] hover:bg-[#0b6d41] hover:text-white active:bg-[#085032] text-[#0b6d41] font-bold px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center">
              Admission Process
            </Link>
          </div>
        </div>
      </section>

      {/* ── BDS Admission Guide ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            BDS Admission 2027-28 — How to Apply from Tiruppur
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Step-by-step admission process for Tiruppur learners</p>
          
          <ol className="grid gap-4 lg:grid-cols-5 list-none p-0 m-0">
            {[
              { step: 'Step 1', title: 'Qualify NEET UG 2027', desc: 'NTA has not announced NEET UG 2027 dates yet; the qualifying percentile is given in its official notice.' },
              { step: 'Step 2', title: 'Register for TN State Counselling', desc: 'Register on the DME Tamil Nadu portal for Government Quota seat allotment.' },
              { step: 'Step 3', title: 'Apply for Management Quota (Optional)', desc: 'Contact JKKN Dental College directly at +91 9345855001 or apply via www.jkkn.ai/apply/jkkn-admission-2026.' },
              { step: 'Step 4', title: 'Document Verification', desc: 'Submit 10+2 marksheets, NEET scorecard, community certificate, and transfer certificate.' },
              { step: 'Step 5', title: 'Confirm Admission', desc: 'Pay the first year fee and confirm your seat. Hostel registration available separately.' },
            ].map((item) => (
              <li key={item.step} className="flex gap-4 items-start p-5 bg-white rounded-[14px] border border-[#d9e4dc] lg:flex-col lg:gap-3">
                <span className="text-xs font-bold px-3 py-1.5 rounded-lg flex-shrink-0 mt-0.5 bg-[#e4f3ea] text-[#0b6d41]">{item.step}</span>
                <div>
                  <p className="font-bold text-[#032816] text-sm mb-1">{item.title}</p>
                  <p className="text-[#46564d] text-sm leading-relaxed">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=tiruppur" target="_blank" rel="nofollow noopener noreferrer" className="inline-block bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center font-bold">
              Enquire — BDS/MDS 2027-28
            </a>
          </div>
        </div>
      </section>

      {/* ── Placement Highlights ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Placement Highlights
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Outcomes of the 2024-25 batch, as filed in JKKN&apos;s <a href="/pdf/NIRF-2026-Dental.pdf" target="_blank" rel="noopener noreferrer" className="text-[#0b6d41] hover:underline font-medium">NIRF 2026 submission</a></p>
          
          <ul className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10 list-none p-0 m-0">
            {placementStats.map((stat) => (
              <li key={stat.label} className="p-5 bg-white rounded-[14px] border border-[#d9e4dc]">
                <div className="font-bold text-[#0b6d41] text-2xl sm:text-3xl">{stat.value}</div>
                <div className="text-xs font-semibold text-[#46564d] mt-1 tracking-wide text-balance">{stat.label}</div>
              </li>
            ))}
          </ul>
          <ul className="text-left max-w-xl space-y-2 mb-8 list-none p-0">
            <li className="flex items-start gap-2 text-sm text-[#46564d]"><span className="text-[#0b6d41] font-bold mt-0.5">✓</span> Dedicated TNPSC coaching for government dental officer exams</li>
          </ul>
        </div>
      </section>

      {/* ── How to Reach ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-14 lg:items-start lg:mb-8">
<h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            How Far Is JKKN Dental College from Tiruppur?
          </h2>
          <div className="lg:[&>*:last-child]:mb-0">
<p className="snippet-answer text-[#46564d] text-base mb-4 max-w-[860px]">JKKN Dental College &amp; Hospital is approximately 67 km from Tiruppur via NH-544 (Salem–Coimbatore Highway), a journey of approximately 1.5 hours by road through Erode.</p>
</div>
</div>
          
          <div className="overflow-hidden text-left bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="text-[#032816] px-6 py-5 flex items-center gap-3 bg-[#e4f3ea]">
              <MapPin className="w-6 h-6" />
              <div>
                <p className="font-bold text-lg">Tiruppur → JKKN Dental Campus</p>
                <p className="text-[#46564d] text-sm">~67 km • ~1.5 hours</p>
              </div>
            </div>
            <ul className="list-none p-0 m-0 lg:grid lg:grid-cols-2 lg:[&>*:nth-child(odd)]:border-r lg:[&>*:last-child]:col-span-2 lg:[&>*:last-child]:!border-r-0">
              {transportRows.map((row, i) => (
                <li key={row.label} className={`flex items-start gap-4 px-6 py-5 ${i < transportRows.length - 1 ? 'border-b border-[#d9e4dc]' : ''}`}>
                  <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">{row.icon}</div>
                  <div>
                    <p className="text-xs font-semibold tracking-widest text-[#46564d] mb-1">{row.label}</p>
                    <p className="text-[#032816] text-sm leading-relaxed">{row.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Campus & Facilities ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Campus &amp; Facilities
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Everything you need for a world-class education experience</p>
          
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none p-0 m-0 lg:grid-cols-3">
            {facilities.map((item) => (
              <li key={item.title} className="flex items-start gap-3 p-4 text-left bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
                <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">{item.icon}</div>
                <div>
                  <p className="font-bold text-[#032816] text-sm">{item.title}</p>
                  <p className="text-[#46564d] text-xs mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Testimonials ── */}
      {/* ── Key Facts (AI Citation Target) ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]" id="about-jkkn-tiruppur">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            JKKN Dental College &amp; Hospital — Key Facts
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Essential information for Tiruppur learners considering dental education</p>
          
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Location', value: 'Natarajapuram, NH-544, Komarapalayam, Namakkal, Tamil Nadu 638183' },
              { label: 'Distance from Tiruppur', value: 'Approximately 67 km via NH-544 — 1.5 hours by road' },
              { label: 'Founded', value: '1987 (part of JKKN Institutions, est. 1952)' },
              { label: 'Programmes', value: 'BDS (100 seats) + MDS (5 specialisations)' },
              { label: 'Hospital', value: '200+ dental chairs, 100+ beds, 500+ patients daily (confirmed by the college office, 2026)' },
              { label: 'Approval', value: 'National Dental Commission (NDC)' },
              { label: 'Affiliation', value: 'TN Dr. MGR Medical University, Chennai' },
              { label: 'Contact', value: '+91 9345855001 | dental@jkkn.ac.in' },
            ].map((item) => (
              <div key={item.label} className="p-4 bg-white rounded-[14px] border border-[#d9e4dc]">
                <dt className="text-xs font-semibold tracking-widest text-[#0b6d41] uppercase mb-1">{item.label}</dt>
                <dd className="text-[#032816] text-sm font-medium">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Common questions about dental education options near Tiruppur, Tamil Nadu</p>
          
          <div className="text-left grid gap-3 lg:grid-cols-2 lg:items-start lg:gap-x-6 lg:[&>*:last-child:nth-child(odd)]:col-span-2">
            {faqs.map((faq, i) => (
              <details key={i} className="overflow-hidden border border-[#d9e4dc] group open:border-[#d9e4dc] rounded-[14px]">
                <summary className="flex items-center justify-between px-5 py-4 text-left font-semibold text-[#032816] text-sm sm:text-base bg-white hover:bg-[#f3f9f5] transition-colors cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span>{faq.q}</span>
                  <svg className="w-5 h-5 text-[#0b6d41] flex-shrink-0 ml-4 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </summary>
                <div className="px-5 pb-5 pt-2 text-[#46564d] text-sm leading-relaxed border-t border-[#d9e4dc] bg-white">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Explore More Cities ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Explore More Cities
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Find the best dental college near your city</p>
          
          <div className="lg:grid lg:grid-cols-4 lg:gap-4 mb-10">
<ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4 list-none p-0 lg:contents">
            {cities.slice(0, 3).map((city) => (
              <li key={city.name}>
                <Link href={city.href} className="bg-white rounded-[10px] px-5 py-3.5 flex items-center gap-3 cursor-pointer justify-center border border-[#d9e4dc] hover:border-[#0b6d41] transition-colors">
                  <span className="flex-shrink-0">{city.icon}</span>
                  <span className="font-bold text-[#032816] text-base flex-1 text-left">{city.name}</span>
                  <span className="text-[#46564d] text-sm">{city.dist}</span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 list-none p-0 mb-0 lg:contents">
            {cities.slice(3).map((city) => (
              <li key={city.name} className="sm:col-span-1">
                <Link href={city.href} className="bg-white rounded-[10px] px-5 py-3.5 flex items-center gap-3 cursor-pointer justify-center border border-[#d9e4dc] hover:border-[#0b6d41] transition-colors">
                  <span className="flex-shrink-0">{city.icon}</span>
                  <span className="font-bold text-[#032816] text-base flex-1 text-left">{city.name}</span>
                  <span className="text-[#46564d] text-sm">{city.dist}</span>
                </Link>
              </li>
            ))}
          </ul>
</div>
          <Link href="/academics/" className="inline-block bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center font-bold">
            View All Programmes
          </Link>
        </div>
      </section>

      {/* Enquiry form (marketing audit L3, 2026-10-21): the city pages had none. */}
      <EnquirySection clean sourcePage="city-tiruppur" />

      <ScrollToTop />

      </main>
    </>
  );
}
