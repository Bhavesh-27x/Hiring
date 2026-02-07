import { useNavigate, Link } from "react-router-dom";
import { ArrowRight, Shield, Brain, Target, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import heroImage from "@/assets/hero-illustration.png";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How does the interview process work?",
    answer:
      "RUBIX uses a three-round gated interview process. You start with a Screening round where your skills are assessed. If you pass, you receive a credential to unlock the Technical round. Passing that unlocks the Problem Solving round. Finally, all scores are combined for a hiring decision.",
  },
  {
    question: "What happens if I fail a round?",
    answer:
      "If you don't meet the minimum requirements for a round, you'll receive detailed feedback on what to improve. You can restart the entire interview by clicking 'Start New Interview' to try again.",
  },
  {
    question: "How are my answers evaluated?",
    answer:
      "Your responses are evaluated based on collaboration, communication, and problem-solving intent. Each interview is dynamically generated to ensure fairness — no two sessions are identical.",
  },
  {
    question: "Can I retake the interview?",
    answer:
      "Yes! After completing or failing, you can restart the interview from the results page. Each new session generates a fresh set of questions.",
  },
  {
    question: "How is the final hiring decision made?",
    answer:
      "Your final decision is calculated from a weighted combination of all three rounds: 20% Screening, 40% Technical, and 40% Problem Solving. Decisions range from Strong Hire to Reject.",
  },
];

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Shield,
      title: "Screening Round",
      description: "Profile-based skill assessment to verify your qualifications and readiness.",
      color: "text-success",
      bg: "bg-success/10",
    },
    {
      icon: Brain,
      title: "Technical Round",
      description: "Role-specific technical questions testing your core domain knowledge.",
      color: "text-accent",
      bg: "bg-accent/10",
    },
    {
      icon: Target,
      title: "Problem Solving",
      description: "Real-world scenario questions evaluating your critical thinking and soft skills.",
      color: "text-warning",
      bg: "bg-warning/10",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      {/* Hero Section */}
      <section className="rubix-hero-bg relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-accent/30 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        </div>

        <div className="rubix-section relative flex min-h-[85vh] flex-col items-center justify-center gap-12 py-20 lg:flex-row lg:gap-16">
          <div className="flex-1 text-center lg:text-left animate-slide-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-1.5">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-accent">AI-Powered Interviews</span>
            </div>

            <h1 className="mb-6 font-display text-4xl font-bold leading-tight text-primary-foreground sm:text-5xl lg:text-6xl">
              RUBIX
              <span className="block mt-2 text-2xl font-medium text-primary-foreground/70 sm:text-3xl lg:text-4xl">
                Multi-Round Interview Platform
              </span>
            </h1>

            <p className="mb-8 max-w-lg text-base leading-relaxed text-primary-foreground/60 sm:text-lg">
              Experience a real hiring process with gated rounds — from skill screening to technical evaluation 
              to real-world problem solving. Get your final hiring decision powered by AI.
            </p>

            <div className="flex flex-col items-center gap-4 sm:flex-row lg:items-start">
              <button
                onClick={() => navigate("/round-1")}
                className="group flex items-center gap-2 rounded-xl bg-accent px-8 py-4 text-base font-semibold text-accent-foreground shadow-lg transition-all hover:shadow-xl hover:brightness-110 animate-pulse-glow"
              >
                Get Started
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <Link
                to="#features"
                className="text-sm font-medium text-primary-foreground/60 transition-colors hover:text-primary-foreground"
              >
                Learn more ↓
              </Link>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center">
            <div className="relative animate-float">
              <div className="absolute -inset-4 rounded-3xl bg-accent/10 blur-2xl" />
              <img
                src={heroImage}
                alt="RUBIX Interview Platform Dashboard"
                className="relative w-full max-w-md rounded-2xl shadow-2xl lg:max-w-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="rubix-section py-20">
        <div className="mb-12 text-center animate-slide-up">
          <h2 className="mb-4 font-display text-3xl font-bold text-foreground sm:text-4xl">
            Three Rounds. One Decision.
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Each round is gated — you must pass the current round to unlock the next. 
            Just like a real interview pipeline.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((f, idx) => (
            <div
              key={f.title}
              className="rubix-card p-6 transition-transform hover:-translate-y-1"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${f.bg}`}>
                <f.icon className={`h-6 w-6 ${f.color}`} />
              </div>
              <h3 className="mb-2 font-display text-lg font-semibold text-foreground">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="rubix-section py-20">
        <div className="mb-12 text-center animate-slide-up">
          <h2 className="mb-4 font-display text-3xl font-bold text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Everything you need to know about the RUBIX interview process.
          </p>
        </div>

        <div className="mx-auto max-w-2xl">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, idx) => (
              <AccordionItem
                key={idx}
                value={`faq-${idx}`}
                className="rubix-card overflow-hidden border-0 px-6"
              >
                <AccordionTrigger className="text-sm font-semibold text-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="rubix-section pb-20">
        <div className="rubix-card rubix-hero-bg p-10 text-center sm:p-16">
          <h2 className="mb-4 font-display text-2xl font-bold text-primary-foreground sm:text-3xl">
            Ready to prove yourself?
          </h2>
          <p className="mb-8 text-primary-foreground/60">
            Start the screening round and work your way to a final hiring decision.
          </p>
          <button
            onClick={() => navigate("/round-1")}
            className="group inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-4 text-base font-semibold text-accent-foreground transition-all hover:brightness-110"
          >
            Begin Interview
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default Index;
