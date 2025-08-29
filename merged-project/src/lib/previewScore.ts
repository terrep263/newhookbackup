export type Answers = { q1?: 'A'|'B'|'C'|'D'; q2?: 'A'|'B'|'C'|'D'; q3?: 'A'|'B'|'C'|'D' };

function mapAnswer(a: 'A'|'B'|'C'|'D'): number { return { A:0, B:1, C:2, D:3 }[a]; }

export function scoreAnswers(answers: Required<Answers>): number {
  return mapAnswer(answers.q1) + mapAnswer(answers.q2) + mapAnswer(answers.q3);
}

export function deriveTypeCode(score: number): string {
  // deterministic buckets
  if (score <= 2) return 'SE-A / AS-A / DF-A';
  if (score <= 4) return 'SE-B / AS-B / DF-B';
  if (score <= 6) return 'SE-C / AS-C / DF-C';
  return 'SE-D / AS-D / DF-D';
}

export function buildInsights(typeCode: string): { strength: string; edge: string } {
  // Map first letter to insight; deterministic and local
  const key = typeCode.charAt(3); // letter after SE-
  const strengthMap: Record<string,string> = {
    A: 'You bring grounded calm and clarity to new connections.',
    B: 'Your steady curiosity helps relationships grow naturally.',
    C: 'You energize people and spark momentum with ease.',
    D: 'You lead boldly and turn ideas into action quickly.',
  };
  const edgeMap: Record<string,string> = {
    A: 'Push yourself to share early and invite deeper dialogue.',
    B: 'Name your needs sooner to avoid slow-burn misalignment.',
    C: 'Leave room for quiet signals so nuance isn’t missed.',
    D: 'Balance speed with space so trust can catch up.',
  };
  return { strength: strengthMap[key] ?? strengthMap.B, edge: edgeMap[key] ?? edgeMap.B };
}


