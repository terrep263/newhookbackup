import crypto from 'crypto';

const ACCESS_COOKIE = 'mdd_access';

export type AccessToken = {
	sub: string;
	exp: number; // epoch seconds
	scope: ('singles'|'couples'|'premium')[];
	 tier?: 'standard'|'premium';
	 email?: string;
	 resultId?: string;
	 jti?: string;
};

export function getAccessToken(): AccessToken | null {
	 const raw = getCookie(ACCESS_COOKIE);
	 if (!raw) return null;
	 try {
		 const token = JSON.parse(Buffer.from(raw, 'base64url').toString('utf8')) as AccessToken;
		 if (token.exp * 1000 < Date.now()) return null;
		 return token;
	 } catch {
		 return null;
	 }
}

// Helper function to get cookies in browser environment
function getCookie(name: string): string | null {
	 if (typeof document === 'undefined') return null;
	 const value = `; ${document.cookie}`;
	 const parts = value.split(`; ${name}=`);
	 if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
	 return null;
}

export function requireAccessOrRedirect(required: 'singles'|'couples'|'premium', navigate?: (path: string) => void) {
	 const token = getAccessToken();
	 if (!token || !token.scope.includes(required)) {
		 if (navigate) navigate('/checkout');
		 else if (typeof window !== 'undefined') window.location.href = '/checkout';
		 return null;
	 }
	 return token;
}

// Note: API functions removed as they are Next.js specific
// For React Router setup, use client-side token validation

const COOKIE_NAME = 'mdd_access';

export function signToken(payload: Omit<AccessToken,'jti'>): string {
	 const secret = process.env.ACCESS_SECRET!;
	 const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
	 const jti = crypto.randomUUID();
	 const body = { ...payload, jti };
	 const payloadB64 = Buffer.from(JSON.stringify(body)).toString('base64url');
	 const data = `${header}.${payloadB64}`;
	 const sig = crypto.createHmac('sha256', secret).update(data).digest('base64url');
	 return `${data}.${sig}`;
}

export function verifyToken(token: string): AccessToken {
	 const secret = process.env.ACCESS_SECRET!;
	 const parts = token.split('.');
	 if (parts.length !== 3) throw new Error('bad token');
	 const [headerB64, payloadB64, sig] = parts;
	 const data = `${headerB64}.${payloadB64}`;
	 const want = crypto.createHmac('sha256', secret).update(data).digest('base64url');
	 if (want !== sig) throw new Error('invalid signature');
	 const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as AccessToken;
	 if (payload.exp * 1000 < Date.now()) throw new Error('expired');
	 return payload;
}

export function setAccessCookie(res: any, token: string) {
	 const days = Number(process.env.ACCESS_DAYS || '7');
	 const maxAge = days * 24 * 60 * 60;
	 const domain = process.env.COOKIE_DOMAIN;
	 res.setHeader('Set-Cookie', `${COOKIE_NAME}=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${maxAge}${domain ? `; Domain=${domain}` : ''}`);
}

export function clearAccessCookie(res: any) {
	 const domain = process.env.COOKIE_DOMAIN;
	 res.setHeader('Set-Cookie', `${COOKIE_NAME}=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0${domain ? `; Domain=${domain}` : ''}`);
}


