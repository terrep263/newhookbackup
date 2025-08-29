import { kvGet, kvSet } from './kv';
import type { ResultsRecord } from '@/types/results';

const RESULTS_PREFIX = 'mdd:results:';

export async function fetchResults(id: string): Promise<ResultsRecord | null> {
	 return await kvGet<ResultsRecord>(RESULTS_PREFIX + id);
}

// Placeholder for deterministic generation; in Phase 4 this would exist. We provide a minimal deterministic fallback.
export async function generateResults(id: string, seed?: Partial<ResultsRecord>): Promise<ResultsRecord> {
	 const base: ResultsRecord = seed as ResultsRecord || {
		 id,
		 createdAt: new Date().toISOString(),
		 kind: 'singles',
		 scores: { SE: 50, AS: 50, DF: 50, RP: 50 },
		 typeCode: 'S0-A0-D0-R0',
		 answers: {},
		 premium: false,
		 ai: {
			 basic: {
				 strengths: ["You bring steady presence.", "You communicate clearly."],
				 growthEdges: ["Practice timely decisions.", "Invite playful spontaneity."],
				 sevenDayPlan: [
					 'Name one core value today',
					 'Message one friend to reconnect',
					 'Identify an energizing activity',
					 'Practice a clear boundary statement',
					 'Take a reflective walk',
					 'Plan a simple social outing',
					 'Celebrate one micro‑win',
				 ],
				 thirtyDayPlan: { weeks: [
					 { title: 'Week 1 — Foundations', tasks: ['Clarify 3 values','Sleep routine','Warm reach-outs'] },
					 { title: 'Week 2 — Energy', tasks: ['Social energy audit','2 activities','Boundary phrase'] },
					 { title: 'Week 3 — Connection', tasks: ['Two dates or socials','Share needs','Reflect learnings'] },
					 { title: 'Week 4 — Momentum', tasks: ['One stretch goal','Debrief with friend','Plan next month'] },
				 ] },
				 compatibility: {
					 energizing: ['Direct communicators','Value‑aligned partners'],
					 challenging: ['Highly impulsive types','Avoidant patterns'],
					 tips: ['Lead with clarity','Set pace early']
				 },
				 scripts: ['“I’m looking for consistency and shared values.”','“I need a slower pace to build trust.”'],
			 },
		 },
	 };
	 await kvSet(RESULTS_PREFIX + id, base);
	 return base;
}

export async function getOrCreateResults(id: string): Promise<ResultsRecord> {
	 const existing = await fetchResults(id);
	 if (existing?.ai) return existing;
	 return await generateResults(id, existing ?? undefined);
}

export async function ensurePremiumData(id: string): Promise<ResultsRecord> {
	 const current = await getOrCreateResults(id);
	 if (current.ai.premium) return current;
	 const weeks = Array.from({ length: 8 }).map((_, i) => ({ title: `Week ${i+1}`, tasks: ['Practice A','Practice B','Practice C'] }));
	 const matrixRows = Array.from({ length: 16 }).map((_, i) => ({ type: `T${i+1}`, dynamics: 'Synergy on clarity and pacing', bridges: 'Agree on tempo; articulate needs' }));
	 const enriched: ResultsRecord = {
		 ...current,
		 premium: true,
		 ai: {
			 ...current.ai,
			 premium: {
				 extendedEightWeekPlan: { weeks },
				 conversationVault: { title: 'Conversation Vault', scripts: weeks.flatMap((w, i) => ([{ scenario: `Boundary ${i+1}`, script: '“I need to slow our pace to stay present.”' }, { scenario: `Check‑in ${i+1}`, script: '“Can we align on what we both want next?”' }])) },
				 compatibilityMatrix: { rows: matrixRows },
				 quickStart90: { segments: [
					 { title: 'Mindset reset', steps: ['Breath x3','Name 2 values','Choose one focus'] },
					 { title: 'Conversation challenge', steps: ['Invite a talk','Share one need','Ask one question'] },
					 { title: 'Action', steps: ['Plan one date','Schedule check‑in','Write reflection'] },
				 ] },
				 pdfWorkbookContent: { sections: [
					 { title: 'Foundations', body: ['Your values','Non‑negotiables','Pace preferences'] },
					 { title: 'Practices', body: ['Weekly rituals','Boundaries','Debriefs'] },
				 ] },
			 },
		 },
	 };
	 await kvSet(RESULTS_PREFIX + id, enriched);
	 return enriched;
}


