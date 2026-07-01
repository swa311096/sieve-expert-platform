import type {
  ExpertProfile,
  ProfileCompletion,
  ProjectApplication,
  SessionReviewRecord,
} from "./types";

export function buildInitialApplications(): ProjectApplication[] {
  return [
    {
      id: "app-001",
      expertId: "contrib-001",
      projectId: "proj-001",
      status: "Accepted",
      submittedAt: "2026-06-01T10:00:00",
    },
    {
      id: "app-002",
      expertId: "contrib-001",
      projectId: "proj-003",
      status: "Accepted",
      submittedAt: "2026-06-02T11:00:00",
    },
    {
      id: "app-003",
      expertId: "contrib-001",
      projectId: "proj-002",
      status: "Pending",
      submittedAt: "2026-06-28T09:00:00",
      assessmentAnswers: {
        motivation:
          "I have customer service experience and enjoy structured roleplay conversations.",
        fluency: "5 - Native/near-native",
        experience: "Yes, a few times",
        availability: "Yes, weekly",
        sample:
          "I'd welcome the customer, ask for their order number, and walk through return options calmly.",
      },
    },
    {
      id: "app-004",
      expertId: "contrib-007",
      projectId: "proj-001",
      status: "Pending",
      submittedAt: "2026-06-29T14:00:00",
    },
    {
      id: "app-005",
      expertId: "contrib-010",
      projectId: "proj-004",
      status: "Pending",
      submittedAt: "2026-06-30T08:00:00",
    },
    {
      id: "app-006",
      expertId: "contrib-017",
      projectId: "proj-005",
      status: "Pending",
      submittedAt: "2026-06-30T16:00:00",
    },
    {
      id: "app-007",
      expertId: "contrib-012",
      projectId: "proj-002",
      status: "Rejected",
      submittedAt: "2026-06-20T12:00:00",
    },
  ];
}

export function buildInitialSessionReviews(): Record<string, SessionReviewRecord> {
  return {
    "SES-2026-003": {
      sessionId: "SES-2026-003",
      decision: "Rejected",
      decidedAt: "2026-06-29T15:00:00",
      rejectionReason: "Too short",
      annotations: {
        conversationType: "Casual social",
        emotionalTone: "Light, upbeat",
        scenarioAdherenceScore: 2,
        turnTakingQualityScore: 3,
        audioQualityScore: 3,
        videoQualityScore: 4,
        notableEvents: "Session ended early at 18 minutes",
        reviewerNotes: "Conversation ended before minimum duration.",
      },
    },
    "SES-2026-008": {
      sessionId: "SES-2026-008",
      decision: "Escalated",
      decidedAt: "2026-06-29T10:30:00",
      escalationReason: "Ambiguous quality decision",
      annotations: {
        conversationType: "Social celebration",
        emotionalTone: "Enthusiastic",
        scenarioAdherenceScore: 4,
        turnTakingQualityScore: 3,
        audioQualityScore: 3,
        videoQualityScore: 3,
        notableEvents: "Background noise from street",
        reviewerNotes: "Borderline audio quality — needs second opinion.",
      },
    },
    "SES-2026-012": {
      sessionId: "SES-2026-012",
      decision: "Rejected",
      decidedAt: "2026-06-26T11:00:00",
      rejectionReason: "Missing consent",
      annotations: {
        conversationType: "Healthcare intake",
        emotionalTone: "Professional",
        scenarioAdherenceScore: 3,
        turnTakingQualityScore: 4,
        audioQualityScore: 4,
        videoQualityScore: 4,
        notableEvents: "Consent step skipped",
        reviewerNotes: "Participant B consent not recorded.",
      },
    },
    "SES-2026-001": {
      sessionId: "SES-2026-001",
      decision: "Accepted",
      decidedAt: "2026-06-28T12:00:00",
      annotations: {
        conversationType: "Emotional support",
        emotionalTone: "Empathetic, calm",
        scenarioAdherenceScore: 5,
        turnTakingQualityScore: 4,
        audioQualityScore: 5,
        videoQualityScore: 5,
        notableEvents: "Natural back-and-forth",
        reviewerNotes: "Strong session — approved for delivery.",
      },
    },
  };
}

export function buildInitialProfile(): ExpertProfile {
  return {
    email: "kumarswa@usc.edu",
    firstName: "Swapnil",
    lastName: "Kumar",
    dateOfBirth: "1996-10-31",
    country: "United States",
    phone: "+12134989720",
    devices: {
      camera: "FaceTime HD Camera",
      microphone: "MacBook Pro Microphone",
      internetSpeed: "42 Mbps upload",
      testedAt: "2026-06-25T10:00:00",
    },
    payment: null,
    languages: [
      {
        language: "English",
        proficiency: "Native",
        accent: "General American",
        native: true,
      },
      {
        language: "Hindi",
        proficiency: "Conversational",
        native: false,
      },
    ],
    resumes: [
      {
        id: "resume-001",
        name: "Swapnil_Kumar_Resume.pdf",
        uploadedAt: "2026-06-01T09:00:00",
      },
    ],
  };
}

export function buildInitialProfileCompletion(): ProfileCompletion {
  return {
    personal: true,
    devices: true,
    payment: false,
    languages: true,
    resumes: true,
  };
}
