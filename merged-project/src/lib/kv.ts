import { createClient } from '@vercel/kv';

// Lazy singleton KV client
let kvSingleton: ReturnType<typeof createClient> | null = null;

export function kv() {
	 if (!kvSingleton) {
		 kvSingleton = createClient({ url: process.env.KV_REST_API_URL!, token: process.env.KV_REST_API_TOKEN! });
	 }
	 return kvSingleton;
}

export async function kvGet<T>(key: string): Promise<T | null> {
	 try { return (await kv().get<T>(key)) ?? null; } catch { return null; }
}

export async function kvSet<T>(key: string, value: T, ttlSeconds?: number) {
	 if (ttlSeconds) {
		 await kv().set(key, value, { ex: ttlSeconds });
	 } else {
		 await kv().set(key, value);
	 }
}

export async function kvList(prefix: string): Promise<string[]> {
	 try { return await kv().keys(`${prefix}*`); } catch { return []; }
}


