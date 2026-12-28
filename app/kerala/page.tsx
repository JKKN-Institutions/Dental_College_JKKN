import Link from 'next/link';
import EnquirySection from '@/components/lead/EnquirySection';
import { Hospital, Stethoscope, Microscope, TrendingUp, Users, Bus, Route, Train, Plane, Home, MapPin, BookOpen, Award, Wifi, GraduationCap, Target, Sparkles, Shield } from 'lucide-react';
import { ScrollToTop } from '@/components/ScrollToTop';
import { faqs } from './faqs';

export default function KeralaPage() {


  const whyFeatures = [
    { icon: <Hospital className="w-6 h-6 text-[#0b6d41]" />, title: 'Own Hospital', desc: 'NDC-approved dental college with attached hospital for hands-on clinical training' },
    { icon: <Stethoscope className="w-6 h-6 text-[#0b6d41]" />, title: 'High Patient Volume', desc: '500+ patients daily from surrounding districts — deep clinical exposure in the college hospital' },
    { icon: <Microscope className="w-6 h-6 text-[#0b6d41]" />, title: 'Advanced Learning Labs', desc: 'Advanced dental learning labs, simulation equipment, and digital dentistry training' },
    { icon: <TrendingUp className="w-6 h-6 text-[#0b6d41]" />, title: 'Management Quota Route', desc: 'NEET-qualified students from Kerala and other states join via Management Quota' },
    { icon: <Train className="w-6 h-6 text-[#0b6d41]" />, title: 'On the Kerala Rail Line', desc: 'Kerala–Chennai main-line trains stop at Erode Junction — 18 km from campus' },
    { icon: <Home className="w-6 h-6 text-[#0b6d41]" />, title: 'Residential Campus', desc: 'Separate boys and girls hostels with mess — a home away from home' },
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
    { icon: <Train className="w-6 h-6 text-[#0b6d41]" />, label: 'BY TRAIN (RECOMMENDED)', text: 'Kerala–Chennai main-line trains from Kochi, Thrissur and Palakkad stop at Erode Junction — approximately 18 km from campus; buses and taxis cover the last stretch on NH-544' },
    { icon: <Route className="w-6 h-6 text-[#0b6d41]" />, label: 'BY ROAD', text: 'NH-544 from Palakkad via Coimbatore and Tiruppur towards Salem — the campus is on NH-544 at Komarapalayam (~165 km from Palakkad)' },
    { icon: <Bus className="w-6 h-6 text-[#0b6d41]" />, label: 'BY BUS', text: 'Interstate buses from Kerala towards Salem and Erode run on the NH-544 corridor; get down at Komarapalayam or Erode' },
    { icon: <Plane className="w-6 h-6 text-[#0b6d41]" />, label: 'NEAREST AIRPORT', text: 'Coimbatore International Airport (Code: CJB) (~108 km from campus) — direct flights and easy rail/road links to Kerala' },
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
    { icon: <Home className="w-6 h-6 text-[#0b6d41]" />, name: 'Coimbatore', dist: '~108 km', href: '/coimbatore/' },
    { icon: <Bus className="w-6 h-6 text-[#0b6d41]" />, name: 'Tiruppur', dist: '~67 km', href: '/tiruppur/' },
    { icon: <Target className="w-6 h-6 text-[#0b6d41]" />, name: 'Erode', dist: '~18 km', href: '/erode/' },
    { icon: <Sparkles className="w-6 h-6 text-[#0b6d41]" />, name: 'Chennai', dist: '~380 km', href: '/chennai/' },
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
            <li className="text-[#032816] font-medium">Dental College for Kerala Students</li>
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
          Dental College for Students from <span className="text-[#0b6d41]">Kerala</span>
        </h1>
        <p className="text-[#46564d] text-sm font-medium tracking-wide mb-6">JKKN Dental College &amp; Hospital, Komarapalayam, Tamil Nadu — NDC Approved, NAAC Accredited (A)</p>
        <p className="text-[#46564d] max-w-2xl mb-10 leading-relaxed text-sm sm:text-base">
          NEET-qualified students from Kerala join BDS and MDS at JKKN through the Management Quota. The campus sits just off the
          Kerala–Chennai rail line (Erode Junction, 18 km) — approximately 165 km from Palakkad via NH-544.
        </p>
        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-10 w-full max-w-2xl list-none p-0 m-0 lg:!col-start-2 lg:[grid-row:1/span_12] lg:self-center lg:max-w-none lg:grid-cols-2 lg:mb-0 lg:p-6 lg:rounded-[20px] lg:border lg:border-[#d9e4dc] lg:bg-[#f3f9f5]">
          {[
            { value: '93.9%', label: 'PLACED OR IN HIGHER STUDIES 2024-25' },
            { value: '500+', label: 'DAILY PATIENTS' },
            { value: '~165km', label: 'FROM PALAKKAD' },
            { value: '2', label: 'PROGRAMMES' },
          ].map((stat) => (
            <li key={stat.label} className="px-4 py-4 text-[#032816] bg-[#f3f9f5] border border-[#d9e4dc] rounded-[14px] lg:bg-white lg:p-6">
              <div className="text-2xl font-semibold text-[#0b6d41] leading-[1.1] lg:text-[36px] lg:tracking-[-0.018em]">{stat.value}</div>
              <div className="text-xs font-semibold text-[#46564d] tracking-wide mt-1 lg:mt-2">{stat.label}</div>
            </li>
          ))}
        </ul>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=kerala" target="_blank" rel="nofollow noopener noreferrer" className="bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center font-bold">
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
        JKKN Dental College and Hospital at Komarapalayam, Tamil Nadu admits NEET-qualified students from Kerala under the Management Quota for BDS and MDS. The campus is approximately one hundred and sixty-five kilometres from Palakkad, and Kerala to Chennai main-line trains stop at Erode Junction, eighteen kilometres from the campus.
      </div>

      {/* ── Snippet Answer Section (AEO Target) ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]" id="dental-college-kerala-students">
        <div className="max-w-7xl mx-auto">
          <div className="lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-14 lg:items-start lg:mb-8">
<h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            Can Kerala Students Join BDS in Tamil Nadu?
          </h2>
          <div className="lg:[&>*:last-child]:mb-0">
<div className="snippet-answer voice-answer">
            <p className="text-[#46564d] leading-relaxed mb-4 max-w-[860px] text-sm sm:text-base">
              Yes — NEET-qualified students from Kerala join Tamil Nadu dental colleges through the <strong>Management Quota</strong>. <strong>JKKN Dental College &amp; Hospital</strong> at Komarapalayam — founded in 1987 and affiliated to TN Dr. MGR Medical University, Chennai — is a popular choice for the Palakkad–Thrissur–Kochi belt: the Kerala–Chennai main rail line stops at Erode Junction, 18 km from campus, and NH-544 runs from Palakkad practically to the college gate. BDS has 100 seats; MDS runs in 5 specialisations.
            </p>
          </div>
</div>
</div>
          <h3 className="font-bold text-[#032816] mb-3 text-lg">What Kerala Students Get at JKKN</h3>
          <ul className="list-disc list-inside space-y-2 text-[#46564d] mb-4 max-w-[860px] text-sm sm:text-base">
            <li><strong>Straightforward admission</strong> — Management Quota with NEET UG; no state counselling needed</li>
            <li><strong>English-medium academics</strong> — as in all NDC-approved colleges; no language barrier</li>
            <li><strong>Easy travel home</strong> — Kerala–Chennai trains via Erode Junction; Coimbatore airport ~108 km</li>
          </ul>
          <p className="text-[#46564d] text-sm max-w-[860px]">Government Quota seats are filled through DME Tamil Nadu counselling for Tamil Nadu students; out-of-state students apply under the Management Quota.</p>
        </div>
      </section>

      {/* ── Distance Card ── */}
      <section className="px-4 sm:px-6 bg-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto">
          <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6 justify-between bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="flex items-start gap-5">
              <div className="text-[#0b6d41] font-bold leading-none text-[28px] lg:text-[42px] leading-[1.1]">
                165<span className="text-xl sm:text-2xl font-bold">km</span>
              </div>
              <div>
                <p className="font-bold text-[#032816] text-base sm:text-lg">From Palakkad to JKKN Dental</p>
                <p className="text-[#46564d] text-sm mt-1">Via NH-544 through Coimbatore • Thrissur ~240 km • Kochi ~300 km</p>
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
            Why Kerala Learners Choose JKKN Dental
          </h2>
          <div className="lg:[&>*:last-child]:mb-0">
<p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-4">
            Kerala families have long sent students to western Tamil Nadu for professional education — the rail line makes it practically next door. JKKN adds a 200+ chair teaching hospital, a full residential campus, and a clear Management Quota admission route for NEET-qualified students.
          </p>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">
            Founded in 1987, JKKN Dental College &amp; Hospital brings nearly four decades of dental education excellence, backed by the JKKN Institutions legacy since 1952. Approved by the National Dental Commission (NDC), formerly the Dental Council of India and affiliated to TN Dr. MGR Medical University, Chennai, the institution operates a 200+ chair teaching hospital treating 500+ patients daily.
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
          <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            BDS and MDS Programs at JKKN Dental College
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
          <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            BDS Admission 2027-28 — How to Apply from Kerala
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Step-by-step Management Quota admission process for Kerala learners</p>
          
          <ol className="grid gap-4 lg:grid-cols-5 list-none p-0 m-0">
            {[
              { step: 'Step 1', title: 'Qualify NEET UG 2027', desc: 'NTA has not announced NEET UG 2027 dates yet; the qualifying percentile is given in its official notice.' },
              { step: 'Step 2', title: 'Contact the Admission Office', desc: 'Kerala and other out-of-state students apply under the Management Quota — call +91 9345855001 or apply via www.jkkn.ai/apply/jkkn-admission-2026.' },
              { step: 'Step 3', title: 'Document Verification', desc: 'Submit 10+2 marksheets, NEET scorecard, transfer certificate, and ID proof.' },
              { step: 'Step 4', title: 'Confirm Admission', desc: 'Pay the first year fee and confirm your seat.' },
              { step: 'Step 5', title: 'Hostel Registration', desc: 'Register for the hostel — separate blocks for boys and girls with mess facility.' },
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
            <a href="https://www.jkkn.ai/apply/jkkn-admission-2026?utm_source=dental.jkkn.ac.in&utm_campaign=kerala" target="_blank" rel="nofollow noopener noreferrer" className="inline-block bg-[#ffde59] hover:bg-[#e6c64d] text-[#032816] px-6 sm:px-8 py-3.5 rounded-[10px] transition-colors text-base text-center font-bold">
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
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
            {placementStats.map((stat) => (
              <div key={stat.label} className="p-5 bg-white rounded-[14px] border border-[#d9e4dc]">
                <div className="font-bold text-[#0b6d41] text-2xl sm:text-3xl">{stat.value}</div>
                <div className="text-xs font-semibold text-[#46564d] mt-1 tracking-wide text-balance">{stat.label}</div>
              </div>
            ))}
          </div>
          <ul className="text-left max-w-xl space-y-2 mb-8 list-none p-0">
          </ul>
        </div>
      </section>

      {/* ── How to Reach ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]">
        <div className="max-w-7xl mx-auto">
          <div className="lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-14 lg:items-start lg:mb-8">
<h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            How Do Kerala Students Reach JKKN Dental College?
          </h2>
          <div className="lg:[&>*:last-child]:mb-0">
<p className="snippet-answer text-[#46564d] text-base mb-4 max-w-[860px]">The Kerala–Chennai main rail line passes through Palakkad, Coimbatore and Tiruppur to Erode Junction, approximately 18 km from the campus. By road, NH-544 runs from Palakkad through Coimbatore towards Salem — the campus sits on NH-544 at Komarapalayam, approximately 165 km from Palakkad.</p>
</div>
</div>
          
          <div className="overflow-hidden text-left bg-white rounded-[14px] border border-[#d9e4dc]">
            <div className="text-[#032816] px-6 py-5 flex items-center gap-3 bg-[#e4f3ea]">
              <MapPin className="w-6 h-6" />
              <div>
                <p className="font-bold text-lg">Kerala → JKKN Dental Campus</p>
                <p className="text-[#46564d] text-sm">Palakkad ~165 km • Thrissur ~240 km • Kochi ~300 km • trains via Erode Jn</p>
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
          <div className="mt-8">
            <Link href="/facilities/" className="text-[#0b6d41] hover:underline text-sm font-medium inline-flex items-center min-h-[44px] sm:min-h-0">
              Explore campus facilities and hostel at JKKN Dental College →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Key Facts (AI Citation Target) ── */}
      <section className="px-4 sm:px-6 py-12 sm:py-16 lg:py-[72px] bg-[#f3f9f5]" id="about-jkkn-kerala">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[#032816] font-semibold text-[28px] sm:text-[34px] lg:text-[42px] leading-[1.18] tracking-[-0.018em] text-balance mb-4">
            JKKN Dental College &amp; Hospital — Key Facts
          </h2>
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Essential information for Kerala learners considering dental education in Tamil Nadu</p>
          
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Location', value: 'Natarajapuram, NH-544, Komarapalayam, Namakkal, Tamil Nadu 638183' },
              { label: 'From Kerala', value: 'Palakkad ~165 km via NH-544; Kerala–Chennai trains stop at Erode Jn (18 km)' },
              { label: 'Founded', value: '1987 (part of JKKN Institutions, est. 1952)' },
              { label: 'Programmes', value: 'BDS (100 seats) + MDS (5 specialisations)' },
              { label: 'Admission for Kerala students', value: 'Management Quota with NEET UG qualification' },
              { label: 'Hospital', value: '200+ dental chairs, 100+ beds, 500+ patients daily (confirmed by the college office, 2026)' },
              { label: 'Approval', value: 'NDC approved | TN Dr. MGR Medical University, Chennai' },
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
          <p className="text-[#46564d] text-base lg:text-lg leading-[1.65] max-w-[680px] text-pretty mb-8 lg:mb-12">Common questions from Kerala learners considering JKKN Dental</p>
          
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
                </div>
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
      <EnquirySection clean sourcePage="city-kerala" />

      <ScrollToTop />

      </main>
    </>
  );
}
