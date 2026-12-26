// The course buttons high on the homepage ("Which course are you looking for?").
//
// WHY (2026-12-26). GA4 370904478, 2026-11-13..12-24: the homepage had 1,141 views and 5 CRM leads, while a
// course page with the form near the top (Nursing P.B.B.Sc, same form) made 29 leads from 354 views. On a
// 375 px phone the first course link here sat 5.3 screens down. Both target pages carry the enquiry form
// within the first 3 phone screens (measured live 2026-12-26: BDS 2.8, MDS 2.4).

export type HomeCourse = { label: string; hint: string; href: string; icon: 'tooth' | 'cap' }

export const HOME_COURSES: ReadonlyArray<HomeCourse> = [
  { label: 'BDS', hint: 'After 12th', href: '/academics/details-of-academic-programs/bds/', icon: 'tooth' },
  { label: 'MDS', hint: 'After BDS', href: '/academics/details-of-academic-programs/mds/', icon: 'cap' },
]
