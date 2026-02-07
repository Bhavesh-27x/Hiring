import type { TechQuestion, ScenarioQuestion } from "./questions";

export function generateCredential(prefix: string): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "";
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `RUBIX-${prefix}-${code}`;
}

export function evaluateScreening(selectedSkills: string[]): {
  passed: boolean;
  score: number;
  total: number;
} {
  const score = selectedSkills.length;
  return { passed: score >= 5, score, total: 10 };
}

export function evaluateTechnical(
  questions: TechQuestion[],
  answers: Record<string, string>
): {
  passed: boolean;
  score: number;
  total: number;
  details: { questionId: string; correct: boolean }[];
} {
  const details = questions.map((q) => {
    const userAnswer = (answers[q.id] || "").toLowerCase().trim();
    let correct = false;

    if (q.type === "mcq") {
      correct = userAnswer === q.correctAnswer.toLowerCase();
    } else {
      const keywords = q.correctAnswer.toLowerCase().split(" ");
      correct = keywords.some((kw) => userAnswer.includes(kw));
    }

    return { questionId: q.id, correct };
  });

  const score = details.filter((d) => d.correct).length;
  return { passed: score >= 3, score, total: questions.length, details };
}

/* ─── Phrase-Based Scenario Evaluation ─── */

const POSITIVE_PHRASES = [
  "work with my team",
  "communicate clearly",
  "collaborate with others",
  "discuss with my team",
  "take responsibility",
  "take ownership",
  "help my teammate",
  "resolve the issue",
  "plan before acting",
  "coordinate with stakeholders",
  "analyze the problem first",
  "support the team",
  "work together",
  "open communication",
  "reach out",
  "find a solution",
  "understand the situation",
  "prioritize the task",
  "stay calm",
  "escalate if needed",
  "document the issue",
  "learn from mistakes",
  "ask for feedback",
  "set clear expectations",
];

const NEGATIVE_PHRASES = [
  "hate teamwork",
  "ignore the problem",
  "blame others",
  "avoid responsibility",
  "refuse to help",
  "not my job",
  "leave it unresolved",
  "panic or quit",
  "give up",
  "don't care",
  "walk away",
];

export type ResponseLevel = "strong" | "average" | "weak";

export interface ScenarioEvalResult {
  score: number;
  maxScore: number;
  responseLevel: ResponseLevel;
  negativesDetected: boolean;
}

export function evaluateScenarios(
  questions: ScenarioQuestion[],
  answers: Record<string, string>
): ScenarioEvalResult {
  let totalScore = 0;
  let negativesDetected = false;

  questions.forEach((q) => {
    const answer = (answers[q.id] || "").toLowerCase();

    // Check for negative phrases — blocks positive scoring for this answer
    const hasNegative = NEGATIVE_PHRASES.some((phrase) => answer.includes(phrase));
    if (hasNegative) {
      negativesDetected = true;
      totalScore = Math.max(0, totalScore - 1);
      return;
    }

    // Count unique positive phrase matches for this answer
    POSITIVE_PHRASES.forEach((phrase) => {
      if (answer.includes(phrase)) {
        totalScore += 1;
      }
    });
  });

  // Extra penalty if negatives were detected
  if (negativesDetected) {
    totalScore = Math.max(0, totalScore - 1);
  }

  const maxScore = POSITIVE_PHRASES.length;

  let responseLevel: ResponseLevel;
  if (totalScore >= 4) responseLevel = "strong";
  else if (totalScore >= 2) responseLevel = "average";
  else responseLevel = "weak";

  return { score: totalScore, maxScore, responseLevel, negativesDetected };
}

/* ─── Final Decision ─── */

export type FinalDecision = "Strong Hire" | "Hire" | "Weak Hire" | "Reject";

export interface FinalResult {
  decision: FinalDecision;
  overallScore: number;
  round1Score: number;
  round2Score: number;
  round3Score: number;
  strengths: string[];
  improvements: string[];
}

export function calculateFinalDecision(
  round1: { score: number; total: number },
  round2: { score: number; total: number },
  round3: { score: number; responseLevel: ResponseLevel; negativesDetected: boolean }
): FinalResult {
  const r1Pct = (round1.score / round1.total) * 100;
  const r2Pct = (round2.score / round2.total) * 100;

  // Map response level to percentage for weighted scoring
  let r3Pct: number;
  if (round3.responseLevel === "strong") r3Pct = 85;
  else if (round3.responseLevel === "average") r3Pct = 55;
  else r3Pct = 20;

  // Extra penalty if negative language was detected
  if (round3.negativesDetected) {
    r3Pct = Math.max(0, r3Pct - 15);
  }

  const overall = r1Pct * 0.2 + r2Pct * 0.4 + r3Pct * 0.4;

  let decision: FinalDecision;
  if (overall >= 80) decision = "Strong Hire";
  else if (overall >= 60) decision = "Hire";
  else if (overall >= 40) decision = "Weak Hire";
  else decision = "Reject";

  const strengths: string[] = [];
  const improvements: string[] = [];

  if (r1Pct >= 70) strengths.push("Strong skill profile relevant to the role");
  else improvements.push("Expand your skill set with more role-relevant technologies");

  if (r2Pct >= 80) strengths.push("Excellent technical knowledge");
  else if (r2Pct >= 60) strengths.push("Solid technical foundation");
  else improvements.push("Deepen technical understanding of core concepts");

  if (round3.responseLevel === "strong") {
    strengths.push("Outstanding collaboration, communication, and problem-solving intent");
  } else if (round3.responseLevel === "average") {
    strengths.push("Reasonable soft skills demonstrated");
    improvements.push("Strengthen responses with more specific collaborative language");
  } else {
    improvements.push("Work on articulating collaboration, communication, and problem-solving approaches");
  }

  if (round3.negativesDetected) {
    improvements.push("Avoid language that signals avoidance of responsibility or teamwork");
  }

  return {
    decision,
    overallScore: Math.round(overall),
    round1Score: Math.round(r1Pct),
    round2Score: Math.round(r2Pct),
    round3Score: Math.round(r3Pct),
    strengths,
    improvements,
  };
}
