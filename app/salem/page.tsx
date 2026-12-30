import Link from 'next/link';
import EnquirySection from '@/components/lead/EnquirySection';
import { Hospital, Stethoscope, Microscope, TrendingUp, Users, Bus, Route, Train, Plane, Home, MapPin, GraduationCap, Target, Shield, CheckCircle } from 'lucide-react';
import { ScrollToTop } from '@/components/ScrollToTop';
import CampusPhoto from '@/components/city/CampusPhoto';
import FacilityPhotoCards from '@/components/city/FacilityPhotoCards';
import { faqs } from './faqs';
import { TN_BDS_SOURCE } from '@/data/tnBdsSeatMatrix';
import { TN_MDS_SOURCE } from '@/data/tnMdsSeatMatrix';

export default function SalemPage() {


  const whyFeatures = [
    { icon: <Hospital className="w-6 h-6 text-[#0b6d41]" />, title: 'Own Hospital', desc: 'NDC-approved dental college with attached hospital for hands-on clinical training' },
    { icon: <Stethoscope className="w-6 h-6 text-[#0b6d41]" />, title: 'Real Patient Exposure', desc: 'Own dental hospital on campus — learners get real patient exposure in the college hospital' },
    { icon: <Microscope className="w-6 h-6 text-[#0b6d41]" />, title: 'Advanced Learning Labs', desc: 'Advanced dental learning labs, simulation equipment, and digital dentistry training' },
    { icon: <TrendingUp className="w-6 h-6 text-[#0b6d41]" />, title: 'MDS Outcomes', desc: '7 of 7 MDS graduates placed in 2024-25, median salary Rs 6.0 lakh (NIRF 2026)' },
    { icon: <Users className="w-6 h-6 text-[#0b6d41]" />, title: 'Community Service', desc: 'Hospital serves the community — builds trust and clinical experience' },
    { icon: <Bus className="w-6 h-6 text-[#0b6d41]" />, title: 'Easy Commute', desc: 'Approximately 60 km from Salem via NH-544. Daily commute or comfortable hostel — your choice.' },
  ];

  const programmes = [
    {
      title: 'BDS (Bachelor of Dental Surgery)',
      href: '/academics/details-of-academic-programs/bds/',
      duration: '4 years + 1 year internship',
      level: 'UG',
      intake: '100 seats',
      eligibility: '10+2 with Physics, Chemistry, Biology; NEET qualified',
    },
    {
      title: 'MDS (Master of Dental Surgery)',
      href: '/academics/details-of-academic-programs/mds/',
      duration: '3 years',
      level: 'PG',
      intake: '18 seats',
      eligibility: 'BDS degree; NEET MDS qualified',
    },
  ];

  const placementStats = [
    { value: '93.9%', label: 'PLACED OR IN HIGHER STUDIES 2024-25' },
    { value: 'Rs 3.6L', label: 'BDS MEDIAN SALARY' },
    { value: 'Rs 6.0L', label: 'MDS MEDIAN SALARY' },
    { value: '75 of 99', label: 'BDS GRADUATES PLACED 2024-25' },
  ];


  const transportRows = [
    { icon: <Route className="w-6 h-6 text-[#0b6d41]" />, label: 'ROUTE', text: 'NH-544 (Salem-Coimbatore Highway) — direct route, approximately 60 km' },
    { icon: <Bus className="w-6 h-6 text-[#0b6d41]" />, label: 'BY BUS', text: 'From Salem New Bus Stand, take any Salem-Coimbatore route bus via NH-544 and alight at Komarapalayam bus stand. JKKN Dental College & Hospital is approximately 1–2 km from the bus stand. Direct buses to Komarapalayam operate regularly. Travel time: approximately 60 minutes.' },
    { icon: <Train className="w-6 h-6 text-[#0b6d41]" />, label: 'NEAREST RAILWAY STATION', text: 'Salem Junction (~55 km by road) — from Salem Junction, direct buses or taxis are available to Komarapalayam. Erode Junction (~21 km from campus) is another convenient option for rail travellers coming from the south.' },
    { icon: <Plane className="w-6 h-6 text-[#0b6d41]" />, label: 'NEAREST AIRPORT', text: 'Salem Airport (limited flights) / Coimbatore International Airport (~108 km)' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, label: 'CAMPUS ADDRESS', text: 'JKKN Institutions, Natarajapuram, NH-544, Komarapalayam (TK), Namakkal (DT), Tamil Nadu - 638183' },
  ];

  const facilities = [
    { title: 'Modern Learning Labs', desc: 'State-of-the-art learning labs and smart learning studios' },
    { title: 'Digital Learning Commons', desc: 'Well-stocked learning commons with digital access and journals' },
    { title: 'Hostel', desc: 'Separate hostels for boys and girls with mess facility, WiFi, 24-hour security, and recreational facilities' },
    { title: 'Transport', desc: 'College buses connecting to Salem and surrounding areas' },
    { title: 'Sports', desc: 'Playground, indoor games, gym, and annual sports events' },
    { title: 'WiFi Campus', desc: 'High-speed internet across the entire campus' },
  ];

  const cities = [
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Namakkal', dist: '~65 km', href: '/namakkal/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Erode', dist: '~18 km', href: '/erode/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Tiruppur', dist: '~67 km', href: '/tiruppur/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Coimbatore', dist: '~108 km', href: '/coimbatore/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Trichy', dist: '~145 km', href: '/trichy/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Madurai', dist: '~215 km', href: '/madurai/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Chennai', dist: '~380 km', href: '/chennai/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Hosur', dist: '~245 km', href: '/hosur/' },
  ];

  const keyFacts = [
    { label: 'Distance from Salem', value: '~60 km via NH-544' },
    { label: 'Travel Time', value: '~1 hour by road' },
    { label: 'Approval', value: 'NDC Approved' },
    { label: 'Accreditation', value: 'NAAC Accredited (A), CGPA 3.01, valid to 26 Feb 2030' },
    { label: 'Affiliation', value: 'TN Dr. MGR Medical University' },
    { label: 'BDS Seats', value: '100 seats (NEET required)' },
    { label: 'BDS Seat Split', value: '50:50 Government / Management Quota (minority institution)' },
    { label: 'BDS Tuition a Year', value: 'MQ Rs 4,50,000 (day scholar) or Rs 5,50,000 (with hostel) · GQ As Per Government Norm' },
    { label: 'MDS Seats', value: '18 seats in 5 specialisations' },
    { label: 'Dental Chairs', value: '200+ chairs' },
    { label: 'Daily Patients', value: '500+ patients' },
    { label: 'Placed or in higher studies 2024-25', value: '93.9%' },
    { label: 'Campus', value: 'Komarapalayam, Namakkal, TN 638183' },
    { label: 'Contact', value: '+91 9345855001' },
  ];

  return (
    <main className="overflow-x-hidden w-full">

      {/* ── Breadcrumb UI ── */}
      <nav aria-label="Breadcrumb" className="px-4 sm:px-6 bg-white border-b border-[#d9e4dc]">
        <div className="max-w-7xl mx-auto py-3">
          <ol className="flex items-center gap-2 text-sm text-[#46564d]">
            <li><Link href="/" className="hover:text-[#0b6d41] transition-colors">Home</Link></li>
            <li className="text-[#46564d]">/</li>
            <li className="text-[#032816] font-medium">Dental Colleges in Salem</li>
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
          Dental Colleges in <span className="text-[#0b6d41]">Salem</span>
        </h1>
        <p className="text-[#46564d] max-w-3xl mb-4 leading-relaxed text-sm sm:text-base">
          NDC-Approved Dental College near Salem — JKKN Dental College &amp; Hospital, Komarapalayam
        </p>
        <p className="text-[#46564d] max-w-2xl mb-10 leading-relaxed text-sm sm:text-base">
          JKKN Dental College &amp; Hospital, about 60 km from Salem at Komarapalayam, is affiliated to The Tamil Nadu
          Dr. M.G.R. Medical University, so all its BDS seats are filled through Tamil Nadu NEET counselling. It is NAAC
          Accredited (A, CGPA 3.01), offers BDS (100 seats) and MDS (18 seats), and was established in 1987.
        </p>
        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-10 w-full max-w-2xl list-none p-0 m-0 lg:!col-start-2 lg:[grid-row:1/span_12] lg:self-center lg:max-w-none lg:grid-cols-2 lg:mb-0 lg:p-6 lg:rounded-[20px] lg:border lg:border-[#d9e4dc] lg:bg-[#f3f9f5]">
          {[
            { value: '93.9%', label: 'PLACED OR IN HIGHER STUDIES 2024-25' },
            { value: 'Rs 3.6L', label: 'BDS MEDIAN SALARY' },
            { value: '60 km', label: 'FROM SALEM' },
            { value: '2', label: 'PROGRAMMES' },
          ].map((stat) => (
            <li key={stat.label} className="px-[min(1rem,4.5vw)] py-4 text-[#032816] bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px] lg:bg-white lg:p-6">
              <div className="text-[min(1.5rem,8vw)] font-semibold text-[#0b6d41] leading-[1.1] lg:text-[30px] lg:tracking-[-0.018em] xl:text-[36px]">{stat.value}</div>
              <div className="text-xs font-semibold text-[#46564d] tracking-wide mt-1 lg:mt-2">{stat.label}</div>
            </li>
          ))}
        </ul>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=salem" target="_blank" rel="nofollow noopener noreferrer" className="bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center font-bold">
            Enquire for BDS 2027-28 →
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

      {/* ── Snippet Answer Section ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-5">
            Are There Any Dental Colleges in Salem?
          </h2>
          <div className="lg:grid lg:grid-cols-2 lg:gap-x-8 lg:grid-rows-[auto_1fr]">
<p className="snippet-answer text-[#46564d] leading-relaxed mb-6 p-5 bg-white rounded-[14px] border border-[#d9e4dc] lg:row-span-2 lg:mb-0 lg:self-start" style={{ fontSize: 'clamp(0.9rem, 1vw + 0.4rem, 1.05rem)' }}>
            Salem district has one dental college of its own, Vinayaka Mission&apos;s Sankarachariyar Dental College at Ariyanur. Outside the district, JKKN Dental College &amp; Hospital at Komarapalayam on NH-544 (Salem-Coimbatore Highway), about 60 km from Salem, offers both BDS and MDS: approved by the National Dental Commission (formerly Dental Council of India), NAAC Accredited (A, CGPA 3.01) and affiliated to TN Dr. MGR Medical University, with BDS (100 seats), MDS (18 seats, 5 specialisations) and 93.9% of the 2024-25 batch placed or in higher studies.
          </p>
          <p id="voice-answer" className="voice-answer text-[#46564d] leading-relaxed max-w-[860px] text-sm sm:text-base">
            JKKN Dental College &amp; Hospital, located sixty kilometres from Salem on NH-544 (Salem-Coimbatore Highway), is NDC-approved with two hundred plus dental chairs, five hundred plus daily patients, and 93.9% of the 2024-25 batch placed or in higher studies.
          </p>

          {/* How Many Dental Colleges in Salem Info Box */}
          <div className="p-5 bg-white rounded-[14px] border border-[#d9e4dc] mt-8 lg:mt-5 lg:self-start">
            <h3 className="font-bold text-[#032816] text-base mb-3">How Many Dental Colleges Are in Salem?</h3>
            <p className="text-[#46564d] text-sm leading-relaxed">
              Salem district itself has one dental college: Vinayaka Mission&apos;s Sankarachariyar Dental College (Ariyanur, Salem; a Vinayaka Mission&apos;s Research Foundation deemed-university college offering BDS and MDS). The nearest dental colleges outside the district are in neighbouring Namakkal district: JKKN Dental College &amp; Hospital at Komarapalayam (about 60 km via NH-544, BDS + MDS), and KSR Institute of Dental Science and Research and Vivekanandha Dental College for Women, both at Tiruchengode.
            </p>
          </div>
</div>

          <h2 id="bds-colleges-salem" className="font-bold text-[#032816] mt-10 mb-3 text-xl">BDS Colleges in and Around Salem — Compared (2026)</h2>
          <p className="text-[#46564d] mb-4 max-w-[860px] text-sm sm:text-base">
            Four BDS colleges serve learners from Salem. <strong>JKKN Dental College &amp; Hospital</strong> at Komarapalayam, about 60 km from Salem on NH-544, is affiliated to The Tamil Nadu Dr. M.G.R. Medical University, so its BDS seats, including Government Quota seats, are filled through Tamil Nadu DME NEET UG counselling. KSR Institute of Dental Science and Research and Vivekanandha Dental College for Women (for women only) at Tiruchengode are affiliated to the same university. Within Salem district, Vinayaka Mission&apos;s Sankarachariyar Dental College at Ariyanur is a constituent college of a deemed-to-be university.
          </p>
          <div className="overflow-x-auto mb-4 rounded-[14px] border border-[#d9e4dc] bg-white">
            <table className="phone-cards w-full border-collapse text-xs sm:text-sm">
              <caption className="sr-only">BDS colleges in and around Salem, 2026</caption>
              <thead>
                <tr className="bg-[#e4f3ea] text-[#032816]">
                  <th className="px-2.5 sm:px-4 py-3 text-left font-semibold">College</th>
                  <th className="px-2.5 sm:px-4 py-3 text-left font-semibold">Where</th>
                  <th className="px-2.5 sm:px-4 py-3 text-left font-semibold">University</th>
                  <th className="px-2.5 sm:px-4 py-3 text-left font-semibold">BDS seats</th>
                  <th className="px-2.5 sm:px-4 py-3 text-left font-semibold">MDS</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#d9e4dc]">
                  <td className="px-2.5 sm:px-4 py-3 font-semibold text-[#032816]">JKKN Dental College &amp; Hospital</td>
                  <td data-label="Where" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Komarapalayam, Namakkal district — ~60 km from Salem via NH-544</td>
                  <td data-label="University" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Affiliated to TN Dr. M.G.R. Medical University</td>
                  <td data-label="BDS seats" className="px-2.5 sm:px-4 py-3 text-[#46564d]">100</td>
                  <td data-label="MDS" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Yes — 5 specialisations</td>
                </tr>
                <tr className="border-b border-[#d9e4dc] bg-[#f3f9f5]">
                  <td className="px-2.5 sm:px-4 py-3 font-semibold text-[#032816]">KSR Institute of Dental Science and Research</td>
                  <td data-label="Where" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Tiruchengode, Namakkal district</td>
                  <td data-label="University" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Affiliated to TN Dr. M.G.R. Medical University</td>
                  <td data-label="BDS seats" className="px-2.5 sm:px-4 py-3 text-[#46564d]">100</td>
                  <td data-label="MDS" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Yes</td>
                </tr>
                <tr className="border-b border-[#d9e4dc]">
                  <td className="px-2.5 sm:px-4 py-3 font-semibold text-[#032816]">Vivekanandha Dental College for Women (women only)</td>
                  <td data-label="Where" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Elayampalayam, Tiruchengode, Namakkal district</td>
                  <td data-label="University" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Affiliated to TN Dr. M.G.R. Medical University</td>
                  <td data-label="BDS seats" className="px-2.5 sm:px-4 py-3 text-[#46564d]">100</td>
                  <td data-label="MDS" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Yes</td>
                </tr>
                <tr className="bg-[#f3f9f5]">
                  <td className="px-2.5 sm:px-4 py-3 font-semibold text-[#032816]">Vinayaka Mission&apos;s Sankarachariyar Dental College</td>
                  <td data-label="Where" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Ariyanur, Salem district</td>
                  <td data-label="University" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Deemed-to-be university (Vinayaka Mission&apos;s Research Foundation)</td>
                  <td data-label="BDS seats" className="px-2.5 sm:px-4 py-3 text-[#46564d]">100</td>
                  <td data-label="MDS" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Yes</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[#46564d] text-sm max-w-[860px]">BDS seats and MDS availability for the three university-affiliated colleges are from The Tamil Nadu Dr. M.G.R. Medical University sanctioned-intake documents for 2025-2026 (<a href={TN_BDS_SOURCE.url} target="_blank" rel="noopener noreferrer" className="underline">BDS</a>, <a href={TN_MDS_SOURCE.url} target="_blank" rel="noopener noreferrer" className="underline">MDS</a>). Deemed-university colleges are not in those documents; the Ariyanur figures are from its university&apos;s published 2026-27 intake table, checked 30 September 2026. JKKN figures are from this college&apos;s published records.</p>
        </div>
      </section>

      {/* ── Distance Card ── */}
      <section className="px-4 sm:px-6 bg-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col overflow-hidden sm:flex-row sm:items-center bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
            <CampusPhoto />
            <div className="flex w-full flex-col items-start justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="flex items-start gap-5">
              <div className="shrink-0 text-[#0b6d41] font-bold leading-none text-[28px] lg:text-[42px] leading-[1.1]">
                60<span className="text-xl sm:text-2xl font-bold">km</span>
              </div>
              <div>
                <p className="font-bold text-[#032816] text-base sm:text-lg">From Salem to JKKN Dental</p>
                <p className="text-[#46564d] text-sm mt-1">~1 hour via NH-544 (Salem-Coimbatore Highway) — direct route</p>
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
            Why Salem Learners Choose JKKN Dental
          </h2>
          <div className="lg:[&>*:last-child]:mb-0">
<p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Salem is one of the largest cities in central Tamil Nadu with excellent connectivity to JKKN via NH-544. The journey takes approximately 1 hour, making daily commute a practical option. Learners from Salem get access to quality professional education without the high costs of metro city colleges.
          </p>
</div>
</div>
          {/* E-E-A-T paragraph */}
          <div className="p-5 mb-8 text-left bg-white rounded-[14px] border border-[#d9e4dc]">
            <p className="text-[#46564d] text-sm leading-relaxed">
              JKKN Dental College &amp; Hospital is a National Dental Commission (NDC) approved institution located at Natarajapuram, NH-544 (Salem-Coimbatore Highway), Komarapalayam, Namakkal District, Tamil Nadu 638183. Established in 1987 as part of JKKN Institutions (a trust legacy since 1952), JKKN is affiliated to TN Dr. MGR Medical University, Chennai. The college operates a 200-chair dental hospital receiving 500+ patients daily. JKKN offers BDS (100 seats) and MDS in 5 specializations. The institution reports 93.9% placed or in higher studies (2024-25 batch). Salem learners can reach JKKN Dental College &amp; Hospital in approximately 60 km via NH-544. Learn more about our <Link href="/accreditation/naac/" className="text-[#0b6d41] hover:underline">NAAC accreditation</Link>.
            </p>
          </div>
          
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 list-none">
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

      {/* ── BDS and MDS Programmes ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            BDS and MDS Programmes at JKKN Dental College
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Choose the right programme for your career goals</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {programmes.map((prog) => (
              <div key={prog.title} className="p-6 sm:p-8 text-left bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc] flex flex-col [&>*:last-child]:mt-auto">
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
                <div className="flex flex-col lg:flex-row gap-3">
                  <Link
                    href={prog.href}
                    className="flex-1 block border-[1.5px] border-[#0b6d41] hover:bg-[#0b6d41] hover:text-white active:bg-[#085032] text-[#0b6d41] font-bold px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center"
                  >
                    View Programme
                  </Link>
                  <a href="tel:+919345855001" className="flex-1 block border-[1.5px] border-[#0b6d41] hover:bg-[#0b6d41] hover:text-white active:bg-[#085032] text-[#0b6d41] font-bold px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center">
                    Enquire Now
                  </a>
                </div>
              </div>
            ))}
          </div>
          <p className="text-[#46564d] text-sm mt-6 mb-2 max-w-[860px]">
            Learn more about the <Link href="/academics/details-of-academic-programs/bds/" className="text-[#0b6d41] hover:underline font-medium">BDS programme at JKKN Dental College</Link> or explore all <Link href="/academics/details-of-academic-programs/mds/" className="text-[#0b6d41] hover:underline font-medium">MDS specializations at JKKN Dental College</Link>.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <Link
              href="/admissions/"
              className="inline-block bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center font-bold"
            >
              Start Admission Process
            </Link>
            <Link
              href="/fees-structure/"
              className="inline-block border-[1.5px] border-[#0b6d41] hover:bg-[#0b6d41] hover:text-white active:bg-[#085032] text-[#0b6d41] font-bold px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center"
            >
              View Fees Structure
            </Link>
          </div>
        </div>
      </section>

      {/* ── Placement Highlights ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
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
          <div className="p-5 text-left bg-white rounded-[14px] border border-[#d9e4dc]">
            <p className="text-[#46564d] text-sm leading-relaxed">
              For Salem-origin graduates, JKKN Dental College &amp; Hospital&apos;s placement network extends to dental hospitals in Salem, Erode, Namakkal, Coimbatore, and across Tamil Nadu. Of the 99 BDS graduates of the 2024-25 batch, 75 were placed and 18 went on to higher studies (93.9% in all), with a median salary of Rs 3,60,000; all 7 MDS graduates were placed at a median of Rs 6,00,000. Source:{' '}
              <a href="/pdf/NIRF-2026-Dental.pdf" target="_blank" rel="noopener noreferrer" className="text-[#0b6d41] hover:underline font-medium">JKKN&apos;s NIRF 2026 submission</a>.
            </p>
          </div>
        </div>
      </section>

      {/* ── NEET Admission Section ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-14 lg:items-start lg:mb-8">
<h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            NEET Admission from Salem — BDS 2027-28 Guide
          </h2>
          <div className="lg:[&>*:last-child]:mb-0">
<p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-4">Step-by-step process for Salem learners</p>
          
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Salem learners can secure BDS admission at JKKN Dental College &amp; Hospital through NEET-UG scores via Tamil Nadu DME state quota counselling or management quota. Seats are filled through the Tamil Nadu state counselling (government quota) and the management quota; the current seat split by quota is published on the admissions page.
          </p>
</div>
</div>
          <div className="p-6 mb-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
            <h3 className="font-bold text-[#032816] text-base mb-4">Eligibility for BDS Admission 2027-28</h3>
            <ul className="space-y-2 text-sm text-[#46564d]">
              <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-[#0b6d41] flex-shrink-0 mt-0.5" /> Completed 10+2 with Physics, Chemistry, and Biology as compulsory subjects</li>
              <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-[#0b6d41] flex-shrink-0 mt-0.5" /> Minimum 50% aggregate in PCB for General category (40% for reserved categories)</li>
              <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-[#0b6d41] flex-shrink-0 mt-0.5" /> Qualified NEET-UG with a valid score</li>
              <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-[#0b6d41] flex-shrink-0 mt-0.5" /> Age: Minimum 17 years as of 31 December of the admission year</li>
            </ul>
          </div>
          <div className="mb-6">
            <h3 className="font-bold text-[#032816] text-base mb-4">BDS Admission Steps for Salem Learners</h3>
            <ol className="grid gap-4 lg:grid-cols-5">
              {[
                { step: 1, text: 'Qualify NEET-UG (conducted by NTA)' },
                { step: 2, text: 'Register for Tamil Nadu DME BDS counselling' },
                { step: 3, text: 'Submit preference for JKKN Dental College & Hospital' },
                { step: 4, text: 'Report to JKKN admissions office with original documents' },
                { step: 5, text: 'Apply for hostel accommodation at JKKN if required' },
              ].map((item) => (
                <li key={item.step} className="flex items-start p-4 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc] gap-4 lg:gap-3 lg:flex-col">
                  <span className="w-7 h-7 rounded-full text-sm font-bold flex items-center justify-center flex-shrink-0 bg-[#0b6d41] text-white">{item.step}</span>
                  <p className="text-[#46564d] text-sm leading-relaxed pt-0.5">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="text-[#032816] p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white rounded-[14px] border border-[#d9e4dc]">
            <div>
              <p className="font-bold text-base max-w-[860px]">Planning BDS for 2027-28?</p>
              <p className="text-[#46564d] text-sm mt-1 max-w-[860px]">Contact JKKN Admissions: <strong>+91 9345855001</strong></p>
            </div>
            <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=salem" target="_blank" rel="noopener noreferrer" className="flex-shrink-0 bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center font-bold">
              Enquire for BDS 2027-28 →
            </a>
          </div>
        </div>
      </section>

      {/* ── Key Facts (AI Citation Target) ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Key Facts: JKKN Dental College from Salem
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Quick reference for Salem learners and learning partners</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {keyFacts.map((fact) => (
              <div key={fact.label} className="px-5 py-4 flex items-center justify-between bg-white rounded-[14px] border border-[#d9e4dc]">
                <span className="text-[#46564d] text-sm font-medium">{fact.label}</span>
                <span className="text-[#0b6d41] text-sm font-bold text-right ml-4">{fact.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Common questions from Salem learners about dental college admissions</p>
          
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

      {/* ── How to Reach ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-14 lg:items-start lg:mb-8">
<h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            How Far Is JKKN Dental College from Salem?
          </h2>
          <div className="lg:[&>*:last-child]:mb-0">
<p className="snippet-answer text-[#46564d] text-base mb-4 max-w-[860px]">JKKN Dental College &amp; Hospital is approximately 60 km from Salem via NH-544 (Salem-Coimbatore Highway). Travel time by road is approximately 1 hour by private vehicle or bus.</p>
</div>
</div>
          
          <div className="overflow-hidden text-left bg-white rounded-[14px] border border-[#d9e4dc] lg:grid lg:grid-cols-2 lg:[&>*:first-child]:col-span-2 lg:[&>*:nth-child(even)]:border-r lg:[&>*:last-child]:col-span-2 lg:[&>*:last-child]:!border-r-0">
            <div className="text-[#032816] px-6 py-5 flex items-center gap-3 bg-[#e4f3ea]">
              <MapPin className="w-6 h-6 shrink-0" />
              <div>
                <p className="font-bold text-lg">Salem → JKKN Dental Campus</p>
                <p className="text-[#46564d] text-sm">~60 km • ~1 hour via NH-544</p>
              </div>
            </div>
            {transportRows.map((row, i) => (
              <div key={row.label} className={`flex items-start gap-4 px-6 py-5 ${i < transportRows.length - 1 ? 'border-b border-[#d9e4dc]' : ''}`}>
                <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">{row.icon}</div>
                <div>
                  <p className="text-xs font-semibold tracking-widest text-[#46564d] mb-1">{row.label}</p>
                  <p className="text-[#032816] text-sm leading-relaxed">{row.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Campus & Facilities ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Campus and Facilities at JKKN Dental College
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Everything you need for a world-class education experience</p>
          
          <FacilityPhotoCards items={facilities} className="mb-6" />
          <p className="text-[#46564d] text-sm">
            Salem and outstation learners may apply for <Link href="/facilities/hostel/" className="text-[#0b6d41] hover:underline font-medium">hostel facilities</Link> at the time of admission. Contact +91 9345855001 for details.
          </p>
        </div>
      </section>

      {/* ── Testimonials ── */}
      {/* ── Explore More Cities ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Explore More Cities
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Find the best dental college near your city</p>
          
          <div className="lg:grid lg:grid-cols-4 lg:gap-4 mb-10">
<div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4 lg:contents">
            {cities.slice(0, 3).map((city) => (
              <Link href={city.href} key={city.name} className="rounded-[10px] px-5 py-3.5 flex items-center gap-3 cursor-pointer justify-center bg-white border border-[#d9e4dc] hover:border-[#0b6d41] transition-colors">
                <span className="flex-shrink-0">{city.icon}</span>
                <span className="font-bold text-[#032816] text-base flex-1 text-left">{city.name}</span>
                <span className="text-[#46564d] text-sm">{city.dist}</span>
              </Link>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-0 lg:contents">
            {cities.slice(3).map((city) => (
              <Link href={city.href} key={city.name} className="rounded-[10px] px-5 py-3.5 flex items-center gap-3 cursor-pointer sm:col-span-1 justify-center bg-white border border-[#d9e4dc] hover:border-[#0b6d41] transition-colors">
                <span className="flex-shrink-0">{city.icon}</span>
                <span className="font-bold text-[#032816] text-base flex-1 text-left">{city.name}</span>
                <span className="text-[#46564d] text-sm">{city.dist}</span>
              </Link>
            ))}
          </div>
</div>
          <a href="/academics/" className="inline-block bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center font-bold">
            View All Programmes
          </a>
        </div>
      </section>


      {/* Enquiry form (marketing audit L3, 2026-10-21): the city pages had none. */}
      <EnquirySection clean sourcePage="city-salem" />

      <ScrollToTop />

    </main>
  );
}
