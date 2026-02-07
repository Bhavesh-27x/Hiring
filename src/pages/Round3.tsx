import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, AlertCircle, Send, Shuffle, Info } from "lucide-react";
import Navbar from "@/components/Navbar";
import ProgressBar from "@/components/ProgressBar";
import { useInterviewState } from "@/hooks/useInterviewState";
import {
  getSessionScenarioQuestions,
  getScenarioQuestionsByIds,
  type ScenarioQuestion,
} from "@/lib/questions";
import { evaluateScenarios } from "@/lib/evaluation";

const Round3 = () => {
  const navigate = useNavigate();
  const { state, update } = useInterviewState();

  const [credentialInput, setCredentialInput] = useState("");
  const [unlocked, setUnlocked] = useState(state.round3Passed || false);
  const [credentialError, setCredentialError] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(state.round3Passed || false);

  // Load or generate session questions
  const [sessionQuestions] = useState<ScenarioQuestion[]>(() => {
    if (state.selectedScenarioQuestionIds.length > 0) {
      return getScenarioQuestionsByIds(state.selectedScenarioQuestionIds);
    }
    return [];
  });

  const [questions, setQuestions] = useState<ScenarioQuestion[]>(sessionQuestions);

  const handleUnlock = () => {
    if (credentialInput.trim() === state.round3Credential) {
      setUnlocked(true);
      setCredentialError(false);

      // Select dynamic questions if not already selected
      if (state.selectedScenarioQuestionIds.length === 0) {
        const selected = getSessionScenarioQuestions(3);
        const ids = selected.map((q) => q.id);
        update({ selectedScenarioQuestionIds: ids });
        setQuestions(selected);
      }
    } else {
      setCredentialError(true);
    }
  };

  const handleSubmit = () => {
    const evalResult = evaluateScenarios(questions, answers);
    update({
      round3Passed: true,
      round3Score: evalResult.score,
      round3MaxScore: evalResult.maxScore,
      round3ResponseLevel: evalResult.responseLevel,
      round3NegativesDetected: evalResult.negativesDetected,
      completed: true,
    });
    setSubmitted(true);
    setTimeout(() => navigate("/result"), 1500);
  };

  if (!state.round2Passed) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="rubix-section flex min-h-[60vh] items-center justify-center">
          <div className="rubix-card p-10 text-center animate-scale-up max-w-md">
            <Lock className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
            <h2 className="mb-2 font-display text-xl font-bold text-foreground">Round 3 Locked</h2>
            <p className="mb-6 text-sm text-muted-foreground">
              You must pass the Technical round first to access this section.
            </p>
            <button
              onClick={() => navigate("/round-2")}
              className="rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-all hover:brightness-110"
            >
              Go to Technical Round →
            </button>
          </div>
        </div>
      </div>
    );
  }

  const allAnswered = questions.every((q) => (answers[q.id] || "").trim().length > 10);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <ProgressBar currentRound={3} />

      <div className="rubix-section pb-16">
        <div className="mb-8 animate-slide-up">
          <div className="rubix-badge-active mb-3">Round 3</div>
          <h1 className="font-display text-3xl font-bold text-foreground">Problem Solving</h1>
          <p className="mt-2 text-muted-foreground">
            Answer the scenario-based questions below. Be detailed — your intent and approach matter.
          </p>
        </div>

        {!unlocked ? (
          <div className="mx-auto max-w-md animate-scale-up">
            <div className="rubix-card p-8 text-center">
              <Lock className="mx-auto mb-4 h-10 w-10 text-accent" />
              <h3 className="mb-2 font-display text-lg font-semibold text-foreground">Enter Credential</h3>
              <p className="mb-6 text-sm text-muted-foreground">
                Enter your Round 3 access credential to begin.
              </p>
              <input
                type="text"
                value={credentialInput}
                onChange={(e) => {
                  setCredentialInput(e.target.value.toUpperCase());
                  setCredentialError(false);
                }}
                placeholder="RUBIX-T3-XXXX"
                className="mb-4 w-full rounded-lg border border-input bg-background px-4 py-3 text-center font-mono text-sm font-bold tracking-wider text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
              {credentialError && (
                <div className="mb-4 flex items-center justify-center gap-2 text-sm text-destructive">
                  <AlertCircle className="h-4 w-4" />
                  Invalid credential. Please try again.
                </div>
              )}
              <button
                onClick={handleUnlock}
                className="w-full rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-all hover:brightness-110"
              >
                Unlock Round 3
              </button>
            </div>
          </div>
        ) : submitted ? (
          <div className="mx-auto max-w-md space-y-4 text-center animate-scale-up">
            <div className="rubix-card p-10">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
                <Send className="h-8 w-8 text-success" />
              </div>
              <h3 className="mb-2 font-display text-xl font-bold text-foreground">Responses Submitted!</h3>
              <p className="text-sm text-muted-foreground">Analyzing your answers and generating your final decision...</p>
            </div>
            {/* Transparent evaluation feedback */}
            <div className="flex items-start gap-2 rounded-lg bg-accent/5 border border-accent/10 px-4 py-3 text-xs text-muted-foreground text-left">
              <Info className="h-3.5 w-3.5 mt-0.5 shrink-0 text-accent" />
              Your response was evaluated based on collaboration, communication, and problem-solving intent.
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-3xl space-y-6">
            {/* Dynamic generation note */}
            <div className="flex items-center gap-2 rounded-lg bg-accent/5 border border-accent/10 px-4 py-2.5 text-xs text-muted-foreground">
              <Shuffle className="h-3.5 w-3.5 text-accent" />
              Each interview is dynamically generated to ensure fairness.
            </div>

            {questions.map((q, idx) => (
              <div key={q.id} className="rubix-card p-6 animate-slide-up" style={{ animationDelay: `${idx * 80}ms` }}>
                <div className="mb-4 flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-warning/10 text-xs font-bold text-warning">
                    {idx + 1}
                  </span>
                  <p className="text-sm font-medium text-foreground">{q.question}</p>
                </div>
                <div className="ml-10">
                  <textarea
                    value={answers[q.id] || ""}
                    onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                    placeholder="Describe your approach in detail..."
                    rows={4}
                    className="w-full resize-none rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                  <p className="mt-1 text-xs text-muted-foreground">
                    {(answers[q.id] || "").length > 0 ? `${(answers[q.id] || "").length} characters` : "Min 10 characters"}
                  </p>
                </div>
              </div>
            ))}

            <button
              onClick={handleSubmit}
              disabled={!allAnswered}
              className="w-full rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Submit & Get Final Decision
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Round3;
