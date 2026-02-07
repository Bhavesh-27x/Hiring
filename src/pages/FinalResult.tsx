import { useNavigate } from "react-router-dom";
import { Award, TrendingUp, AlertTriangle, XOctagon, RefreshCw, User } from "lucide-react";
import Navbar from "@/components/Navbar";
import { useInterviewState } from "@/hooks/useInterviewState";
import { calculateFinalDecision, type FinalDecision, type ResponseLevel } from "@/lib/evaluation";

const decisionConfig: Record<FinalDecision, { color: string; bg: string; icon: typeof Award; label: string }> = {
  "Strong Hire": { color: "text-success", bg: "bg-success/10", icon: Award, label: "🎉 Strong Hire" },
  "Hire": { color: "text-accent", bg: "bg-accent/10", icon: TrendingUp, label: "✅ Hire" },
  "Weak Hire": { color: "text-warning", bg: "bg-warning/10", icon: AlertTriangle, label: "⚠️ Weak Hire" },
  "Reject": { color: "text-destructive", bg: "bg-destructive/10", icon: XOctagon, label: "❌ Reject" },
};

const FinalResultPage = () => {
  const navigate = useNavigate();
  const { state, reset } = useInterviewState();

  if (!state.completed) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="rubix-section flex min-h-[60vh] items-center justify-center">
          <div className="rubix-card p-10 text-center animate-scale-up max-w-md">
            <h2 className="mb-2 font-display text-xl font-bold text-foreground">No Results Yet</h2>
            <p className="mb-6 text-sm text-muted-foreground">Complete all three rounds to see your final decision.</p>
            <button
              onClick={() => navigate("/")}
              className="rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-all hover:brightness-110"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const finalResult = calculateFinalDecision(
    { score: state.round1Score, total: 10 },
    { score: state.round2Score, total: state.round2Total },
    {
      score: state.round3Score,
      responseLevel: (state.round3ResponseLevel || "weak") as ResponseLevel,
      negativesDetected: state.round3NegativesDetected,
    }
  );

  const config = decisionConfig[finalResult.decision];
  const Icon = config.icon;

  const roundScores = [
    { label: "Screening", score: finalResult.round1Score, color: "bg-success" },
    { label: "Technical", score: finalResult.round2Score, color: "bg-accent" },
    { label: "Problem Solving", score: finalResult.round3Score, color: "bg-warning" },
  ];

  const handleRestart = () => {
    reset();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="rubix-section py-12">
        {/* Decision Badge */}
        <div className="mx-auto max-w-2xl text-center mb-10 animate-scale-up">
          <div className={`inline-flex items-center gap-3 rounded-2xl ${config.bg} px-8 py-5 mb-6`}>
            <Icon className={`h-10 w-10 ${config.color}`} />
            <span className={`font-display text-3xl font-bold ${config.color} sm:text-4xl`}>
              {config.label}
            </span>
          </div>

          {/* Candidate info */}
          <div className="flex items-center justify-center gap-3 mb-2">
            {state.profilePic ? (
              <img src={state.profilePic} alt="Profile" className="h-10 w-10 rounded-full object-cover" />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                <User className="h-5 w-5 text-muted-foreground" />
              </div>
            )}
            <div className="text-left">
              <p className="font-display text-lg font-semibold text-foreground">{state.candidateName}</p>
              <p className="text-xs text-muted-foreground">{state.experience}</p>
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            Overall Score: <span className="font-bold text-foreground">{finalResult.overallScore}%</span>
          </p>
        </div>

        <div className="mx-auto max-w-3xl grid gap-6 md:grid-cols-2">
          {/* Round Performance */}
          <div className="rubix-card p-6 animate-slide-up">
            <h3 className="mb-5 font-display text-base font-semibold text-foreground">Round Performance</h3>
            <div className="space-y-5">
              {roundScores.map((r) => (
                <div key={r.label}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="font-medium text-foreground">{r.label}</span>
                    <span className="font-bold text-foreground">{r.score}%</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className={`h-full rounded-full ${r.color} transition-all duration-1000`}
                      style={{ width: `${r.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Strengths & Improvements */}
          <div className="space-y-6">
            <div className="rubix-card p-6 animate-slide-up" style={{ animationDelay: "100ms" }}>
              <h3 className="mb-3 font-display text-base font-semibold text-success">Strengths</h3>
              <ul className="space-y-2">
                {finalResult.strengths.map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rubix-card p-6 animate-slide-up" style={{ animationDelay: "200ms" }}>
              <h3 className="mb-3 font-display text-base font-semibold text-warning">Areas for Improvement</h3>
              <ul className="space-y-2">
                {finalResult.improvements.map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-warning" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Restart */}
        <div className="mx-auto mt-10 max-w-3xl text-center">
          <button
            onClick={handleRestart}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-all hover:bg-secondary"
          >
            <RefreshCw className="h-4 w-4" />
            Start New Interview
          </button>
        </div>
      </div>
    </div>
  );
};

export default FinalResultPage;
