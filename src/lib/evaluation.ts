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

export function evaluateScenarios(
  questions: ScenarioQuestion[],
  answers: Record<string, string>
): {
  score: number;
  maxScore: number;
  keywordsFound: string[];
  keywordsMissed: string[];
} {
  const allKeywords = new Set<string>();
  const foundKeywords = new Set<string>();

  questions.forEach((q) => {
    q.keywords.forEach((kw) => allKeywords.add(kw));
    const answer = (answers[q.id] || "").toLowerCase();
    q.keywords.forEach((kw) => {
      if (answer.includes(kw.toLowerCase())) {
        foundKeywords.add(kw);
      }
    });
  });

  const keywordsFound = Array.from(foundKeywords);
  const keywordsMissed = Array.from(allKeywords).filter(
    (kw) => !foundKeywords.has(kw)
  );

  return {
    score: keywordsFound.length,
    maxScore: allKeywords.size,
    keywordsFound,
    keywordsMissed,
  };
}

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
  round3: { score: number; maxScore: number; keywordsFound: string[]; keywordsMissed: string[] }
): FinalResult {
  const r1Pct = (round1.score / round1.total) * 100;
  const r2Pct = (round2.score / round2.total) * 100;
  const r3Pct = (round3.score / round3.maxScore) * 100;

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

  if (round3.keywordsFound.length >= 6) strengths.push("Outstanding communication and problem-solving mindset");
  else if (round3.keywordsFound.length >= 3) strengths.push("Good soft skills demonstrated");
  else improvements.push("Work on articulating problem-solving approaches with more detail");

  if (round3.keywordsMissed.length > 0) {
    improvements.push(
      `Incorporate more of: ${round3.keywordsMissed.slice(0, 4).join(", ")}`
    );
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
