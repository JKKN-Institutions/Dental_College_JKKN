import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Names other code depends on. A restyle of the homepage can drop one without any visible sign:
// the speakable schema would point at nothing, or "Explore Programs" would stop scrolling.
const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const SECTIONS = ['Hero', 'AboutInstitution', 'AcademicPrograms', 'Infrastructure', 'WhyChooseJKKN', 'AdmissionsSection', 'FAQSection', 'CTASection'];
const markup = SECTIONS.map((name) => read(`components/${name}.tsx`)).join('\n');
const classTokens = new Set([...markup.matchAll(/className="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/)));

describe('homepage names used by other code', () => {
  it('every speakable selector in the homepage schema matches a class on the page', () => {
    const list = read('app/page.tsx').match(/"cssSelector":\s*\[([^\]]*)\]/)?.[1] ?? '';
    const selectors = [...list.matchAll(/"\.([\w-]+)"/g)].map((m) => m[1]);
    expect(selectors.length).toBeGreaterThan(0);
    for (const name of selectors) expect(classTokens.has(name), name).toBe(true);
  });

  it('the scroll target of "Explore Programs" exists', () => {
    expect(markup).toContain("getElementById('academic-programs')");
    expect(markup).toContain('id="academic-programs"');
  });
});
