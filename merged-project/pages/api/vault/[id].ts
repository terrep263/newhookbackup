import type { NextApiRequest, NextApiResponse } from 'next';
import { kvGet, kvSet } from '@/lib/kv';
import { requirePremiumApi } from '@/lib/access';

// POST body: { scenario: string }
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
	 const { id } = req.query as { id: string };
	 if (req.method !== 'POST') return res.status(405).end();
	 const token = requirePremiumApi(req);
	 if (!token) return res.status(403).json({ error: 'forbidden' });
	 const { scenario } = req.body || {};
	 if (!scenario) return res.status(400).json({ error: 'missing scenario' });
	 const key = `mdd:vault:${id}:used`;
	 const used = (await kvGet<string[]>(key)) ?? [];
	 const updated = [scenario, ...used.filter(s => s !== scenario)].slice(0, 10);
	 await kvSet(key, updated);
	 return res.status(200).json({ ok: true });
}


