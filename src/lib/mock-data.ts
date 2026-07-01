import type {
  Contributor,
  Project,
  QAReviewer,
  RecordingBlock,
  Scenario,
  Session,
} from "./types";

export const CURRENT_CONTRIBUTOR_ID = "contrib-001";

export const TARGET_ACCEPTED_HOURS = 20000;

export const projects: Project[] = [
  {
    id: "proj-001",
    name: "AI Companion / Emotional Support",
    description:
      "Natural emotionally supportive conversations between two participants simulating companion-style check-ins.",
    conversationFamily: "Emotional Support",
    scenarioType: "Roleplay",
    sessionLengthMinutes: 30,
    payRate: 42,
    languageRequirements: "Native or fluent English",
    targetHours: 5000,
    acceptedHours: 1842,
    activeContributors: 48,
    qaAcceptanceRate: 0.87,
    status: "Active",
  },
  {
    id: "proj-002",
    name: "Customer Support Roleplay",
    description:
      "Simulated customer-agent interactions covering billing, returns, and product troubleshooting scenarios.",
    conversationFamily: "Customer Service",
    scenarioType: "Structured Roleplay",
    sessionLengthMinutes: 30,
    payRate: 38,
    languageRequirements: "Native or fluent English",
    targetHours: 4500,
    acceptedHours: 1620,
    activeContributors: 52,
    qaAcceptanceRate: 0.82,
    status: "Active",
  },
  {
    id: "proj-003",
    name: "Casual Social Conversation",
    description:
      "Everyday social dialogues covering hobbies, plans, news, and personal updates in a natural tone.",
    conversationFamily: "Social Dialogue",
    scenarioType: "Open Conversation",
    sessionLengthMinutes: 30,
    payRate: 35,
    languageRequirements: "Native or fluent English",
    targetHours: 4000,
    acceptedHours: 1488,
    activeContributors: 61,
    qaAcceptanceRate: 0.91,
    status: "Active",
  },
  {
    id: "proj-004",
    name: "Healthcare-Style Intake",
    description:
      "Simulated intake and follow-up conversations following healthcare communication protocols without clinical advice.",
    conversationFamily: "Healthcare Communication",
    scenarioType: "Guided Intake",
    sessionLengthMinutes: 30,
    payRate: 45,
    languageRequirements: "Native or fluent English; medical terminology familiarity preferred",
    targetHours: 3500,
    acceptedHours: 980,
    activeContributors: 34,
    qaAcceptanceRate: 0.79,
    status: "Active",
  },
  {
    id: "proj-005",
    name: "Multilingual / Accented English",
    description:
      "Conversations in accented or code-switched English to capture diverse speech patterns for model training.",
    conversationFamily: "Multilingual Speech",
    scenarioType: "Code-Switched Dialogue",
    sessionLengthMinutes: 30,
    payRate: 48,
    languageRequirements: "English + Hindi, Spanish, or Mandarin proficiency",
    targetHours: 3000,
    acceptedHours: 756,
    activeContributors: 29,
    qaAcceptanceRate: 0.84,
    status: "Active",
  },
];

export const scenarios: Scenario[] = [
  {
    id: "scen-001",
    projectId: "proj-001",
    name: "Stressful Day Check-In",
    conversationGoal:
      "Capture a natural emotionally supportive conversation between someone venting and a supportive listener.",
    participantARole:
      "You had a stressful day and want to talk it through.",
    participantBRole:
      "You are a supportive friend. Ask follow-up questions and respond naturally. Do not give medical or clinical advice.",
    emotionalTone: "Empathetic, calm, supportive",
    doInstructions: [
      "Use natural pacing and follow-up questions",
      "Acknowledge emotions without minimizing them",
      "Stay in character for the full session",
    ],
    dontInstructions: [
      "Do not provide medical or clinical advice",
      "Do not read from a script",
      "Do not dominate the conversation",
    ],
    rejectionCriteria: [
      "One-sided monologue with no engagement",
      "Clinical or diagnostic language",
      "Session shorter than 25 minutes",
    ],
  },
  {
    id: "scen-002",
    projectId: "proj-001",
    name: "Morning Anxiety Debrief",
    conversationGoal:
      "Capture a conversation about managing morning anxiety with practical peer support.",
    participantARole:
      "You woke up anxious about the day ahead and want to talk through your feelings.",
    participantBRole:
      "You are a calm, supportive peer who helps them process without offering therapy.",
    emotionalTone: "Gentle, reassuring, grounded",
    doInstructions: [
      "Validate feelings before problem-solving",
      "Use conversational back-and-forth",
    ],
    dontInstructions: [
      "Do not diagnose anxiety disorders",
      "Do not recommend medication",
    ],
    rejectionCriteria: ["Therapeutic framing", "Unsafe self-harm content"],
  },
  {
    id: "scen-003",
    projectId: "proj-002",
    name: "Product Return Dispute",
    conversationGoal:
      "Simulate a customer return dispute resolved professionally by a support agent.",
    participantARole:
      "You purchased a defective item and want a refund but were told returns are not accepted.",
    participantBRole:
      "You are a customer support agent following company policy while de-escalating.",
    emotionalTone: "Professional, patient, solution-oriented",
    doInstructions: [
      "Reference order details naturally",
      "Offer clear next steps",
    ],
    dontInstructions: ["Do not use hostile language", "Do not break character"],
    rejectionCriteria: ["No resolution attempt", "Unprofessional tone throughout"],
  },
  {
    id: "scen-004",
    projectId: "proj-002",
    name: "Billing Error Resolution",
    conversationGoal:
      "Resolve a double-charge billing issue through a realistic support interaction.",
    participantARole: "You were charged twice for your subscription this month.",
    participantBRole:
      "You are a billing specialist verifying account details and issuing a correction.",
    emotionalTone: "Calm, efficient, empathetic",
    doInstructions: ["Verify account details", "Explain refund timeline"],
    dontInstructions: ["Do not share fake account numbers aloud"],
    rejectionCriteria: ["No verification step", "Abrupt ending"],
  },
  {
    id: "scen-005",
    projectId: "proj-003",
    name: "Weekend Plans Chat",
    conversationGoal:
      "Capture a casual conversation about weekend plans and social activities.",
    participantARole: "You are excited about plans with friends this weekend.",
    participantBRole:
      "You are a friend sharing your own plans and asking follow-up questions.",
    emotionalTone: "Light, upbeat, conversational",
    doInstructions: ["Share personal anecdotes", "Ask open-ended questions"],
    dontInstructions: ["Do not turn it into an interview", "Do not use formal language"],
    rejectionCriteria: ["Robotic Q&A pattern", "No mutual sharing"],
  },
  {
    id: "scen-006",
    projectId: "proj-003",
    name: "New Job Celebration",
    conversationGoal:
      "Two friends discussing a new job offer and career excitement.",
    participantARole: "You just received a job offer and want to share the news.",
    participantBRole:
      "You are a supportive friend celebrating and asking about the role.",
    emotionalTone: "Enthusiastic, warm, curious",
    doInstructions: ["React naturally to good news", "Explore details of the role"],
    dontInstructions: ["Do not give career coaching lectures"],
    rejectionCriteria: ["Flat emotional response", "One participant silent"],
  },
  {
    id: "scen-007",
    projectId: "proj-004",
    name: "Symptom Intake Call",
    conversationGoal:
      "Simulate a healthcare intake call collecting symptoms without providing diagnosis.",
    participantARole:
      "You are a patient calling to describe recent symptoms and schedule follow-up.",
    participantBRole:
      "You are an intake coordinator collecting information per protocol.",
    emotionalTone: "Professional, attentive, neutral",
    doInstructions: ["Follow intake question flow", "Confirm understanding"],
    dontInstructions: ["Do not diagnose", "Do not prescribe treatments"],
    rejectionCriteria: ["Diagnostic statements", "Missing consent acknowledgment"],
  },
  {
    id: "scen-008",
    projectId: "proj-004",
    name: "Follow-up Appointment Scheduling",
    conversationGoal:
      "Schedule a follow-up appointment after a prior visit with clear communication.",
    participantARole: "You need to schedule a follow-up after lab results.",
    participantBRole:
      "You are a scheduling coordinator finding available times and confirming details.",
    emotionalTone: "Clear, organized, reassuring",
    doInstructions: ["Confirm patient details", "Offer scheduling options"],
    dontInstructions: ["Do not discuss lab results clinically"],
    rejectionCriteria: ["No scheduling outcome", "Protocol skipped"],
  },
  {
    id: "scen-009",
    projectId: "proj-005",
    name: "Technical Support in Hindi-English",
    conversationGoal:
      "Code-switched technical support conversation mixing Hindi and English naturally.",
    participantARole:
      "You need help setting up a router and prefer explaining in Hindi-English mix.",
    participantBRole:
      "You are a tech support agent comfortable with code-switching.",
    emotionalTone: "Patient, helpful, bilingual",
    doInstructions: ["Switch languages naturally", "Clarify technical steps"],
    dontInstructions: ["Do not force only English", "Do not use unnatural mixing"],
    rejectionCriteria: ["English-only despite scenario", "Unnatural code-switching"],
  },
  {
    id: "scen-010",
    projectId: "proj-005",
    name: "Family Update in Spanish-English",
    conversationGoal:
      "Capture a family update conversation with natural Spanish-English code-switching.",
    participantARole:
      "You are updating a family member about recent life changes.",
    participantBRole:
      "You are a relative responding with questions in mixed Spanish and English.",
    emotionalTone: "Warm, familial, bilingual",
    doInstructions: ["Use culturally natural expressions", "Maintain emotional warmth"],
    dontInstructions: ["Do not translate every phrase artificially"],
    rejectionCriteria: ["Forced translation pattern", "No code-switching present"],
  },
];

export const contributors: Contributor[] = [
  { id: "contrib-001", name: "Swapnil Kumar", email: "swapnil@email.com", status: "Verified", language: "English", accent: "General American", eligibleProjects: ["proj-001", "proj-003"], reliabilityScore: 96, sessionsCompleted: 14, acceptanceRate: 0.93, joinedAt: "2026-06-01" },
  { id: "contrib-002", name: "James Okafor", email: "j.okafor@email.com", status: "Verified", language: "English", accent: "Nigerian English", eligibleProjects: ["proj-002", "proj-003"], reliabilityScore: 91, sessionsCompleted: 11, acceptanceRate: 0.89, joinedAt: "2026-06-03" },
  { id: "contrib-003", name: "Priya Sharma", email: "priya.s@email.com", status: "Verified", language: "English, Hindi", accent: "Indian English", eligibleProjects: ["proj-005", "proj-001"], reliabilityScore: 94, sessionsCompleted: 9, acceptanceRate: 0.91, joinedAt: "2026-06-05" },
  { id: "contrib-004", name: "Carlos Mendez", email: "c.mendez@email.com", status: "Verified", language: "English, Spanish", accent: "Mexican-American", eligibleProjects: ["proj-005", "proj-003"], reliabilityScore: 88, sessionsCompleted: 8, acceptanceRate: 0.86, joinedAt: "2026-06-06" },
  { id: "contrib-005", name: "Emily Watson", email: "e.watson@email.com", status: "Verified", language: "English", accent: "British", eligibleProjects: ["proj-001", "proj-004"], reliabilityScore: 97, sessionsCompleted: 16, acceptanceRate: 0.94, joinedAt: "2026-05-28" },
  { id: "contrib-006", name: "David Kim", email: "d.kim@email.com", status: "Verified", language: "English, Korean", accent: "Korean-American", eligibleProjects: ["proj-002", "proj-005"], reliabilityScore: 90, sessionsCompleted: 7, acceptanceRate: 0.88, joinedAt: "2026-06-08" },
  { id: "contrib-007", name: "Aisha Rahman", email: "a.rahman@email.com", status: "Pending Verification", language: "English", accent: "General American", eligibleProjects: [], reliabilityScore: 0, sessionsCompleted: 0, acceptanceRate: 0, joinedAt: "2026-06-28" },
  { id: "contrib-008", name: "Michael Torres", email: "m.torres@email.com", status: "Verified", language: "English, Spanish", accent: "Puerto Rican", eligibleProjects: ["proj-003", "proj-005"], reliabilityScore: 85, sessionsCompleted: 6, acceptanceRate: 0.83, joinedAt: "2026-06-10" },
  { id: "contrib-009", name: "Sarah Nguyen", email: "s.nguyen@email.com", status: "Verified", language: "English, Vietnamese", accent: "Vietnamese-American", eligibleProjects: ["proj-004", "proj-002"], reliabilityScore: 92, sessionsCompleted: 10, acceptanceRate: 0.90, joinedAt: "2026-06-04" },
  { id: "contrib-010", name: "Robert Hayes", email: "r.hayes@email.com", status: "Applied", language: "English", accent: "Southern American", eligibleProjects: [], reliabilityScore: 0, sessionsCompleted: 0, acceptanceRate: 0, joinedAt: "2026-06-29" },
  { id: "contrib-011", name: "Lin Wei", email: "l.wei@email.com", status: "Verified", language: "English, Mandarin", accent: "Chinese-American", eligibleProjects: ["proj-005", "proj-004"], reliabilityScore: 93, sessionsCompleted: 12, acceptanceRate: 0.92, joinedAt: "2026-06-02" },
  { id: "contrib-012", name: "Jessica Brooks", email: "j.brooks@email.com", status: "Paused", language: "English", accent: "General American", eligibleProjects: ["proj-001"], reliabilityScore: 78, sessionsCompleted: 5, acceptanceRate: 0.80, joinedAt: "2026-06-07" },
  { id: "contrib-013", name: "Ahmed Hassan", email: "a.hassan@email.com", status: "Verified", language: "English, Arabic", accent: "Egyptian English", eligibleProjects: ["proj-002", "proj-003"], reliabilityScore: 89, sessionsCompleted: 8, acceptanceRate: 0.87, joinedAt: "2026-06-09" },
  { id: "contrib-014", name: "Olivia Park", email: "o.park@email.com", status: "Verified", language: "English", accent: "General American", eligibleProjects: ["proj-001", "proj-002", "proj-003"], reliabilityScore: 95, sessionsCompleted: 13, acceptanceRate: 0.91, joinedAt: "2026-05-30" },
  { id: "contrib-015", name: "Daniel Okonkwo", email: "d.okonkwo@email.com", status: "Verified", language: "English", accent: "Nigerian English", eligibleProjects: ["proj-003", "proj-004"], reliabilityScore: 87, sessionsCompleted: 7, acceptanceRate: 0.85, joinedAt: "2026-06-11" },
  { id: "contrib-016", name: "Rachel Stein", email: "r.stein@email.com", status: "Verified", language: "English", accent: "Midwestern", eligibleProjects: ["proj-004", "proj-001"], reliabilityScore: 94, sessionsCompleted: 11, acceptanceRate: 0.90, joinedAt: "2026-06-01" },
  { id: "contrib-017", name: "Kevin Patel", email: "k.patel@email.com", status: "Applied", language: "English, Gujarati", accent: "Indian English", eligibleProjects: [], reliabilityScore: 0, sessionsCompleted: 0, acceptanceRate: 0, joinedAt: "2026-06-30" },
  { id: "contrib-018", name: "Maria Santos", email: "m.santos@email.com", status: "Verified", language: "English, Portuguese", accent: "Brazilian-American", eligibleProjects: ["proj-005", "proj-003"], reliabilityScore: 91, sessionsCompleted: 9, acceptanceRate: 0.88, joinedAt: "2026-06-05" },
  { id: "contrib-019", name: "Thomas Wright", email: "t.wright@email.com", status: "Inactive", language: "English", accent: "General American", eligibleProjects: [], reliabilityScore: 62, sessionsCompleted: 3, acceptanceRate: 0.67, joinedAt: "2026-05-20" },
  { id: "contrib-020", name: "Nina Kowalski", email: "n.kowalski@email.com", status: "Verified", language: "English, Polish", accent: "Polish-American", eligibleProjects: ["proj-002", "proj-004"], reliabilityScore: 90, sessionsCompleted: 8, acceptanceRate: 0.89, joinedAt: "2026-06-12" },
];

export const recordingBlocks: RecordingBlock[] = [
  { id: "block-001", projectId: "proj-001", dateTime: "2026-07-02T14:00:00", contributorsSignedUp: 6, targetSessions: 3, contributorsCheckedIn: 0, matchedPairs: 0, noShows: 0, sessionsCreated: 0, status: "Open" },
  { id: "block-002", projectId: "proj-001", dateTime: "2026-07-02T18:00:00", contributorsSignedUp: 8, targetSessions: 4, contributorsCheckedIn: 0, matchedPairs: 0, noShows: 0, sessionsCreated: 0, status: "Filling" },
  { id: "block-003", projectId: "proj-002", dateTime: "2026-07-03T10:00:00", contributorsSignedUp: 10, targetSessions: 5, contributorsCheckedIn: 0, matchedPairs: 0, noShows: 0, sessionsCreated: 0, status: "Filling" },
  { id: "block-004", projectId: "proj-003", dateTime: "2026-07-03T15:00:00", contributorsSignedUp: 12, targetSessions: 6, contributorsCheckedIn: 0, matchedPairs: 0, noShows: 0, sessionsCreated: 0, status: "Full" },
  { id: "block-005", projectId: "proj-004", dateTime: "2026-07-04T11:00:00", contributorsSignedUp: 4, targetSessions: 2, contributorsCheckedIn: 0, matchedPairs: 0, noShows: 0, sessionsCreated: 0, status: "Open" },
  { id: "block-006", projectId: "proj-005", dateTime: "2026-07-04T16:00:00", contributorsSignedUp: 6, targetSessions: 3, contributorsCheckedIn: 0, matchedPairs: 0, noShows: 0, sessionsCreated: 0, status: "Open" },
  { id: "block-007", projectId: "proj-002", dateTime: "2026-07-01T09:00:00", contributorsSignedUp: 8, targetSessions: 4, contributorsCheckedIn: 6, matchedPairs: 3, noShows: 1, sessionsCreated: 3, status: "Full" },
  { id: "block-008", projectId: "proj-003", dateTime: "2026-07-01T13:00:00", contributorsSignedUp: 10, targetSessions: 5, contributorsCheckedIn: 8, matchedPairs: 4, noShows: 0, sessionsCreated: 4, status: "Full" },
];

export const qaReviewers: QAReviewer[] = [
  { id: "qa-001", name: "Sarah Kim", email: "sarah.kim@platform.com", sessionsReviewed: 142, acceptanceRate: 0.86 },
  { id: "qa-002", name: "Marcus Webb", email: "marcus.webb@platform.com", sessionsReviewed: 118, acceptanceRate: 0.83 },
  { id: "qa-003", name: "Elena Rodriguez", email: "elena.r@platform.com", sessionsReviewed: 156, acceptanceRate: 0.88 },
];

export const CURRENT_QA_REVIEWER_ID = "qa-001";

export const sessions: Session[] = [
  { id: "SES-2026-001", projectId: "proj-001", scenarioId: "scen-001", participantAId: "contrib-001", participantBId: "contrib-005", blockId: "block-007", status: "Accepted", consentStatus: "Complete", mediaStatus: "Complete", qaDecision: "Accepted", paymentStatus: "Approved", durationMinutes: 30, submittedAt: "2026-06-28T10:45:00", qaReviewerId: "qa-001", priority: "Normal", recordingEnvironment: "Home office, quiet" },
  { id: "SES-2026-002", projectId: "proj-002", scenarioId: "scen-003", participantAId: "contrib-002", participantBId: "contrib-014", blockId: "block-007", status: "Accepted", consentStatus: "Complete", mediaStatus: "Complete", qaDecision: "Accepted", paymentStatus: "Approved", durationMinutes: 29, submittedAt: "2026-06-28T11:20:00", qaReviewerId: "qa-002", priority: "Normal", recordingEnvironment: "Dedicated room" },
  { id: "SES-2026-003", projectId: "proj-003", scenarioId: "scen-005", participantAId: "contrib-004", participantBId: "contrib-008", blockId: "block-008", status: "Rejected", consentStatus: "Complete", mediaStatus: "Partial", qaDecision: "Rejected", paymentStatus: "Rejected", durationMinutes: 18, submittedAt: "2026-06-29T14:10:00", qaReviewerId: "qa-001", priority: "High", recordingEnvironment: "Living room" },
  { id: "SES-2026-004", projectId: "proj-001", scenarioId: "scen-002", participantAId: "contrib-016", participantBId: "contrib-001", status: "In QA", consentStatus: "Complete", mediaStatus: "Complete", qaDecision: "Pending", paymentStatus: "Pending", durationMinutes: 30, submittedAt: "2026-06-30T16:30:00", qaReviewerId: "qa-001", priority: "Normal", recordingEnvironment: "Home office" },
  { id: "SES-2026-005", projectId: "proj-004", scenarioId: "scen-007", participantAId: "contrib-009", participantBId: "contrib-015", status: "In QA", consentStatus: "Complete", mediaStatus: "Complete", qaDecision: "Pending", paymentStatus: "Pending", durationMinutes: 28, submittedAt: "2026-06-30T17:00:00", qaReviewerId: "qa-003", priority: "High", recordingEnvironment: "Quiet study" },
  { id: "SES-2026-006", projectId: "proj-005", scenarioId: "scen-009", participantAId: "contrib-003", participantBId: "contrib-006", status: "Submitted", consentStatus: "Complete", mediaStatus: "Complete", qaDecision: "Pending", paymentStatus: "Pending", durationMinutes: 30, submittedAt: "2026-07-01T11:00:00", priority: "Normal", recordingEnvironment: "Home desk" },
  { id: "SES-2026-007", projectId: "proj-002", scenarioId: "scen-004", participantAId: "contrib-013", participantBId: "contrib-020", status: "Submitted", consentStatus: "Complete", mediaStatus: "Complete", qaDecision: "Pending", paymentStatus: "Pending", durationMinutes: 27, submittedAt: "2026-07-01T12:15:00", priority: "Normal", recordingEnvironment: "Office nook" },
  { id: "SES-2026-008", projectId: "proj-003", scenarioId: "scen-006", participantAId: "contrib-018", participantBId: "contrib-004", status: "Escalated", consentStatus: "Complete", mediaStatus: "Complete", qaDecision: "Escalated", paymentStatus: "Processing", durationMinutes: 30, submittedAt: "2026-06-29T09:30:00", qaReviewerId: "qa-002", priority: "High", recordingEnvironment: "Bedroom" },
  { id: "SES-2026-009", projectId: "proj-001", scenarioId: "scen-001", participantAId: "contrib-014", participantBId: "contrib-016", status: "Accepted", consentStatus: "Complete", mediaStatus: "Complete", qaDecision: "Accepted", paymentStatus: "Approved", durationMinutes: 30, submittedAt: "2026-06-27T15:00:00", qaReviewerId: "qa-003", priority: "Normal", recordingEnvironment: "Home office" },
  { id: "SES-2026-010", projectId: "proj-002", scenarioId: "scen-003", participantAId: "contrib-002", participantBId: "contrib-013", status: "Accepted", consentStatus: "Complete", mediaStatus: "Complete", qaDecision: "Accepted", paymentStatus: "Approved", durationMinutes: 29, submittedAt: "2026-06-27T11:30:00", qaReviewerId: "qa-001", priority: "Low", recordingEnvironment: "Dedicated room" },
  { id: "SES-2026-011", projectId: "proj-003", scenarioId: "scen-005", participantAId: "contrib-008", participantBId: "contrib-015", status: "Accepted", consentStatus: "Complete", mediaStatus: "Complete", qaDecision: "Accepted", paymentStatus: "Approved", durationMinutes: 30, submittedAt: "2026-06-26T14:00:00", qaReviewerId: "qa-002", priority: "Normal", recordingEnvironment: "Living room" },
  { id: "SES-2026-012", projectId: "proj-004", scenarioId: "scen-008", participantAId: "contrib-011", participantBId: "contrib-009", status: "Rejected", consentStatus: "Partial", mediaStatus: "Complete", qaDecision: "Rejected", paymentStatus: "Rejected", durationMinutes: 22, submittedAt: "2026-06-26T10:00:00", qaReviewerId: "qa-003", priority: "Normal", recordingEnvironment: "Kitchen table" },
  { id: "SES-2026-013", projectId: "proj-005", scenarioId: "scen-010", participantAId: "contrib-004", participantBId: "contrib-018", status: "Accepted", consentStatus: "Complete", mediaStatus: "Complete", qaDecision: "Accepted", paymentStatus: "Approved", durationMinutes: 30, submittedAt: "2026-06-25T16:00:00", qaReviewerId: "qa-001", priority: "Normal", recordingEnvironment: "Home office" },
  { id: "SES-2026-014", projectId: "proj-001", scenarioId: "scen-002", participantAId: "contrib-005", participantBId: "contrib-001", status: "Accepted", consentStatus: "Complete", mediaStatus: "Complete", qaDecision: "Accepted", paymentStatus: "Approved", durationMinutes: 28, submittedAt: "2026-06-25T09:00:00", qaReviewerId: "qa-002", priority: "Normal", recordingEnvironment: "Quiet room" },
  { id: "SES-2026-015", projectId: "proj-002", scenarioId: "scen-004", participantAId: "contrib-020", participantBId: "contrib-006", status: "In QA", consentStatus: "Complete", mediaStatus: "Complete", qaDecision: "Pending", paymentStatus: "Pending", durationMinutes: 30, submittedAt: "2026-07-01T08:00:00", qaReviewerId: "qa-001", priority: "Normal", recordingEnvironment: "Home desk" },
  { id: "SES-2026-016", projectId: "proj-003", scenarioId: "scen-006", participantAId: "contrib-015", participantBId: "contrib-002", status: "Scheduled", consentStatus: "Missing", mediaStatus: "Missing", qaDecision: "Pending", paymentStatus: "Pending", durationMinutes: 0, priority: "Low", recordingEnvironment: undefined },
  { id: "SES-2026-017", projectId: "proj-001", scenarioId: "scen-001", participantAId: "contrib-001", participantBId: "contrib-014", blockId: "block-001", status: "Matched", consentStatus: "Complete", mediaStatus: "Missing", qaDecision: "Pending", paymentStatus: "Pending", durationMinutes: 0, priority: "Normal", recordingEnvironment: undefined },
  { id: "SES-2026-018", projectId: "proj-004", scenarioId: "scen-007", participantAId: "contrib-016", participantBId: "contrib-011", status: "Recording", consentStatus: "Complete", mediaStatus: "Partial", qaDecision: "Pending", paymentStatus: "Pending", durationMinutes: 12, priority: "Normal", recordingEnvironment: "Home office" },
  { id: "SES-2026-019", projectId: "proj-005", scenarioId: "scen-009", participantAId: "contrib-003", participantBId: "contrib-011", status: "Matched", consentStatus: "Complete", mediaStatus: "Missing", qaDecision: "Pending", paymentStatus: "Pending", durationMinutes: 0, priority: "Normal", recordingEnvironment: undefined },
  { id: "SES-2026-020", projectId: "proj-002", scenarioId: "scen-003", participantAId: "contrib-013", participantBId: "contrib-020", status: "Scheduled", consentStatus: "Missing", mediaStatus: "Missing", qaDecision: "Pending", paymentStatus: "Pending", durationMinutes: 0, priority: "Low", recordingEnvironment: undefined },
  { id: "SES-2026-021", projectId: "proj-003", scenarioId: "scen-005", participantAId: "contrib-004", participantBId: "contrib-018", status: "Accepted", consentStatus: "Complete", mediaStatus: "Complete", qaDecision: "Accepted", paymentStatus: "Approved", durationMinutes: 30, submittedAt: "2026-06-24T13:00:00", qaReviewerId: "qa-003", priority: "Normal", recordingEnvironment: "Living room" },
  { id: "SES-2026-022", projectId: "proj-001", scenarioId: "scen-001", participantAId: "contrib-005", participantBId: "contrib-012", status: "Rejected", consentStatus: "Complete", mediaStatus: "Complete", qaDecision: "Rejected", paymentStatus: "Rejected", durationMinutes: 26, submittedAt: "2026-06-23T17:00:00", qaReviewerId: "qa-001", priority: "Normal", recordingEnvironment: "Bedroom" },
  { id: "SES-2026-023", projectId: "proj-004", scenarioId: "scen-008", participantAId: "contrib-009", participantBId: "contrib-016", status: "Accepted", consentStatus: "Complete", mediaStatus: "Complete", qaDecision: "Accepted", paymentStatus: "Approved", durationMinutes: 29, submittedAt: "2026-06-23T10:30:00", qaReviewerId: "qa-002", priority: "Normal", recordingEnvironment: "Office" },
  { id: "SES-2026-024", projectId: "proj-005", scenarioId: "scen-010", participantAId: "contrib-006", participantBId: "contrib-004", status: "In QA", consentStatus: "Complete", mediaStatus: "Complete", qaDecision: "Pending", paymentStatus: "Pending", durationMinutes: 30, submittedAt: "2026-06-30T18:00:00", qaReviewerId: "qa-001", priority: "Normal", recordingEnvironment: "Home office" },
  { id: "SES-2026-025", projectId: "proj-002", scenarioId: "scen-004", participantAId: "contrib-002", participantBId: "contrib-014", status: "Accepted", consentStatus: "Complete", mediaStatus: "Complete", qaDecision: "Accepted", paymentStatus: "Approved", durationMinutes: 30, submittedAt: "2026-06-22T11:00:00", qaReviewerId: "qa-003", priority: "Low", recordingEnvironment: "Dedicated room" },
  { id: "SES-2026-026", projectId: "proj-003", scenarioId: "scen-005", participantAId: "contrib-008", participantBId: "contrib-004", status: "Submitted", consentStatus: "Complete", mediaStatus: "Complete", qaDecision: "Pending", paymentStatus: "Pending", durationMinutes: 28, submittedAt: "2026-07-01T09:45:00", priority: "Normal", recordingEnvironment: "Kitchen" },
  { id: "SES-2026-027", projectId: "proj-001", scenarioId: "scen-002", participantAId: "contrib-001", participantBId: "contrib-005", status: "Accepted", consentStatus: "Complete", mediaStatus: "Complete", qaDecision: "Accepted", paymentStatus: "Approved", durationMinutes: 30, submittedAt: "2026-06-21T15:30:00", qaReviewerId: "qa-002", priority: "Normal", recordingEnvironment: "Home office" },
  { id: "SES-2026-028", projectId: "proj-004", scenarioId: "scen-007", participantAId: "contrib-015", participantBId: "contrib-009", status: "Escalated", consentStatus: "Partial", mediaStatus: "Complete", qaDecision: "Escalated", paymentStatus: "Processing", durationMinutes: 30, submittedAt: "2026-06-20T12:00:00", qaReviewerId: "qa-003", priority: "High", recordingEnvironment: "Clinic-style setup" },
  { id: "SES-2026-029", projectId: "proj-005", scenarioId: "scen-009", participantAId: "contrib-003", participantBId: "contrib-006", status: "Accepted", consentStatus: "Complete", mediaStatus: "Complete", qaDecision: "Accepted", paymentStatus: "Approved", durationMinutes: 30, submittedAt: "2026-06-19T16:00:00", qaReviewerId: "qa-001", priority: "Normal", recordingEnvironment: "Home desk" },
  { id: "SES-2026-030", projectId: "proj-002", scenarioId: "scen-003", participantAId: "contrib-014", participantBId: "contrib-013", status: "Submitted", consentStatus: "Complete", mediaStatus: "Complete", qaDecision: "Pending", paymentStatus: "Pending", durationMinutes: 29, submittedAt: "2026-07-01T10:30:00", priority: "High", recordingEnvironment: "Office nook" },
];

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

export function getScenarioById(id: string): Scenario | undefined {
  return scenarios.find((s) => s.id === id);
}

export function getContributorById(id: string): Contributor | undefined {
  return contributors.find((c) => c.id === id);
}

export function getBlockById(id: string): RecordingBlock | undefined {
  return recordingBlocks.find((b) => b.id === id);
}

export function getCurrentContributor(): Contributor {
  return getContributorById(CURRENT_CONTRIBUTOR_ID)!;
}

export function getAdminKPIs(sessionsData: Session[]) {
  const accepted = sessionsData.filter((s) => s.status === "Accepted");
  const rejected = sessionsData.filter((s) => s.status === "Rejected");
  const inQA = sessionsData.filter(
    (s) => s.status === "In QA" || s.status === "Submitted"
  );
  const grossHours = sessionsData
    .filter((s) => s.durationMinutes > 0)
    .reduce((sum, s) => sum + s.durationMinutes / 60, 0);

  const projectAcceptedHours = projects.reduce(
    (sum, p) => sum + p.acceptedHours,
    0
  );

  return {
    applicants: contributors.filter(
      (c) => c.status === "Applied" || c.status === "Pending Verification"
    ).length,
    verifiedContributors: contributors.filter((c) => c.status === "Verified")
      .length,
    activeContributorsToday: 18,
    recordingBlocksScheduled: recordingBlocks.length,
    sessionsSubmitted: sessionsData.filter(
      (s) =>
        ["Submitted", "In QA", "Accepted", "Rejected", "Escalated"].includes(
          s.status
        )
    ).length,
    sessionsAccepted: accepted.length,
    sessionsRejected: rejected.length,
    qaQueueSize: inQA.length,
    acceptedHours: projectAcceptedHours,
    grossHours: Math.round(grossHours + projectAcceptedHours * 0.15),
    acceptanceRate:
      accepted.length / Math.max(accepted.length + rejected.length, 1),
  };
}

export function getScenariosByProjectId(projectId: string): Scenario[] {
  return scenarios.filter((s) => s.projectId === projectId);
}

export function getDemoScenario(): Scenario {
  return scenarios[0];
}

export function getDemoBlock(): RecordingBlock {
  return recordingBlocks[0];
}

export function getDemoMatchPartnerId(): string {
  return "contrib-014";
}
