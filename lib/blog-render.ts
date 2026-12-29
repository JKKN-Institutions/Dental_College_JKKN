/**
 * Shared blog body rendering.
 *
 * Used by BOTH the live campus blog page (`/blog/campus/[slug]`) and the draft
 * preview page (`/blog/preview/[id]`) so a preview renders exactly what the
 * live page would render — no drift between the two.
 */

export interface TocItem {
  id: string;
  label: string;
}

/** Extract h2/h3 headings from HTML and inject id attributes for TOC */
export function processContent(
  html: string
): { processedHtml: string; tocItems: TocItem[] } {
  if (!html) return { processedHtml: '', tocItems: [] };

  const tocItems: TocItem[] = [];
  const seen = new Map<string, number>();

  const processedHtml = html.replace(
    /<h([23])([^>]*)>(.*?)<\/h\1>/gi,
    (_, level: string, attrs: string, inner: string) => {
      const label = inner.replace(/<[^>]+>/g, '').trim();
      const base = label
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .trim();

      const count = seen.get(base) ?? 0;
      const id = count > 0 ? `${base}-${count}` : base;
      seen.set(base, count + 1);

      tocItems.push({ id, label });

      if (!attrs.includes('id=')) {
        return `<h${level}${attrs} id="${id}">${inner}</h${level}>`;
      }
      return `<h${level}${attrs}>${inner}</h${level}>`;
    }
  );

  return { processedHtml, tocItems };
}

const TABLE_RE = /<table\b[^>]*>[\s\S]*?<\/table>/gi;
/** The words of a cell; a line break counts as a space, an entity such as &amp; stays as written. */
const cellText = (html: string) =>
  html.replace(/<(?:br|\/p|\/div|\/li)\b[^>]*>/gi, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

/**
 * One table of a post, made readable on a phone. The heading row becomes a real <thead>, every cell
 * learns the name of its column, and a table that cannot fit a phone is marked .phone-cards: under
 * 640px each row is then a small card (app/globals.css). No word is added, removed or moved.
 * A table that is not a plain grid (merged cells, uneven rows, no heading row) stays as written and
 * scrolls inside its own box.
 */
function dressTable(table: string): string {
  const rows = table.match(/<tr\b[\s\S]*?<\/tr>/gi) ?? [];
  const [head, ...body] = rows.map((row) => [...row.matchAll(/<(t[hd])\b[^>]*>([\s\S]*?)<\/\1>/gi)]);
  const [headRow] = rows;
  if (
    !head ||
    !headRow ||
    head.length < 2 ||
    body.length < 1 ||
    body.some((row) => row.length !== head.length) ||
    head.some((cell) => cell[1]?.toLowerCase() !== 'th') ||
    !/<tbody\b/i.test(table) ||
    /<thead\b/i.test(table) ||
    /\b(?:col|row)span="(?!1")/i.test(table)
  ) {
    return table;
  }

  const columns = head.map((cell, c) => {
    const name = cellText(cell[2] ?? '');
    const texts = body.map((row) => cellText(row[c]?.[2] ?? ''));
    const words = [name, ...texts].flatMap((t) => t.split(/[\s/]+/));
    return {
      name,
      longest: Math.max(...texts.map((t) => t.length)),
      word: Math.max(...words.map((w) => w.length)),
    };
  });
  // Rough width in px a table needs: the longest word of each column (a letter is about 8px) + padding.
  // 290 fits the narrowest phones (320px), so a small table of figures stays a table there.
  const width = columns.reduce((sum, col) => sum + 24 + 8 * col.word, 0);
  const cards = columns.length > 2 && (width > 290 || columns.some((col) => col.longest > 40));

  // Marks, seats, money: when every value is that short, the cards show "name ...... value" lines.
  const short = columns.slice(1).every((col) => col.longest <= 18);
  const numbered = /^(?:#|s\.? ?no\.?)$/i.test(columns[0]?.name ?? '');
  const extras = columns.map(({ name, longest }, c) => {
    if (!cards) return '';
    if (c === 0) return numbered ? ' class="phone-num"' : '';
    if (c === 1 && numbered) return ' class="phone-title"';
    // A long text, or a long column name, takes the full width of the card.
    const look = short ? 'phone-line' : longest > 40 || name.length > 34 ? 'phone-wide' : '';
    return ` data-label="${name.replace(/"/g, '&quot;')}"${look && ` class="${look}"`}`;
  });

  let n = 0;
  const [before = '', after = ''] = table.replace(headRow, '').split(/(?=<tbody\b)/i);
  const rest = after.replace(/<t[hd]\b[^>]*/gi, (open) => `${open}${extras[n++ % columns.length]}`);
  const open = before.replace(/^<table\b/i, `<table class="${cards ? 'phone-cards' : 'phone-table'}"`);
  return `${open}<thead>${headRow.replace(/<th\b/gi, '<th scope="col"')}</thead>${rest}`;
}

/** Every table of the post in its own rounded box. A table inside a table is left alone. */
export function dressTables(html: string): string {
  return html.replace(TABLE_RE, (table) => {
    if ((table.match(/<table\b/gi) ?? []).length > 1) return table;
    const firstRow = table.match(/<tr\b[\s\S]*?<\/tr>/i)?.[0] ?? '';
    const wide = (firstRow.match(/<t[hd]\b/gi) ?? []).length > 5;
    return `<div class="blog-table${wide ? ' blog-table-wide' : ''}">${dressTable(table)}</div>`;
  });
}

/** Estimate reading time from HTML content */
export function calcReadMeta(content: string): { words: number; readTime: number } {
  const text = content.replace(/<[^>]+>/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return { words, readTime: Math.max(1, Math.ceil(words / 200)) };
}

/**
 * Turn a stored blog row into everything `CampusBlogContent` needs.
 *
 * Posts saved in the newer structured format (`sections` JSONB) render their
 * own layout, so the HTML body is skipped for them.
 */
export function renderBlogBody(post: {
  content?: string | null;
  sections?: unknown;
}): {
  processedHtml: string;
  tocItems: TocItem[];
  words: number;
  readTime: number;
} {
  const isStructured = !!post.sections;

  const contentHtml = post.content ?? '';
  const isHtml = contentHtml.includes('<');

  const rawHtml = isStructured
    ? ''
    : isHtml
    ? contentHtml
    : contentHtml
        .split(/\n\n+/)
        .map((p: string) => `<p>${p.replace(/\n/g, '<br/>')}</p>`)
        .join('');

  const { processedHtml, tocItems } = isStructured
    ? { processedHtml: '', tocItems: [] as TocItem[] }
    : processContent(rawHtml);

  const { words, readTime } = calcReadMeta(rawHtml);

  return { processedHtml: dressTables(processedHtml), tocItems, words, readTime };
}
