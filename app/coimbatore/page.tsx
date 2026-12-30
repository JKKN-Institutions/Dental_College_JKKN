import Link from 'next/link';
import EnquirySection from '@/components/lead/EnquirySection';
import { Hospital, Stethoscope, Microscope, TrendingUp, Users, Bus, Route, Train, Plane, Home, MapPin, GraduationCap, Target, Shield } from 'lucide-react';
import { ScrollToTop } from '@/components/ScrollToTop';
import CampusPhoto from '@/components/city/CampusPhoto';
import FacilityPhotoCards from '@/components/city/FacilityPhotoCards';
import { faqs } from './faqs';

export default function CoimbatorePage() {


  const whyFeatures = [
    { icon: <Hospital className="w-6 h-6 text-[#0b6d41]" />, title: 'Own Hospital', desc: 'NDC-approved dental college with attached hospital for hands-on clinical training — 200+ chairs, 100+ beds, 500+ daily patients' },
    { icon: <Stethoscope className="w-6 h-6 text-[#0b6d41]" />, title: 'Real Patient Exposure', desc: 'Own dental hospital on campus — learners get real patient exposure in the college hospital' },
    { icon: <Microscope className="w-6 h-6 text-[#0b6d41]" />, title: 'Advanced Learning Labs', desc: 'Advanced dental learning labs, simulation equipment, and digital dentistry training — an AI-integrated dental campus' },
    { icon: <TrendingUp className="w-6 h-6 text-[#0b6d41]" />, title: '93.9% Placed or in Higher Studies (2024-25)', desc: 'JKKN Dental records 93.9% placed or in higher studies (2024-25 batch) for BDS graduates. BDS median salary: Rs 3,60,000 (NIRF 2026 filing).' },
    { icon: <Users className="w-6 h-6 text-[#0b6d41]" />, title: 'Community Service', desc: 'Hospital serves the community — builds patient trust, clinical breadth, and real-world dentistry experience' },
    { icon: <Bus className="w-6 h-6 text-[#0b6d41]" />, title: 'Accessible from Coimbatore via NH-544', desc: '108 km from Coimbatore on NH-544. Approximately 1.5 hours by road. On-campus hostel eliminates daily commuting stress.' },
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
    { icon: <Route className="w-6 h-6 text-[#0b6d41]" />, label: 'ROUTE', text: 'NH-544 (Coimbatore-Salem Highway) — direct route, 108 km' },
    { icon: <Bus className="w-6 h-6 text-[#0b6d41]" />, label: 'BY BUS', text: 'Frequent inter-city buses from Gandhipuram and Ukkadam bus stands to Komarapalayam/Namakkal route' },
    { icon: <Train className="w-6 h-6 text-[#0b6d41]" />, label: 'NEAREST RAILWAY STATION', text: 'Coimbatore Junction (~108 km from campus). Trains to Erode Junction, then bus/transport to Komarapalayam.' },
    { icon: <Plane className="w-6 h-6 text-[#0b6d41]" />, label: 'NEAREST AIRPORT', text: 'Coimbatore International Airport (Code: CJB) (~108 km from campus)' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, label: 'CAMPUS ADDRESS', text: 'JKKN Institutions, Natarajapuram, NH-544, Komarapalayam (TK), Namakkal (DT), Tamil Nadu - 638183' },
  ];

  const facilities = [
    { title: 'Modern Learning Labs', desc: 'State-of-the-art learning labs and smart learning studios' },
    { title: 'Digital Learning Commons', desc: 'Well-stocked learning commons with digital access and journals' },
    { title: 'Hostel', desc: 'Separate hostels for boys and girls with mess facility' },
    { title: 'Transport', desc: 'College buses connecting to Coimbatore and surrounding areas' },
    { title: 'Sports', desc: 'Playground, indoor games, gym, and annual sports events' },
    { title: 'WiFi Campus', desc: 'High-speed internet across the entire campus' },
  ];

  const cities = [
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Namakkal', dist: '~65 km', href: '/namakkal/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Salem', dist: '~60 km', href: '/salem/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Erode', dist: '~18 km', href: '/erode/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Tiruppur', dist: '~67 km', href: '/tiruppur/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Trichy', dist: '~145 km', href: '/trichy/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Madurai', dist: '~215 km', href: '/madurai/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Chennai', dist: '~380 km', href: '/chennai/' },
    { icon: <MapPin className="w-6 h-6 text-[#0b6d41]" />, name: 'Hosur', dist: '~245 km', href: '/hosur/' },
  ];

  const keyFacts = [
    { label: 'Established', value: '1987' },
    { label: 'Approval', value: 'NDC Approved' },
    { label: 'Accreditation', value: 'NAAC Accredited (A)' },
    { label: 'BDS Seats', value: '100' },
    { label: 'MDS Specializations', value: '5' },
    { label: 'Dental Chairs', value: '200+' },
    { label: 'Daily Patients', value: '500+' },
    { label: 'Placed or in higher studies 2024-25', value: '93.9%' },
    { label: 'BDS median salary (NIRF 2026)', value: 'Rs 3,60,000' },
    { label: 'Distance from Coimbatore', value: '~108 km via NH-544' },
  ];

  return (
    <main className="overflow-x-hidden w-full">

      {/* ── Voice Answer (sr-only — speakable/voice search target) ── */}
      <div className="voice-answer sr-only">
        <p>JKKN Dental College &amp; Hospital is 108 km from Coimbatore on NH-544, offering 93.9% placed or in higher studies (2024-25 batch), 200 dental chairs, and BDS admission through Tamil Nadu state counseling.</p>
      </div>

      {/* ── Breadcrumb ── */}
      <nav aria-label="Breadcrumb" className="px-4 sm:px-6 bg-white border-b border-[#d9e4dc]">
        <div className="max-w-7xl mx-auto py-3">
          <ol className="flex items-center gap-2 text-sm text-[#46564d]">
            <li><Link href="/" className="hover:text-[#0b6d41] transition-colors">Home</Link></li>
            <li className="text-[#46564d]">/</li>
            <li className="text-[#032816] font-medium">Best Dental College Near Coimbatore</li>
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
          Best Dental College Near <span className="text-[#0b6d41]">Coimbatore</span>
        </h1>
        <p className="text-[#46564d] max-w-2xl mb-6 leading-relaxed text-sm sm:text-base">
          Top Dental Colleges Near Coimbatore — Compare BDS &amp; MDS Options
        </p>
        <p className="text-[#46564d] max-w-2xl mb-10 leading-relaxed text-sm sm:text-base">
          Better value, better campus, better you — just 1.5 hours from Coimbatore.
          JKKN Dental College &amp; Hospital offers top-tier dental programmes with
          93.9% placed or in higher studies (2024-25 batch) — world-class education with extensive clinical exposure.
        </p>
        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-10 w-full max-w-2xl list-none p-0 m-0 lg:!col-start-2 lg:[grid-row:1/span_12] lg:self-center lg:max-w-none lg:grid-cols-2 lg:mb-0 lg:p-6 lg:rounded-[20px] lg:border lg:border-[#d9e4dc] lg:bg-[#f3f9f5]">
          {[
            { value: '93.9%', label: 'PLACED OR IN HIGHER STUDIES 2024-25' },
            { value: 'Rs 3.6L', label: 'BDS MEDIAN SALARY' },
            { value: '108km', label: 'FROM COIMBATORE' },
            { value: '2', label: 'PROGRAMMES' },
          ].map((stat) => (
            <li key={stat.label} className="px-[min(1rem,4.5vw)] py-4 text-[#032816] bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px] lg:bg-white lg:p-6">
              <div className="text-[min(1.5rem,8vw)] font-semibold text-[#0b6d41] leading-[1.1] lg:text-[30px] lg:tracking-[-0.018em] xl:text-[36px]">{stat.value}</div>
              <div className="text-xs font-semibold text-[#46564d] tracking-wide mt-1 lg:mt-2">{stat.label}</div>
            </li>
          ))}
        </ul>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=coimbatore" target="_blank" rel="nofollow noopener noreferrer" className="bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center font-bold">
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

      {/* ── Distance Card ── */}
      <section className="px-4 sm:px-6 bg-[#f3f9f5] py-8 lg:py-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col overflow-hidden sm:flex-row sm:items-center bg-white rounded-[14px] border border-[#d9e4dc]">
            <CampusPhoto />
            <div className="flex w-full flex-col items-start justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="flex items-start gap-5">
              <div className="shrink-0 text-[#0b6d41] font-bold leading-none text-[28px] lg:text-[42px] leading-[1.1]">
                108<span className="text-xl sm:text-2xl font-bold">km</span>
              </div>
              <div>
                <p className="font-bold text-[#032816] text-base sm:text-lg">From Coimbatore to JKKN Dental</p>
                <p className="text-[#46564d] text-sm mt-1">~1.5 hours via NH-544 (Coimbatore-Salem Highway) — direct route</p>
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

      {/* ── What Are the Best Dental Colleges Near Coimbatore? (Snippet Section) ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-14 lg:items-start lg:mb-8">
<h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Best Dental College Near Coimbatore: How JKKN Compares
          </h2>
          <div className="lg:[&>*:last-child]:mb-0">
<p className="snippet-answer text-[#46564d] leading-relaxed mb-8 max-w-3xl text-sm sm:text-base">
            JKKN Dental College &amp; Hospital, located 108 km from Coimbatore on NH-544, records a 93.9% placed-or-higher-studies rate (2024-25 batch) and a median BDS salary of Rs 3,60,000 (NIRF 2026 filing). The college holds NAAC accreditation, NDC approval, and offers 100 BDS seats and 5 MDS specializations through TN Dr. MGR Medical University.
          </p>
</div>
</div>
          {/* Comparison Table */}
          <div className="overflow-x-auto rounded-2xl border border-[#d9e4dc] mb-8">
            <table className="phone-cards w-full text-sm">
              <thead>
                <tr className="bg-[#e4f3ea] text-[#032816]">
                  <th className="px-2.5 sm:px-4 py-3 text-left font-semibold">College</th>
                  <th className="px-2.5 sm:px-4 py-3 text-left font-semibold">Distance from Coimbatore</th>
                  <th className="px-2.5 sm:px-4 py-3 text-left font-semibold">NAAC Grade</th>
                  <th className="px-2.5 sm:px-4 py-3 text-left font-semibold">BDS Seats</th>
                  <th className="px-2.5 sm:px-4 py-3 text-left font-semibold">Published Median Salary</th>
                  <th className="px-2.5 sm:px-4 py-3 text-left font-semibold">Best For</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-[#f3f9f5] border-b border-[#d9e4dc]">
                  <td className="px-2.5 sm:px-4 py-3 font-semibold text-[#0b6d41]">JKKN Dental College &amp; Hospital</td>
                  <td data-label="Distance from Coimbatore" className="px-2.5 sm:px-4 py-3">108 km via NH-544</td>
                  <td data-label="NAAC Grade" className="px-2.5 sm:px-4 py-3">A</td>
                  <td data-label="BDS Seats" className="px-2.5 sm:px-4 py-3">100</td>
                  <td data-label="Published Median Salary" className="px-2.5 sm:px-4 py-3 font-semibold">Rs 3,60,000 (NIRF 2026)</td>
                  <td data-label="Best For" className="px-2.5 sm:px-4 py-3">Clinical exposure, placement outcomes</td>
                </tr>
                <tr className="bg-white border-b border-[#d9e4dc]">
                  <td className="px-2.5 sm:px-4 py-3 font-medium text-[#032816]">Sri Ramakrishna Dental College &amp; Hospital</td>
                  <td data-label="Distance from Coimbatore" className="px-2.5 sm:px-4 py-3">0 km (in city)</td>
                  <td data-label="NAAC Grade" className="px-2.5 sm:px-4 py-3">A++</td>
                  <td data-label="BDS Seats" className="px-2.5 sm:px-4 py-3">100</td>
                  <td data-label="Published Median Salary" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Not published</td>
                  <td data-label="Best For" className="px-2.5 sm:px-4 py-3">NIRF ranking, in-city location</td>
                </tr>
                <tr className="bg-white">
                  <td className="px-2.5 sm:px-4 py-3 font-medium text-[#032816]">RVS Dental College &amp; Hospital</td>
                  <td data-label="Distance from Coimbatore" className="px-2.5 sm:px-4 py-3">~15 km (Kannampalayam)</td>
                  <td data-label="NAAC Grade" className="px-2.5 sm:px-4 py-3">B++</td>
                  <td data-label="BDS Seats" className="px-2.5 sm:px-4 py-3">100</td>
                  <td data-label="Published Median Salary" className="px-2.5 sm:px-4 py-3 text-[#46564d]">Not published</td>
                  <td data-label="Best For" className="px-2.5 sm:px-4 py-3">Local access</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[#46564d] leading-relaxed max-w-3xl text-sm sm:text-base">
            The table above compares the three main dental colleges accessible from Coimbatore as of 2026. The salary column carries only figures each college publishes with a traceable source; the JKKN figure comes from its NIRF 2026 filing to the Ministry of Education. For learners whose primary goal is a strong dental career with measurable post-graduation outcomes, the 1.5-hour drive on NH-544 is a worthwhile investment.
          </p>
        </div>
      </section>

      {/* ── Why Choose JKKN ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-14 lg:items-start lg:mb-8">
<h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Why Learners from Coimbatore Choose JKKN Dental College
          </h2>
          <div className="lg:[&>*:last-child]:mb-0">
<p className="snippet-answer text-[#46564d] max-w-3xl mb-4 leading-relaxed text-sm sm:text-base">
            Learners from Coimbatore choose JKKN Dental College &amp; Hospital for one measurable reason: outcomes. With a 93.9% placed-or-higher-studies rate (2024-25 batch), a median BDS salary of Rs 3,60,000 filed with the Ministry of Education, and 500+ daily patients providing real clinical exposure, JKKN delivers verified results on every metric that matters for a dental career in 2026.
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
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Programmes Offered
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
                <div className="flex flex-col gap-2">
                  <Link href={prog.href} className="block border-[1.5px] border-[#0b6d41] hover:bg-[#0b6d41] hover:text-white active:bg-[#085032] text-[#0b6d41] font-bold px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center">
                    View Programme Details
                  </Link>
                  <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=coimbatore" target="_blank" rel="noopener noreferrer" className="block border-[1.5px] border-[#0b6d41] hover:bg-[#0b6d41] hover:text-white active:bg-[#085032] text-[#0b6d41] font-bold px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center">
                    Apply for Admission
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/fees-structure/" className="text-sm text-[#0b6d41] hover:underline font-medium inline-flex items-center min-h-[44px] sm:min-h-0">
              View Full Fees Structure →
            </Link>
          </div>
        </div>
      </section>

      {/* ── BDS Admission Guide for Coimbatore Students ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-14 lg:items-start lg:mb-8">
<h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] mb-4 text-balance lg:[text-wrap:wrap]">
            BDS Admission Near Coimbatore 2027-28 — How to Apply
          </h2>
          <div className="lg:[&>*:last-child]:mb-0">
<p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-4">Step-by-step process for Coimbatore learners applying to JKKN Dental</p>
          
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Learners from Coimbatore can apply for BDS or MDS admission at JKKN Dental College &amp; Hospital through the following process for the 2027–28 academic year:
          </p>
</div>
</div>
          <ol className="grid gap-4 lg:grid-cols-5 mb-6">
            {[
              'Qualify NEET UG 2027 — NTA has not announced the dates yet; the qualifying percentile is given in its official notice.',
              'Register for Tamil Nadu MBBS/BDS state counseling at tnmedicalselection.net after NEET results are declared.',
              'Management-quota seats, including minority and NRI seats, are also filled through the Selection Committee counselling - register for the quota you want. For guidance, enquire at www.jkkn.ai/apply/jkkn-admission-2026.',
              'Submit documents: NEET scorecard, Class 10 and 12 mark sheets, transfer certificate, and category certificate (if applicable).',
              'Attend counseling, receive allotment, and complete fee payment to confirm the seat.',
            ].map((step, i) => (
              <li key={i} className="flex items-start p-4 bg-white rounded-[14px] border border-[#d9e4dc] gap-4 lg:gap-3 lg:flex-col">
                <span className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm bg-[#0b6d41] text-white">{i + 1}</span>
                <p className="min-w-0 text-[#46564d] text-sm leading-relaxed [overflow-wrap:anywhere]">{step}</p>
              </li>
            ))}
          </ol>
          <div className="text-[#032816] p-5 bg-white rounded-[14px] border border-[#d9e4dc]">
            <p className="font-semibold mb-2 max-w-[860px]">For immediate admission queries:</p>
            <p className="text-[#032816] text-sm max-w-[860px]">Call <a href="tel:+919345855001" className="underline font-bold">+91 9345855001</a> or email <a href="mailto:dental@jkkn.ac.in" className="underline">dental@jkkn.ac.in</a></p>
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
          <p className="text-[#46564d] text-sm leading-relaxed max-w-2xl mb-8">
            The JKKN <a href="/pdf/NIRF-2026-Dental.pdf" target="_blank" rel="noopener noreferrer" className="text-[#0b6d41] underline font-medium">NIRF 2026 filing</a> to the Ministry of Education records a median salary of Rs 3,60,000 for the 2024-25 BDS batch and Rs 6,00,000 for MDS.
          </p>
        </div>
      </section>

      {/* ── How Far Is JKKN from Coimbatore / How to Reach ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-14 lg:items-start lg:mb-8">
<h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            How Far Is JKKN Dental College from Coimbatore?
          </h2>
          <div className="lg:[&>*:last-child]:mb-0">
<p className="snippet-answer text-[#46564d] text-base mb-6 max-w-2xl leading-relaxed">
            JKKN Dental College &amp; Hospital is 108 km from Coimbatore on NH-544, the Salem–Coimbatore National Highway. The drive takes approximately 1.5 hours. Regular buses, trains via Erode, and college transport connect Coimbatore learners to the campus.
          </p>
</div>
</div>
          {/* Speakable summary block */}
          <div className="speakable-summary p-4 mb-8 max-w-2xl mx-auto text-left bg-white rounded-[14px] border border-[#d9e4dc]">
            <p className="text-[#0b6d41] text-sm font-medium leading-relaxed">
              <strong>Quick Answer:</strong> JKKN Dental College &amp; Hospital is 108 km from Coimbatore on NH-544 — approximately a 1.5-hour drive. Regular buses, trains, and college transport connect Coimbatore learners to the campus.
            </p>
          </div>
          
          <div className="overflow-hidden text-left bg-white rounded-[14px] border border-[#d9e4dc] lg:grid lg:grid-cols-2 lg:[&>*:first-child]:col-span-2 lg:[&>*:nth-child(even)]:border-r lg:[&>*:last-child]:col-span-2 lg:[&>*:last-child]:!border-r-0">
            <div className="text-[#032816] px-6 py-5 flex items-center gap-3 bg-[#e4f3ea]">
              <MapPin className="w-6 h-6 shrink-0" />
              <div>
                <p className="font-bold text-lg">Coimbatore → JKKN Dental Campus</p>
                <p className="text-[#46564d] text-sm">108 km • ~1.5 hours via NH-544</p>
              </div>
            </div>
            {transportRows.map((row, i) => (
              <div key={row.label} className={`flex items-start gap-4 px-6 py-5 ${i < transportRows.length - 1 ? 'border-b border-[#d9e4dc]' : ''}`}>
                <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#e4f3ea] text-[#0b6d41]">{row.icon}</div>
                <div className="min-w-0 break-words">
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
            Campus &amp; Facilities
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Everything you need for a world-class education experience</p>
          
          <FacilityPhotoCards items={facilities} />
        </div>
      </section>

      {/* ── Testimonials ── */}
      {/* ── Key Facts (AI Citation Target) ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Key Facts — JKKN Dental College &amp; Hospital
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Quick reference data for prospective learners from Coimbatore</p>
          
          <div className="grid grid-cols-2 max-[429px]:grid-cols-[repeat(auto-fit,minmax(min(100%,8.6rem),1fr))] sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {keyFacts.map((fact) => (
              <div key={fact.label} className="p-4 text-left bg-white rounded-[14px] border border-[#d9e4dc]">
                <p className="text-xs font-semibold text-[#46564d] uppercase tracking-wide mb-1">{fact.label}</p>
                <p className="text-[#0b6d41] font-bold text-sm leading-snug">{fact.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About JKKN — AI Overview Entity Block ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            About JKKN Dental College &amp; Hospital — Institutional Overview
          </h2>
          <div className="aeo-entity-block p-6 sm:p-8 space-y-4 bg-white rounded-[14px] border border-[#d9e4dc]" itemScope itemType="https://schema.org/EducationalOrganization">
            <p className="text-[#46564d] leading-relaxed text-sm sm:text-base">
              JKKN Dental College &amp; Hospital is a National Dental Commission-approved dental institution established in 1987, located in Komarapalayam, Namakkal District, Tamil Nadu 638183, on National Highway 544. The college is affiliated with The Tamil Nadu Dr. M.G.R. Medical University, Chennai, and holds NAAC accreditation.
            </p>
            <p className="text-[#46564d] leading-relaxed text-sm sm:text-base">
              The college offers the Bachelor of Dental Surgery (BDS) program with 100 seats and the Master of Dental Surgery (MDS) program with 5 specializations: Orthodontics and Dentofacial Orthopaedics, Prosthodontics, Oral Medicine and Radiology, Conservative Dentistry and Endodontics, and Periodontics.
            </p>
            <p className="text-[#46564d] leading-relaxed text-sm sm:text-base">
              The on-campus teaching hospital operates 200+ dental chairs, 100+ hospital beds, and treats 500+ patients daily, providing clinical exposure in the college hospital. The campus is an AI-integrated dental educational campus, with <Link href="/research/research-development-rd-cell/" className="text-[#0b6d41] hover:underline font-medium">published research</Link> and an active institutional innovation council.
            </p>
            <p className="text-[#46564d] leading-relaxed text-sm sm:text-base">
              JKKN Dental College &amp; Hospital records a 93.9% placed-or-higher-studies rate (2024-25 batch) for BDS graduates, with a median salary of Rs 3,60,000 (NIRF 2026 filing). Recognized as one of the <Link href="/best-dental-college-tamil-nadu/" className="text-[#0b6d41] hover:underline font-medium">best dental colleges in Tamil Nadu</Link>, JKKN combines institutional heritage with measurable career outcomes.
            </p>
            <p className="text-[#46564d] leading-relaxed text-sm sm:text-base">
              Learners from Coimbatore access the campus via a 108-km drive on NH-544 (approximately 1.5 hours) or through college-operated transport services. Contact: +91 9345855001 | dental@jkkn.ac.in
            </p>
          </div>
        </div>
      </section>

      {/* ── E-E-A-T Trust Signals ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="p-6 bg-white rounded-[14px] border border-[#d9e4dc]">
            <p className="text-xs font-semibold text-[#46564d] uppercase tracking-wide mb-3">About This Page</p>
            <p className="text-[#46564d] text-sm leading-relaxed">
              This page is published by JKKN Dental College &amp; Hospital, a NDC-approved institution established in 1987, affiliated with The Tamil Nadu Dr. M.G.R. Medical University, Chennai. Placement data is sourced from JKKN&apos;s <a href="/pdf/NIRF-2026-Dental.pdf" target="_blank" rel="noopener noreferrer" className="text-[#0b6d41] underline">NIRF 2026 submission</a>. Admission data is sourced from <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=coimbatore" target="_blank" rel="noopener noreferrer" className="text-[#0b6d41] underline">www.jkkn.ai/apply/jkkn-admission-2026</a>. Last updated: March 2026.
            </p>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Questions Coimbatore learners ask about dental colleges — answered</p>
          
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
          <h2 className="text-[#032816] font-semibold text-[clamp(23px,6.4vw,28px)] sm:text-[30px] md:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Explore More Cities
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Find the best dental college near your city</p>
          
          <div className="lg:grid lg:grid-cols-4 lg:gap-4 mb-10">
<ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4 list-none p-0 m-0 lg:contents">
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
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 list-none p-0 m-0 mb-0 lg:contents">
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
          <a href="/academics/" className="inline-block bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center font-bold">
            View All Programmes
          </a>
        </div>
      </section>

      {/* Enquiry form (marketing audit L3, 2026-10-21): the city pages had none. */}
      <EnquirySection clean sourcePage="city-coimbatore" />

      <ScrollToTop />

    </main>
  );
}
