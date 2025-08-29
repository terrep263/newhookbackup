import type { NextApiRequest, NextApiResponse } from 'next';
import { kvGet, kvSet } from '@/lib/kv';
import type { GraceThread, ResultsRecord } from '@/types/results';
import { fetchResults } from '@/lib/results';

function findInAi(result: ResultsRecord, query: string): string | null {
	 const hay: string[] = [];
	 const b = result.ai.basic;
	 hay.push(...b.strengths, ...b.growthEdges, ...b.sevenDayPlan, ...b.thirtyDayPlan.weeks.flatMap(w => w.tasks), ...b.compatibility.energizing, ...b.compatibility.challenging, ...b.compatibility.tips, ...b.scripts);
	 const lc = query.toLowerCase();
	 const matches = hay.filter((s) => s.toLowerCase().includes(lc)).slice(0, 3);
	 if (matches.length) return `From your plan: ${matches.join(' • ')}`;
	 return null;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
	 const { id } = req.query as { id: string };
	 if (!id) return res.status(400).json({ error: 'missing id' });
	 if (req.method !== 'POST') return res.status(405).end();
	 const body = (req.body || {}) as { text?: string };
	 const text = body.text?.trim();
	 if (!text) return res.status(400).json({ error: 'missing text' });
	 const result = await fetchResults(id);
	 if (!result) return res.status(404).json({ error: 'not found' });
	 const key = `mdd:grace:${id}`;
	 const hist = (await kvGet<GraceThread>(key)) ?? [];
	 const local = findInAi(result, text);
	 let reply = local ?? `I recommend focusing on one task from your plan today. For example: "${result.ai.basic.sevenDayPlan[0]}". Reflect on why it matters for your ${result.typeCode} pattern.`;
	 const updated: GraceThread = [...hist.slice(-9), { role: 'user', text, ts: Date.now() }, { role: 'assistant', text: reply, ts: Date.now() }];
	 await kvSet(key, updated);
	 return res.status(200).json({ reply });
}


