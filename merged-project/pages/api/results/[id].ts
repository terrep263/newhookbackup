import type { NextApiRequest, NextApiResponse } from 'next';
import { kvGet } from '@/lib/kv';
import { getOrCreateResults, ensurePremiumData } from '@/lib/results';
import type { GraceThread, ResultsRecord } from '@/types/results';

export const config = { runtime: 'edge' };

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
	 const { id } = req.query as { id: string };
	 if (!id) return res.status(400).json({ error: 'missing id' });
	 if (req.method !== 'GET') return res.status(405).end();
	 const record = await getOrCreateResults(id);
	 const graceThread = await kvGet<GraceThread>(`mdd:grace:${id}`);
	 const out: ResultsRecord & { graceThread?: GraceThread } = { ...record, ...(graceThread ? { graceThread } : {}) };
	 return res.status(200).json(out);
}


