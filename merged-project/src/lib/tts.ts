import { put } from '@vercel/blob';

type TtsOpts = { voiceId?: string; sectionId: string; resultId: string };

export async function synthesize(text: string, opts: TtsOpts): Promise<string> {
	 const key = `mdd:tts:${opts.resultId}:${opts.sectionId}`;
	 // Simple in-blob cache by deterministic path
	 const filename = `${key}.mp3`.replace(/[:]/g, '_');
	 const existing = process.env.BLOB_READ_WRITE_TOKEN ? undefined : undefined; // Placeholder for future head request
	 if (existing) return existing;
	 const audio = await textToSpeechOpenAI(text, opts.voiceId);
	 const { url } = await put(filename, audio, { access: 'public', token: process.env.BLOB_READ_WRITE_TOKEN });
	 return url;
}

async function textToSpeechOpenAI(text: string, voiceId?: string): Promise<Blob> {
	 const apiKey = process.env.OPENAI_API_KEY;
	 if (!apiKey) throw new Error('Missing OPENAI_API_KEY');
	 const resp = await fetch('https://api.openai.com/v1/audio/speech', {
		 method: 'POST',
		 headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
		 body: JSON.stringify({ model: 'gpt-4o-mini-tts', voice: voiceId || 'alloy', input: text.slice(0, 4000) }),
	 });
	 if (!resp.ok) throw new Error('TTS failed');
	 const arrayBuf = await resp.arrayBuffer();
	 return new Blob([arrayBuf], { type: 'audio/mpeg' });
}


