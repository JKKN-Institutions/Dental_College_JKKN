/**
 * The BDS vs MBBS campus post, rewritten on 2026-12-30.
 *
 * The post in MyJKKN carried salary ranges, NEET marks, seat totals and private fee ranges that no
 * source backs. The body below keeps the post's questions and order, and every figure in it was read
 * at its source on 2026-12-30:
 *  - NEET marks: Tamil Nadu Selection Committee, MBBS / BDS Round 1 allotment lists of 27.08.2026
 *    (7,484 government-quota and 1,953 management-quota rows). Lowest mark by community; the few
 *    transport-staff (IRT) ward and ESIC seats are left out.
 *  - Government pay: Tamil Nadu MRB notifications 05/MRB/2025 (Dental) and 17/MRB/2025 (General).
 *  - JKKN seats, fee and salary: this site's own approvals, fee and BDS pages.
 * Government-quota fees are never printed as an amount: "As Per Government Norm".
 *
 * It is used only while the MyJKKN post still holds the old salary table (OLD_TEXT). Once someone
 * takes that table out in MyJKKN, the MyJKKN text is shown again and this file does nothing.
 */
export const BDS_VS_MBBS_SLUG = 'bds-vs-mbbs-salary-scope-which-is-better-after-neet';
const OLD_TEXT = 'Table 2: Indicative salary ranges';

export const BDS_VS_MBBS_UPDATED = '2026-12-30T00:00:00+05:30';
export const BDS_VS_MBBS_READ_TIME = '7 min read';
export const BDS_VS_MBBS_DESCRIPTION =
  'BDS vs MBBS with official data: course length, lowest NEET marks in Tamil Nadu 2026, government doctor pay, career options and who should choose which.';

const GQ_LIST = 'https://tnmedicalselection.net/news/27082026021010.pdf';
const MQ_LIST = 'https://tnmedicalselection.net/news/27082026020858.pdf';
const MRB = 'https://mrb.tn.gov.in/departments_cms/uploads/tami_800/content_pdf';
const CUTOFF_POST = '/blog/campus/neet-cutoff-for-bds-2026-category-wise-marks-college-list/';
const BDS_PAGE = '/academics/details-of-academic-programs/bds/';

const p = (html: string) => `<p>${html}</p>`;
const h2 = (text: string) => `<h2><strong>${text}</strong></h2>`;
const h3 = (text: string) => `<h3><strong>${text}</strong></h3>`;
const ul = (items: string[]) => `<ul>${items.map((i) => `<li>${p(i)}</li>`).join('')}</ul>`;
const a = (href: string, text: string) => `<a href="${href}">${text}</a>`;
const table = (rows: string[][]) =>
  `<table><tbody>${rows
    .map((row, r) => `<tr>${row.map((c, i) => (r === 0 ? `<th>${c}</th>` : `<td>${i === 0 ? `<strong>${c}</strong>` : c}</td>`)).join('')}</tr>`)
    .join('')}</tbody></table>`;

export const BDS_VS_MBBS_HTML = [
  h2('BDS vs MBBS at a Glance: Quick Comparison Table'),
  table([
    ['Point', 'BDS', 'MBBS'],
    ['Length', '5 years', '5.5 years'],
    ['Exam', 'NEET-UG', 'NEET-UG'],
    ['Treats', 'Teeth, gums, jaws', 'Whole body'],
    ['NEET mark, govt college', '523', '548'],
    ['NEET mark, private college', '456', '521'],
    ['Govt job, basic pay', '₹56,100', '₹56,100'],
    ['Next degree', 'MDS', 'MD / MS'],
  ]),
  p('Length includes the one-year internship. NEET marks are the lowest that got an OC candidate a government-quota seat in Tamil Nadu, Round 1, 2026. Pay is the starting basic pay a month of a Tamil Nadu government doctor. Sources are given in each section below.'),
  p('<em>Updated: 30 December 2026. Salary and seat figures without an official source were taken out.</em>'),
  h3('BDS at JKKN Dental College'),
  ul([
    '<strong>Seats:</strong> 100 (National Dental Commission, 2026-27)',
    '<strong>Management quota fee 2026-27:</strong> ₹4,50,000 a year for day scholars, ₹5,50,000 with hostel',
    '<strong>Government quota fee:</strong> As Per Government Norm',
  ]),

  h2('Course Duration &amp; Curriculum Differences'),
  p('Both are undergraduate degrees with a compulsory one-year internship. MBBS covers every organ system. BDS goes deep into one area: the teeth, gums, mouth and jaws.'),
  h3('BDS Curriculum Structure (5 Years Including Internship)'),
  p('BDS is four academic years and one year of internship. It starts with general anatomy, physiology, biochemistry and dental anatomy, and moves on to the clinical dental subjects: conservative dentistry, prosthodontics, orthodontics, periodontics, oral surgery, oral medicine, pedodontics and public health dentistry.'),
  p('At JKKN Dental College &amp; Hospital, students train in the college\'s own hospital with <strong>200+ dental chairs</strong> and about <strong>500 patients a day</strong>.'),
  h3('MBBS Curriculum Structure (5.5 Years Including Internship)'),
  p('MBBS is four and a half academic years and one year of compulsory rotating internship, as set by the National Medical Commission. It starts with anatomy, physiology and biochemistry, then pathology, pharmacology and microbiology, and then the clinical subjects such as general medicine, surgery, obstetrics and gynaecology, and paediatrics.'),

  h2('NEET Cutoff &amp; Admission: Score Requirements Compared'),
  p('One exam, NEET-UG, is used for both courses. The minimum marks to qualify in 2026 were the same for both: 213 for General / EWS and 177 for OBC / SC / ST. Qualifying only lets you join counselling. The seat depends on the closing mark, and MBBS closes higher.'),
  h3('Lowest NEET marks that got a seat in Tamil Nadu, Round 1, 2026'),
  p('Government colleges, government quota:'),
  table([
    ['Group', 'BDS', 'MBBS'],
    ['OC', '523', '548'],
    ['BC', '513', '526'],
    ['BCM', '510', '523'],
    ['MBC / DNC', '512', '525'],
    ['SC', '456', '471'],
    ['SCA', '421', '436'],
    ['ST', '397', '433'],
  ]),
  p('Private (self-financing) colleges, government quota:'),
  table([
    ['Group', 'BDS', 'MBBS'],
    ['OC', '456', '521'],
    ['BC', '397', '500'],
    ['BCM', '406', '494'],
    ['MBC / DNC', '383', '494'],
    ['SC', '380', '441'],
    ['SCA', '365', '403'],
    ['ST', '305', '392'],
  ]),
  p(`Management quota in private colleges, minority seats included: BDS seats went to marks as low as 182 and MBBS seats to marks as low as 222 in the same round. Source: Selection Committee, Directorate of Medical Education and Research, Government of Tamil Nadu, Round 1 allotment lists of 27.08.2026 (${a(GQ_LIST, 'government quota')}, ${a(MQ_LIST, 'management quota')}). The 7.5% government-school seats, special categories, ESIC college seats and the 15% All India Quota are not in these figures. Later rounds and other years give different marks.`),
  h3('What the Gap Means Practically'),
  p(`In a government college the gap was small: 25 marks for OC and 13 for BC. In a private college under government quota it was much wider: 65 marks for OC and 103 for BC. So a BC student with 430 marks was above the private-college BDS mark and below every BC mark for MBBS under government quota in that round. See ${a(CUTOFF_POST, 'the BDS cutoff for every category')}.`),
  h3('How admission works in Tamil Nadu'),
  p('State quota seats for both MBBS and BDS are filled by the same Selection Committee, in the same counselling. The 15% All India Quota seats in government colleges are filled by the Medical Counselling Committee (MCC).'),
  h3('People Also Ask'),
  p('<strong>BDS vs MBBS: which is tough?</strong>'),
  p('<em>Also asked: BDS MBBS-a vida kashtama?</em>'),
  p('Both are hard in different ways. MBBS has more to study, because it covers the whole body, and it runs half a year longer. BDS covers a smaller area but needs steady hands and a lot of practical work. Getting an MBBS seat takes a higher NEET mark.'),
  p('<strong>Can a BDS doctor do surgery?</strong>'),
  p('Yes, within dentistry. BDS doctors are trained in tooth removal and minor oral surgery. Larger operations of the jaw and face are done by specialists with an MDS in Oral and Maxillofacial Surgery.'),
  p('<strong>Can I join BDS and move to MBBS later?</strong>'),
  p('Not by transfer. They are two separate degrees, and MBBS admission always goes through NEET-UG and counselling.'),

  h2('Salary Comparison: BDS vs MBBS'),
  h3('BDS Doctor Salary in a Government Hospital'),
  p(`In Tamil Nadu a government dentist and a government doctor start on the same pay. The Medical Services Recruitment Board lists both Assistant Surgeon (Dental) and Assistant Surgeon (General) at <strong>Pay Level 22: ₹56,100 to ₹2,05,700 a month</strong>, with allowances on top as per government rules. The number of posts is very different: about 47 for dental and 1,100 for general in the 2025 notifications. Source: ${a(`${MRB}/AS_Dental_Notification.pdf`, 'MRB notification 05/2025')} and ${a(`${MRB}/ASGNotification2025.pdf`, 'MRB notification 17/2025')}.`),
  h3('BDS Salary in a Private Job'),
  p(`There is no official all-India salary figure for private dentists or doctors, so we do not print one. What we can show is our own result: of 99 BDS graduates of 2024-25 at JKKN Dental College, 75 were placed and 18 went on to higher studies, at a <strong>median salary of ₹3.6 lakh a year</strong> (JKKN's NIRF 2026 filing).`),
  h3('What Changes the Income Later'),
  ul([
    '<strong>Own clinic:</strong> a dentist can open a clinic after BDS and registration. Income then depends on the place, the investment and the patients, not on a pay scale.',
    '<strong>Higher degree:</strong> MDS after BDS, or MD / MS after MBBS, opens specialist work.',
    '<strong>Government service:</strong> pay rises with service and promotion.',
  ]),

  h2('Career Scope: Government Jobs, Private Practice &amp; Specialisation'),
  h3('BDS Career Paths'),
  ul([
    '<strong>Own dental clinic</strong> or a job in a dental clinic, dental chain or hospital',
    '<strong>MDS:</strong> three years, through NEET-MDS. JKKN Dental College offers five MDS specialities',
    '<strong>Government service:</strong> state dental posts, the Army Dental Corps, railways and ESI hospitals',
    '<strong>Teaching and research</strong> in dental colleges',
    '<strong>Working abroad:</strong> each country has its own licensing exam for dentists',
  ]),
  h3('MBBS Career Paths'),
  ul([
    '<strong>MD / MS:</strong> through NEET-PG, to become a specialist',
    '<strong>General practice</strong> or a job as a duty doctor or medical officer in a hospital',
    '<strong>Government service:</strong> state health service, armed forces, railways and ESI hospitals',
    '<strong>Public health, teaching and research</strong>',
    '<strong>Working abroad:</strong> each country has its own licensing exam for doctors',
  ]),

  h2('Work-Life Balance: BDS and MBBS'),
  p('Most dental work is done by appointment, in clinic hours. Night emergencies are fewer than in general medicine. A dentist with an own clinic also sets the timings.'),
  p('Hospital doctors, above all in emergency medicine, surgery and obstetrics, work night duties and are called in for emergencies. Some MBBS doctors choose general practice or a branch with regular hours. Your day will depend on the job you pick, in both careers.'),

  h2('Which Is Better: Choose BDS If... Choose MBBS If...'),
  h3('Choose BDS If...'),
  ul([
    'You like detailed work with your hands',
    'You want to open your own clinic',
    'Regular working hours matter to you',
    'Your NEET mark is in reach of a BDS seat but not of an MBBS seat you can afford',
  ]),
  h3('Choose MBBS If...'),
  ul([
    'You want to treat the whole body',
    'You are drawn to surgery, emergency care or general medicine',
    'You are ready for night duties and a long path to a specialist degree',
    'Your NEET mark is in reach of an MBBS seat you can afford',
  ]),
  p('Neither is better for everyone. If you want MBBS and missed it by a few marks, think honestly about whether you would enjoy dentistry before you choose BDS as a second option.'),
  h3('Explore BDS at JKKN Dental College &amp; Hospital'),
  p(`JKKN Dental College &amp; Hospital, Komarapalayam, was started in 1987. It has NAAC Grade A, 100 BDS seats approved by the National Dental Commission, and is affiliated to The Tamil Nadu Dr. M.G.R. Medical University. The college does not offer MBBS. See the ${a(BDS_PAGE, 'BDS course page')}, the ${a('/fees-structure/', 'fee table')} and ${a('/admission/', 'admission 2027-28')}.`),
].join('');

/** The sourced body in place of the old one; any other post, or an edited one, stays as it is. */
export function isOldBdsVsMbbs(slug: string, html: string | null | undefined): boolean {
  return slug === BDS_VS_MBBS_SLUG && !!html && html.includes(OLD_TEXT);
}
