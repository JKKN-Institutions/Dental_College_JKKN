import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { HOME_COURSES } from './home-courses'

describe('homepage course buttons', () => {
  it('every button opens a page that exists in app/', () => {
    for (const { href } of HOME_COURSES) {
      expect(existsSync(join(process.cwd(), 'app', href, 'page.tsx')), href).toBe(true)
    }
  })

  it('uses the trailing slash this site serves, so a tap never waits for a redirect', () => {
    for (const { href } of HOME_COURSES) expect(href).toMatch(/^\/.*\/$/)
  })

  it('no label or address twice', () => {
    expect(new Set(HOME_COURSES.map((c) => c.label)).size).toBe(HOME_COURSES.length)
    expect(new Set(HOME_COURSES.map((c) => c.href)).size).toBe(HOME_COURSES.length)
  })
})
