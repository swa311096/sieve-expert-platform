import type { ProfileCompletion } from "./types";

export interface AssessmentQuestion {
  id: string;
  label: string;
  type: "text" | "textarea" | "select" | "scale";
  required?: boolean;
  options?: string[];
  placeholder?: string;
}

const baseQuestions: AssessmentQuestion[] = [
  {
    id: "motivation",
    label: "Why do you want to join this project?",
    type: "textarea",
    required: true,
    placeholder: "Tell us about your interest and relevant experience…",
  },
  {
    id: "fluency",
    label: "How would you rate your fluency for this project's language requirements?",
    type: "scale",
    required: true,
    options: ["1 - Basic", "2 - Conversational", "3 - Fluent", "4 - Very fluent", "5 - Native/near-native"],
  },
  {
    id: "experience",
    label: "Have you done conversational recording or roleplay sessions before?",
    type: "select",
    required: true,
    options: ["Yes, many times", "Yes, a few times", "No, but I'm comfortable trying", "No"],
  },
  {
    id: "availability",
    label: "Can you commit to 30-minute scheduled sessions with a partner?",
    type: "select",
    required: true,
    options: ["Yes, weekly", "Yes, a few times per month", "Maybe — depends on schedule", "No"],
  },
  {
    id: "sample",
    label: "Write a short sample response for this project type (2–3 sentences)",
    type: "textarea",
    required: true,
    placeholder: "Imagine you're starting a conversation in this project…",
  },
];

const projectPrompts: Record<string, string> = {
  "proj-001": "This project captures emotionally supportive two-person conversations.",
  "proj-002": "This project simulates customer support interactions.",
  "proj-003": "This project captures casual everyday social conversations.",
  "proj-004": "This project simulates healthcare-style intake conversations without clinical advice.",
  "proj-005": "This project captures multilingual or accented English conversations.",
};

export function getProjectAssessmentQuestions(
  projectId: string
): AssessmentQuestion[] {
  return baseQuestions.map((q) =>
    q.id === "sample" && projectPrompts[projectId]
      ? {
          ...q,
          label: `Sample response (${projectPrompts[projectId]})`,
        }
      : q
  );
}

export function isProfileReadyForApplications(
  completion: ProfileCompletion
): boolean {
  return (
    completion.personal &&
    completion.devices &&
    completion.languages &&
    completion.resumes
  );
}
