import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { User, ChevronDown, CheckCircle2, XCircle, Upload, AlertCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import ProgressBar from "@/components/ProgressBar";
import CredentialBox from "@/components/CredentialBox";
import { useInterviewState } from "@/hooks/useInterviewState";
import { JOB_ROLES, getShuffledSkills, type JobRole } from "@/lib/questions";
import { evaluateScreening, generateCredential } from "@/lib/evaluation";

const Round1 = () => {
  const navigate = useNavigate();
  const { state, update } = useInterviewState();

  const [name, setName] = useState(state.candidateName);
  const [experience, setExperience] = useState(state.experience || "");
  const [jobRole, setJobRole] = useState<JobRole | "">(state.jobRole || "");
  const [selectedSkills, setSelectedSkills] = useState<string[]>(state.selectedSkills || []);
  const [profilePic, setProfilePic] = useState<string>(state.profilePic || "");
  const [submitted, setSubmitted] = useState(state.round1Passed || false);
  const [result, setResult] = useState<{ passed: boolean; score: number; total: number } | null>(
    state.round1Passed ? { passed: true, score: state.round1Score, total: 10 } : null
  );

  // Shuffle skills per role selection (stable within the same role)
  const skills = useMemo(() => (jobRole ? getShuffledSkills(jobRole) : []), [jobRole]);

  const nameValid = name.trim().length > 0;

  const handleSkillToggle = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleProfilePic = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setProfilePic(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (!nameValid || !experience || !jobRole) return;

    const evalResult = evaluateScreening(selectedSkills);
    setResult(evalResult);
    setSubmitted(true);

    if (evalResult.passed) {
      const credential = generateCredential("T2");
      update({
        candidateName: name,
        experience,
        jobRole,
        profilePic,
        selectedSkills,
        round1Passed: true,
        round1Score: evalResult.score,
        round2Credential: credential,
      });
    } else {
      update({
        candidateName: name,
        experience,
        jobRole,
        profilePic,
        selectedSkills,
        round1Passed: false,
        round1Score: evalResult.score,
      });
    }
  };

  const canSubmit = nameValid && experience && jobRole && !submitted;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <ProgressBar currentRound={1} />

      <div className="rubix-section pb-16">
        <div className="mb-8 animate-slide-up">
          <div className="rubix-badge-active mb-3">Round 1</div>
          <h1 className="font-display text-3xl font-bold text-foreground">Screening</h1>
          <p className="mt-2 text-muted-foreground">Fill in your profile and select your skills to proceed.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="rubix-card p-6 text-center animate-slide-up">
              <div className="relative mx-auto mb-4 h-28 w-28">
                {profilePic ? (
                  <img
                    src={profilePic}
                    alt="Profile"
                    className="h-full w-full rounded-full object-cover border-4 border-accent/20"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-secondary">
                    <User className="h-12 w-12 text-muted-foreground" />
                  </div>
                )}
                <label className="absolute bottom-0 right-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-accent text-accent-foreground shadow-md hover:brightness-110 transition-all">
                  <Upload className="h-4 w-4" />
                  <input type="file" accept="image/*" className="hidden" onChange={handleProfilePic} />
                </label>
              </div>

              <h3 className="font-display text-lg font-semibold text-foreground">
                {name || "Your Name"}
              </h3>
              <p className="text-sm text-muted-foreground">
                {experience || "Experience"} · {jobRole ? JOB_ROLES.find((r) => r.value === jobRole)?.label : "Job Role"}
              </p>

              {selectedSkills.length > 0 && (
                <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                  {selectedSkills.slice(0, 5).map((s) => (
                    <span key={s} className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium text-accent">
                      {s}
                    </span>
                  ))}
                  {selectedSkills.length > 5 && (
                    <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                      +{selectedSkills.length - 5} more
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 space-y-6 animate-slide-up" style={{ animationDelay: "100ms" }}>
            <div className="rubix-card p-6">
              <h3 className="mb-4 font-display text-base font-semibold text-foreground">Basic Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">Full Name <span className="text-destructive">*</span></label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    disabled={submitted}
                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 disabled:opacity-50"
                  />
                  {!nameValid && name.length === 0 && !submitted && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-warning">
                      <AlertCircle className="h-3 w-3" />
                      Name is required to proceed
                    </p>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">Experience</label>
                    <div className="relative">
                      <select
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        disabled={submitted || !nameValid}
                        className="w-full appearance-none rounded-lg border border-input bg-background px-4 py-2.5 pr-10 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 disabled:opacity-50"
                      >
                        <option value="">Select experience</option>
                        <option value="Fresher">Fresher</option>
                        <option value="1-2 years">1–2 years</option>
                        <option value="3+ years">3+ years</option>
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">Job Role</label>
                    <div className="relative">
                      <select
                        value={jobRole}
                        onChange={(e) => {
                          setJobRole(e.target.value as JobRole);
                          setSelectedSkills([]);
                        }}
                        disabled={submitted || !nameValid}
                        className="w-full appearance-none rounded-lg border border-input bg-background px-4 py-2.5 pr-10 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 disabled:opacity-50"
                      >
                        <option value="">Select job role</option>
                        {JOB_ROLES.map((r) => (
                          <option key={r.value} value={r.value}>
                            {r.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Skills - only visible when name is entered */}
            {nameValid && jobRole && skills.length > 0 && (
              <div className="rubix-card p-6 animate-scale-up">
                <h3 className="mb-1 font-display text-base font-semibold text-foreground">Skills Assessment</h3>
                <p className="mb-4 text-xs text-muted-foreground">Select at least 5 skills you're proficient in</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {skills.map((skill) => (
                    <label
                      key={skill}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm transition-all ${
                        submitted ? "cursor-default" : "hover:border-accent/50"
                      } ${
                        selectedSkills.includes(skill)
                          ? "border-accent bg-accent/5 text-foreground"
                          : "border-border text-muted-foreground"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedSkills.includes(skill)}
                        onChange={() => !submitted && handleSkillToggle(skill)}
                        disabled={submitted}
                        className="sr-only"
                      />
                      <div
                        className={`flex h-5 w-5 items-center justify-center rounded border-2 transition-all ${
                          selectedSkills.includes(skill)
                            ? "border-accent bg-accent"
                            : "border-muted-foreground/30"
                        }`}
                      >
                        {selectedSkills.includes(skill) && (
                          <svg className="h-3 w-3 text-accent-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      {skill}
                    </label>
                  ))}
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  Selected: {selectedSkills.length}/10 — Minimum required: 5
                </p>
              </div>
            )}

            {/* Submit */}
            {!submitted && (
              <button
                onClick={handleSubmit}
                disabled={!canSubmit}
                className="w-full rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Submit Screening
              </button>
            )}

            {/* Result */}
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
                        {result.passed ? "Screening Passed!" : "Screening Not Passed"}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Score: {result.score}/{result.total} skills matched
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
                        Congratulations! You've demonstrated sufficient skills. Use the credential below to access Round 2.
                      </p>
                      <CredentialBox label="Round 2 Access Credential" credential={state.round2Credential} />
                      <button
                        onClick={() => navigate("/round-2")}
                        className="w-full rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-all hover:brightness-110"
                      >
                        Proceed to Round 2 →
                      </button>
                    </div>
                  ) : (
                    <div>
                      <p className="mb-3 text-sm text-muted-foreground">
                        You need at least 5 skills to pass. Consider strengthening:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {skills
                          .filter((s) => !selectedSkills.includes(s))
                          .slice(0, 5)
                          .map((s) => (
                            <span key={s} className="rounded-full bg-destructive/10 px-3 py-1 text-xs font-medium text-destructive">
                              {s}
                            </span>
                          ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Round1;
