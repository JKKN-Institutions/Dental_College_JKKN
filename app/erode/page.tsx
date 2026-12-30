import Link from 'next/link';
import EnquirySection from '@/components/lead/EnquirySection';
import { Hospital, Stethoscope, Microscope, TrendingUp, Users, Bus, Route, Train, Plane, Home, MapPin, GraduationCap, Target, Shield } from 'lucide-react';
import { ScrollToTop } from '@/components/ScrollToTop';
import CampusPhoto from '@/components/city/CampusPhoto';
import FacilityPhotoCards from '@/components/city/FacilityPhotoCards';
import { faqs } from './faqs';
import { TN_BDS_SOURCE } from '@/data/tnBdsSeatMatrix';
import { TN_MDS_SOURCE } from '@/data/tnMdsSeatMatrix';

export default function ErodePage() {


  const whyFeatures = [
    { icon: <Hospital className="w-6 h-6 text-[#0b6d41]" />, title: 'Own Hospital', desc: 'NDC-approved dental college with attached hospital for hands-on clinical training' },
    { icon: <Stethoscope className="w-6 h-6 text-[#0b6d41]" />, title: 'Real Patient Exposure', desc: 'Own dental hospital on campus — learners get real patient exposure in the college hospital' },
    { icon: <Microscope className="w-6 h-6 text-[#0b6d41]" />, title: 'Advanced Learning Labs', desc: 'Advanced dental learning labs, simulation equipment, and digital dentistry training' },
    { icon: <TrendingUp className="w-6 h-6 text-[#0b6d41]" />, title: 'MDS Outcomes', desc: '7 of 7 MDS graduates placed in 2024-25, median salary Rs 6.0 lakh (NIRF 2026)' },
    { icon: <Users className="w-6 h-6 text-[#0b6d41]" />, title: 'Community Service', desc: 'Hospital serves the community — builds trust and clinical experience' },
    { icon: <Bus className="w-6 h-6 text-[#0b6d41]" />, title: 'Easy Commute', desc: 'Just 18 km from Erode. Daily commute or comfortable hostel — your choice.' },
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
    { icon: <Route className="w-6 h-6 text-[#0b6d41]" />, label: 'ROUTE', text: 'NH-544 — direct highway connectivity from Erode to Komarapalayam (~18 km)' },
    { icon: <Bus className="w-6 h-6 text-[#0b6d41]" />, label: 'BY BUS', text: 'Regular government and private buses from Erode Central Bus Stand to Komarapalayam available throughout the day' },
    { icon: <Train className="w-6 h-6 text-[#0b6d41]" />, label: 'NEAREST RAILWAY STATION', text: 'Erode Junction (~21 km from campus) — well connected to Chennai, Coimbatore, Salem, and Bangalore' },
    { icon: <Plane className="w-6 h-6 text-[#0b6d41]" />, label: 'NEAREST AIRPORT', text: 'Coimbatore International Airport (Code: CJB) (~108 km)' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, label: 'CAMPUS ADDRESS', text: 'JKKN Institutions, Natarajapuram, NH-544, Komarapalayam (TK), Namakkal (DT), Tamil Nadu - 638183' },
  ];

  const facilities = [
    { title: 'Modern Learning Labs', desc: 'State-of-the-art learning labs and smart learning studios' },
    { title: 'Digital Learning Commons', desc: 'Well-stocked learning commons with digital access and journals' },
    { title: 'Hostel', desc: 'Separate hostels for boys and girls with mess facility' },
    { title: 'Transport', desc: 'College buses connecting to Erode and surrounding areas' },
    { title: 'Sports', desc: 'Playground, indoor games, gym, and annual sports events' },
    { title: 'WiFi Campus', desc: 'High-speed internet across the entire campus' },
  ];

  const cities = [
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Namakkal', dist: '~65 km', href: '/namakkal/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Salem', dist: '~60 km', href: '/salem/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Tiruppur', dist: '~67 km', href: '/tiruppur/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Coimbatore', dist: '~108 km', href: '/coimbatore/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Trichy', dist: '~145 km', href: '/trichy/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Madurai', dist: '~215 km', href: '/madurai/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Chennai', dist: '~380 km', href: '/chennai/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Hosur', dist: '~245 km', href: '/hosur/' },
  ];

  return (
    <>
      <main className="overflow-x-hidden w-full">

      {/* ── Breadcrumb ── */}
      <nav aria-label="Breadcrumb" className="px-4 sm:px-6 bg-white border-b border-[#d9e4dc]">
        <div className="max-w-7xl mx-auto py-3">
          <ol className="flex items-center gap-2 text-sm text-[#46564d]">
            <li><Link href="/" className="hover:text-[#0b6d41] transition-colors">Home</Link></li>
            <li className="text-[#46564d]">/</li>
            <li className="text-[#032816] font-medium">Dental College in Erode</li>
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
          Dental College in <span className="text-[#0b6d41]">Erode</span>
        </h1>
        <p className="text-[#46564d] text-sm font-medium tracking-wide mb-6">NDC-Approved Dental College 18 km from Erode — JKKN Dental College &amp; Hospital, Komarapalayam</p>
        <p className="text-[#46564d] max-w-2xl mb-10 leading-relaxed text-sm sm:text-base">
          JKKN Dental College &amp; Hospital, established in 1987, is about 18 km from Erode at Komarapalayam, Namakkal district, on NH-544. It is the longest-established of the four BDS colleges within about 30 km of Erode, holds NAAC &apos;A&apos; grade (CGPA 3.01) and offers BDS (100 seats) and MDS (18 seats).
        </p>
        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-10 w-full max-w-2xl list-none p-0 m-0 lg:!col-start-2 lg:[grid-row:1/span_12] lg:self-center lg:max-w-none lg:grid-cols-2 lg:mb-0 lg:p-6 lg:rounded-[20px] lg:border lg:border-[#d9e4dc] lg:bg-[#f3f9f5]">
          {[
            { value: '93.9%', label: 'PLACED OR IN HIGHER STUDIES 2024-25' },
            { value: 'Rs 3.6L', label: 'BDS MEDIAN SALARY' },
            { value: '18km', label: 'FROM ERODE' },
            { value: '2', label: 'PROGRAMMES' },
          ].map((stat) => (
            <li key={stat.label} className="px-[min(1rem,4.5vw)] py-4 text-[#032816] bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px] lg:bg-white lg:p-6">
              <div className="text-[min(1.5rem,8vw)] font-semibold text-[#0b6d41] leading-[1.1] lg:text-[30px] lg:tracking-[-0.018em] xl:text-[36px]">{stat.value}</div>
              <div className="text-xs font-semibold text-[#46564d] tracking-wide mt-1 lg:mt-2">{stat.label}</div>
            </li>
          ))}
        </ul>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=erode" target="_blank" rel="nofollow noopener noreferrer" className="bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center font-bold">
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
        JKKN Dental College and Hospital is located approximately eighteen kilometres from Erode, at Komarapalayam, Namakkal, on NH-544. The college offers BDS with one hundred seats and MDS with five specialisations, affiliated to TN Dr. MGR Medical University.
      </div>

      {/* ── Snippet Answer Section (AEO Target) ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]" id="dental-colleges-erode">
        <div className="max-w-7xl mx-auto">
          <div className="lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-14 lg:items-start lg:mb-8">
<h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Are There Any Dental Colleges in Erode?
          </h2>
          <div className="lg:[&>*:last-child]:mb-0">
<div className="snippet-answer voice-answer">
            <p className="text-[#46564d] leading-relaxed mb-4 max-w-[860px] text-sm sm:text-base">
              While Erode has limited dental college options within the district, <strong>JKKN Dental College &amp; Hospital</strong>, an NDC-approved dental college, is located just 18 km from Erode at Komarapalayam, Namakkal, via NH-544 (Salem–Coimbatore Highway). Established in 1987 and affiliated to TN Dr. MGR Medical University, Chennai, JKKN Dental College offers BDS with 100 government-sanctioned seats and MDS in 5 specializations, and operates a 200-chair teaching hospital treating 500+ patients daily.
            </p>
          </div>
</div>
</div>
          <h2 id="bds-colleges-erode" className="font-bold text-[#032816] mb-3 text-xl">BDS Colleges in and Around Erode — Compared (2026)</h2>
          <p className="text-[#46564d] mb-4 max-w-[860px] text-sm sm:text-base">
            Four BDS colleges lie within about 30 km of Erode. <strong>JKKN Dental College &amp; Hospital</strong> at Komarapalayam, about 18 km from Erode on NH-544, is the longest-established of them (1987) and offers both BDS and MDS. KSR Institute of Dental Science and Research and Vivekanandha Dental College for Women (for women only) are at Tiruchengode in Namakkal district and also offer BDS and MDS. Erode district itself has one dental college, Nandha Dental College &amp; Hospital, which offers BDS only and was founded in 2021.
          </p>
          <div className="overflow-x-auto mb-4 rounded-[14px] border border-[#d9e4dc] bg-white">
            <table className="phone-cards w-full border-collapse text-xs sm:text-sm">
              <caption className="sr-only">BDS colleges in and around Erode, 2026</caption>
              <thead>
                <tr className="bg-[#e4f3ea] text-[#032816]">
                  <th className="px-2.5 sm:px-4 py-3 text-left font-semibold">College</th>
                  <th className="px-2.5 sm:px-4 py-3 text-left font-semibold">Where</th>
                  <th className="px-2.5 sm:px-4 py-3 text-left font-semibold">Established</th>
                  <th className="px-2.5 sm:px-4 py-3 text-left font-semibold">BDS seats</th>
                  <th className="px-2.5 sm:px-4 py-3 text-left font-semibold">MDS</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#d9e4dc]">
                  <td className="px-2.5 sm:px-4 py-3 font-semibold text-[#032816]">JKKN Dental College &amp; Hospital</td>
                  <td data-label="Where" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Komarapalayam, Namakkal district — ~18 km from Erode via NH-544</td>
                  <td data-label="Established" className="px-2.5 sm:px-4 py-3 text-[#46564d]">1987</td>
                  <td data-label="BDS seats" className="px-2.5 sm:px-4 py-3 text-[#46564d]">100</td>
                  <td data-label="MDS" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Yes — 5 specialisations</td>
                </tr>
                <tr className="border-b border-[#d9e4dc] bg-[#f3f9f5]">
                  <td className="px-2.5 sm:px-4 py-3 font-semibold text-[#032816]">KSR Institute of Dental Science and Research</td>
                  <td data-label="Where" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Tiruchengode, Namakkal district</td>
                  <td data-label="Established" className="px-2.5 sm:px-4 py-3 text-[#46564d]">—</td>
                  <td data-label="BDS seats" className="px-2.5 sm:px-4 py-3 text-[#46564d]">100</td>
                  <td data-label="MDS" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Yes</td>
                </tr>
                <tr className="border-b border-[#d9e4dc]">
                  <td className="px-2.5 sm:px-4 py-3 font-semibold text-[#032816]">Vivekanandha Dental College for Women (women only)</td>
                  <td data-label="Where" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Elayampalayam, Tiruchengode, Namakkal district</td>
                  <td data-label="Established" className="px-2.5 sm:px-4 py-3 text-[#46564d]">2007</td>
                  <td data-label="BDS seats" className="px-2.5 sm:px-4 py-3 text-[#46564d]">100</td>
                  <td data-label="MDS" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Yes</td>
                </tr>
                <tr className="bg-[#f3f9f5]">
                  <td className="px-2.5 sm:px-4 py-3 font-semibold text-[#032816]">Nandha Dental College &amp; Hospital</td>
                  <td data-label="Where" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Erode–Perundurai Road, Erode district</td>
                  <td data-label="Established" className="px-2.5 sm:px-4 py-3 text-[#46564d]">2021</td>
                  <td data-label="BDS seats" className="px-2.5 sm:px-4 py-3 text-[#46564d]">100</td>
                  <td data-label="MDS" className="px-2.5 sm:px-4 py-3 text-[#46564d]">No</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[#46564d] text-sm max-w-[860px]">All four colleges are affiliated to The Tamil Nadu Dr. M.G.R. Medical University and admit students through NEET UG counselling conducted by DME Tamil Nadu. BDS seats and MDS availability are from the university&apos;s sanctioned-intake documents for 2025-2026 (<a href={TN_BDS_SOURCE.url} target="_blank" rel="noopener noreferrer" className="underline">BDS</a>, <a href={TN_MDS_SOURCE.url} target="_blank" rel="noopener noreferrer" className="underline">MDS</a>). Founding years for the other colleges are from their own official websites, checked 30 September 2026; a dash means the college&apos;s website does not state it. JKKN figures are from this college&apos;s published records.</p>
        </div>
      </section>

      {/* ── Distance Card ── */}
      <section className="px-4 sm:px-6 bg-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col overflow-hidden sm:flex-row sm:items-center bg-white rounded-[14px] border border-[#d9e4dc]">
            <CampusPhoto />
            <div className="flex w-full flex-col items-start justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="flex items-start gap-5">
              <div className="shrink-0 text-[#0b6d41] font-bold leading-none text-[28px] lg:text-[42px] leading-[1.1]">
                18<span className="text-xl sm:text-2xl font-bold">km</span>
              </div>
              <div>
                <p className="font-bold text-[#032816] text-base sm:text-lg">From Erode to JKKN Dental</p>
                <p className="text-[#46564d] text-sm mt-1">35-40 minutes via NH-544 — direct highway connectivity</p>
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
        </div>
      </section>

      {/* ── Why Choose JKKN ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-14 lg:items-start lg:mb-8">
<h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Why Erode Learners Choose JKKN Dental
          </h2>
          <div className="lg:[&>*:last-child]:mb-0">
<p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-4">
            Erode&apos;s strong industrial base means families value quality education with good placement outcomes. JKKN is about 18 km away, a 35-40 minute drive on NH-544. The excellent NH-544 connectivity makes daily commute comfortable and quick.
          </p>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Founded in 1987, JKKN Dental College &amp; Hospital brings nearly four decades of dental education excellence, backed by the JKKN Institutions legacy since 1952. Approved by the National Dental Commission (NDC), formerly the Dental Council of India and affiliated to TN Dr. MGR Medical University, Chennai, the institution operates a 200+ chair teaching hospital treating 500+ patients daily. See how{' '}
            <Link href="/academics/details-of-academic-programs/bds/colleges-in-tamil-nadu/" className="text-[#0b6d41] hover:underline">dental colleges in Tamil Nadu compare (NIRF 2025)</Link>.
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

      {/* ── BDS and MDS Programs ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            BDS and MDS Programs at JKKN Dental College Near Erode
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
                <p className="text-[#46564d] text-sm mb-4">{prog.eligibility}</p>
                <Link href={prog.href} className="text-[#0b6d41] hover:underline text-sm font-medium mb-4 inline-flex items-center min-h-[44px] sm:min-h-0 w-full">
                  {prog.level === 'UG' ? 'View Bachelor of Dental Surgery (BDS) Details →' : 'View Master of Dental Surgery (MDS) Specializations →'}
                </Link>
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
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            BDS Admission 2027-28 — How to Apply from Erode
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Step-by-step admission process for Erode learners</p>
          
          <ol className="grid gap-4 lg:grid-cols-5 list-none p-0 m-0">
            {[
              { step: 'Step 1', title: 'Qualify NEET UG 2027', desc: 'NTA has not announced NEET UG 2027 dates yet; the qualifying percentile is given in its official notice.' },
              { step: 'Step 2', title: 'Register for TN State Counselling', desc: 'Register on the DME Tamil Nadu portal for Government Quota seat allotment.' },
              { step: 'Step 3', title: 'Apply for Management Quota (Optional)', desc: 'Contact JKKN Dental College directly at +91 9345855001 or apply via www.jkkn.ai/apply/jkkn-admission-2026.' },
              { step: 'Step 4', title: 'Document Verification', desc: 'Submit 10+2 marksheets, NEET scorecard, community certificate, and transfer certificate.' },
              { step: 'Step 5', title: 'Confirm Admission', desc: 'Pay the first year fee and confirm your seat. Hostel registration available separately for learners from Erode.' },
            ].map((item) => (
              <li key={item.step} className="flex gap-4 items-start p-5 bg-white rounded-[14px] border border-[#d9e4dc] lg:flex-col lg:gap-3">
                <span className="text-xs font-bold px-3 py-1.5 rounded-lg flex-shrink-0 mt-0.5 bg-[#e4f3ea] text-[#0b6d41]">{item.step}</span>
                <div className="min-w-0 [overflow-wrap:anywhere]">
                  <p className="font-bold text-[#032816] text-sm mb-1">{item.title}</p>
                  <p className="text-[#46564d] text-sm leading-relaxed">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=erode" target="_blank" rel="nofollow noopener noreferrer" className="inline-block bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center font-bold">
              Enquire — BDS/MDS 2027-28
            </a>
          </div>
        </div>
      </section>

      {/* ── Placement Highlights ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Placement Highlights
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Outcomes of the 2024-25 batch, as filed in JKKN&apos;s <a href="/pdf/NIRF-2026-Dental.pdf" target="_blank" rel="noopener noreferrer" className="text-[#0b6d41] hover:underline font-medium">NIRF 2026 submission</a></p>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
            {placementStats.map((stat) => (
              <div key={stat.label} className="p-5 bg-white rounded-[14px] border border-[#d9e4dc]">
                <div className="font-bold text-[#0b6d41] text-2xl sm:text-3xl">{stat.value}</div>
                <div className="text-xs font-semibold text-[#46564d] mt-1 tracking-wide text-balance">{stat.label}</div>
              </div>
            ))}
          </div>
          <ul className="text-left max-w-xl space-y-2 mb-8 list-none p-0">
            <li className="flex items-start gap-2 text-sm text-[#46564d]"><span className="text-[#0b6d41] font-bold mt-0.5">✓</span> Dedicated TNPSC coaching for government dental officer exams</li>
          </ul>
        </div>
      </section>

      {/* ── How to Reach ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-14 lg:items-start lg:mb-8">
<h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            How Far Is JKKN Dental College from Erode?
          </h2>
          <div className="lg:[&>*:last-child]:mb-0">
<p className="snippet-answer text-[#46564d] text-base mb-4 max-w-[860px]">JKKN Dental College &amp; Hospital is approximately 18 km from Erode via NH-544 (Salem–Coimbatore Highway), a journey of approximately 35–40 minutes by road. Erode is the closest major city to JKKN Dental College, making it the most accessible dental college for learners from Erode district.</p>
</div>
</div>
          
          <div className="overflow-hidden text-left bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="text-[#032816] px-6 py-5 flex items-center gap-3 bg-[#e4f3ea]">
              <MapPin className="w-6 h-6 shrink-0" />
              <div>
                <p className="font-bold text-lg">Erode → JKKN Dental Campus</p>
                <p className="text-[#46564d] text-sm">~18 km • 35-40 minutes via NH-544</p>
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
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Campus &amp; Facilities
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Everything you need for a world-class education experience</p>
          
          <FacilityPhotoCards items={facilities} />
          <div className="mt-8">
            <Link href="/facilities/" className="text-[#0b6d41] hover:underline text-sm font-medium inline-flex items-center min-h-[44px] sm:min-h-0">
              Explore campus facilities and hostel at JKKN Dental College →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      {/* ── Key Facts (AI Citation Target) ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]" id="about-jkkn-erode">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            JKKN Dental College &amp; Hospital — Key Facts
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Essential information for Erode learners considering dental education</p>
          
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Location', value: 'Natarajapuram, NH-544, Komarapalayam, Namakkal, Tamil Nadu 638183' },
              { label: 'Distance from Erode', value: 'Approximately 18 km via NH-544 — 35–40 minutes by road' },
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
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Common questions about dental education options near Erode, Tamil Nadu</p>
          
          <div className="text-left grid gap-3 lg:grid-cols-2 lg:items-start lg:gap-x-6 lg:[&>*:last-child:nth-child(odd)]:col-span-2">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="overflow-hidden border border-[#d9e4dc] group open:border-[#d9e4dc] rounded-[14px]"
              >
                <summary className="flex items-center justify-between px-5 py-4 text-left font-semibold text-[#032816] text-sm sm:text-base bg-white hover:bg-[#f3f9f5] transition-colors cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span>{faq.q}</span>
                  <svg className="w-5 h-5 text-[#0b6d41] flex-shrink-0 ml-4 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-5 pb-5 pt-2 text-[#46564d] text-sm leading-relaxed border-t border-[#d9e4dc] bg-white">
                  {faq.a}
                  {faq.voice && <p className="mt-2 text-xs text-[#0b6d41]">Also asked: {faq.voice}</p>}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Explore More Cities ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Explore More Cities
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Find the best dental college near your city</p>
          
          <div className="lg:grid lg:grid-cols-4 lg:gap-4 mb-10">
<ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4 list-none p-0 lg:contents">
            {cities.slice(0, 3).map((city) => (
              <li key={city.name}>
                <Link href={city.href} className="rounded-[10px] px-5 py-3.5 flex items-center gap-3 cursor-pointer justify-center bg-white border border-[#d9e4dc] hover:border-[#0b6d41] transition-colors">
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
                <Link href={city.href} className="rounded-[10px] px-5 py-3.5 flex items-center gap-3 cursor-pointer justify-center bg-white border border-[#d9e4dc] hover:border-[#0b6d41] transition-colors">
                  <span className="flex-shrink-0">{city.icon}</span>
                  <span className="font-bold text-[#032816] text-base flex-1 text-left">{city.name}</span>
                  <span className="text-[#46564d] text-sm">{city.dist}</span>
                </Link>
              </li>
            ))}
          </ul>
</div>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <Link href="/academics/" className="inline-block bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center font-bold">
              View All Programmes
            </Link>
          </div>
          <div className="flex items-center gap-6 flex-wrap">
            <Link href="/admissions/" className="text-[#0b6d41] hover:underline text-sm inline-flex items-center min-h-[44px] sm:min-h-0">Admission Process</Link>
            <Link href="/fees-structure/" className="text-[#0b6d41] hover:underline text-sm inline-flex items-center min-h-[44px] sm:min-h-0">Fee Structure</Link>
            <Link href="/contact-us/" className="text-[#0b6d41] hover:underline text-sm inline-flex items-center min-h-[44px] sm:min-h-0">Contact JKKN Dental College &amp; Hospital</Link>
          </div>
        </div>
      </section>


      {/* Enquiry form (marketing audit L3, 2026-10-21): the city pages had none. */}
      <EnquirySection clean sourcePage="city-erode" />

      <ScrollToTop />

      </main>
    </>
  );
}
