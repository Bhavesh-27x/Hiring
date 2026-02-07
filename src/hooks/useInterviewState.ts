import { useState, useCallback } from "react";
import type { JobRole } from "@/lib/questions";
import type { ResponseLevel } from "@/lib/evaluation";

const STORAGE_KEY = "rubix-interview";

export interface InterviewState {
  candidateName: string;
  experience: string;
  jobRole: JobRole | "";
  profilePic: string;
  selectedSkills: string[];
  round1Passed: boolean;
  round1Score: number;
  round2Credential: string;
  round2Passed: boolean;
  round2Score: number;
  round2Total: number;
  round3Credential: string;
  round3Passed: boolean;
  round3Score: number;
  round3MaxScore: number;
  round3ResponseLevel: ResponseLevel | "";
  round3NegativesDetected: boolean;
  completed: boolean;
  // Dynamic question selection per session
  selectedTechQuestionIds: string[];
  selectedScenarioQuestionIds: string[];
}

const defaultState: InterviewState = {
  candidateName: "",
  experience: "",
  jobRole: "",
  profilePic: "",
  selectedSkills: [],
  round1Passed: false,
  round1Score: 0,
  round2Credential: "",
  round2Passed: false,
  round2Score: 0,
  round2Total: 0,
  round3Credential: "",
  round3Passed: false,
  round3Score: 0,
  round3MaxScore: 0,
  round3ResponseLevel: "",
  round3NegativesDetected: false,
  completed: false,
  selectedTechQuestionIds: [],
  selectedScenarioQuestionIds: [],
};

function loadState(): InterviewState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return { ...defaultState, ...JSON.parse(stored) };
  } catch {}
  return { ...defaultState };
}

function saveState(state: InterviewState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function useInterviewState() {
  const [state, setState] = useState<InterviewState>(loadState);

  const update = useCallback((partial: Partial<InterviewState>) => {
    setState((prev) => {
      const next = { ...prev, ...partial };
      saveState(next);
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState({ ...defaultState });
  }, []);

  return { state, update, reset };
}
