import { Check } from "lucide-react";

interface ProgressBarProps {
  currentRound: number;
}

const steps = [
  { round: 1, label: "Screening" },
  { round: 2, label: "Technical" },
  { round: 3, label: "Problem Solving" },
  { round: 4, label: "Decision" },
];

const ProgressBar = ({ currentRound }: ProgressBarProps) => {
  return (
    <div className="rubix-section py-6">
      <div className="rubix-card p-4">
        <div className="flex items-center justify-between">
          {steps.map((step, idx) => (
            <div key={step.round} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all ${
                    step.round < currentRound
                      ? "bg-success text-success-foreground"
                      : step.round === currentRound
                      ? "bg-accent text-accent-foreground animate-pulse-glow"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step.round < currentRound ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    step.round
                  )}
                </div>
                <span
                  className={`text-[11px] font-medium hidden sm:block ${
                    step.round <= currentRound ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {idx < steps.length - 1 && (
                <div
                  className={`mx-2 h-0.5 flex-1 rounded-full transition-all ${
                    step.round < currentRound ? "bg-success" : "bg-muted"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
