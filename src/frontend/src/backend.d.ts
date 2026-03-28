import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface InterviewSession {
    startTime: Time;
    studentId: Principal;
    endTime?: Time;
    feedback?: {
        eyeContact: bigint;
        posture: bigint;
        overallFeedback: string;
        answerQuality: bigint;
        confidence: bigint;
    };
    questions: Array<Question>;
}
export interface Question {
    theme: Theme;
    role: string;
    prompt: string;
}
export interface UserProfile {
    major: string;
    experienceLevel: string;
    name: string;
    university: string;
    targetRole: string;
}
export interface Student {
    major: string;
    experienceLevel: string;
    name: string;
    university: string;
    targetRole: string;
}
export enum Theme {
    hr = "hr",
    domain = "domain",
    technical = "technical",
    behavioral = "behavioral"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addQuestion(prompt: string, theme: Theme, role: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    completeSession(sessionId: bigint, feedback: {
        eyeContact: bigint;
        posture: bigint;
        overallFeedback: string;
        answerQuality: bigint;
        confidence: bigint;
    }): Promise<void>;
    createInterviewSession(studentId: Principal, questionList: Array<Question>): Promise<bigint>;
    getAllStudents(): Promise<Array<Student>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getInterviewHistory(studentId: Principal): Promise<Array<InterviewSession>>;
    getPerformanceAnalytics(studentId: Principal): Promise<{
        avgConfidence: bigint;
        avgAnswerQuality: bigint;
        avgEyeContact: bigint;
        sessionCount: bigint;
        avgPosture: bigint;
    }>;
    getQuestionsByTopicAndRole(theme: Theme, role: string): Promise<Array<Question>>;
    getStudent(): Promise<Student>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveStudent(student: Student): Promise<void>;
}
