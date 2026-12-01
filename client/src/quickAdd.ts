// Pull course codes out of pasted text ("AS.110.108, cis 1068\nCOMP 110 – Intro"),
// matched against the term's catalog. JHU codes may be pasted without the
// school prefix ("110.108").
const CODE_RE = /[A-Z]{2}\.\d{3}\.\d{3}|\d{3}\.\d{3}|[A-Z]{2,5} ?\d{3,4}[A-Z]?/gi;
const norm = (s: string) => s.replace(/[^A-Z0-9]/gi, '').toUpperCase();

export function matchCodes(text: string, codes: string[]): { found: string[]; unknown: string[] } {
  const byKey = new Map(codes.map((c) => [norm(c), c]));
  const found: string[] = [];
  const unknown: string[] = [];
  for (const raw of text.match(CODE_RE) ?? []) {
    const key = norm(raw);
    const code =
      byKey.get(key) ?? (/^\d{6}$/.test(key) ? codes.find((c) => norm(c).endsWith(key)) : undefined);
    if (code) {
      if (!found.includes(code)) found.push(code);
    } else if (!unknown.includes(raw.trim())) {
      unknown.push(raw.trim());
    }
  }
  return { found, unknown };
}
