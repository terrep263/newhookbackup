import type { NextApiRequest, NextApiResponse } from 'next';
import { clearAccessCookie, getAccessTokenFromReq } from '@/lib/access';
import { kvSet } from '@/lib/kv';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
	 if (req.method !== 'POST') return res.status(405).end();
	 const token = getAccessTokenFromReq(req);
	 if (token?.jti) await kvSet(`mdd:access:blacklist:${token.jti}`, true, 60 * 60 * 24 * 30);
	 clearAccessCookie(res);
	 return res.status(200).json({ ok: true });
}
