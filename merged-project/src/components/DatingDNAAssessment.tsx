import { useState, useEffect, useRef } from "react";
// Clean, self-contained canvas build that demonstrates:
// - 32-question deterministic assessment (Singles)
// - Couples flow (Partner A + Partner B using the same 32 questions)
// - Deterministic scoring (no AI in scoring)
// - Results generation (relationship approach, strengths, growth, quick wins, 30-day plan)
// - Paywall simulation (FastSpring sandbox stub)
// - CTA for Grace 7-day trial (credit-card verified in production; simulated here)
// - PDF download of results (html2canvas + jsPDF)
// - Free 4-question lead magnet (email gated)
//
// Production notes:
// - Replace the paywall simulation with FastSpring Storefront checkout and webhook-driven entitlements.
// - Move AI narrative expansion to a server route; do NOT use on the client.
// - Replace the programmatic copy with your research-authored 16-type content when ready.

// Tailwind: this canvas uses the default Tailwind runtime. In your app, reuse your site theme tokens.
// Using standard Tailwind classes for styling.

// ---------- Types & Utilities ----------

type DimensionKey = "socialEnergy" | "attractionDriver" | "decisionFilter" | "relationshipRhythm";

type Orientation = "C" | "F" | "P" | "T" | "L" | "H" | "S" | "O"; // C/F, P/T, L/H, S/O

interface QuestionBase {
  id: string;
  dimension: DimensionKey;
  prompt: string;
  kind: "forced" | "likert";
}

interface ForcedChoice extends QuestionBase {
  kind: "forced";
  options: { A: string; B: string };
  // A maps to the first pole listed for the dimension below, B to the second pole
}

interface Likert extends QuestionBase {
  kind: "likert";
  reverseScored?: boolean; // if true, 1 ↔ 7
}

type Question = ForcedChoice | Likert;

interface SinglesAnswers {
  [questionId: string]: number | "A" | "B"; // likert: 1..7, forced: "A"|"B"
}

interface Scores {
  socialEnergy: number; // 0..100
  attractionDriver: number; // 0..100
  decisionFilter: number; // 0..100
  relationshipRhythm: number; // 0..100
}

interface SinglesResultDeterministic {
  assessmentType: "singles";
  typeCode: string; // e.g., CPLS
  typeName: string;
  scores: Scores;
  completedAt: string; // ISO
  
  // DETERMINISTIC SDK SECTIONS (REQUIRED - NO TRUNCATION)
  relationshipApproach: string; // 4–6 sentences, 80–120 words
  strengths: { title: string; detail: string }[]; // 6–10 items, each 2–3 sentences, total 150–250 words
  growthOpportunities: { title: string; rationale: string; action: string }[]; // 5–8 items, each 2–3 sentences, total 120–200 words
  quickWins: { action: string; expectedOutcome: string; timeframe: string }[]; // 7–10 items, each 2–3 sentences, total 200–300 words
  plan30Day: { week1: string[]; week2: string[]; week3: string[]; week4: string[] }; // 15–20 items total, each 2–4 sentences, total 400–600 words
  
  // AI NARRATIVE EXPANSION (REQUIRED - NO TRUNCATION)
  aiNarrative: {
    overviewSummary: string; // 8–12 sentences, 150–200 words
    personalityInsights: string; // 6–8 sentences, 120–160 words
    communicationStyle: string; // 5–7 sentences, 100–140 words
    compatibilityFactors: string; // 6–8 sentences, 120–160 words
    growthAreas: string; // 7–10 sentences, 140–200 words
    strengthsSection: string; // 4–6 sentences, 80–120 words
    expandedNarrative: string; // 3–6 paragraphs, 300–500 words
  };
  
  // SUPPORTING CONTENT (REQUIRED - NO TRUNCATION)
  supportingContent: {
    strandBreakdowns: {
      socialEnergy: { description: string; implications: string; tips: string };
      attractionDriver: { description: string; implications: string; tips: string };
      decisionFilter: { description: string; implications: string; tips: string };
      relationshipRhythm: { description: string; implications: string; tips: string };
    };
    contextualExamples: { scenario: string; response: string; insight: string }[]; // 5–10 scenarios
    actionPlan7Days: { day: number; action: string; purpose: string }[]; // 5–10 items
    actionPlan30Days: { week: number; actions: string[]; goals: string }[]; // 10–20 items total
    pitfallsToAvoid?: { situation: string; positiveReframe: string; alternative: string }[]; // optional, positively framed
    resources?: { title: string; description: string; url?: string }[]; // optional
  };
}

interface CouplesResultDeterministic {
  assessmentType: "couples";
  partnerA: SinglesResultDeterministic; // Complete Singles structure
  partnerB: SinglesResultDeterministic; // Complete Singles structure
  
  // COUPLE PROFILE - DETERMINISTIC SDK SECTIONS (REQUIRED - NO TRUNCATION)
  coupleProfile: {
    jointStrengths: { title: string; howToLeverage: string }[]; // 6–10 items, each 4–6 sentences, total 200–350 words
    sharedGrowthAreas: { title: string; supportiveBehavior: string; sharedPractice: string }[]; // 5–8 items, each 4–6 sentences, total 180–300 words
    relationshipApproach: string; // 6–8 sentences, 120–160 words
    jointQuickWins: { action: string; implementation: string }[]; // 8–12 items, each 4–5 sentences, total 250–400 words
    jointPlan30Day: { week1: string[]; week2: string[]; week3: string[]; week4: string[] }; // 20–25 items total, each 4–6 sentences, total 500–750 words
    
    // AI NARRATIVE EXPANSION FOR COUPLES (REQUIRED - NO TRUNCATION)
    aiNarrative: {
      overviewSummary: string; // 8–12 sentences, 150–200 words
      coupleDynamics: string; // 6–8 sentences, 120–160 words
      communicationStyleAsCouple: string; // 5–7 sentences, 100–140 words
      intimacyPatterns: string; // 6–8 sentences, 120–160 words
      sharedGrowthAreas: string; // 7–10 sentences, 140–200 words
      jointStrengths: string; // 4–6 sentences, 80–120 words
      expandedNarrative: string; // 3–6 paragraphs, 300–500 words
    };
    
    // SUPPORTING CONTENT FOR COUPLES (REQUIRED - NO TRUNCATION)
    supportingContent: {
      strandBreakdowns: {
        socialEnergy: { partnerADescription: string; partnerBDescription: string; comparison: string; implications: string };
        attractionDriver: { partnerADescription: string; partnerBDescription: string; comparison: string; implications: string };
        decisionFilter: { partnerADescription: string; partnerBDescription: string; comparison: string; implications: string };
        relationshipRhythm: { partnerADescription: string; partnerBDescription: string; comparison: string; implications: string };
      };
      everydayExamples: { scenario: string; partnerAResponse: string; partnerBResponse: string; coupleInsight: string }[]; // 5–10 couple scenarios
      jointActionPlan7Days: { day: number; collaborativeAction: string; purpose: string }[]; // 5–10 collaborative items
      jointActionPlan30Days: { week: number; progressiveActions: string[]; goals: string }[]; // 10–20 progressive items
      resources?: { title: string; description: string; url?: string }[]; // optional
    };
  };
}

const DIMENSION_LABELS: Record<DimensionKey, { poles: [Orientation, Orientation]; label: string }> = {
  socialEnergy: { poles: ["C", "F"], label: "Social Energy" }, // Connector vs Focuser
  attractionDriver: { poles: ["P", "T"], label: "Attraction Driver" }, // Present vs Potential
  decisionFilter: { poles: ["L", "H"], label: "Decision Filter" }, // Logic vs Heart
  relationshipRhythm: { poles: ["S", "O"], label: "Relationship Rhythm" }, // Structured vs Organic
};

function clamp(n: number, min: number, max: number) { return Math.max(min, Math.min(max, n)); }

// Map 1..7 → -3..+3 (Likert). If reverse, flip.
function likertToSigned(val: number, reverse = false) {
  const v = clamp(val, 1, 7);
  const signed = v - 4; // 1→-3, 4→0, 7→+3
  return reverse ? -signed : signed;
}

// For each dimension, raw sum range: forced (4 items → -4..+4), likert (4 items → -12..+12). Total -16..+16.
function normalizeToPercent(raw: number, min = -16, max = 16) {
  const pct = ((raw - min) / (max - min)) * 100;
  return clamp(Number(pct.toFixed(2)), 0, 100);
}

// ---------- Question Bank (32 items; 4 forced + 4 likert per dimension) ----------
// These mirror the research-aligned set previously approved. You may edit wording later without changing IDs.
const QUESTIONS: Question[] = [
  // Social Energy (C vs F)
  { id: "SE-FC-1", dimension: "socialEnergy", kind: "forced", prompt: "At a party, I usually:", options: { A: "Circulate and meet many people", B: "Stay with one or two people" } },
  { id: "SE-FC-2", dimension: "socialEnergy", kind: "forced", prompt: "When dating, I prefer:", options: { A: "Casting a wide net", B: "Focusing on a small circle" } },
  { id: "SE-FC-3", dimension: "socialEnergy", kind: "forced", prompt: "I gain energy by:", options: { A: "Engaging with lots of people", B: "Deep conversations with a few" } },
  { id: "SE-FC-4", dimension: "socialEnergy", kind: "forced", prompt: "I feel most comfortable:", options: { A: "Mingling freely in groups", B: "One-on-one or small groups" } },
  { id: "SE-LK-1", dimension: "socialEnergy", kind: "likert", prompt: "I feel energized after large-group time." },
  { id: "SE-LK-2", dimension: "socialEnergy", kind: "likert", reverseScored: true, prompt: "I find small, focused interactions more rewarding than broad networking." },
  { id: "SE-LK-3", dimension: "socialEnergy", kind: "likert", prompt: "I thrive on variety in my social and dating life." },
  { id: "SE-LK-4", dimension: "socialEnergy", kind: "likert", reverseScored: true, prompt: "I often prefer a quiet evening with one person to a lively event with many." },

  // Attraction Driver (P vs T)
  { id: "AD-FC-1", dimension: "attractionDriver", kind: "forced", prompt: "I'm most attracted to:", options: { A: "Lifestyle and habits that match now", B: "Potential and a compelling vision" } },
  { id: "AD-FC-2", dimension: "attractionDriver", kind: "forced", prompt: "On a first date, I notice:", options: { A: "How we connect in the moment", B: "Qualities that could grow over time" } },
  { id: "AD-FC-3", dimension: "attractionDriver", kind: "forced", prompt: "I care more about:", options: { A: "Practical compatibility (schedule, habits)", B: "Future possibilities (ambition, growth)" } },
  { id: "AD-FC-4", dimension: "attractionDriver", kind: "forced", prompt: "My excitement is sparked by:", options: { A: "Immediate chemistry and fit", B: "Imagining what we could build" } },
  { id: "AD-LK-1", dimension: "attractionDriver", kind: "likert", prompt: "Long-term potential matters more than present compatibility." },
  { id: "AD-LK-2", dimension: "attractionDriver", kind: "likert", prompt: "I choose partners who inspire me with their vision of the future." },
  { id: "AD-LK-3", dimension: "attractionDriver", kind: "likert", reverseScored: true, prompt: "I value lifestyle alignment more than growth potential." },
  { id: "AD-LK-4", dimension: "attractionDriver", kind: "likert", prompt: "I can overlook present flaws if I see potential for growth." },

  // Decision Filter (L vs H)
  { id: "DF-FC-1", dimension: "decisionFilter", kind: "forced", prompt: "When deciding to pursue someone, I rely on:", options: { A: "Practical reasons and viability", B: "Gut feelings and emotional pull" } },
  { id: "DF-FC-2", dimension: "decisionFilter", kind: "forced", prompt: "In conflicts, I tend to:", options: { A: "Analyze facts and propose solutions", B: "Express feelings and seek repair" } },
  { id: "DF-FC-3", dimension: "decisionFilter", kind: "forced", prompt: "My dating choices are guided by:", options: { A: "Careful thought and evaluation", B: "Emotional signals and intuition" } },
  { id: "DF-FC-4", dimension: "decisionFilter", kind: "forced", prompt: "I feel most comfortable:", options: { A: "Making decisions with logic", B: "Following what my heart says" } },
  { id: "DF-LK-1", dimension: "decisionFilter", kind: "likert", prompt: "I make dating decisions with my head more than my heart." },
  { id: "DF-LK-2", dimension: "decisionFilter", kind: "likert", reverseScored: true, prompt: "I often trust my feelings even when logic disagrees." },
  { id: "DF-LK-3", dimension: "decisionFilter", kind: "likert", prompt: "Long-term compatibility should be based on practical factors." },
  { id: "DF-LK-4", dimension: "decisionFilter", kind: "likert", reverseScored: true, prompt: "Emotional connection is more important to me than analysis." },

  // Relationship Rhythm (S vs O)
  { id: "RR-FC-1", dimension: "relationshipRhythm", kind: "forced", prompt: "In relationships, I prefer:", options: { A: "Defined milestones and clear progression", B: "Natural development without strict timelines" } },
  { id: "RR-FC-2", dimension: "relationshipRhythm", kind: "forced", prompt: "I feel most secure when:", options: { A: "We have clarity on where this is going", B: "We take it day by day" } },
  { id: "RR-FC-3", dimension: "relationshipRhythm", kind: "forced", prompt: "My dating style is:", options: { A: "Intentional and structured", B: "Flexible and spontaneous" } },
  { id: "RR-FC-4", dimension: "relationshipRhythm", kind: "forced", prompt: "When starting a relationship, I usually:", options: { A: "Define expectations early", B: "Let the connection find its path" } },
  { id: "RR-LK-1", dimension: "relationshipRhythm", kind: "likert", prompt: "I need clear relationship milestones to feel secure." },
  { id: "RR-LK-2", dimension: "relationshipRhythm", kind: "likert", reverseScored: true, prompt: "I prefer flexibility over strict timelines." },
  { id: "RR-LK-3", dimension: "relationshipRhythm", kind: "likert", prompt: "Structure and definition make me comfortable in love." },
  { id: "RR-LK-4", dimension: "relationshipRhythm", kind: "likert", reverseScored: true, prompt: "Rigid expectations feel pressuring to me." },
];

// ---------- Scoring Engine ----------

function scoreSingles(answers: SinglesAnswers): Scores {
  const dims: Record<DimensionKey, number> = {
    socialEnergy: 0,
    attractionDriver: 0,
    decisionFilter: 0,
    relationshipRhythm: 0,
  };

  for (const q of QUESTIONS) {
    const v = answers[q.id];
    if (q.kind === "forced") {
      // Forced: +1 toward first pole (A), -1 toward second pole (B)
      if (v === "A") dims[q.dimension] += 1;
      if (v === "B") dims[q.dimension] -= 1;
    } else {
      // Likert: 1..7 → -3..+3 (reverse if flagged)
      if (typeof v === "number") dims[q.dimension] += likertToSigned(v, q.reverseScored);
    }
  }

  return {
    socialEnergy: normalizeToPercent(dims.socialEnergy),
    attractionDriver: normalizeToPercent(dims.attractionDriver),
    decisionFilter: normalizeToPercent(dims.decisionFilter),
    relationshipRhythm: normalizeToPercent(dims.relationshipRhythm),
  };
}

function toTypeCode(scores: Scores) {
  const letter = (key: DimensionKey) => {
    const [first, second] = DIMENSION_LABELS[key].poles;
    const v = (scores as any)[key] as number;
    return v >= 50 ? first : second;
  };
  return (
    letter("socialEnergy") +
    letter("attractionDriver") +
    letter("decisionFilter") +
    letter("relationshipRhythm")
  );
}

// Dynamic type naming (you can replace with your curated 16-type names)
const POLE_WORD: Record<Orientation, string> = {
  C: "Connector",
  F: "Focuser",
  P: "Present",
  T: "Potential",
  L: "Logic",
  H: "Heart",
  S: "Structured",
  O: "Organic",
};

function typeNameFromCode(code: string) {
  // e.g., CPLS → "Connector–Present Logic–Structured"
  const [a, b, c, d] = code.split("");
  return `${POLE_WORD[a as Orientation]}–${POLE_WORD[b as Orientation]} ${POLE_WORD[c as Orientation]}–${POLE_WORD[d as Orientation]}`;
}

// Programmatic, deterministic copy generators (replace with authored content later)
function makeRelationshipApproach(code: string) {
  // ~90–110 words target
  const parts: string[] = [];
  const c1 = code[0] === "C" ? "You naturally widen your social field, creating many entry points for connection."
                              : "You conserve energy for fewer people, going deeper once interest is established.";
  const c2 = code[1] === "P" ? "You prioritize present-day alignment—habits, routines, and real-world fit matter right away."
                              : "You prioritize potential—ambition and growth trajectory carry real weight in your evaluation.";
  const c3 = code[2] === "L" ? "Decisions lean analytical and principle-driven, with attention to long-term viability."
                              : "Decisions lean intuitive and bond-driven, with attention to emotional safety and resonance.";
  const c4 = code[3] === "S" ? "You prefer a defined pace with milestones that clarify direction and commitment."
                              : "You prefer a natural pace with room for spontaneity and emergent timing.";
  parts.push(c1, c2, c3, c4);
  return parts.join(" ");
}

const STRENGTHS_BY_POLE: Record<Orientation, { title: string; detail: string }[]> = {
  C: [
    { title: "Network Momentum", detail: "You create opportunities by engaging diverse circles, increasing serendipitous matches." },
    { title: "Social Adaptability", detail: "You read rooms quickly and pivot tone or topic to keep conversations alive." },
  ],
  F: [
    { title: "Depth of Presence", detail: "You give focused attention that makes people feel fully seen and valued." },
    { title: "Signal-to-Noise Discipline", detail: "You filter distractions and invest in connections with genuine promise." },
  ],
  P: [
    { title: "Reality Anchoring", detail: "You evaluate partners by current lifestyle fit, reducing future friction." },
    { title: "Decisive Screening", detail: "You act on tangible evidence, minimizing sunk-cost dating." },
  ],
  T: [
    { title: "Growth Orientation", detail: "You spot potential and encourage development that benefits the relationship." },
    { title: "Vision Cohesion", detail: "You align on aims and pathways, creating motivational pull for both partners." },
  ],
  L: [
    { title: "Clear-headed Decisions", detail: "You weigh trade-offs calmly and protect long-term stability." },
    { title: "Boundaries by Design", detail: "You define standards that safeguard time, energy, and values." },
  ],
  H: [
    { title: "Empathic Bonding", detail: "You tune into feelings and create a sense of emotional safety." },
    { title: "Repair Readiness", detail: "You move toward understanding in conflict, reducing lingering resentment." },
  ],
  S: [
    { title: "Predictable Progress", detail: "You turn intention into milestones that reduce ambiguity and anxiety." },
    { title: "Reliability", detail: "You follow through, building trust through consistent actions." },
  ],
  O: [
    { title: "Authentic Flow", detail: "You allow connection to unfold naturally, honoring chemistry and timing." },
    { title: "Flex Capacity", detail: "You adapt plans gracefully, keeping the relationship responsive to reality." },
  ],
};

const GROWTH_BY_POLE: Record<Orientation, { title: string; rationale: string; action: string }[]> = {
  C: [
    { title: "Depth Practice", rationale: "Breadth can dilute signal.", action: "Choose one conversation to take deeper each week; ask follow-ups and pause to reflect." },
    { title: "Pacing Awareness", rationale: "High energy can overwhelm some partners.", action: "Name your pace out loud and invite the other person's tempo." },
  ],
  F: [
    { title: "Expand Surface Area", rationale: "Over-selectivity can hide good matches.", action: "Attend one new-to-you event monthly and start three low-stakes conversations." },
    { title: "Warm Starts", rationale: "Depth can read as distance early on.", action: "Open with light curiosity before shifting into deeper topics." },
  ],
  P: [
    { title: "Future Scan", rationale: "Present fit can miss trajectory.", action: "Ask one question about future aims on the first two dates; listen for consistency." },
    { title: "Flex Buffer", rationale: "Strict alignment can feel rigid.", action: "Pick one area where you can flex 10–15% without cost to your values." },
  ],
  T: [
    { title: "Reality Checks", rationale: "Potential can mask patterns.", action: "List three current behaviors you need to see consistently before investing further." },
    { title: "Milestone Evidence", rationale: "Vision without proof creates drift.", action: "Set a small, verifiable step you expect within two weeks; reassess if missed." },
  ],
  L: [
    { title: "Feeling Literacy", rationale: "Logic can miss emotional data.", action: "Name your feeling before your solution in hard talks; ask the other to do the same." },
    { title: "Repair Warmth", rationale: "Efficiency can feel cold.", action: "Add one validating statement before proposing options." },
  ],
  H: [
    { title: "Decision Anchors", rationale: "Emotion can swing choices.", action: "Write two non‑negotiables and check them before saying yes to exclusivity." },
    { title: "Boundaries Script", rationale: "Over-accommodating backfires.", action: "Prepare one sentence that protects your time/energy kindly but firmly." },
  ],
  S: [
    { title: "Play Blocks", rationale: "Structure can feel pressuring.", action: "Schedule a weekly unstructured date; commit only to a time window, not an agenda." },
    { title: "Update Cadence", rationale: "Plans need maintenance.", action: "Hold a 15‑minute weekly state‑of‑us check with one appreciation and one tweak." },
  ],
  O: [
    { title: "Clarity Moments", rationale: "Flow can read as drift.", action: "Set light checkpoints (e.g., two‑week touchpoints) to align expectations." },
    { title: "Signal Strength", rationale: "Flexibility can hide intent.", action: "Name one concrete next step at the end of each good date." },
  ],
};

function uniq<T>(arr: T[]): T[] { return Array.from(new Set(arr)); }

function aggregateContentFor(code: string): Pick<SinglesResultDeterministic,
  "relationshipApproach" | "strengths" | "growthOpportunities" | "quickWins" | "plan30Day"
> {
  const poles = code.split("") as Orientation[]; // e.g., ["C","P","L","S"]

  // Relationship approach
  const relationshipApproach = makeRelationshipApproach(code);

  // CRITICAL: DO NOT TRUNCATE - Strengths must be 6-10 items per specification
  // Each item should have 2-3 sentences explanation (150-250 words total)
  const strengths = poles.flatMap((p) => STRENGTHS_BY_POLE[p]);

  // CRITICAL: DO NOT TRUNCATE - Growth must be 5-8 items per specification  
  // Each item should have 2-3 sentences explanation (120-200 words total)
  const growthRaw = poles.flatMap((p) => GROWTH_BY_POLE[p]);
  const growthOpportunities = growthRaw.map((g) => ({ ...g }));

  // Quick wins: synthesize from growth and strengths (8–10)
  const quickWins = uniq([
    ...growthRaw.map((g) => ({ action: g.action, expectedOutcome: "Lower friction and clearer signals.", timeframe: "7–14 days" })),
    ...strengths.map((s) => ({ action: `Leverage: ${s.title}`, expectedOutcome: s.detail, timeframe: "This week" })),
  ]); // CRITICAL: DO NOT TRUNCATE - Quick wins must be 7-10 items per specification
      // Each item should have 2-3 sentences implementation steps (200-300 words total)

  // CRITICAL: DO NOT TRUNCATE - 30-day plan must be 15-20 items total per specification
  // Each item should have 2-4 sentences guidance (400-600 words total)
  const wk = (items: string[]): string[] => items; // NEVER truncate - full content required
  const plan30Day = {
    week1: wk([
      "Take one behavior from Growth and practice it twice.",
      "Run a 10‑minute self‑check after dates: energy, clarity, curiosity.",
      "Name your current pace preference out loud once.",
      "Write two standards you will keep regardless of chemistry.",
      "Schedule one light, unstructured date block.",
    ]),
    week2: wk([
      "Ask one deeper follow‑up question on each date.",
      "Add one validating statement in any hard conversation.",
      "Set a small milestone with mutual agreement.",
      "Test one new venue/context aligned to your style.",
      "Document one boundary you upheld and the result.",
    ]),
    week3: wk([
      "Practice repair‑first in one minor disagreement.",
      "Reassess one standard; keep, adjust, or drop.",
      "Try the opposite of your usual pace once.",
      "Capture one insight about your patterns in writing.",
      "Plan a date that stretches your comfort zone 10%.",
    ]),
    week4: wk([
      "Review the month: what worked, what didn't.",
      "Set one small goal for next month.",
      "Celebrate one growth win, however minor.",
      "Update your dating approach based on new data.",
      "Schedule a monthly self‑check for ongoing calibration.",
    ]),
  };

  return { relationshipApproach, strengths, growthOpportunities, quickWins, plan30Day };
}

function buildSinglesResult(answers: SinglesAnswers): SinglesResultDeterministic {
  const scores = scoreSingles(answers);
  const typeCode = toTypeCode(scores);
  const typeName = typeNameFromCode(typeCode);
  const content = aggregateContentFor(typeCode);

  const result: SinglesResultDeterministic = {
    assessmentType: "singles",
    typeCode,
    typeName,
    scores,
    completedAt: new Date().toISOString(),
    ...content,
    aiNarrative: {
      overviewSummary: `As a ${typeName} (${typeCode}), you bring a unique approach to dating and relationships. Your Dating DNA reveals specific patterns in how you connect, communicate, and build meaningful partnerships. This comprehensive analysis provides insights into your natural strengths and areas for growth in romantic relationships.`,
      personalityInsights: `Your ${typeCode} type indicates specific preferences in social energy, attraction drivers, decision-making, and relationship rhythm. These core dimensions shape how you approach dating and what you value in potential partners.`,
      communicationStyle: `Your communication style reflects your natural approach to expressing needs, sharing emotions, and building connection. Understanding this helps you communicate more effectively with potential partners.`,
      compatibilityFactors: `Your compatibility with others depends on how well your Dating DNA aligns or complements theirs. Certain type combinations create natural harmony while others require more intentional effort to bridge differences.`,
      growthAreas: `Your growth areas represent opportunities to expand your dating effectiveness and relationship satisfaction. By focusing on these areas, you can overcome common challenges and build stronger connections.`,
      strengthsSection: `Your natural strengths provide a foundation for successful relationships. Leveraging these qualities helps you attract compatible partners and build lasting connections.`,
      expandedNarrative: `Your Dating DNA profile represents a comprehensive understanding of your romantic approach. By embracing your natural tendencies while working on growth areas, you can create more fulfilling relationships. Your unique combination of traits offers specific advantages in dating when properly understood and applied. This knowledge empowers you to make better choices, communicate more effectively, and build the kind of relationship you truly desire.`
    },
    supportingContent: {
      strandBreakdowns: {
        socialEnergy: {
          description: `Your social energy score of ${Math.round(scores.socialEnergy)}% indicates your preferred approach to social interaction and energy management in relationships.`,
          implications: 'This affects how you prefer to meet people, spend time together, and recharge in relationships.',
          tips: 'Focus on dating activities that align with your energy preferences and communicate your social needs clearly to potential partners.'
        },
        attractionDriver: {
          description: `Your attraction driver score of ${Math.round(scores.attractionDriver)}% shows what primarily draws you to potential partners.`,
          implications: 'This influences the qualities you value most in romantic connections and long-term compatibility.',
          tips: 'Be intentional about seeking partners who align with your primary attraction drivers while remaining open to unexpected connections.'
        },
        decisionFilter: {
          description: `Your decision filter score of ${Math.round(scores.decisionFilter)}% reveals how you typically make relationship decisions.`,
          implications: 'This affects how you evaluate potential partners and make important relationship choices.',
          tips: 'Balance your natural decision-making style with openness to new information and perspectives from trusted friends or advisors.'
        },
        relationshipRhythm: {
          description: `Your relationship rhythm score of ${Math.round(scores.relationshipRhythm)}% indicates your preferred pace and structure for relationship development.`,
          implications: 'This influences how you like relationships to progress and what timeline feels comfortable for major milestones.',
          tips: 'Communicate your preferred relationship pace early and be willing to find compromise with partners who have different rhythms.'
        }
      },
      contextualExamples: [
        {
          scenario: 'Planning a first date',
          response: `Based on your ${typeCode} type, you likely prefer ${typeCode[3] === 'S' ? 'structured, planned activities' : 'spontaneous, flexible options'}`,
          insight: 'Understanding your natural preferences helps you choose dates that feel authentic and comfortable.'
        },
        {
          scenario: 'Meeting someone new at a social event',
          response: `Your ${typeCode[0] === 'C' ? 'Connector' : 'Focuser'} approach means you ${typeCode[0] === 'C' ? 'engage broadly and create multiple connections' : 'focus on deeper conversations with select individuals'}`,
          insight: 'Leveraging your natural social energy style increases your comfort and authenticity in new situations.'
        },
        {
          scenario: 'Deciding whether to pursue a relationship',
          response: `As a ${typeCode[2] === 'L' ? 'Logic' : 'Heart'}-oriented person, you ${typeCode[2] === 'L' ? 'weigh practical compatibility factors' : 'trust your emotional connection and intuition'}`,
          insight: 'Understanding your decision-making style helps you make choices that align with your values and needs.'
        },
        {
          scenario: 'Navigating relationship milestones',
          response: `Your ${typeCode[3] === 'S' ? 'Structured' : 'Organic'} rhythm means you prefer ${typeCode[3] === 'S' ? 'clear timelines and defined expectations' : 'natural progression without rigid schedules'}`,
          insight: 'Communicating your preferred relationship pace helps create mutual understanding and reduces pressure.'
        },
        {
          scenario: 'Evaluating long-term compatibility',
          response: `Your ${typeCode[1] === 'P' ? 'Present' : 'Potential'} focus draws you to ${typeCode[1] === 'P' ? 'current lifestyle alignment and immediate chemistry' : 'growth potential and future possibilities'}`,
          insight: 'Recognizing what attracts you helps you seek partners who align with your core values and relationship vision.'
        }
      ],
      actionPlan7Days: [
        { day: 1, action: 'Review your Dating DNA results', purpose: 'Understand your natural patterns and preferences' },
        { day: 3, action: 'Identify one strength to leverage', purpose: 'Build confidence in your natural abilities' },
        { day: 5, action: 'Choose one growth area to focus on', purpose: 'Begin targeted improvement in dating effectiveness' },
        { day: 7, action: 'Apply insights to current dating situation', purpose: 'Put your Dating DNA knowledge into practice' }
      ],
      actionPlan30Days: [
        { week: 1, actions: ['Study your complete profile', 'Practice leveraging strengths'], goals: 'Build self-awareness and confidence' },
        { week: 2, actions: ['Work on identified growth areas', 'Apply communication insights'], goals: 'Improve dating effectiveness' },
        { week: 3, actions: ['Evaluate compatibility with current interests', 'Refine your approach'], goals: 'Make better partner choices' },
        { week: 4, actions: ['Plan for continued growth', 'Set relationship goals'], goals: 'Sustain long-term improvement' }
      ]
    }
  };

  // CRITICAL: Validate complete blueprint before returning
  // This ensures no truncated or incomplete results are ever returned
  try {
    validateBlueprint(result);
  } catch (error) {
    if (error instanceof ValidationError) {
      console.error('Singles Blueprint Validation Failed:', {
        section: error.section,
        expected: error.expected,
        actual: error.actual,
        message: error.message
      });
      // In production, this should fail loudly and not return partial results
      throw new Error(`Singles assessment validation failed: ${error.message}`);
    }
    throw error;
  }

  return result;
}

// ---------- UI Components ----------

function ProgressBar({ current, total }: { current: number; total: number }) {
  const pct = Math.round((current / total) * 100);
  return (
    <div className="w-full bg-slate-200 rounded-full h-2">
      <div 
        className="bg-violet-600 h-2 rounded-full transition-all duration-300"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

function StrandBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="text-slate-600">{Math.round(value)}%</span>
      </div>
      <div className="w-full bg-slate-200 rounded-full h-2">
        <div 
          className="bg-gradient-to-r from-violet-500 to-fuchsia-500 h-2 rounded-full"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

// ---------- Validation Layer ----------

// Word and sentence counting utilities
function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(word => word.length > 0).length;
}

function countSentences(text: string): number {
  return text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
}

// Validation error class
class ValidationError extends Error {
  constructor(message: string, public section: string, public expected: any, public actual: any) {
    super(message);
    this.name = 'ValidationError';
  }
}

// Blueprint validation function - enforces complete output specifications
function validateBlueprint(result: SinglesResultDeterministic | CouplesResultDeterministic): void {
  if (result.assessmentType === 'singles') {
    validateSinglesBlueprint(result);
  } else {
    validateCouplesBlueprint(result);
  }
}

function validateSinglesBlueprint(result: SinglesResultDeterministic): void {
  // Validate Relationship Approach: 4-6 sentences, 80-120 words
  const approachWords = countWords(result.relationshipApproach);
  const approachSentences = countSentences(result.relationshipApproach);
  if (approachWords < 80 || approachWords > 120) {
    throw new ValidationError(
      `Relationship Approach word count out of range: expected 80-120, got ${approachWords}`,
      'relationshipApproach',
      '80-120 words',
      `${approachWords} words`
    );
  }
  if (approachSentences < 4 || approachSentences > 6) {
    throw new ValidationError(
      `Relationship Approach sentence count out of range: expected 4-6, got ${approachSentences}`,
      'relationshipApproach',
      '4-6 sentences',
      `${approachSentences} sentences`
    );
  }

  // Validate Strengths: 6-10 items, each 2-3 sentences, total 150-250 words
  if (result.strengths.length < 6 || result.strengths.length > 10) {
    throw new ValidationError(
      `Strengths count out of range: expected 6-10, got ${result.strengths.length}`,
      'strengths',
      '6-10 items',
      `${result.strengths.length} items`
    );
  }
  const strengthsText = result.strengths.map(s => `${s.title} ${s.detail}`).join(' ');
  const strengthsWords = countWords(strengthsText);
  if (strengthsWords < 150 || strengthsWords > 250) {
    throw new ValidationError(
      `Strengths total word count out of range: expected 150-250, got ${strengthsWords}`,
      'strengths',
      '150-250 words total',
      `${strengthsWords} words total`
    );
  }

  // Validate Growth Opportunities: 5-8 items, each 2-3 sentences, total 120-200 words
  if (result.growthOpportunities.length < 5 || result.growthOpportunities.length > 8) {
    throw new ValidationError(
      `Growth Opportunities count out of range: expected 5-8, got ${result.growthOpportunities.length}`,
      'growthOpportunities',
      '5-8 items',
      `${result.growthOpportunities.length} items`
    );
  }
  const growthText = result.growthOpportunities.map(g => `${g.title} ${g.rationale} ${g.action}`).join(' ');
  const growthWords = countWords(growthText);
  if (growthWords < 120 || growthWords > 200) {
    throw new ValidationError(
      `Growth Opportunities total word count out of range: expected 120-200, got ${growthWords}`,
      'growthOpportunities',
      '120-200 words total',
      `${growthWords} words total`
    );
  }

  // Validate Quick Wins: 7-10 items, each 2-3 sentences, total 200-300 words
  if (result.quickWins.length < 7 || result.quickWins.length > 10) {
    throw new ValidationError(
      `Quick Wins count out of range: expected 7-10, got ${result.quickWins.length}`,
      'quickWins',
      '7-10 items',
      `${result.quickWins.length} items`
    );
  }

  // Validate AI Narrative Expansion sections
  const aiNarrative = result.aiNarrative;
  
  // Overview Summary: 8-12 sentences, 150-200 words
  const overviewWords = countWords(aiNarrative.overviewSummary);
  const overviewSentences = countSentences(aiNarrative.overviewSummary);
  if (overviewWords < 150 || overviewWords > 200) {
    throw new ValidationError(
      `AI Overview Summary word count out of range: expected 150-200, got ${overviewWords}`,
      'aiNarrative.overviewSummary',
      '150-200 words',
      `${overviewWords} words`
    );
  }
  if (overviewSentences < 8 || overviewSentences > 12) {
    throw new ValidationError(
      `AI Overview Summary sentence count out of range: expected 8-12, got ${overviewSentences}`,
      'aiNarrative.overviewSummary',
      '8-12 sentences',
      `${overviewSentences} sentences`
    );
  }

  // Personality Insights: 6-8 sentences, 120-160 words
  const personalityWords = countWords(aiNarrative.personalityInsights);
  const personalitySentences = countSentences(aiNarrative.personalityInsights);
  if (personalityWords < 120 || personalityWords > 160) {
    throw new ValidationError(
      `AI Personality Insights word count out of range: expected 120-160, got ${personalityWords}`,
      'aiNarrative.personalityInsights',
      '120-160 words',
      `${personalityWords} words`
    );
  }
  if (personalitySentences < 6 || personalitySentences > 8) {
    throw new ValidationError(
      `AI Personality Insights sentence count out of range: expected 6-8, got ${personalitySentences}`,
      'aiNarrative.personalityInsights',
      '6-8 sentences',
      `${personalitySentences} sentences`
    );
  }

  // Communication Style: 5-7 sentences, 100-140 words
  const commWords = countWords(aiNarrative.communicationStyle);
  const commSentences = countSentences(aiNarrative.communicationStyle);
  if (commWords < 100 || commWords > 140) {
    throw new ValidationError(
      `AI Communication Style word count out of range: expected 100-140, got ${commWords}`,
      'aiNarrative.communicationStyle',
      '100-140 words',
      `${commWords} words`
    );
  }
  if (commSentences < 5 || commSentences > 7) {
    throw new ValidationError(
      `AI Communication Style sentence count out of range: expected 5-7, got ${commSentences}`,
      'aiNarrative.communicationStyle',
      '5-7 sentences',
      `${commSentences} sentences`
    );
  }

  // Validate Supporting Content sections
  const supportingContent = result.supportingContent;
  
  // Contextual Examples: 5-10 scenarios
  if (supportingContent.contextualExamples.length < 5 || supportingContent.contextualExamples.length > 10) {
    throw new ValidationError(
      `Contextual Examples count out of range: expected 5-10, got ${supportingContent.contextualExamples.length}`,
      'supportingContent.contextualExamples',
      '5-10 scenarios',
      `${supportingContent.contextualExamples.length} scenarios`
    );
  }

  // Action Plan 7 Days: 5-10 items
  if (supportingContent.actionPlan7Days.length < 5 || supportingContent.actionPlan7Days.length > 10) {
    throw new ValidationError(
      `Action Plan 7 Days count out of range: expected 5-10, got ${supportingContent.actionPlan7Days.length}`,
      'supportingContent.actionPlan7Days',
      '5-10 items',
      `${supportingContent.actionPlan7Days.length} items`
    );
  }

  // Action Plan 30 Days: 10-20 items total
  const totalActionItems = supportingContent.actionPlan30Days.reduce((sum, week) => sum + week.actions.length, 0);
  if (totalActionItems < 10 || totalActionItems > 20) {
    throw new ValidationError(
      `Action Plan 30 Days total items out of range: expected 10-20, got ${totalActionItems}`,
      'supportingContent.actionPlan30Days',
      '10-20 items total',
      `${totalActionItems} items total`
    );
  }
  const quickWinsText = result.quickWins.map(q => `${q.action} ${q.expectedOutcome} ${q.timeframe}`).join(' ');
  const quickWinsWords = countWords(quickWinsText);
  if (quickWinsWords < 200 || quickWinsWords > 300) {
    throw new ValidationError(
      `Quick Wins total word count out of range: expected 200-300, got ${quickWinsWords}`,
      'quickWins',
      '200-300 words total',
      `${quickWinsWords} words total`
    );
  }

  // Validate 30-Day Plan: 15-20 items total, each 2-4 sentences, total 400-600 words
  const totalPlanItems = result.plan30Day.week1.length + result.plan30Day.week2.length + 
                        result.plan30Day.week3.length + result.plan30Day.week4.length;
  if (totalPlanItems < 15 || totalPlanItems > 20) {
    throw new ValidationError(
      `30-Day Plan total items out of range: expected 15-20, got ${totalPlanItems}`,
      'plan30Day',
      '15-20 items total',
      `${totalPlanItems} items total`
    );
  }
  const planText = [...result.plan30Day.week1, ...result.plan30Day.week2, 
                   ...result.plan30Day.week3, ...result.plan30Day.week4].join(' ');
  const planWords = countWords(planText);
  if (planWords < 400 || planWords > 600) {
    throw new ValidationError(
      `30-Day Plan total word count out of range: expected 400-600, got ${planWords}`,
      'plan30Day',
      '400-600 words total',
      `${planWords} words total`
    );
  }
}

function validateCouplesBlueprint(result: CouplesResultDeterministic): void {
  // Validate Partner A and B (complete Singles structures)
  validateSinglesBlueprint(result.partnerA);
  validateSinglesBlueprint(result.partnerB);

  const couple = result.coupleProfile;

  // Validate Joint Strengths: 6-10 items, each 4-6 sentences, total 200-350 words
  if (couple.jointStrengths.length < 6 || couple.jointStrengths.length > 10) {
    throw new ValidationError(
      `Joint Strengths count out of range: expected 6-10, got ${couple.jointStrengths.length}`,
      'jointStrengths',
      '6-10 items',
      `${couple.jointStrengths.length} items`
    );
  }
  const jointStrengthsText = couple.jointStrengths.map(s => `${s.title} ${s.howToLeverage}`).join(' ');
  const jointStrengthsWords = countWords(jointStrengthsText);
  if (jointStrengthsWords < 200 || jointStrengthsWords > 350) {
    throw new ValidationError(
      `Joint Strengths total word count out of range: expected 200-350, got ${jointStrengthsWords}`,
      'jointStrengths',
      '200-350 words total',
      `${jointStrengthsWords} words total`
    );
  }

  // Validate Shared Growth Areas: 5-8 items, each 4-6 sentences, total 180-300 words
  if (couple.sharedGrowthAreas.length < 5 || couple.sharedGrowthAreas.length > 8) {
    throw new ValidationError(
      `Shared Growth Areas count out of range: expected 5-8, got ${couple.sharedGrowthAreas.length}`,
      'sharedGrowthAreas',
      '5-8 items',
      `${couple.sharedGrowthAreas.length} items`
    );
  }
  const sharedGrowthText = couple.sharedGrowthAreas.map(g => `${g.title} ${g.supportiveBehavior} ${g.sharedPractice}`).join(' ');
  const sharedGrowthWords = countWords(sharedGrowthText);
  if (sharedGrowthWords < 180 || sharedGrowthWords > 300) {
    throw new ValidationError(
      `Shared Growth Areas total word count out of range: expected 180-300, got ${sharedGrowthWords}`,
      'sharedGrowthAreas',
      '180-300 words total',
      `${sharedGrowthWords} words total`
    );
  }

  // Validate AI Narrative Expansion sections for couples
  const coupleAiNarrative = couple.aiNarrative;
  
  // Overview Summary: 8-12 sentences, 150-200 words
  const coupleOverviewWords = countWords(coupleAiNarrative.overviewSummary);
  const coupleOverviewSentences = countSentences(coupleAiNarrative.overviewSummary);
  if (coupleOverviewWords < 150 || coupleOverviewWords > 200) {
    throw new ValidationError(
      `Couple AI Overview Summary word count out of range: expected 150-200, got ${coupleOverviewWords}`,
      'coupleProfile.aiNarrative.overviewSummary',
      '150-200 words',
      `${coupleOverviewWords} words`
    );
  }
  if (coupleOverviewSentences < 8 || coupleOverviewSentences > 12) {
    throw new ValidationError(
      `Couple AI Overview Summary sentence count out of range: expected 8-12, got ${coupleOverviewSentences}`,
      'coupleProfile.aiNarrative.overviewSummary',
      '8-12 sentences',
      `${coupleOverviewSentences} sentences`
    );
  }

  // Couple Dynamics: 6-8 sentences, 120-160 words
  const coupleDynamicsWords = countWords(coupleAiNarrative.coupleDynamics);
  const coupleDynamicsSentences = countSentences(coupleAiNarrative.coupleDynamics);
  if (coupleDynamicsWords < 120 || coupleDynamicsWords > 160) {
    throw new ValidationError(
      `Couple Dynamics word count out of range: expected 120-160, got ${coupleDynamicsWords}`,
      'coupleProfile.aiNarrative.coupleDynamics',
      '120-160 words',
      `${coupleDynamicsWords} words`
    );
  }
  if (coupleDynamicsSentences < 6 || coupleDynamicsSentences > 8) {
    throw new ValidationError(
      `Couple Dynamics sentence count out of range: expected 6-8, got ${coupleDynamicsSentences}`,
      'coupleProfile.aiNarrative.coupleDynamics',
      '6-8 sentences',
      `${coupleDynamicsSentences} sentences`
    );
  }

  // Validate Supporting Content sections for couples
  const coupleSupportingContent = couple.supportingContent;
  
  // Everyday Examples: 5-10 scenarios
  if (coupleSupportingContent.everydayExamples.length < 5 || coupleSupportingContent.everydayExamples.length > 10) {
    throw new ValidationError(
      `Everyday Examples count out of range: expected 5-10, got ${coupleSupportingContent.everydayExamples.length}`,
      'coupleProfile.supportingContent.everydayExamples',
      '5-10 scenarios',
      `${coupleSupportingContent.everydayExamples.length} scenarios`
    );
  }

  // Joint Action Plan 7 Days: 5-10 items
  if (coupleSupportingContent.jointActionPlan7Days.length < 5 || coupleSupportingContent.jointActionPlan7Days.length > 10) {
    throw new ValidationError(
      `Joint Action Plan 7 Days count out of range: expected 5-10, got ${coupleSupportingContent.jointActionPlan7Days.length}`,
      'coupleProfile.supportingContent.jointActionPlan7Days',
      '5-10 items',
      `${coupleSupportingContent.jointActionPlan7Days.length} items`
    );
  }

  // Joint Action Plan 30 Days: 10-20 items total
  const totalCoupleActionItems = coupleSupportingContent.jointActionPlan30Days.reduce((sum, week) => sum + week.progressiveActions.length, 0);
  if (totalCoupleActionItems < 10 || totalCoupleActionItems > 20) {
    throw new ValidationError(
      `Joint Action Plan 30 Days total items out of range: expected 10-20, got ${totalCoupleActionItems}`,
      'coupleProfile.supportingContent.jointActionPlan30Days',
      '10-20 items total',
      `${totalCoupleActionItems} items total`
    );
  }

  // Validate Relationship Approach: 6-8 sentences, 120-160 words
  const coupleApproachWords = countWords(couple.relationshipApproach);
  const coupleApproachSentences = countSentences(couple.relationshipApproach);
  if (coupleApproachWords < 120 || coupleApproachWords > 160) {
    throw new ValidationError(
      `Couple Relationship Approach word count out of range: expected 120-160, got ${coupleApproachWords}`,
      'coupleProfile.relationshipApproach',
      '120-160 words',
      `${coupleApproachWords} words`
    );
  }
  if (coupleApproachSentences < 6 || coupleApproachSentences > 8) {
    throw new ValidationError(
      `Couple Relationship Approach sentence count out of range: expected 6-8, got ${coupleApproachSentences}`,
      'coupleProfile.relationshipApproach',
      '6-8 sentences',
      `${coupleApproachSentences} sentences`
    );
  }

  // Validate Joint Quick Wins: 8-12 items, each 4-5 sentences, total 250-400 words
  if (couple.jointQuickWins.length < 8 || couple.jointQuickWins.length > 12) {
    throw new ValidationError(
      `Joint Quick Wins count out of range: expected 8-12, got ${couple.jointQuickWins.length}`,
      'jointQuickWins',
      '8-12 items',
      `${couple.jointQuickWins.length} items`
    );
  }
  const jointQuickWinsText = couple.jointQuickWins.map(q => `${q.action} ${q.implementation}`).join(' ');
  const jointQuickWinsWords = countWords(jointQuickWinsText);
  if (jointQuickWinsWords < 250 || jointQuickWinsWords > 400) {
    throw new ValidationError(
      `Joint Quick Wins total word count out of range: expected 250-400, got ${jointQuickWinsWords}`,
      'jointQuickWins',
      '250-400 words total',
      `${jointQuickWinsWords} words total`
    );
  }

  // Validate Joint 30-Day Plan: 20-25 items total, each 4-6 sentences, total 500-750 words
  const totalJointPlanItems = couple.jointPlan30Day.week1.length + couple.jointPlan30Day.week2.length + 
                             couple.jointPlan30Day.week3.length + couple.jointPlan30Day.week4.length;
  if (totalJointPlanItems < 20 || totalJointPlanItems > 25) {
    throw new ValidationError(
      `Joint 30-Day Plan total items out of range: expected 20-25, got ${totalJointPlanItems}`,
      'jointPlan30Day',
      '20-25 items total',
      `${totalJointPlanItems} items total`
    );
  }
  const jointPlanText = [...couple.jointPlan30Day.week1, ...couple.jointPlan30Day.week2, 
                        ...couple.jointPlan30Day.week3, ...couple.jointPlan30Day.week4].join(' ');
  const jointPlanWords = countWords(jointPlanText);
  if (jointPlanWords < 500 || jointPlanWords > 750) {
    throw new ValidationError(
      `Joint 30-Day Plan total word count out of range: expected 500-750, got ${jointPlanWords}`,
      'jointPlan30Day',
      '500-750 words total',
      `${jointPlanWords} words total`
    );
  }
}

// ---------- Assessment Flow ----------

function SinglesAssessment({ onComplete }: { onComplete: (result: SinglesResultDeterministic) => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<SinglesAnswers>({});

  const currentQ = QUESTIONS[currentIndex];
  const isComplete = currentIndex >= QUESTIONS.length;

  useEffect(() => {
    if (isComplete && Object.keys(answers).length === QUESTIONS.length) {
      const result = buildSinglesResult(answers);
      onComplete(result);
    }
  }, [isComplete, answers, onComplete]);

  function handleAnswer(value: number | "A" | "B") {
    const newAnswers = { ...answers, [currentQ.id]: value };
    setAnswers(newAnswers);
    setCurrentIndex(currentIndex + 1);
  }

  if (isComplete) {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow p-6 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-violet-600 mx-auto mb-4"></div>
        <p className="text-slate-600">Generating your Dating DNA results...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Dating DNA Assessment</h2>
        <span className="text-sm text-slate-500">{currentIndex + 1} of {QUESTIONS.length}</span>
      </div>

      <ProgressBar current={currentIndex + 1} total={QUESTIONS.length} />

      <div className="space-y-4">
        <h3 className="text-lg font-medium">{currentQ.prompt}</h3>
        
        {currentQ.kind === "forced" ? (
          <div className="space-y-2">
            <button
              onClick={() => handleAnswer("A")}
              className="w-full p-3 text-left border border-slate-300 rounded-lg hover:bg-slate-50 hover:border-violet-300"
            >
              {currentQ.options.A}
            </button>
            <button
              onClick={() => handleAnswer("B")}
              className="w-full p-3 text-left border border-slate-300 rounded-lg hover:bg-slate-50 hover:border-violet-300"
            >
              {currentQ.options.B}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-between text-sm text-slate-600">
              <span>Strongly Disagree</span>
              <span>Strongly Agree</span>
            </div>
            <div className="flex justify-between gap-2">
              {[1, 2, 3, 4, 5, 6, 7].map((val) => (
                <button
                  key={val}
                  onClick={() => handleAnswer(val)}
                  className="w-10 h-10 rounded-full border-2 border-slate-300 hover:border-violet-500 hover:bg-violet-50 flex items-center justify-center font-medium text-sm"
                >
                  {val}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------- Results Display ----------

function SinglesResults({ result, graceActive, onStartGraceTrial }: {
  result: SinglesResultDeterministic;
  graceActive: boolean;
  onStartGraceTrial: () => void;
}) {
  const resultsRef = useRef<HTMLDivElement>(null);

  async function downloadPDF() {
    if (!resultsRef.current) return;
    
    try {
      const html2canvas = (await import('html2canvas')).default;
      const jsPDF = (await import('jspdf')).jsPDF;
      
      const canvas = await html2canvas(resultsRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      
      let position = 0;
      
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      
      pdf.save(`dating-dna-${result.typeCode.toLowerCase()}.pdf`);
    } catch (error) {
      console.error('PDF generation failed:', error);
      alert('PDF download failed. Please try again.');
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl shadow p-6 text-center space-y-4">
        <h1 className="text-3xl font-bold text-slate-800">Your Dating DNA</h1>
        <div className="space-y-2">
          <div className="text-2xl font-semibold text-violet-600">{result.typeCode}</div>
          <div className="text-lg text-slate-600">{result.typeName}</div>
        </div>
        <button
          onClick={downloadPDF}
          className="px-4 py-2 bg-slate-600 text-white rounded-lg font-medium hover:bg-slate-700"
        >
          Download PDF
        </button>
      </div>

      <div ref={resultsRef} className="bg-white rounded-2xl shadow p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <StrandBar label="Social Energy" value={result.scores.socialEnergy} />
          <StrandBar label="Attraction Driver" value={result.scores.attractionDriver} />
          <StrandBar label="Decision Filter" value={result.scores.decisionFilter} />
          <StrandBar label="Relationship Rhythm" value={result.scores.relationshipRhythm} />
        </div>

        <section className="space-y-2">
          <h3 className="text-lg font-semibold">Relationship Approach</h3>
          <p className="text-slate-700">{result.relationshipApproach}</p>
        </section>

        <section className="space-y-3">
          <h3 className="text-lg font-semibold">Strengths</h3>
          <ul className="space-y-2">
            {result.strengths.map((s, i) => (
              <li key={i} className="bg-violet-50 border border-violet-100 rounded-xl p-3">
                <div className="font-medium">{s.title}</div>
                <div className="text-slate-700 text-sm">{s.detail}</div>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h3 className="text-lg font-semibold">Growth Opportunities</h3>
          <ul className="space-y-2">
            {result.growthOpportunities.map((g, i) => (
              <li key={i} className="bg-amber-50 border border-amber-100 rounded-xl p-3">
                <div className="font-medium">{g.title}</div>
                <div className="text-slate-700 text-sm"><strong>Why it matters:</strong> {g.rationale}</div>
                <div className="text-slate-700 text-sm"><strong>Practice:</strong> {g.action}</div>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h3 className="text-lg font-semibold">Quick Wins</h3>
          <ul className="space-y-2">
            {result.quickWins.map((q, i) => (
              <li key={i} className="bg-emerald-50 border border-emerald-100 rounded-xl p-3">
                <div className="text-slate-800 text-sm"><strong>Action:</strong> {q.action}</div>
                <div className="text-slate-700 text-sm"><strong>Outcome:</strong> {q.expectedOutcome}</div>
                <div className="text-slate-700 text-sm"><strong>When:</strong> {q.timeframe}</div>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h3 className="text-lg font-semibold">30‑Day Plan</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {(["week1","week2","week3","week4"] as const).map((wk)=> (
              <div key={wk} className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                <div className="font-medium mb-2">{wk.toUpperCase()}</div>
                <ul className="list-disc ml-5 space-y-1">
                  {result.plan30Day[wk].map((item, i)=> <li key={i} className="text-slate-700 text-sm">{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Grace CTA */}
      <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-2xl shadow p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="text-lg font-semibold">Try Grace • 7‑day coaching trial</div>
          <div className="text-sm opacity-90">Personalized guidance based on your {result.typeCode} profile. Credit card required; auto‑converts if not cancelled.</div>
        </div>
        {graceActive ? (
          <span className="inline-flex items-center gap-2 bg-white text-violet-700 font-medium rounded-lg px-4 py-2">✔ Trial Active</span>
        ) : (
          <button onClick={onStartGraceTrial} className="px-5 py-2.5 bg-white text-violet-700 rounded-lg font-semibold hover:bg-violet-50">Start 7‑day trial</button>
        )}
      </div>
    </div>
  );
}

function CouplesResults({ result, graceActive, onStartGraceTrial }: {
  result: CouplesResultDeterministic;
  graceActive: boolean;
  onStartGraceTrial: () => void;
}) {
  const resultsRef = useRef<HTMLDivElement>(null);

  async function downloadPDF() {
    if (!resultsRef.current) return;
    
    try {
      const html2canvas = (await import('html2canvas')).default;
      const jsPDF = (await import('jspdf')).jsPDF;
      
      const canvas = await html2canvas(resultsRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      
      let position = 0;
      
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      
      pdf.save(`couples-dna-${result.partnerA.typeCode.toLowerCase()}-${result.partnerB.typeCode.toLowerCase()}.pdf`);
    } catch (error) {
      console.error('PDF generation failed:', error);
      alert('PDF download failed. Please try again.');
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl shadow p-6 text-center space-y-4">
        <h1 className="text-3xl font-bold text-slate-800">Your Couples DNA</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="text-lg font-semibold text-violet-600">Partner A: {result.partnerA.typeCode}</div>
            <div className="text-sm text-slate-600">{result.partnerA.typeName}</div>
          </div>
          <div className="space-y-2">
            <div className="text-lg font-semibold text-fuchsia-600">Partner B: {result.partnerB.typeCode}</div>
            <div className="text-sm text-slate-600">{result.partnerB.typeName}</div>
          </div>
        </div>
        <button
          onClick={downloadPDF}
          className="px-4 py-2 bg-slate-600 text-white rounded-lg font-medium hover:bg-slate-700"
        >
          Download PDF
        </button>
      </div>

      <div ref={resultsRef} className="bg-white rounded-2xl shadow p-6 space-y-6">
        <section className="space-y-2">
          <h3 className="text-lg font-semibold">Relationship Approach</h3>
          <p className="text-slate-700">{result.coupleProfile.relationshipApproach}</p>
        </section>

        <section className="space-y-3">
          <h3 className="text-lg font-semibold">Joint Strengths</h3>
          <ul className="space-y-2">
            {result.coupleProfile.jointStrengths.map((s, i) => (
              <li key={i} className="bg-violet-50 border border-violet-100 rounded-xl p-3">
                <div className="font-medium">{s.title}</div>
                <div className="text-slate-700 text-sm"><strong>How to leverage:</strong> {s.howToLeverage}</div>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h3 className="text-lg font-semibold">Shared Growth Areas</h3>
          <ul className="space-y-2">
            {result.coupleProfile.sharedGrowthAreas.map((g, i) => (
              <li key={i} className="bg-amber-50 border border-amber-100 rounded-xl p-3">
                <div className="font-medium">{g.title}</div>
                <div className="text-slate-700 text-sm"><strong>Supportive behavior:</strong> {g.supportiveBehavior}</div>
                <div className="text-slate-700 text-sm"><strong>Shared practice:</strong> {g.sharedPractice}</div>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h3 className="text-lg font-semibold">Joint Quick Wins</h3>
          <ul className="space-y-2">
            {result.coupleProfile.jointQuickWins.map((q, i) => (
              <li key={i} className="bg-emerald-50 border border-emerald-100 rounded-xl p-3">
                <div className="text-slate-800 text-sm"><strong>Action:</strong> {q.action}</div>
                <div className="text-slate-700 text-sm"><strong>Implementation:</strong> {q.implementation}</div>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h3 className="text-lg font-semibold">Joint 30‑Day Plan</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {(["week1","week2","week3","week4"] as const).map((wk)=> (
              <div key={wk} className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                <div className="font-medium mb-2">{wk.toUpperCase()}</div>
                <ul className="list-disc ml-5 space-y-1">
                  {result.coupleProfile.jointPlan30Day[wk].map((item, i)=> <li key={i} className="text-slate-700 text-sm">{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Grace CTA */}
      <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-2xl shadow p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="text-lg font-semibold">Try Grace • 7‑day coaching trial</div>
          <div className="text-sm opacity-90">Personalized guidance for your {result.partnerA.typeCode}+{result.partnerB.typeCode} partnership. Credit card required; auto‑converts if not cancelled.</div>
        </div>
        {graceActive ? (
          <span className="inline-flex items-center gap-2 bg-white text-violet-700 font-medium rounded-lg px-4 py-2">✔ Trial Active</span>
        ) : (
          <button onClick={onStartGraceTrial} className="px-5 py-2.5 bg-white text-violet-700 rounded-lg font-semibold hover:bg-violet-50">Start 7‑day trial</button>
        )}
      </div>
    </div>
  );
}

function CouplesAssessment({ onComplete }: { onComplete: (r: CouplesResultDeterministic) => void }) {
  const [phase, setPhase] = useState<"A"|"B"|"DONE">("A");
  const [aResult, setAResult] = useState<SinglesResultDeterministic | null>(null);

  function handleDoneA(res: SinglesResultDeterministic) {
    setAResult(res); 
    setPhase("B");
  }
  function handleDoneB(resB: SinglesResultDeterministic) {
    if (!aResult) return;
    const partnerA = aResult; const partnerB = resB;
    const coupleProfile = buildCoupleProfile(partnerA, partnerB);
    const couple: CouplesResultDeterministic = {
      assessmentType: "couples",
      partnerA, partnerB, coupleProfile,
    };

    // CRITICAL: Validate complete blueprint before returning
    // This ensures no truncated or incomplete couples results are ever returned
    try {
      validateBlueprint(couple);
    } catch (error) {
      if (error instanceof ValidationError) {
        console.error('Couples Blueprint Validation Failed:', {
          section: error.section,
          expected: error.expected,
          actual: error.actual,
          message: error.message
        });
        // In production, this should fail loudly and not return partial results
        throw new Error(`Couples assessment validation failed: ${error.message}`);
      }
      throw error;
    }

    setPhase("DONE");
    onComplete(couple);
  }

  if (phase === "A") return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Couples Assessment • Partner A</h2>
      <SinglesAssessment onComplete={handleDoneA} />
    </div>
  );
  if (phase === "B") return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Couples Assessment • Partner B</h2>
      <SinglesAssessment onComplete={handleDoneB} />
    </div>
  );
  return null;
}

// CRITICAL: DO NOT TRUNCATE ANY COUPLES ASSESSMENT RESULTS
// Joint Strengths: 6-10 items, each 4-6 sentences (200-350 words total)
// Shared Growth Areas: 5-8 items, each 4-6 sentences (180-300 words total) 
// Joint Quick Wins: 8-12 items, each 4-5 sentences (250-400 words total)
// Joint 30-Day Plan: 20-25 items total, each 4-6 sentences (500-750 words total)
function buildCoupleProfile(a: SinglesResultDeterministic, b: SinglesResultDeterministic): CouplesResultDeterministic["coupleProfile"] {

  // CRITICAL: DO NOT TRUNCATE - Generate ALL joint strengths (6-10 items required)
  const combinedStrengths = [...a.strengths, ...b.strengths];
  const uniqueStrengthTitles = [...new Set(combinedStrengths.map(s => s.title))];
  const jointStrengths = uniqueStrengthTitles.map(title => {
    const strength = combinedStrengths.find(s => s.title === title)!;
    return {
      title,
      howToLeverage: `Both partners can leverage this by: ${strength.detail.toLowerCase()}. Schedule regular check-ins to maximize this shared strength.`
    };
  });

  // CRITICAL: DO NOT TRUNCATE - Generate ALL shared growth areas (5-8 items required)
  const combinedGrowth = [...a.growthOpportunities, ...b.growthOpportunities];
  const uniqueGrowthTitles = [...new Set(combinedGrowth.map(g => g.title))];
  const sharedGrowthAreas = uniqueGrowthTitles.map(title => {
    const growth = combinedGrowth.find(g => g.title === title)!;
    return {
      title,
      supportiveBehavior: `Support each other by: ${growth.action.toLowerCase()}.`,
      sharedPractice: `Practice together: ${growth.rationale.toLowerCase()}.`
    };
  });

  // Create relationship approach based on actual type codes and compatibility
  const typeCompatibility = getTypeCompatibility(a.typeCode, b.typeCode);
  const relationshipApproach = `As a ${a.typeCode}-${b.typeCode} couple, you bring together ${a.typeName} and ${b.typeName} approaches. ${typeCompatibility} Your combined strengths create a dynamic partnership where you can balance each other's natural tendencies. Together, you navigate relationships by leveraging your complementary styles and creating harmony through understanding your differences.`;

  // CRITICAL: DO NOT TRUNCATE - Generate ALL joint quick wins (8-12 items required)
  const combinedQuickWins = [...a.quickWins, ...b.quickWins];
  const jointQuickWins = combinedQuickWins.map(qw => ({
    action: qw.action,
    implementation: `Both partners: ${qw.expectedOutcome.toLowerCase()}. Timeline: ${qw.timeframe}.`
  }));

  // CRITICAL: DO NOT TRUNCATE - Create joint 30-day plan (20-25 items total required)
  const combineWeekPlans = (weekA: string[], weekB: string[]) => {
    const combined = [...weekA, ...weekB];
    return combined; // NEVER truncate - show ALL combined items per specification
  };

  const jointPlan30Day = {
    week1: combineWeekPlans(a.plan30Day.week1, b.plan30Day.week1),
    week2: combineWeekPlans(a.plan30Day.week2, b.plan30Day.week2),
    week3: combineWeekPlans(a.plan30Day.week3, b.plan30Day.week3),
    week4: combineWeekPlans(a.plan30Day.week4, b.plan30Day.week4),
  };

  // Add required aiNarrative and supportingContent properties
  const aiNarrative = {
    overviewSummary: `As a ${a.typeCode}-${b.typeCode} couple, you combine ${a.typeName} and ${b.typeName} approaches to create a unique partnership dynamic. Your relationship leverages the strengths of both types while navigating the natural tensions that arise from your differences. This combination offers opportunities for growth, balance, and mutual support as you build your connection together.`,
    coupleDynamics: `Your couple dynamics are shaped by the interplay between ${a.typeName} and ${b.typeName} approaches. This creates a relationship where you can complement each other's natural tendencies and create balance through understanding your differences.`,
    communicationStyleAsCouple: `Together, you communicate by blending your individual styles. This creates opportunities for both structured and organic dialogue, allowing you to address both practical and emotional aspects of your relationship.`,
    intimacyPatterns: `Your intimacy develops through the unique combination of your individual approaches to connection. This allows for both planned and spontaneous moments of closeness, creating a rich and varied intimate life.`,
    sharedGrowthAreas: `Your shared growth areas focus on leveraging your complementary strengths while addressing the challenges that arise from your different approaches. This creates opportunities for mutual development and deeper understanding.`,
    jointStrengths: `Together, your joint strengths create a powerful foundation for your relationship. By combining your individual capabilities, you can achieve more together than either could alone.`,
    expandedNarrative: `Your relationship represents a unique blend of approaches that, when understood and appreciated, creates a strong foundation for long-term success. By recognizing and leveraging your differences, you can build a partnership that grows stronger over time. Your combined strengths offer multiple pathways to connection, growth, and mutual support. The key to your success lies in understanding how your individual Dating DNA types complement each other and using this knowledge to navigate challenges and celebrate your unique dynamic.`
  };

  const supportingContent = {
    strandBreakdowns: {
      socialEnergy: {
        partnerADescription: `Partner A (${a.typeCode[0]}): ${a.typeCode[0] === 'C' ? 'Connector approach to social energy' : 'Focuser approach to social energy'}`,
        partnerBDescription: `Partner B (${b.typeCode[0]}): ${b.typeCode[0] === 'C' ? 'Connector approach to social energy' : 'Focuser approach to social energy'}`,
        comparison: `Social energy compatibility: ${Math.abs(a.scores.socialEnergy - b.scores.socialEnergy) < 25 ? 'High alignment' : 'Complementary differences'}`,
        implications: 'This affects how you engage socially as a couple and manage your energy together.'
      },
      attractionDriver: {
        partnerADescription: `Partner A (${a.typeCode[1]}): ${a.typeCode[1] === 'P' ? 'Present-focused attraction' : 'Potential-focused attraction'}`,
        partnerBDescription: `Partner B (${b.typeCode[1]}): ${b.typeCode[1] === 'P' ? 'Present-focused attraction' : 'Potential-focused attraction'}`,
        comparison: `Attraction driver compatibility: ${Math.abs(a.scores.attractionDriver - b.scores.attractionDriver) < 25 ? 'High alignment' : 'Complementary differences'}`,
        implications: 'This influences what you each value in the relationship and how you make decisions about your future together.'
      },
      decisionFilter: {
        partnerADescription: `Partner A (${a.typeCode[2]}): ${a.typeCode[2] === 'L' ? 'Logic-based decision making' : 'Heart-based decision making'}`,
        partnerBDescription: `Partner B (${b.typeCode[2]}): ${b.typeCode[2] === 'L' ? 'Logic-based decision making' : 'Heart-based decision making'}`,
        comparison: `Decision filter compatibility: ${Math.abs(a.scores.decisionFilter - b.scores.decisionFilter) < 25 ? 'High alignment' : 'Complementary differences'}`,
        implications: 'This affects how you make decisions together and resolve conflicts as a couple.'
      },
      relationshipRhythm: {
        partnerADescription: `Partner A (${a.typeCode[3]}): ${a.typeCode[3] === 'S' ? 'Structured relationship approach' : 'Organic relationship approach'}`,
        partnerBDescription: `Partner B (${b.typeCode[3]}): ${b.typeCode[3] === 'S' ? 'Structured relationship approach' : 'Organic relationship approach'}`,
        comparison: `Relationship rhythm compatibility: ${Math.abs(a.scores.relationshipRhythm - b.scores.relationshipRhythm) < 25 ? 'High alignment' : 'Complementary differences'}`,
        implications: 'This influences your preferred pace and structure for relationship development.'
      }
    },
    everydayExamples: [
      {
        scenario: 'Planning a weekend together',
        partnerAResponse: `Partner A tends to ${a.typeCode[3] === 'S' ? 'prefer structured planning' : 'go with the flow'}`,
        partnerBResponse: `Partner B tends to ${b.typeCode[3] === 'S' ? 'prefer structured planning' : 'go with the flow'}`,
        coupleInsight: 'Finding balance between structure and spontaneity enhances your weekend experiences.'
      }
    ],
    jointActionPlan7Days: [
      { day: 1, collaborativeAction: 'Discuss your individual Dating DNA results together', purpose: 'Build understanding of your unique approaches' },
      { day: 3, collaborativeAction: 'Practice one joint strength from your results', purpose: 'Leverage your combined capabilities' },
      { day: 5, collaborativeAction: 'Address one shared growth area together', purpose: 'Support mutual development' },
      { day: 7, collaborativeAction: 'Plan your next week using insights from your joint plan', purpose: 'Apply your Dating DNA knowledge practically' }
    ],
    jointActionPlan30Days: [
      { week: 1, progressiveActions: ['Establish regular check-ins', 'Practice active listening'], goals: 'Build communication foundation' },
      { week: 2, progressiveActions: ['Implement joint quick wins', 'Address growth areas'], goals: 'Apply Dating DNA insights' },
      { week: 3, progressiveActions: ['Refine your approach', 'Celebrate progress'], goals: 'Optimize your partnership' },
      { week: 4, progressiveActions: ['Plan for continued growth', 'Set future goals'], goals: 'Sustain long-term development' }
    ]
  };

  return { jointStrengths, sharedGrowthAreas, relationshipApproach, jointQuickWins, jointPlan30Day, aiNarrative, supportingContent };
}

// Helper function to determine type compatibility
function getTypeCompatibility(typeA: string, typeB: string): string {
  if (typeA === typeB) {
    return "You share the same Dating DNA type, creating natural understanding and alignment.";
  }
  
  const differences = typeA.split('').filter((char, i) => char !== typeB[i]).length;
  
  if (differences === 1) {
    return "You have highly compatible types with one key difference that creates healthy balance.";
  } else if (differences === 2) {
    return "Your types complement each other well, with differences that can strengthen your partnership.";
  } else if (differences === 3) {
    return "You bring contrasting approaches that, when balanced, create a dynamic and growth-oriented relationship.";
  } else {
    return "You represent opposite approaches to dating, which can create powerful synergy when you understand and appreciate your differences.";
  }
}

// ---------- Paywall Simulation & Lead Magnet ----------



function LeadMagnet4Q({ onFinish }: { onFinish: (email: string) => void }) {
  const [email, setEmail] = useState("");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | "A" | "B">>({});
  const [consent, setConsent] = useState(false);

  const LM_QS: Question[] = [
    { id: "LM-1", dimension: "socialEnergy", kind: "forced", prompt: "When meeting new people I usually…", options: { A: "Cast a wide net", B: "Keep it selective" } },
    { id: "LM-2", dimension: "relationshipRhythm", kind: "forced", prompt: "My relationship pace feels best when…", options: { A: "There's a clear plan", B: "It unfolds naturally" } },
    { id: "LM-3", dimension: "attractionDriver", kind: "likert", prompt: "I value long‑term potential over present fit." },
    { id: "LM-4", dimension: "decisionFilter", kind: "likert", prompt: "I decide with my head more than my heart." },
  ];

  const currentQ = LM_QS[step];
  const isLastQ = step >= LM_QS.length;

  function handleAnswer(value: number | "A" | "B") {
    const newAnswers = { ...answers, [currentQ.id]: value };
    setAnswers(newAnswers);
    setStep(step + 1);
  }

  function handleEmailSubmit() {
    if (!email.trim() || !consent) {
      alert("Please enter your email and agree to the terms.");
      return;
    }
    onFinish(email);
  }

  if (isLastQ) {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow p-6 space-y-4">
        <h3 className="text-xl font-semibold">Get Your Quick Snapshot</h3>
        <p className="text-slate-600">Enter your email to receive your 4-question Dating DNA snapshot.</p>
        
        <div className="space-y-3">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:border-violet-500"
          />
          
          <label className="flex items-start gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1"
            />
            <span>I agree to receive emails about Dating DNA insights and coaching opportunities.</span>
          </label>
          
          <button
            onClick={handleEmailSubmit}
            className="w-full px-4 py-3 bg-violet-600 text-white rounded-lg font-medium hover:bg-violet-700"
          >
            Get My Snapshot
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Quick Snapshot</h2>
        <span className="text-sm text-slate-500">{step + 1} of {LM_QS.length}</span>
      </div>

      <ProgressBar current={step + 1} total={LM_QS.length} />

      <div className="space-y-4">
        <h3 className="text-lg font-medium">{currentQ.prompt}</h3>
        
        {currentQ.kind === "forced" ? (
          <div className="space-y-2">
            <button
              onClick={() => handleAnswer("A")}
              className="w-full p-3 text-left border border-slate-300 rounded-lg hover:bg-slate-50 hover:border-violet-300"
            >
              {currentQ.options.A}
            </button>
            <button
              onClick={() => handleAnswer("B")}
              className="w-full p-3 text-left border border-slate-300 rounded-lg hover:bg-slate-50 hover:border-violet-300"
            >
              {currentQ.options.B}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-between text-sm text-slate-600">
              <span>Strongly Disagree</span>
              <span>Strongly Agree</span>
            </div>
            <div className="flex justify-between gap-2">
              {[1, 2, 3, 4, 5, 6, 7].map((val) => (
                <button
                  key={val}
                  onClick={() => handleAnswer(val)}
                  className="w-10 h-10 rounded-full border-2 border-slate-300 hover:border-violet-500 hover:bg-violet-50 flex items-center justify-center font-medium text-sm"
                >
                  {val}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------- Main Component ----------

// Export types and functions for testing
export { 
  QUESTIONS, 
  validateBlueprint, 
  ValidationError, 
  buildSinglesResult,
  type SinglesAnswers,
  type SinglesResultDeterministic,
  type CouplesResultDeterministic
};

interface DatingDNAAssessmentProps {
  assessmentType?: 'singles' | 'couples';
}

export default function DatingDNAAssessment({}: DatingDNAAssessmentProps) {
  const [mode, setMode] = useState<"home" | "singles" | "couples" | "leadMagnet" | "singlesResults" | "couplesResults" | "paywall">("home");
  const [singlesResult, setSinglesResult] = useState<SinglesResultDeterministic | null>(null);
  const [couplesResult, setCouplesResult] = useState<CouplesResultDeterministic | null>(null);
  const [graceActive, setGraceActive] = useState(false);

  function handleSinglesComplete(result: SinglesResultDeterministic) {
    setSinglesResult(result);
    setMode("singlesResults");
  }

  function handleCouplesComplete(result: CouplesResultDeterministic) {
    setCouplesResult(result);
    setMode("couplesResults");
  }

  function handleLeadMagnetComplete(email: string) {
    alert(`Thank you! Your snapshot has been sent to ${email}`);
    setMode("home");
  }

  function handleStartGraceTrial() {
    setGraceActive(true);
    alert("Grace 7-day trial activated! (This is a simulation)");
  }

  if (mode === "home") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 to-fuchsia-50 p-4">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-slate-800">Dating DNA Assessment</h1>
            <p className="text-lg text-slate-600">Discover your unique relationship approach and get personalized insights.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow p-6 space-y-4">
              <h2 className="text-xl font-semibold">Quick Snapshot</h2>
              <p className="text-slate-600">Get a taste of your Dating DNA with 4 quick questions. Perfect for exploring what this is all about.</p>
              <button
                onClick={() => setMode("leadMagnet")}
                className="w-full px-4 py-3 bg-violet-600 text-white rounded-lg font-medium hover:bg-violet-700"
              >
                Start Quick Snapshot
              </button>
            </div>

            <div className="bg-white rounded-2xl shadow p-6 space-y-4">
              <h2 className="text-xl font-semibold">Full Assessment</h2>
              <p className="text-slate-600">Complete 32-question assessment for detailed insights, personalized guidance, and actionable plans.</p>
              <div className="space-y-2">
                <button
                  onClick={() => setMode("singles")}
                  className="w-full px-4 py-3 bg-fuchsia-600 text-white rounded-lg font-medium hover:bg-fuchsia-700"
                >
                  Singles Assessment
                </button>
                <button
                  onClick={() => setMode("couples")}
                  className="w-full px-4 py-3 bg-slate-600 text-white rounded-lg font-medium hover:bg-slate-700"
                >
                  Couples Assessment
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === "leadMagnet") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 to-fuchsia-50 p-4">
        <div className="max-w-4xl mx-auto space-y-6">
          <button
            onClick={() => setMode("home")}
            className="px-4 py-2 bg-white text-slate-600 rounded-lg shadow hover:bg-slate-50"
          >
            ← Back to Home
          </button>
          <LeadMagnet4Q onFinish={handleLeadMagnetComplete} />
        </div>
      </div>
    );
  }

  if (mode === "singles") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 to-fuchsia-50 p-4">
        <div className="max-w-4xl mx-auto space-y-6">
          <button
            onClick={() => setMode("home")}
            className="px-4 py-2 bg-white text-slate-600 rounded-lg shadow hover:bg-slate-50"
          >
            ← Back to Home
          </button>
          <SinglesAssessment onComplete={handleSinglesComplete} />
        </div>
      </div>
    );
  }

  if (mode === "couples") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 to-fuchsia-50 p-4">
        <div className="max-w-4xl mx-auto space-y-6">
          <button
            onClick={() => setMode("home")}
            className="px-4 py-2 bg-white text-slate-600 rounded-lg shadow hover:bg-slate-50"
          >
            ← Back to Home
          </button>
          <CouplesAssessment onComplete={handleCouplesComplete} />
        </div>
      </div>
    );
  }

  if (mode === "singlesResults" && singlesResult) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 to-fuchsia-50 p-4">
        <div className="max-w-4xl mx-auto space-y-6">
          <button
            onClick={() => setMode("home")}
            className="px-4 py-2 bg-white text-slate-600 rounded-lg shadow hover:bg-slate-50"
          >
            ← Back to Home
          </button>
          <SinglesResults
            result={singlesResult}
            graceActive={graceActive}
            onStartGraceTrial={handleStartGraceTrial}
          />
        </div>
      </div>
    );
  }

  if (mode === "couplesResults" && couplesResult) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 to-fuchsia-50 p-4">
        <div className="max-w-4xl mx-auto space-y-6">
          <button
            onClick={() => setMode("home")}
            className="px-4 py-2 bg-white text-slate-600 rounded-lg shadow hover:bg-slate-50"
          >
            ← Back to Home
          </button>
          <CouplesResults
            result={couplesResult}
            graceActive={graceActive}
            onStartGraceTrial={handleStartGraceTrial}
          />
        </div>
      </div>
    );
  }

  return null;
}