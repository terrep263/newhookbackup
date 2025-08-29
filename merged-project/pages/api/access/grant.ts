import type { NextApiRequest, NextApiResponse } from 'next';
import { kvSet } from '@/lib/kv';
import { signToken, setAccessCookie } from '@/lib/access';
import { ensurePremiumData, getOrCreateResults } from '@/lib/results';

type Map = { kind: 'singles'|'couples'; tier: 'standard'|'premium' };
const PRODUCT_MAP: Record<string, Map> = {
	 // TODO: map exact ThriveCart product identifiers
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
	 if (req.method !== 'POST') return res.status(405).end();
	 const { orderRef, product, email, resultId } = (req.body || {}) as { orderRef?: string; product?: string; email?: string; resultId?: string };
	 if (!orderRef || !product || !email) return res.status(400).json({ error: 'missing fields' });

	 // Minimal verification hook: record order ref; real deployment should cross-check via webhook cache
	 await kvSet(`mdd:order:${orderRef}`, { product, email, at: Date.now() });

	 const map: Map = PRODUCT_MAP[product] || (/premium/i.test(product)
		 ? { kind: /couple/i.test(product) ? 'couples' : 'singles', tier: 'premium' }
		 : { kind: /couple/i.test(product) ? 'couples' : 'singles', tier: 'standard' });

	 const days = Number(process.env.ACCESS_DAYS || '7');
	 const now = Math.floor(Date.now() / 1000);
	 const exp = now + days * 24 * 60 * 60;
	 const sub = email.toLowerCase();
	 let redirect = '/';
	 if (resultId) {
		 const record = map.tier === 'premium' ? await ensurePremiumData(resultId) : await getOrCreateResults(resultId);
		 redirect = map.tier === 'premium' ? `/premium/${record.kind}/${record.id}` : (record.kind === 'couples' ? `/results/couples/${record.id}` : `/results/${record.id}`);
	 }
	 const token = signToken({ sub, exp, scope: [map.kind, ...(map.tier === 'premium' ? ['premium'] : [])] as any, tier: map.tier, email, resultId });
	 setAccessCookie(res, token);
	 console.log('mdd:access:granted', { sub, orderRef, product });
	 return res.status(200).json({ ok: true, redirect });
}
