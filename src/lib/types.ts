export type Role = "contributor" | "admin" | "qa";

export type ContributorStatus =
  | "Applied"
  | "Pending Verification"
  | "Verified"
  | "Paused"
  | "Inactive";

export type SessionStatus =
  | "Scheduled"
  | "Matched"
  | "Recording"
  | "Submitted"
  | "In QA"
  | "Accepted"
  | "Rejected"
  | "Escalated";

export type BlockStatus = "Open" | "Filling" | "Full";

export type QADecision = "Pending" | "Accepted" | "Rejected" | "Escalated";

export type PaymentStatus =
  | "Pending"
  | "Processing"
  | "Approved"
  | "Rejected";

export type ConsentStatus = "Complete" | "Partial" | "Missing";

export type MediaStatus = "Complete" | "Partial" | "Missing";

export type ProjectStatus = "Active" | "Paused" | "Draft" | "Completed";

export interface Contributor {
  id: string;
  name: string;
  email: string;
  status: ContributorStatus;
  language: string;
  accent: string;
  eligibleProjects: string[];
  reliabilityScore: number;
  sessionsCompleted: number;
  acceptanceRate: number;
  joinedAt: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  conversationFamily: string;
  scenarioType: string;
  sessionLengthMinutes: number;
  payRate: number;
  languageRequirements: string;
  targetHours: number;
  acceptedHours: number;
  activeContributors: number;
  qaAcceptanceRate: number;
  status: ProjectStatus;
}

export interface Scenario {
  id: string;
  projectId: string;
  name: string;
  conversationGoal: string;
  participantARole: string;
  participantBRole: string;
  emotionalTone: string;
  doInstructions: string[];
  dontInstructions: string[];
  rejectionCriteria: string[];
}

export interface RecordingBlock {
  id: string;
  projectId: string;
  dateTime: string;
  contributorsSignedUp: number;
  targetSessions: number;
  contributorsCheckedIn: number;
  matchedPairs: number;
  noShows: number;
  sessionsCreated: number;
  status: BlockStatus;
}

export interface Session {
  id: string;
  projectId: string;
  scenarioId: string;
  participantAId: string;
  participantBId: string;
  blockId?: string;
  status: SessionStatus;
  consentStatus: ConsentStatus;
  mediaStatus: MediaStatus;
  qaDecision: QADecision;
  paymentStatus: PaymentStatus;
  durationMinutes: number;
  submittedAt?: string;
  qaReviewerId?: string;
  priority: "Low" | "Normal" | "High";
  recordingEnvironment?: string;
}

export interface QAReviewer {
  id: string;
  name: string;
  email: string;
  sessionsReviewed: number;
  acceptanceRate: number;
}

export type RejectionReason =
  | "Missing audio"
  | "Missing video"
  | "Poor audio quality"
  | "Poor video quality"
  | "Sync issue"
  | "Missing consent"
  | "Missing metadata"
  | "Scenario noncompliance"
  | "Unnatural conversation"
  | "Unsafe content"
  | "Too short"
  | "Duplicate"
  | "Other";

export type EscalationReason =
  | "Consent concern"
  | "Safety concern"
  | "Ambiguous quality decision"
  | "Technical issue"
  | "Reviewer unsure";

export interface QAAnnotation {
  conversationType: string;
  emotionalTone: string;
  scenarioAdherenceScore: number;
  turnTakingQualityScore: number;
  audioQualityScore: number;
  videoQualityScore: number;
  notableEvents: string;
  reviewerNotes: string;
}

export interface WaitingRoomState {
  checkedIn: boolean;
  deviceCheckPassed: boolean;
  consentConfirmed: boolean;
  matched: boolean;
  partnerId: string | null;
}

export type ApplicationStatus =
  | "Not applied"
  | "Pending"
  | "Accepted"
  | "Rejected";

export interface ProjectApplication {
  id: string;
  expertId: string;
  projectId: string;
  status: ApplicationStatus;
  submittedAt: string;
  assessmentAnswers?: Record<string, string>;
}

export interface ExpertProfile {
  email: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  country: string;
  phone: string;
  devices: {
    camera: string;
    microphone: string;
    internetSpeed: string;
    testedAt: string;
  };
  payment: {
    method: string;
    accountLabel: string;
  } | null;
  languages: {
    language: string;
    proficiency: string;
    accent?: string;
    native: boolean;
  }[];
  resumes: {
    id: string;
    name: string;
    uploadedAt: string;
  }[];
}

export interface ProfileCompletion {
  personal: boolean;
  devices: boolean;
  payment: boolean;
  languages: boolean;
  resumes: boolean;
}

export interface SessionReviewRecord {
  sessionId: string;
  annotations?: QAAnnotation;
  rejectionReason?: RejectionReason;
  escalationReason?: EscalationReason;
  decision?: QADecision;
  decidedAt?: string;
  resolvedDecision?: QADecision;
  resolvedAt?: string;
  resolvedNote?: string;
}

export interface PrototypeState {
  joinedBlockId: string | null;
  joinedProjectId: string | null;
  selectedScenarioId: string | null;
  projectApplications: ProjectApplication[];
  sessionReviews: Record<string, SessionReviewRecord>;
  profile: ExpertProfile;
  profileCompletion: ProfileCompletion;
  waitingRoom: WaitingRoomState;
  recordingStarted: boolean;
  recordingSubmitted: boolean;
  sessionOverrides: Record<string, Partial<Session>>;
}
