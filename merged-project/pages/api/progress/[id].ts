import type { NextApiRequest, NextApiResponse } from 'next';
import { kvGet, kvSet } from '@/lib/kv';
import { requirePremiumApi } from '@/lib/access';

// POST body: { kind: 'week'|'tasks', week?: number, idx?: number, done?: boolean }
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
	 const { id } = req.query as { id: string };
	 if (req.method !== 'POST') return res.status(405).end();
	 const token = requirePremiumApi(req);
	 if (!token) return res.status(403).json({ error: 'forbidden' });
	 const body = req.body || {};
	 if (body.kind === 'week' && typeof body.week === 'number') {
		 await kvSet(`mdd:px:${id}:week`, body.week);
		 return res.status(200).json({ ok: true });
	 }
	 if (body.kind === 'tasks' && typeof body.week === 'number' && typeof body.idx === 'number' && typeof body.done === 'boolean') {
		 const key = `mdd:px:${id}:week:${body.week}:tasks`;
		 const tasks = (await kvGet<boolean[]>(key)) ?? [false, false, false];
		 tasks[body.idx] = body.done;
		 await kvSet(key, tasks);
		 return res.status(200).json({ ok: true, tasks });
	 }
	 return res.status(400).json({ error: 'bad request' });
}


