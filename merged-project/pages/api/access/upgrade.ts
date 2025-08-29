import type { NextApiRequest, NextApiResponse } from 'next';
import { getAccessTokenFromReq, signToken, setAccessCookie } from '@/lib/access';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
	 if (req.method !== 'POST') return res.status(405).end();
	 const token = getAccessTokenFromReq(req);
	 if (!token) return res.status(403).json({ error: 'forbidden' });
	 const days = Number(process.env.ACCESS_DAYS || '7');
	 const now = Math.floor(Date.now() / 1000);
	 const exp = now + days * 24 * 60 * 60;
	 const upgraded = signToken({
		 sub: token.sub,
		 email: token.email,
		 resultId: token.resultId,
		 scope: [ ...(token.scope.includes('couples') ? ['couples'] : ['singles']), 'premium' ],
		 tier: 'premium',
		 exp,
	 });
	 setAccessCookie(res, upgraded);
	 console.log('mdd:upgrade:success', { sub: token.sub });
	 return res.status(200).json({ ok: true });
}
