// Removed Next.js 'use client' directive
import { useEffect, useMemo, useRef, useState } from 'react';
import type { ResultsRecord, GraceMessage, GraceThread } from '@/types/results';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Chip from '@/components/ui/Chip';

type Props = {
	 result: ResultsRecord;
	 premium: boolean;
};

function now() { return Date.now(); }

export default function GraceCoach({ result, premium }: Props) {
	 const [thread, setThread] = useState<GraceThread>([]);
	 const inputRef = useRef<HTMLInputElement>(null);

	 useEffect(() => {
		 (async () => {
			 try {
				 const res = await fetch(`/api/results/${result.id}`);
				 if (res.ok) {
					 const data = await res.json();
					 const hist: GraceThread = data.graceThread ?? [];
					 setThread(hist.slice(-10));
				 }
			 } catch {}
		 })();
		 if (typeof window !== 'undefined') {
			 window.dispatchEvent(new CustomEvent('mdd:grace:view', { detail: { id: result.id, type: result.typeCode } }));
		 }
	 }, [result.id, result.typeCode]);

	 const basic = result.ai.basic;

	 async function sendPrompt(text: string) {
		 const user: GraceMessage = { role: 'user', text, ts: now() };
		 setThread((t) => [...t.slice(-9), user]);
		 const res = await fetch(`/api/grace/${result.id}/message`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) });
		 if (res.ok) {
			 const data = await res.json();
			 const assistant: GraceMessage = { role: 'assistant', text: data.reply, ts: now() };
			 setThread((t) => [...t.slice(-9), assistant]);
			 if (typeof window !== 'undefined') {
				 window.dispatchEvent(new CustomEvent('mdd:grace:reply', { detail: { id: result.id } }));
			 }
		 }
	 }

	 const narrationSections = useMemo(() => ([
		 { id: 'strengths', title: 'Strengths', items: basic.strengths },
		 { id: 'growth', title: 'Growth edges', items: basic.growthEdges },
		 { id: 'seven', title: '7‑Day Plan', items: basic.sevenDayPlan },
	 ]), [basic]);

	 return (
		 <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
			 <div className="lg:col-span-2 space-y-4">
				 {narrationSections.map((sec) => (
					 <Card key={sec.id} title={`Grace — ${sec.title}`}>
						 <div className="mb-3 text-sm text-[var(--muted)]">Here’s what I notice for your {result.typeCode} pattern:</div>
						 <ul className="list-disc pl-5 space-y-1">
							 {sec.items.map((line, i) => (
								 <li key={i}>{line}</li>
							 ))}
						 </ul>
					 </Card>
				 ))}

				 <Card title="Ask Grace">
					 <div className="space-y-3">
						 <div className="space-y-2">
							 {thread.map((m, i) => (
								 <div key={i} className={m.role === 'user' ? 'text-right' : ''}>
									 <Chip tone={m.role === 'user' ? 'brand' : 'neutral'} label={new Date(m.ts).toLocaleTimeString()} />
									 <div className={`inline-block panel px-3 py-2 ml-2 ${m.role === 'user' ? 'bg-[var(--panel-2)]' : ''}`}>{m.text}</div>
								 </div>
							 ))}
						 </div>
						 <div className="flex gap-2">
							 <input ref={inputRef} className="flex-1 panel px-3 py-2" placeholder="Ask about your plan, a script, or a situation…" aria-label="Ask Grace" />
							 <Button variant="primary" onClick={() => { const v = inputRef.current?.value?.trim(); if (v) { void sendPrompt(v); inputRef.current!.value = ''; } }}>Send</Button>
						 </div>
					 </div>
				 </Card>
			 </div>
			 <div className="lg:col-span-1 space-y-4">
				 <Card title="Your snapshot">
					 <div className="flex flex-wrap gap-2 mb-3"><Chip tone="brand" label={result.typeCode} /><Chip label={`SE ${result.scores.SE}`} /><Chip label={`AS ${result.scores.AS}`} /><Chip label={`DF ${result.scores.DF}`} /><Chip label={`RP ${result.scores.RP}`} /></div>
					 <div className="text-sm text-[var(--muted)]">Grace is your AI coach. Ask for scripts, weekly focus, or how to handle tricky moments.</div>
				 </Card>
				 {!premium && (
					 <Card title="Upgrade to Premium (+$39 = $88 total)">
						 <p className="text-sm text-[var(--muted)] mb-3">Unlock the 8‑week program, Grace’s voice, Conversation Vault, Compatibility Matrix, and your workbook PDF.</p>
						 <a className="btn-base bg-[var(--brand)] text-white h-[44px] px-4 rounded-xl" href={process.env.NEXT_PUBLIC_THRIVECART_PREMIUM_SINGLE_URL_LIVE || '#'}>Upgrade now</a>
					 </Card>
				 )}
			 </div>
		 </div>
	 );
}


