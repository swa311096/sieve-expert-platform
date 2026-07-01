"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  CURRENT_CONTRIBUTOR_ID,
  sessions as initialSessions,
} from "@/lib/mock-data";
import { buildInitialApplications, buildInitialProfile, buildInitialProfileCompletion, buildInitialSessionReviews } from "@/lib/prototype-seed";
import type {
  ApplicationStatus,
  ExpertProfile,
  ProfileCompletion,
  ProjectApplication,
  PrototypeState,
  QAAnnotation,
  QADecision,
  Session,
  SessionReviewRecord,
  SessionStatus,
  EscalationReason,
  RejectionReason,
} from "@/lib/types";

interface PrototypeContextValue extends PrototypeState {
  sessions: Session[];
  acceptedProjectIds: string[];
  applyToProject: (projectId: string, assessmentAnswers: Record<string, string>) => void;
  updateProfile: (profile: Partial<ExpertProfile>) => void;
  markProfileSectionComplete: (section: keyof ProfileCompletion, complete: boolean) => void;
  approveApplication: (applicationId: string) => void;
  rejectApplication: (applicationId: string) => void;
  resolveEscalation: (
    sessionId: string,
    decision: "Accepted" | "Rejected",
    note?: string
  ) => void;
  getApplicationStatus: (projectId: string) => ApplicationStatus;
  getSessionReview: (sessionId: string) => SessionReviewRecord | undefined;
  selectScenario: (projectId: string, scenarioId: string) => void;
  joinBlock: (blockId: string, projectId: string) => void;
  runDeviceCheck: () => void;
  confirmConsent: () => void;
  checkIn: () => void;
  findMatch: (partnerId: string) => void;
  startRecording: () => void;
  submitSession: () => string;
  submitQADecision: (
    sessionId: string,
    decision: "Accepted" | "Rejected" | "Escalated",
    review?: {
      annotations?: QAAnnotation;
      rejectionReason?: RejectionReason;
      escalationReason?: EscalationReason;
    }
  ) => void;
  resetWorkflow: () => void;
}

const defaultWaitingRoom: PrototypeState["waitingRoom"] = {
  checkedIn: false,
  deviceCheckPassed: false,
  consentConfirmed: false,
  matched: false,
  partnerId: null,
};

const defaultState: PrototypeState = {
  joinedBlockId: null,
  joinedProjectId: null,
  selectedScenarioId: null,
  projectApplications: buildInitialApplications(),
  sessionReviews: buildInitialSessionReviews(),
  profile: buildInitialProfile(),
  profileCompletion: buildInitialProfileCompletion(),
  waitingRoom: defaultWaitingRoom,
  recordingStarted: false,
  recordingSubmitted: false,
  sessionOverrides: {},
};

const PrototypeContext = createContext<PrototypeContextValue | null>(null);

export function PrototypeProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PrototypeState>(defaultState);
  const [sessions, setSessions] = useState<Session[]>(initialSessions);

  const acceptedProjectIds = useMemo(
    () =>
      state.projectApplications
        .filter(
          (a) =>
            a.expertId === CURRENT_CONTRIBUTOR_ID && a.status === "Accepted"
        )
        .map((a) => a.projectId),
    [state.projectApplications]
  );

  const getApplicationStatus = useCallback(
    (projectId: string): ApplicationStatus => {
      const app = state.projectApplications.find(
        (a) =>
          a.expertId === CURRENT_CONTRIBUTOR_ID && a.projectId === projectId
      );
      return app?.status ?? "Not applied";
    },
    [state.projectApplications]
  );

  const getSessionReview = useCallback(
    (sessionId: string) => state.sessionReviews[sessionId],
    [state.sessionReviews]
  );

  const applyToProject = useCallback(
    (projectId: string, assessmentAnswers: Record<string, string>) => {
      setState((prev) => {
        const existing = prev.projectApplications.find(
          (a) =>
            a.expertId === CURRENT_CONTRIBUTOR_ID && a.projectId === projectId
        );
        const application: ProjectApplication = {
          id: existing?.id ?? `app-${Date.now()}`,
          expertId: CURRENT_CONTRIBUTOR_ID,
          projectId,
          status: "Pending",
          submittedAt: new Date().toISOString(),
          assessmentAnswers,
        };

        if (existing) {
          return {
            ...prev,
            projectApplications: prev.projectApplications.map((a) =>
              a.id === existing.id ? application : a
            ),
          };
        }
        return {
          ...prev,
          projectApplications: [...prev.projectApplications, application],
        };
      });
    },
    []
  );

  const updateProfile = useCallback((profile: Partial<ExpertProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...profile },
    }));
  }, []);

  const markProfileSectionComplete = useCallback(
    (section: keyof ProfileCompletion, complete: boolean) => {
      setState((prev) => ({
        ...prev,
        profileCompletion: { ...prev.profileCompletion, [section]: complete },
      }));
    },
    []
  );

  const approveApplication = useCallback((applicationId: string) => {
    setState((prev) => ({
      ...prev,
      projectApplications: prev.projectApplications.map((a) =>
        a.id === applicationId ? { ...a, status: "Accepted" } : a
      ),
    }));
  }, []);

  const rejectApplication = useCallback((applicationId: string) => {
    setState((prev) => ({
      ...prev,
      projectApplications: prev.projectApplications.map((a) =>
        a.id === applicationId ? { ...a, status: "Rejected" } : a
      ),
    }));
  }, []);

  const selectScenario = useCallback((projectId: string, scenarioId: string) => {
    setState((prev) => ({
      ...prev,
      joinedProjectId: projectId,
      selectedScenarioId: scenarioId,
    }));
  }, []);

  const joinBlock = useCallback((blockId: string, projectId: string) => {
    setState((prev) => ({
      ...prev,
      joinedBlockId: blockId,
      joinedProjectId: projectId,
      waitingRoom: defaultWaitingRoom,
      recordingStarted: false,
      recordingSubmitted: false,
    }));
  }, []);

  const runDeviceCheck = useCallback(() => {
    setState((prev) => ({
      ...prev,
      waitingRoom: { ...prev.waitingRoom, deviceCheckPassed: true },
    }));
  }, []);

  const confirmConsent = useCallback(() => {
    setState((prev) => ({
      ...prev,
      waitingRoom: { ...prev.waitingRoom, consentConfirmed: true },
    }));
  }, []);

  const checkIn = useCallback(() => {
    setState((prev) => ({
      ...prev,
      waitingRoom: { ...prev.waitingRoom, checkedIn: true },
    }));
  }, []);

  const findMatch = useCallback((partnerId: string) => {
    setState((prev) => ({
      ...prev,
      waitingRoom: {
        ...prev.waitingRoom,
        matched: true,
        partnerId,
      },
    }));
  }, []);

  const startRecording = useCallback(() => {
    setState((prev) => ({ ...prev, recordingStarted: true }));
  }, []);

  const submitSession = useCallback(() => {
    const sessionId = `SES-2026-DEMO-${Date.now().toString().slice(-4)}`;
    setState((prev) => ({ ...prev, recordingSubmitted: true }));

    setSessions((prev) => [
      {
        id: sessionId,
        projectId: state.joinedProjectId || "proj-001",
        scenarioId: state.selectedScenarioId || "scen-001",
        participantAId: CURRENT_CONTRIBUTOR_ID,
        participantBId: state.waitingRoom.partnerId || "contrib-014",
        blockId: state.joinedBlockId || undefined,
        status: "Submitted",
        consentStatus: "Complete",
        mediaStatus: "Complete",
        qaDecision: "Pending",
        paymentStatus: "Pending",
        durationMinutes: 30,
        submittedAt: new Date().toISOString(),
        priority: "Normal",
        recordingEnvironment: "Home office, quiet",
      },
      ...prev,
    ]);

    return sessionId;
  }, [
    state.joinedBlockId,
    state.joinedProjectId,
    state.selectedScenarioId,
    state.waitingRoom.partnerId,
  ]);

  const submitQADecision = useCallback(
    (
      sessionId: string,
      decision: "Accepted" | "Rejected" | "Escalated",
      review?: {
        annotations?: QAAnnotation;
        rejectionReason?: RejectionReason;
        escalationReason?: EscalationReason;
      }
    ) => {
      const statusMap: Record<typeof decision, SessionStatus> = {
        Accepted: "Accepted",
        Rejected: "Rejected",
        Escalated: "Escalated",
      };
      const paymentMap: Record<typeof decision, Session["paymentStatus"]> = {
        Accepted: "Approved",
        Rejected: "Rejected",
        Escalated: "Processing",
      };

      setSessions((prev) =>
        prev.map((s) =>
          s.id === sessionId
            ? {
                ...s,
                status: statusMap[decision],
                qaDecision: decision as QADecision,
                paymentStatus: paymentMap[decision],
              }
            : s
        )
      );

      setState((prev) => ({
        ...prev,
        sessionReviews: {
          ...prev.sessionReviews,
          [sessionId]: {
            sessionId,
            decision,
            decidedAt: new Date().toISOString(),
            annotations: review?.annotations,
            rejectionReason: review?.rejectionReason,
            escalationReason: review?.escalationReason,
          },
        },
      }));
    },
    []
  );

  const resolveEscalation = useCallback(
    (sessionId: string, decision: "Accepted" | "Rejected", note?: string) => {
      setSessions((prev) =>
        prev.map((s) =>
          s.id === sessionId
            ? {
                ...s,
                status: decision,
                qaDecision: decision,
                paymentStatus: decision === "Accepted" ? "Approved" : "Rejected",
              }
            : s
        )
      );

      setState((prev) => ({
        ...prev,
        sessionReviews: {
          ...prev.sessionReviews,
          [sessionId]: {
            ...prev.sessionReviews[sessionId],
            sessionId,
            resolvedDecision: decision,
            resolvedAt: new Date().toISOString(),
            resolvedNote: note,
          },
        },
      }));
    },
    []
  );

  const resetWorkflow = useCallback(() => {
    setState(defaultState);
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      sessions,
      acceptedProjectIds,
      applyToProject,
      updateProfile,
      markProfileSectionComplete,
      approveApplication,
      rejectApplication,
      resolveEscalation,
      getApplicationStatus,
      getSessionReview,
      selectScenario,
      joinBlock,
      runDeviceCheck,
      confirmConsent,
      checkIn,
      findMatch,
      startRecording,
      submitSession,
      submitQADecision,
      resetWorkflow,
    }),
    [
      state,
      sessions,
      acceptedProjectIds,
      applyToProject,
      updateProfile,
      markProfileSectionComplete,
      approveApplication,
      rejectApplication,
      resolveEscalation,
      getApplicationStatus,
      getSessionReview,
      selectScenario,
      joinBlock,
      runDeviceCheck,
      confirmConsent,
      checkIn,
      findMatch,
      startRecording,
      submitSession,
      submitQADecision,
      resetWorkflow,
    ]
  );

  return (
    <PrototypeContext.Provider value={value}>
      {children}
    </PrototypeContext.Provider>
  );
}

export function usePrototype() {
  const ctx = useContext(PrototypeContext);
  if (!ctx) {
    throw new Error("usePrototype must be used within PrototypeProvider");
  }
  return ctx;
}

export function useApplicationStatus(projectId: string): ApplicationStatus {
  const { getApplicationStatus } = usePrototype();
  return getApplicationStatus(projectId);
}
