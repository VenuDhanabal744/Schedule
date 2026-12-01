import { useMemo, useState } from 'react';
import type { Course } from '../types';
import { matchCodes } from '../quickAdd';

// A typical first-year load per school, for "Try an example".
const EXAMPLES: Record<string, string[]> = {
  jhu: ['AS.110.108', 'AS.171.101', 'AS.030.101', 'EN.500.112', 'AS.180.101'],
  temple: ['MATH 1041', 'CHEM 1031', 'ENG 0802', 'PSY 1001', 'CIS 1068'],
  unc: ['MATH 231', 'CHEM 101', 'ENGL 105', 'COMP 110', 'PSYC 101'],
};

// Shown over the empty calendar: paste a course list, get the best conflict-free week.
export function QuickStart({
  school,
  term,
  courseMap,
  onBuild,
}: {
  school: string;
  term: string;
  courseMap: Map<string, Course>;
  onBuild: (codes: string[]) => void;
}) {
  const [text, setText] = useState('');
  const codes = useMemo(() => [...courseMap.keys()], [courseMap]);
  const { found, unknown } = useMemo(() => matchCodes(text, codes), [text, codes]);
  const example = (EXAMPLES[school] ?? []).filter((c) => courseMap.has(c));
  const build = () => found.length && onBuild(found);

  return (
    <div className="quickstart">
      <div className="qs-card" role="region" aria-label="Quick start">
        <div className="qs-eyebrow">{term}</div>
        <h2>Your whole week, in one step.</h2>
        <p className="qs-sub">
          Paste the courses you want to take — from your advisor, degree audit, anywhere. We'll pick the
          sections that fit together and lean toward the best-rated professors.
        </p>
        <textarea
          className="qs-input"
          rows={3}
          autoFocus
          aria-label="Courses to schedule"
          placeholder={example.length ? example.join(', ') : 'Paste course codes…'}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) build();
          }}
        />
        {(found.length > 0 || unknown.length > 0) && (
          <ul className="qs-chips" aria-live="polite">
            {found.map((c) => (
              <li key={c} className="qs-chip ok" title={courseMap.get(c)?.title}>
                <strong>{c}</strong> {courseMap.get(c)?.title}
              </li>
            ))}
            {unknown.map((u) => (
              <li key={u} className="qs-chip miss" title={`Not offered in ${term}`}>
                {u}
              </li>
            ))}
          </ul>
        )}
        <div className="qs-actions">
          <button className="qs-go" onClick={build} disabled={!found.length}>
            {found.length
              ? `Build my best week · ${found.length} course${found.length === 1 ? '' : 's'}`
              : 'Build my best week'}
          </button>
          {example.length > 0 && !text && (
            <button className="qs-example" onClick={() => setText(example.join(', '))}>
              Try an example
            </button>
          )}
        </div>
        <p className="qs-foot">Or search the catalog on the left and drag sections onto the grid.</p>
      </div>
    </div>
  );
}
