import { Link, useLocation, useNavigate } from "react-router-dom";
import { Lock, Menu, X, HelpCircle } from "lucide-react";
import { useInterviewState } from "@/hooks/useInterviewState";
import { useState } from "react";

const Navbar = () => {
  const { state } = useInterviewState();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const rounds = [
    { label: "Screening", path: "/round-1", locked: false, round: 1 },
    { label: "Technical", path: "/round-2", locked: !state.round1Passed, round: 2 },
    { label: "Problem Solving", path: "/round-3", locked: !state.round2Passed, round: 3 },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleFaqClick = () => {
    setMobileOpen(false);
    if (location.pathname === "/") {
      document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/");
      setTimeout(() => document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" }), 150);
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-lg">
      <div className="rubix-section flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <span className="font-display text-sm font-bold text-primary-foreground">R</span>
          </div>
          <span className="font-display text-xl font-bold text-foreground">RUBIX</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          {rounds.map((r) => (
            <Link
              key={r.path}
              to={r.locked ? "#" : r.path}
              onClick={(e) => r.locked && e.preventDefault()}
              className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                r.locked
                  ? "cursor-not-allowed text-muted-foreground opacity-50"
                  : isActive(r.path)
                  ? "bg-accent/10 text-accent"
                  : "text-foreground hover:bg-secondary"
              }`}
            >
              <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${
                isActive(r.path) ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
              }`}>
                {r.round}
              </span>
              {r.label}
              {r.locked && <Lock className="h-3 w-3" />}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {state.candidateName && (
            <span className="text-sm text-muted-foreground">
              Hi, <span className="font-medium text-foreground">{state.candidateName}</span>
            </span>
          )}
          <button
            onClick={handleFaqClick}
            className="flex items-center gap-1.5 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            <HelpCircle className="h-4 w-4" />
            FAQ's
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden rounded-lg p-2 text-foreground hover:bg-secondary"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-card p-4 md:hidden animate-slide-up">
          {rounds.map((r) => (
            <Link
              key={r.path}
              to={r.locked ? "#" : r.path}
              onClick={(e) => {
                if (r.locked) e.preventDefault();
                else setMobileOpen(false);
              }}
              className={`flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium ${
                r.locked ? "cursor-not-allowed text-muted-foreground opacity-50" : "text-foreground hover:bg-secondary"
              }`}
            >
              {r.label}
              {r.locked && <Lock className="h-3 w-3" />}
            </Link>
          ))}
          <button
            onClick={handleFaqClick}
            className="flex w-full items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary"
          >
            <HelpCircle className="h-4 w-4" />
            FAQ's
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
