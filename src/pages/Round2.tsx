import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, CheckCircle2, XCircle, AlertCircle, Shuffle } from "lucide-react";
import Navbar from "@/components/Navbar";
import ProgressBar from "@/components/ProgressBar";
import CredentialBox from "@/components/CredentialBox";
import { useInterviewState } from "@/hooks/useInterviewState";
import {
  getSessionTechQuestions,
  getTechQuestionsByIds,
  type JobRole,
  type TechQuestion,
} from "@/lib/questions";
import { evaluateTechnical, generateCredential } from "@/lib/evaluation";

const Round2 = () => {
  const navigate = useNavigate();
  const { state, update } = useInterviewState();

  const [credentialInput, setCredentialInput] = useState("");
  const [unlocked, setUnlocked] = useState(state.round2Passed || false);
  const [credentialError, setCredentialError] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(state.round2Passed || false);
  const [result, setResult] = useState<{
    passed: boolean;
    score: number;
    total: number;
    details: { questionId: string; correct: boolean }[];
  } | null>(
    state.round2Passed
      ? { passed: true, score: state.round2Score, total: state.round2Total, details: [] }
      : null
  );

  // Load or generate session questions
  const [sessionQuestions] = useState<TechQuestion[]>(() => {
    if (state.selectedTechQuestionIds.length > 0 && state.jobRole) {
      return getTechQuestionsByIds(state.jobRole as JobRole, state.selectedTechQuestionIds);
    }
    return [];
  });

  const [questions, setQuestions] = useState<TechQuestion[]>(sessionQuestions);

  const handleUnlock = () => {
    if (credentialInput.trim() === state.round2Credential) {
      setUnlocked(true);
      setCredentialError(false);

      // Select dynamic questions if not already selected
      if (state.selectedTechQuestionIds.length === 0 && state.jobRole) {
        const selected = getSessionTechQuestions(state.jobRole as JobRole, 5);
        const ids = selected.map((q) => q.id);
        update({ selectedTechQuestionIds: ids });
        setQuestions(selected);
      }
    } else {
      setCredentialError(true);
    }
  };

  const handleSubmit = () => {
    const evalResult = evaluateTechnical(questions, answers);
    setResult(evalResult);
    setSubmitted(true);

    if (evalResult.passed) {
      const credential = generateCredential("T3");
      update({
        round2Passed: true,
        round2Score: evalResult.score,
        round2Total: evalResult.total,
        round3Credential: credential,
      });
    } else {
      update({
        round2Passed: false,
        round2Score: evalResult.score,
        round2Total: evalResult.total,
      });
    }
  };

  if (!state.round1Passed) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="rubix-section flex min-h-[60vh] items-center justify-center">
          <div className="rubix-card p-10 text-center animate-scale-up max-w-md">
            <Lock className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
            <h2 className="mb-2 font-display text-xl font-bold text-foreground">Round 2 Locked</h2>
            <p className="mb-6 text-sm text-muted-foreground">
              You must pass the Screening round first to access this section.
            </p>
            <button
              onClick={() => navigate("/round-1")}
              className="rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-all hover:brightness-110"
            >
              Go to Screening →
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <ProgressBar currentRound={2} />

      <div className="rubix-section pb-16">
        <div className="mb-8 animate-slide-up">
          <div className="rubix-badge-active mb-3">Round 2</div>
          <h1 className="font-display text-3xl font-bold text-foreground">Technical Assessment</h1>
          <p className="mt-2 text-muted-foreground">
            Answer the role-specific technical questions below. Score at least 3 to pass.
          </p>
        </div>

        {!unlocked ? (
          <div className="mx-auto max-w-md animate-scale-up">
            <div className="rubix-card p-8 text-center">
              <Lock className="mx-auto mb-4 h-10 w-10 text-accent" />
              <h3 className="mb-2 font-display text-lg font-semibold text-foreground">Enter Credential</h3>
              <p className="mb-6 text-sm text-muted-foreground">
                Enter your Round 2 access credential to begin the technical assessment.
              </p>
              <input
                type="text"
                value={credentialInput}
                onChange={(e) => {
                  setCredentialInput(e.target.value.toUpperCase());
                  setCredentialError(false);
                }}
                placeholder="RUBIX-T2-XXXX"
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
                Unlock Round 2
              </button>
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
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent">
                    {idx + 1}
                  </span>
                  <p className="text-sm font-medium text-foreground">{q.question}</p>
                </div>

                {q.type === "mcq" ? (
                  <div className="ml-10 space-y-2">
                    {q.options?.map((opt) => (
                      <label
                        key={opt}
                        className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm transition-all ${
                          submitted ? "cursor-default" : "hover:border-accent/50"
                        } ${
                          answers[q.id] === opt
                            ? "border-accent bg-accent/5 text-foreground"
                            : "border-border text-muted-foreground"
                        } ${
                          submitted && result
                            ? opt === q.correctAnswer
                              ? "border-success bg-success/5 text-success"
                              : answers[q.id] === opt
                              ? "border-destructive bg-destructive/5 text-destructive"
                              : ""
                            : ""
                        }`}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          value={opt}
                          checked={answers[q.id] === opt}
                          onChange={() => !submitted && setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                          disabled={submitted}
                          className="sr-only"
                        />
                        <div
                          className={`h-4 w-4 rounded-full border-2 transition-all ${
                            answers[q.id] === opt ? "border-accent bg-accent" : "border-muted-foreground/30"
                          }`}
                        >
                          {answers[q.id] === opt && <div className="mx-auto mt-0.5 h-2 w-2 rounded-full bg-accent-foreground" />}
                        </div>
                        {opt}
                      </label>
                    ))}
                  </div>
                ) : (
                  <div className="ml-10">
                    <input
                      type="text"
                      value={answers[q.id] || ""}
                      onChange={(e) => !submitted && setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                      disabled={submitted}
                      placeholder="Type your answer..."
                      className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 disabled:opacity-50"
                    />
                  </div>
                )}
              </div>
            ))}

            {!submitted && (
              <button
                onClick={handleSubmit}
                className="w-full rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-all hover:brightness-110"
              >
                Submit Technical Assessment
              </button>
            )}

            {result && (
              <div className={`rubix-card overflow-hidden animate-scale-up ${result.passed ? "border-success/30" : "border-destructive/30"}`}>
                <div className={`px-6 py-4 ${result.passed ? "bg-success/10" : "bg-destructive/10"}`}>
                  <div className="flex items-center gap-3">
                    {result.passed ? (
                      <CheckCircle2 className="h-6 w-6 text-success" />
                    ) : (
                      <XCircle className="h-6 w-6 text-destructive" />
                    )}
                    <div>
                      <h3 className={`font-display text-lg font-bold ${result.passed ? "text-success" : "text-destructive"}`}>
                        {result.passed ? "Technical Round Passed!" : "Technical Round Not Passed"}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Score: {result.score}/{result.total} correct
                      </p>
                    </div>
                    <div className="ml-auto">
                      {result.passed ? (
                        <span className="rubix-badge-pass">PASS</span>
                      ) : (
                        <span className="rubix-badge-fail">FAIL</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  {result.passed ? (
                    <div className="space-y-4">
                      <p className="text-sm text-muted-foreground">
                        Excellent! Use the credential below to unlock the final round.
                      </p>
                      <CredentialBox label="Round 3 Access Credential" credential={state.round3Credential} />
                      <button
                        onClick={() => navigate("/round-3")}
                        className="w-full rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-all hover:brightness-110"
                      >
                        Proceed to Round 3 →
                      </button>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      You needed at least 3 correct answers. Review the highlighted questions above to see the correct answers.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Round2;
