import Link from 'next/link';
import EnquirySection from '@/components/lead/EnquirySection';
import { Hospital, Stethoscope, Microscope, TrendingUp, Users, Bus, Route, Train, Plane, MapPin, GraduationCap, Target, Shield, CheckCircle } from 'lucide-react';
import { ScrollToTop } from '@/components/ScrollToTop';
import CampusPhoto from '@/components/city/CampusPhoto';
import FacilityPhotoCards from '@/components/city/FacilityPhotoCards';
import { faqs } from './faqs';
import { JKKN_BDS_CUTOFF_2026_ANSWER, TN_BDS_CUTOFF_2026_SOURCE } from '@/data/tnBdsCutoff2026';
import { NEET_UG_2026_QUALIFYING, NEET_UG_2026_QUALIFYING_LINE } from '@/data/neetUg2026Qualifying';
import { collegeFacts } from '@/data/collegeFacts';

export default function NamakkalPage() {


  const whyFeatures = [
    { icon: <Hospital className="w-6 h-6 text-[#0b6d41]" />, title: 'Own Hospital', desc: '200+ chair NDC-approved teaching hospital on campus, treating 500+ patients a day' },
    { icon: <Stethoscope className="w-6 h-6 text-[#0b6d41]" />, title: 'Real Patient Exposure', desc: '500+ patients treated daily — learners get hands-on clinical exposure from their very first year of BDS' },
    { icon: <Microscope className="w-6 h-6 text-[#0b6d41]" />, title: 'Advanced Learning Labs', desc: 'Advanced dental learning labs, simulation equipment, and an AI-integrated dental campus' },
    { icon: <TrendingUp className="w-6 h-6 text-[#0b6d41]" />, title: 'MDS Outcomes', desc: '7 of 7 MDS graduates placed in 2024-25, median salary Rs 6.0 lakh (NIRF 2026)' },
    { icon: <Users className="w-6 h-6 text-[#0b6d41]" />, title: 'Established 1987', desc: 'Part of JKKN Institutions (est. 1952), with continuous dental education in Namakkal district since 1987' },
    { icon: <Bus className="w-6 h-6 text-[#0b6d41]" />, title: 'District Location', desc: 'Located IN Namakkal district at Komarapalayam on NH-544. ~65 km from Namakkal town via Tiruchengode. Hostel available.' },
  ];

  const programmes = [
    { title: 'BDS (Bachelor of Dental Surgery)', duration: '5 years (4 years + 1 year internship)', level: 'UG', intake: '100 seats', eligibility: '10+2 with Physics, Chemistry, Biology; NEET-UG qualified; Tamil Nadu DME counselling', href: '/academics/details-of-academic-programs/bds/' },
    { title: 'MDS (Master of Dental Surgery)', duration: '3 years', level: 'PG', intake: '18 seats', eligibility: 'BDS degree; NEET MDS qualified; Tamil Nadu DOGE counselling', href: '/academics/details-of-academic-programs/mds/' },
  ];

  const placementStats = [
    { value: '93.9%', label: 'PLACED OR IN HIGHER STUDIES 2024-25' },
    { value: 'Rs 3.6L', label: 'BDS MEDIAN SALARY' },
    { value: 'Rs 6.0L', label: 'MDS MEDIAN SALARY' },
    { value: '75 of 99', label: 'BDS GRADUATES PLACED 2024-25' },
  ];


  const transportRows = [
    { icon: <Route className="w-6 h-6 text-[#0b6d41]" />, label: 'ROUTE', text: 'NH-544 (Salem-Coimbatore Highway) — JKKN campus is on this highway at Komarapalayam, Namakkal district' },
    { icon: <Bus className="w-6 h-6 text-[#0b6d41]" />, label: 'BY BUS', text: 'Frequent buses from Namakkal city via Tiruchengode to Komarapalayam (~65 km, ~1.5 hours). Direct local buses and auto-rickshaws available at Komarapalayam.' },
    { icon: <Train className="w-6 h-6 text-[#0b6d41]" />, label: 'NEAREST RAILWAY STATION', text: 'Salem Junction (~60 km from campus) | Erode Junction (~18 km from campus)' },
    { icon: <Plane className="w-6 h-6 text-[#0b6d41]" />, label: 'NEAREST AIRPORT', text: 'Coimbatore International Airport (Code: CJB) (~108 km) | Salem Airport (~60 km from campus)' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, label: 'CAMPUS ADDRESS', text: 'JKKN Institutions, Natarajapuram, NH-544, Komarapalayam (TK), Namakkal (DT), Tamil Nadu - 638183' },
  ];

  const facilities = [
    { title: 'Modern Learning Labs', desc: 'State-of-the-art learning labs and smart learning studios' },
    { title: 'Digital Learning Commons', desc: 'Well-stocked learning commons with digital access and journals' },
    { title: 'Hostel', desc: 'Separate hostels for boys and girls with mess facility' },
    { title: 'Transport', desc: 'College buses connecting to Namakkal district areas and surrounding towns' },
    { title: 'Sports', desc: 'Playground, indoor games, gym, and annual sports events' },
    { title: 'WiFi Campus', desc: 'High-speed internet across the entire campus' },
  ];

  const cities = [
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Salem', dist: '~60 km', href: '/salem/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Erode', dist: '~18 km', href: '/erode/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Tiruppur', dist: '~67 km', href: '/tiruppur/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Coimbatore', dist: '~108 km', href: '/coimbatore/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Trichy', dist: '~145 km', href: '/trichy/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Madurai', dist: '~215 km', href: '/madurai/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Chennai', dist: '~380 km', href: '/chennai/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Hosur', dist: '~245 km', href: '/hosur/' },
  ];

  const keyFacts = [
    { label: 'Location', value: 'Komarapalayam, Namakkal District, Tamil Nadu 638183' },
    { label: 'Established', value: '1987 — part of JKKN Institutions (est. 1952)' },
    { label: 'Approval', value: 'National Dental Commission (NDC) approved' },
    { label: 'Accreditation', value: "NAAC 'A' grade, CGPA 3.01, valid up to 26 February 2030" },
    { label: 'Affiliation', value: 'Tamil Nadu Dr. M.G.R. Medical University, Chennai' },
    { label: 'BDS Seats', value: '100 seats per year' },
    { label: 'MDS', value: '18 seats in 5 specializations' },
    { label: 'Hospital', value: '200-chair teaching hospital, 500+ patients/day (confirmed by the college office, 2026)' },
    { label: 'Placements', value: '93.9% placed or in higher studies (2024-25 batch)' },
    { label: 'Campus', value: 'an AI-integrated dental campus' },
  ];

  const admissionSteps = [
    `Qualify NEET-UG — the qualifying mark changes every year (2026: ${NEET_UG_2026_QUALIFYING.generalEws} for General / EWS, ${NEET_UG_2026_QUALIFYING.obcScSt} for OBC / SC / ST, per NTA)`,
    'Register for Tamil Nadu DME counselling (state quota) or All India Quota counselling',
    'Receive allotment to JKKN Dental College & Hospital based on NEET rank',
    'Report to the campus in Komarapalayam, Namakkal district with original documents',
    'Pay fees and complete admission formalities at the college',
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
            <li className="text-[#032816] font-medium">Namakkal Dental College</li>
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
          <span className="text-[#0b6d41]">Namakkal</span> Dental College
        </h1>
        <p className="text-[#46564d] text-sm sm:text-base mb-4 max-w-2xl font-medium">
          JKKN Dental College &amp; Hospital — Namakkal District&apos;s NDC-Approved Dental College
        </p>

        {/* Snippet Answer Block — AEO optimized */}
        <p className="snippet-answer text-[#46564d] max-w-2xl mb-6 leading-relaxed text-sm sm:text-base">
          JKKN Dental College &amp; Hospital, established in 1987 at Komarapalayam, is one of three NDC-approved dental colleges in Namakkal district. It holds NAAC &apos;A&apos; grade (CGPA 3.01, valid to February 2030), offers BDS (100 seats) and MDS (18 seats, five specialities), and reported 93.9% of its 2024-25 BDS batch placed or in higher studies (NIRF 2026).
        </p>

        {/* Voice Answer Block — speakable */}
        <p className="voice-answer text-[#46564d] max-w-2xl mb-6 leading-relaxed text-sm">
          JKKN Dental College &amp; Hospital is in Komarapalayam, Namakkal district, Tamil Nadu. It offers BDS and MDS programmes, approved by the National Dental Commission. Call +91 9345855001.
        </p>

        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-10 w-full max-w-2xl list-none p-0 m-0 lg:!col-start-2 lg:[grid-row:1/span_12] lg:self-center lg:max-w-none lg:grid-cols-2 lg:mb-0 lg:p-6 lg:rounded-[20px] lg:border lg:border-[#d9e4dc] lg:bg-[#f3f9f5]">
          {[
            { value: '93.9%', label: 'PLACED OR IN HIGHER STUDIES 2024-25' },
            { value: 'Rs 3.6L', label: 'BDS MEDIAN SALARY' },
            { value: 'In District', label: 'NAMAKKAL DIST.' },
            { value: '2', label: 'PROGRAMMES' },
          ].map((stat) => (
            <li key={stat.label} className="px-[min(1rem,4.5vw)] py-4 text-[#032816] bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px] lg:bg-white lg:p-6">
              <div className="text-[min(1.5rem,8vw)] font-semibold text-[#0b6d41] leading-[1.1] lg:text-[30px] lg:tracking-[-0.018em] xl:text-[36px]">{stat.value}</div>
              <div className="text-xs font-semibold text-[#46564d] tracking-wide mt-1 lg:mt-2">{stat.label}</div>
            </li>
          ))}
        </ul>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=namakkal" target="_blank" rel="nofollow noopener noreferrer" className="bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center font-bold">
            Enquire for 2027-28
          </a>
          <a href="tel:+919345855001" className="border-[1.5px] border-[#0b6d41] hover:bg-[#0b6d41] hover:text-white active:bg-[#085032] text-[#0b6d41] font-bold px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center">Call Us</a>
        </div>
        <div className="flex sm:flex-row flex-wrap gap-x-6 sm:gap-x-4 mt-4 sm:mt-6 sm:items-center">
          <Link href="/admissions/" className="text-[#46564d] hover:text-[#032816] text-sm underline underline-offset-2 transition-colors inline-flex items-center min-h-[44px] sm:min-h-0">Admission Process</Link>
          <span className="hidden sm:block text-[#46564d]">|</span>
          <Link href="/fees-structure/" className="text-[#46564d] hover:text-[#032816] text-sm underline underline-offset-2 transition-colors inline-flex items-center min-h-[44px] sm:min-h-0">Fee Structure</Link>
        </div>
      </section>

      {/* ── Trust Bar ── */}
      <div className="bg-white border-b border-[#d9e4dc] py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8">
          <div className="flex flex-wrap items-center gap-3 md:shrink-0">
            <span className="flex items-center gap-1.5 bg-[#f3f9f5] border border-[#d9e4dc] text-[#0b6d41] text-sm font-semibold px-3 py-1.5 rounded-full whitespace-nowrap">✓ NAAC Accredited (A)</span>
            <span className="flex items-center gap-1.5 bg-[#f3f9f5] border border-[#d9e4dc] text-[#0b6d41] text-sm font-semibold px-3 py-1.5 rounded-full whitespace-nowrap">✓ NDC Approved</span>
            <span className="flex items-center gap-1.5 bg-[#f3f9f5] border border-[#d9e4dc] text-[#0b6d41] text-sm font-semibold px-3 py-1.5 rounded-full">✓ In Namakkal Dist.</span>
          </div>
          <span className="hidden md:block text-[#46564d]">|</span>
          <p className="text-[#46564d] text-sm">Affiliated to The Tamil Nadu Dr. M.G.R. Medical University, Chennai</p>
        </div>
      </div>

      {/* ── Is There a Dental College in Namakkal — AEO Snippet Section ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-14 lg:items-start lg:mb-8">
<h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Is There a Dental College in Namakkal?
          </h2>
          <div className="lg:[&>*:last-child]:mb-0">
<p className="snippet-answer text-[#46564d] text-base leading-relaxed mb-4 max-w-[860px]">
            Yes. Namakkal district has three NDC-approved dental colleges; JKKN Dental College &amp; Hospital is the one at Komarapalayam on NH-544 (Salem–Coimbatore Highway). It is NDC approved, NAAC accredited (A), and affiliated to Tamil Nadu Dr. M.G.R. Medical University, Chennai. Established in 1987 as part of JKKN Institutions, it offers BDS (100 seats) and MDS (5 specializations). The 200-chair teaching hospital treats 500+ patients daily.
          </p>
</div>
</div>
          <div className="flex flex-col sm:flex-row gap-3 mt-2">
            <Link href="/about/" className="text-[#0b6d41] hover:underline text-sm font-medium inline-flex items-center min-h-[44px] sm:min-h-0">
              Learn about JKKN&apos;s history →
            </Link>
            <span className="hidden sm:block text-[#46564d]">|</span>
            <Link href="/about/approvals-and-affiliation/dci-bds/" className="text-[#0b6d41] hover:underline text-sm font-medium inline-flex items-center min-h-[44px] sm:min-h-0">
              View NDC approval documents →
            </Link>
          </div>
        </div>
      </section>

      {/* ── District Location Card ── */}
      <section className="px-4 sm:px-6 bg-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col overflow-hidden sm:flex-row sm:items-center bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
            <CampusPhoto />
            <div className="flex w-full flex-col items-start justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="flex items-start gap-5">
              <div className="shrink-0 text-[#0b6d41] font-bold leading-none text-[28px] lg:text-[42px] leading-[1.1]">
                <MapPin className="w-12 h-12 text-[#0b6d41]" />
              </div>
              <div>
                <p className="font-bold text-[#032816] text-base sm:text-lg">JKKN Dental is IN Namakkal District</p>
                <p className="text-[#46564d] text-sm mt-1 font-medium">Komarapalayam, Namakkal District, Tamil Nadu 638183</p>
                <p className="text-[#46564d] text-sm mt-1">~65 km from Namakkal town • ~1.5 hours via Tiruchengode</p>
              </div>
            </div>
            <a
              href="https://maps.app.goo.gl/mXx6rFRqpS9U76BK6"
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

      {/* ── Key Facts — AI Citation Target ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Key Facts — JKKN Dental College, Namakkal District
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Quick reference for learners and learning partners</p>
          

          {/* Speakable summary block */}
          <div className="speakable-summary p-6 mb-8 text-sm text-[#46564d] leading-relaxed bg-white rounded-[14px] border border-[#d9e4dc]">
            <p className="font-semibold text-[#0b6d41] mb-2 text-base">About JKKN Dental College &amp; Hospital</p>
            <p>
              JKKN Dental College &amp; Hospital (full legal name: J.K.K. Nattraja Dental College and Hospital) is a private dental college and teaching hospital established in 1987, located at Natarajapuram, NH-544, Komarapalayam, Namakkal District, Tamil Nadu 638183. The institution is approved by the National Dental Commission (NDC) and affiliated to Tamil Nadu Dr. M.G.R. Medical University, Chennai. The teaching hospital operates 200+ dental chairs and 100+ inpatient beds, treating 500+ outpatients daily. Undergraduate admission (BDS, 100 seats) follows NEET-UG counselling. Postgraduate admission (MDS, 5 specializations) follows NEET-MDS counselling. An AI-integrated dental campus.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {keyFacts.map((fact) => (
              <div key={fact.label} className="p-4 flex items-start gap-3 bg-white rounded-[14px] border border-[#d9e4dc]">
                <CheckCircle className="w-5 h-5 text-[#0b6d41] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold tracking-widest text-[#46564d] uppercase">{fact.label}</span>
                  <p className="text-[#032816] text-sm font-medium mt-0.5">{fact.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── JKKN Dental: The Dental Institution of Namakkal District ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-14 lg:items-start lg:mb-8">
<h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            JKKN Dental College: NDC-Approved Dental College in Namakkal District
          </h2>
          <div className="lg:[&>*:last-child]:mb-0">
<p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-4">
            JKKN Dental College &amp; Hospital is located IN Namakkal district at Komarapalayam on NH-544 — it is not a college near Namakkal district, it is inside it. Established in 1987 as part of JKKN Institutions (a trust legacy since 1952), it has served Namakkal district for nearly four decades.
          </p>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Namakkal district currently has three NDC-approved dental colleges — JKKN at Komarapalayam, and KSR Institute of Dental Science and Research and Vivekanandha Dental College for Women, both at Tiruchengode. JKKN Dental College &amp; Hospital was established in 1987 and runs a 200+ chair teaching hospital on an AI-integrated campus. The hospital treats 500+ outpatients daily — learners gain real clinical experience from their very first year of the BDS programme.
          </p>
</div>
</div>
          <div className="mb-8">
          <div className="overflow-x-auto rounded-[14px] border border-[#d9e4dc] bg-white">
            <table className="phone-cards w-full border-collapse text-xs sm:text-sm text-left">
              <thead>
                <tr className="bg-[#e4f3ea] text-[#032816]">
                  <th className="px-2.5 sm:px-4 py-3 font-semibold">College</th>
                  <th className="px-2.5 sm:px-4 py-3 font-semibold">Where in Namakkal district</th>
                  <th className="px-2.5 sm:px-4 py-3 font-semibold">Established</th>
                  <th className="px-2.5 sm:px-4 py-3 font-semibold">Courses</th>
                  <th className="px-2.5 sm:px-4 py-3 font-semibold">Admits</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#d9e4dc]">
                  <td className="px-2.5 sm:px-4 py-3 font-semibold text-[#032816]">JKKN Dental College &amp; Hospital</td>
                  <td data-label="Where in Namakkal district" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Komarapalayam, NH-544 (~18 km from Erode, ~60 km from Salem)</td>
                  <td data-label="Established" className="px-2.5 sm:px-4 py-3 text-[#46564d]">1987</td>
                  <td data-label="Courses" className="px-2.5 sm:px-4 py-3 text-[#46564d]">BDS (100 seats) + MDS (18 seats, 5 specialisations)</td>
                  <td data-label="Admits" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Men and women</td>
                </tr>
                <tr className="border-b border-[#d9e4dc] bg-[#f3f9f5]">
                  <td className="px-2.5 sm:px-4 py-3 font-semibold text-[#032816]">KSR Institute of Dental Science and Research</td>
                  <td data-label="Where in Namakkal district" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Tiruchengode</td>
                  <td data-label="Established" className="px-2.5 sm:px-4 py-3 text-[#46564d]">—</td>
                  <td data-label="Courses" className="px-2.5 sm:px-4 py-3 text-[#46564d]">BDS + MDS</td>
                  <td data-label="Admits" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Men and women</td>
                </tr>
                <tr>
                  <td className="px-2.5 sm:px-4 py-3 font-semibold text-[#032816]">Vivekanandha Dental College for Women</td>
                  <td data-label="Where in Namakkal district" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Elayampalayam, Tiruchengode</td>
                  <td data-label="Established" className="px-2.5 sm:px-4 py-3 text-[#46564d]">2007</td>
                  <td data-label="Courses" className="px-2.5 sm:px-4 py-3 text-[#46564d]">BDS + MDS</td>
                  <td data-label="Admits" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Women only</td>
                </tr>
              </tbody>
            </table>
          </div>
            <p className="text-[#46564d] text-xs mt-2">All three are affiliated to The Tamil Nadu Dr. M.G.R. Medical University and admit through NEET counselling. Details for the other two colleges are from their own official websites (checked September 2026); JKKN figures are from this college's published records.</p>
          </div>
          <p className="text-[#46564d] max-w-3xl mb-8 leading-relaxed text-sm">
            <strong className="text-[#032816]">Note:</strong> JKKN Dental College &amp; Hospital is NDC approved (National Dental Commission), NAAC accredited with an A grade (National Assessment and Accreditation Council), and affiliated to Tamil Nadu Dr. M.G.R. Medical University, Chennai. All programmes are regulated by Tamil Nadu DME (Directorate of Medical Education). Clinical training is conducted at the on-campus 200-chair dental hospital under qualified senior learners; their papers are listed on the <Link href="/research/publication/" className="text-[#0b6d41] hover:underline font-medium">Research Publications</Link> page.
          </p>
          
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 list-none">
            {whyFeatures.map((item) => (
              <li key={item.title} className="p-6 transition-shadow bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc] hover:border-[#0b6d41]">
                <div className="flex mb-4">{item.icon}</div>
                <h3 className="text-base font-bold text-[#032816] mb-2">{item.title}</h3>
                <p className="text-[#46564d] text-sm leading-relaxed">{item.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── BDS and MDS Programmes at JKKN Dental College Namakkal ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            BDS and MDS Programmes at JKKN Dental College Namakkal
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Choose the right programme for your dental career</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {programmes.map((prog) => (
              <div key={prog.title} className="p-6 sm:p-8 text-left bg-white rounded-[14px] border border-[#d9e4dc] flex flex-col [&>*:last-child]:mt-auto">
                <div className="mb-4"><GraduationCap className="w-8 h-8 text-[#0b6d41]" /></div>
                <h3 className="text-lg font-bold text-[#032816] mb-5">{prog.title}</h3>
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
                  {prog.title.startsWith('BDS') ? 'View BDS Details →' : 'View MDS Specializations →'}
                </Link>
                <Link href="/admissions/" className="block border-[1.5px] border-[#0b6d41] hover:bg-[#0b6d41] hover:text-white active:bg-[#085032] text-[#0b6d41] font-bold px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center">
                  Enquire About This Course
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Fees 2026-27 and Admission 2027-28 ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] mb-4 text-pretty lg:max-w-[1000px]">
            Fees 2026-27 and Admission 2027-28 at JKKN Dental College Namakkal
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">BDS and MDS admission process, fee structure, and NEET requirements. {collegeFacts.nextYearFeeNote}</p>
          

          {/* Fee Table */}
          <div className="mb-10">
            <h3 className="text-lg font-bold text-[#032816] mb-4">Fee Structure at JKKN Dental College, Namakkal District</h3>
            <div className="overflow-x-auto rounded-2xl border border-[#d9e4dc]">
              <table className="phone-cards w-full text-sm">
                <thead>
                  <tr className="bg-[#e4f3ea] text-[#032816]">
                    <th className="px-2.5 sm:px-5 py-4 text-left font-semibold">Programme</th>
                    <th className="px-2.5 sm:px-5 py-4 text-left font-semibold">Duration</th>
                    <th className="px-2.5 sm:px-5 py-4 text-left font-semibold">Seats</th>
                    <th className="px-2.5 sm:px-5 py-4 text-left font-semibold">Fee Details</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#d9e4dc] bg-white">
                    <td className="px-2.5 sm:px-5 py-4 font-semibold text-[#032816]">BDS</td>
                    <td data-label="Duration" className="px-2.5 sm:px-5 py-4 text-[#46564d]">5 years (4 + 1 internship)</td>
                    <td data-label="Seats" className="px-2.5 sm:px-5 py-4 text-[#46564d]">100</td>
                    <td data-label="Fee Details" className="phone-wide px-2.5 sm:px-5 py-4 text-[#46564d]">Management quota: Rs 4,50,000 a year (day scholar) or Rs 5,50,000 (with hostel), instruments included. Government quota: As Per Government Norm. <Link href="/fees-structure/" className="text-[#0b6d41] hover:underline font-medium">View official fee structure →</Link></td>
                  </tr>
                  <tr className="bg-[#f3f9f5]">
                    <td className="px-2.5 sm:px-5 py-4 font-semibold text-[#032816]">MDS</td>
                    <td data-label="Duration" className="px-2.5 sm:px-5 py-4 text-[#46564d]">3 years</td>
                    <td data-label="Seats" className="px-2.5 sm:px-5 py-4 text-[#46564d]">18</td>
                    <td data-label="Fee Details" className="phone-wide px-2.5 sm:px-5 py-4 text-[#46564d]">Management quota: Rs 8,50,000 a year. Government quota: As Per Government Norm. <Link href="/fees-structure/" className="text-[#0b6d41] hover:underline font-medium">View official fee structure →</Link></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[#46564d] text-xs mt-3 leading-relaxed max-w-[860px]">
              Fee figures vary by quota (Government/Management). For official and current fee structure, visit <Link href="/fees-structure/" className="text-[#0b6d41] hover:underline">dental.jkkn.ac.in/fees-structure/</Link>. Fees are regulated by Tamil Nadu DME and subject to change per government guidelines.
            </p>
          </div>

          {/* BDS Admission Process */}
          <div className="mb-10">
            <h3 className="text-lg font-bold text-[#032816] mb-4">BDS Admission Process at JKKN Dental College, Namakkal</h3>
            <ol className="grid gap-4 lg:grid-cols-5">
              {admissionSteps.map((step, i) => (
                <li key={i} className="flex items-start bg-[#f3f9f5] px-5 py-4 gap-4 lg:gap-3 rounded-[14px] border border-[#d9e4dc] lg:flex-col">
                  <span className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 bg-[#0b6d41] text-white">{i + 1}</span>
                  <p className="text-[#46564d] text-sm leading-relaxed pt-1">{step}</p>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-col sm:flex-row gap-4">
              <a
                href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=namakkal"
                target="_blank" rel="noopener noreferrer"
                className="bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center font-bold"
              >
                Enquire for Admission 2027-28
              </a>
              <a href="tel:+919345855001" className="border-[1.5px] border-[#0b6d41] hover:bg-[#0b6d41] hover:text-white active:bg-[#085032] text-[#0b6d41] font-bold px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center">
                Call Admission Helpline
              </a>
            </div>
          </div>

          {/* NEET Cutoff Reference */}
          <div className="p-6 bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc]">
            {/* 2026-12-02 (GL6-403): this block showed the 2025 qualifying marks (144 / 113) labelled "NEET 2026",
                said NEET 2026 "is scheduled for 3 May 2026" (that exam was replaced by the 21 June re-examination)
                and promised a cut-off "after counselling" that the site already publishes. */}
            <h3 className="text-base font-bold text-[#032816] mb-2">NEET (UG) 2026 — Qualifying Marks and JKKN&apos;s 2026 Cut-off</h3>
            <p className="text-[#46564d] text-sm leading-relaxed mb-3">
              {NEET_UG_2026_QUALIFYING_LINE}
            </p>
            <p className="text-[#46564d] text-sm leading-relaxed mb-3">
              {JKKN_BDS_CUTOFF_2026_ANSWER}
            </p>
            <p className="text-[#46564d] text-xs mb-3 flex flex-wrap gap-x-4">
              <a href={NEET_UG_2026_QUALIFYING.source.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-[#0b6d41] underline hover:no-underline">NTA — NEET (UG) 2026 key data (PDF)</a>
              <a href={TN_BDS_CUTOFF_2026_SOURCE.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-[#0b6d41] underline hover:no-underline">Selection Committee — Round 1 allotment, 27.08.2026 (PDF)</a>
            </p>
            <p className="text-[#46564d] text-xs">For personalised guidance on eligibility and cut-off ranks, call <a href="tel:+919345855001" className="text-[#0b6d41] hover:underline">+91 9345855001</a>.</p>
          </div>
        </div>
      </section>

      {/* ── Placements from JKKN Dental College, Namakkal ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Placements from JKKN Dental College, Namakkal — 93.9% Placed or in Higher Studies (2024-25 batch)
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Our placement cell connects graduates with India&apos;s top dental employers</p>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {placementStats.map((stat) => (
              <div key={stat.label} className="p-5 bg-white rounded-[14px] border border-[#d9e4dc]">
                <div className="font-bold text-[#0b6d41] text-2xl sm:text-3xl">{stat.value}</div>
                <div className="text-xs font-semibold text-[#46564d] mt-1 tracking-wide text-balance">{stat.label}</div>
              </div>
            ))}
          </div>
          <p className="text-[#46564d] text-sm max-w-2xl mb-6 leading-relaxed">
            Of the 99 BDS graduates of the 2024-25 batch, 75 were placed and 18 went on to higher studies (93.9% in all), with a median salary of Rs 3,60,000.
          </p>
          <a href="/pdf/NIRF-2026-Dental.pdf" target="_blank" rel="noopener noreferrer" className="text-[#0b6d41] hover:underline text-sm font-medium inline-flex items-center min-h-[44px] sm:min-h-0">
            Source: JKKN&apos;s NIRF 2026 submission (PDF) →
          </a>
        </div>
      </section>

      {/* ── How to Reach JKKN Dental College from Namakkal City ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-14 lg:items-start lg:mb-8">
<h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            How to Reach JKKN Dental College, Komarapalayam from Namakkal City
          </h2>
          <div className="lg:[&>*:last-child]:mb-0">
<p className="snippet-answer text-[#46564d] text-base mb-4 max-w-2xl leading-relaxed">
            JKKN Dental College &amp; Hospital is located in Komarapalayam, Namakkal district, Tamil Nadu 638183. From Namakkal town, the campus is approximately 65 km via Tiruchengode on NH-544, about 1.5 hours by road. Regular bus services operate between Namakkal and Komarapalayam throughout the day.
          </p>
</div>
</div>
          
          <div className="overflow-hidden text-left bg-[#f3f9f5] rounded-[14px] border border-[#d9e4dc] lg:grid lg:grid-cols-2 lg:[&>*:first-child]:col-span-2 lg:[&>*:nth-child(even)]:border-r lg:[&>*:last-child]:col-span-2 lg:[&>*:last-child]:!border-r-0">
            <div className="text-[#032816] px-6 py-5 flex items-center gap-3 bg-[#e4f3ea]">
              <MapPin className="w-6 h-6 shrink-0" />
              <div>
                <p className="font-bold text-lg">JKKN Dental Campus — Namakkal District</p>
                <p className="text-[#46564d] text-sm">Komarapalayam, NH-544 • ~65 km from Namakkal town • ~1.5 hours</p>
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
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Campus &amp; Facilities
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Everything you need for a world-class dental education experience</p>
          
          <FacilityPhotoCards items={facilities} />
        </div>
      </section>

      {/* ── Student Reviews ── */}
      {/* ── FAQ ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Common questions about dental college admission in Namakkal district</p>
          
          <div className="text-left grid gap-3 lg:grid-cols-2 lg:items-start lg:gap-x-6 lg:[&>*:last-child:nth-child(odd)]:col-span-2">
            {faqs.map((faq, i) => (
              <details key={i} className="overflow-hidden group open:border-[#d9e4dc] bg-white rounded-[14px] border border-[#d9e4dc]">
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
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">JKKN Dental College serves learners from across the region — distances from campus</p>
          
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
      <EnquirySection clean sourcePage="city-namakkal" />

      <ScrollToTop />

      </main>
    </>
  );
}
