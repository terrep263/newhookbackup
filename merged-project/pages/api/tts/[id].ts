import type { NextApiRequest, NextApiResponse } from 'next';
import { synthesize } from '@/lib/tts';
import { fetchResults, getOrCreateResults } from '@/lib/results';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
	 const { id } = req.query as { id: string };
	 if (req.method !== 'POST') return res.status(405).end();
	 const { sectionId, text, voiceId } = req.body || {};
	 if (!id || !sectionId || !text) return res.status(400).json({ error: 'missing fields' });
	 const record = await fetchResults(id) ?? await getOrCreateResults(id);
	 if (!record.premium) return res.status(403).json({ error: 'premium required' });
	 const url = await synthesize(text, { voiceId, sectionId, resultId: id });
	 return res.status(200).json({ url });
}


