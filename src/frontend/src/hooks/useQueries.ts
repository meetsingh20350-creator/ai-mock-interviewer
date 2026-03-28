import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  InterviewSession,
  Question,
  Student,
  UserProfile,
} from "../backend.d";
import type { Theme } from "../backend.d";
import { useActor } from "./useActor";
import { useInternetIdentity } from "./useInternetIdentity";

export function useStudentProfile() {
  const { actor, isFetching } = useActor();
  return useQuery<Student | null>({
    queryKey: ["student"],
    queryFn: async () => {
      if (!actor) return null;
      try {
        return await actor.getStudent();
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUserProfile() {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfile | null>({
    queryKey: ["userProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveProfile() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error("Not connected");
      await Promise.all([
        actor.saveCallerUserProfile(profile),
        actor.saveStudent(profile),
      ]);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["student"] });
      qc.invalidateQueries({ queryKey: ["userProfile"] });
    },
  });
}

export function useQuestions(theme: Theme, role: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Question[]>({
    queryKey: ["questions", theme, role],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getQuestionsByTopicAndRole(theme, role);
    },
    enabled: !!actor && !isFetching && !!role,
  });
}

export function useInterviewHistory() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<InterviewSession[]>({
    queryKey: ["history"],
    queryFn: async () => {
      if (!actor || !identity) return [];
      try {
        return await actor.getInterviewHistory(identity.getPrincipal());
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

export function usePerformanceAnalytics() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery({
    queryKey: ["analytics"],
    queryFn: async () => {
      if (!actor || !identity) return null;
      try {
        return await actor.getPerformanceAnalytics(identity.getPrincipal());
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

export function useCreateSession() {
  const { actor } = useActor();
  const { identity } = useInternetIdentity();
  return useMutation({
    mutationFn: async (questions: Question[]) => {
      if (!actor || !identity) throw new Error("Not connected");
      return actor.createInterviewSession(identity.getPrincipal(), questions);
    },
  });
}

export function useCompleteSession() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      sessionId,
      feedback,
    }: {
      sessionId: bigint;
      feedback: {
        eyeContact: bigint;
        posture: bigint;
        overallFeedback: string;
        answerQuality: bigint;
        confidence: bigint;
      };
    }) => {
      if (!actor) throw new Error("Not connected");
      await actor.completeSession(sessionId, feedback);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["history"] });
      qc.invalidateQueries({ queryKey: ["analytics"] });
    },
  });
}
