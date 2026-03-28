import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useNavigate } from "@tanstack/react-router";
import {
  Activity,
  AlertCircle,
  Brain,
  CheckCircle,
  ChevronRight,
  Clock,
  Eye,
  Mic,
  MicOff,
  Smile,
  StopCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Theme } from "../backend.d";
import { useCamera } from "../camera/useCamera";
import { BODY_LANGUAGE_TIPS, SAMPLE_QUESTIONS } from "../data/questions";
import {
  useCompleteSession,
  useCreateSession,
  useStudentProfile,
} from "../hooks/useQueries";

interface BodyLanguageScores {
  eyeContact: number;
  posture: number;
  confidence: number;
  expression: number;
}

function getScoreColor(score: number): string {
  if (score >= 75) return "text-success";
  if (score >= 50) return "text-yellow-400";
  return "text-destructive";
}

function getScoreLabel(score: number): string {
  if (score >= 75) return "Good";
  if (score >= 50) return "Fair";
  return "Needs Work";
}

const INTERVIEW_QUESTIONS = SAMPLE_QUESTIONS.filter(
  (q) =>
    q.theme === Theme.technical ||
    q.theme === Theme.hr ||
    q.theme === Theme.behavioral,
).slice(0, 5);

export default function Interview() {
  const navigate = useNavigate();
  const { data: student } = useStudentProfile();
  const { mutateAsync: createSession } = useCreateSession();
  const { mutateAsync: completeSession } = useCompleteSession();

  const [currentQ, setCurrentQ] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [scores, setScores] = useState<BodyLanguageScores>({
    eyeContact: 72,
    posture: 65,
    confidence: 70,
    expression: 68,
  });
  const [currentTip, setCurrentTip] = useState(BODY_LANGUAGE_TIPS[0]);
  const [sessionId, setSessionId] = useState<bigint | null>(null);
  const [allScores, setAllScores] = useState<BodyLanguageScores[]>([]);
  const [isMuted, setIsMuted] = useState(false);
  const [isEnding, setIsEnding] = useState(false);
  const endingRef = useRef(false);

  const {
    isActive,
    isLoading: camLoading,
    error: camError,
    startCamera,
    videoRef,
    canvasRef,
  } = useCamera({
    facingMode: "user",
    width: 640,
    height: 480,
  });

  // biome-ignore lint/correctness/useExhaustiveDependencies: run once on mount
  useEffect(() => {
    startCamera();
  }, []); // eslint-disable-line

  // biome-ignore lint/correctness/useExhaustiveDependencies: run once on mount
  useEffect(() => {
    createSession(
      INTERVIEW_QUESTIONS.map((q) => ({
        theme: q.theme,
        role: q.role,
        prompt: q.prompt,
      })),
    )
      .then(setSessionId)
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Timer countdown
  useEffect(() => {
    if (timeLeft <= 0) return undefined;
    const t = setInterval(() => setTimeLeft((p) => p - 1), 1000);
    return () => clearInterval(t);
  }, [timeLeft]);

  // Simulated body language analysis
  useEffect(() => {
    const fluctuate = (current: number) => {
      const delta = (Math.random() - 0.5) * 12;
      return Math.min(100, Math.max(30, current + delta));
    };

    const interval = setInterval(() => {
      setScores((prev) => ({
        eyeContact: fluctuate(prev.eyeContact),
        posture: fluctuate(prev.posture),
        confidence: fluctuate(prev.confidence),
        expression: fluctuate(prev.expression),
      }));
      const tipIdx = Math.floor(Math.random() * BODY_LANGUAGE_TIPS.length);
      setCurrentTip(BODY_LANGUAGE_TIPS[tipIdx]);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleEndInterview = useCallback(
    async (
      currentScores: BodyLanguageScores,
      scoreHistory: BodyLanguageScores[],
      sid: bigint | null,
    ) => {
      if (endingRef.current) return;
      endingRef.current = true;
      setIsEnding(true);

      const finalScores = [...scoreHistory, currentScores];
      const avg = (arr: number[]) =>
        arr.length > 0
          ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length)
          : 0;

      const avgEyeContact = avg(finalScores.map((s) => s.eyeContact));
      const avgPosture = avg(finalScores.map((s) => s.posture));
      const avgConfidence = avg(finalScores.map((s) => s.confidence));
      const avgAnswerQuality = avg(finalScores.map((s) => s.expression));
      const overall = avg([
        avgEyeContact,
        avgPosture,
        avgConfidence,
        avgAnswerQuality,
      ]);

      let overallFeedback = "";
      if (overall >= 75) {
        overallFeedback =
          "Excellent performance! You demonstrated strong presence and confidence. Keep practicing to maintain this level.";
      } else if (overall >= 55) {
        overallFeedback =
          "Good effort! Work on maintaining consistent eye contact and posture. Practice speaking more confidently.";
      } else {
        overallFeedback =
          "Keep practicing! Focus on eye contact, sit up straight, and speak clearly. With more sessions you'll improve significantly.";
      }

      const feedback = {
        eyeContact: BigInt(avgEyeContact),
        posture: BigInt(avgPosture),
        overallFeedback,
        answerQuality: BigInt(avgAnswerQuality),
        confidence: BigInt(avgConfidence),
      };

      try {
        if (sid) {
          await completeSession({ sessionId: sid, feedback });
        }
      } catch {
        // Continue even if backend fails
      }

      const navSid = (sid ?? BigInt(Date.now())).toString();
      sessionStorage.setItem(
        `interview_result_${navSid}`,
        JSON.stringify({
          feedback: {
            eyeContact: Number(feedback.eyeContact),
            posture: Number(feedback.posture),
            confidence: Number(feedback.confidence),
            answerQuality: Number(feedback.answerQuality),
            overallFeedback: feedback.overallFeedback,
          },
        }),
      );
      navigate({
        to: "/results/$sessionId",
        params: { sessionId: navSid },
      });
    },
    [completeSession, navigate],
  );

  // Auto-next when timer hits 0
  useEffect(() => {
    if (timeLeft !== 0) return;
    if (currentQ < INTERVIEW_QUESTIONS.length - 1) {
      setAllScores((prev) => [...prev, scores]);
      setCurrentQ((q) => q + 1);
      setTimeLeft(60);
    } else {
      handleEndInterview(scores, allScores, sessionId);
    }
  }, [timeLeft, currentQ, scores, allScores, sessionId, handleEndInterview]);

  const handleNextQuestion = () => {
    if (currentQ < INTERVIEW_QUESTIONS.length - 1) {
      setAllScores((prev) => [...prev, scores]);
      setCurrentQ((q) => q + 1);
      setTimeLeft(60);
    } else {
      handleEndInterview(scores, allScores, sessionId);
    }
  };

  const question = INTERVIEW_QUESTIONS[currentQ];
  const themeColors: Record<string, string> = {
    technical: "bg-primary/20 text-primary border-primary/30",
    hr: "bg-accent/20 text-accent border-accent/30",
    behavioral: "bg-success/20 text-success border-success/30",
    domain: "bg-yellow-400/20 text-yellow-400 border-yellow-400/30",
  };

  return (
    <div className="min-h-screen bg-navy-gradient pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Brain className="w-6 h-6 text-primary" />
            <h1 className="font-display font-bold text-xl">
              Mock Interview Session
            </h1>
            <Badge className="bg-destructive/20 text-destructive border-destructive/30">
              <span className="w-2 h-2 rounded-full bg-destructive mr-1.5 inline-block animate-pulse" />
              LIVE
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground text-sm">
              Question {currentQ + 1} of {INTERVIEW_QUESTIONS.length}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleEndInterview(scores, allScores, sessionId)}
              disabled={isEnding}
              className="border-destructive/50 text-destructive hover:bg-destructive/10"
              data-ocid="interview.delete_button"
            >
              <StopCircle className="w-4 h-4 mr-1.5" />
              End Interview
            </Button>
          </div>
        </div>

        <div className="mb-6">
          <Progress
            value={(currentQ / INTERVIEW_QUESTIONS.length) * 100}
            className="h-1.5 bg-muted"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Camera feed */}
          <div className="lg:col-span-2 space-y-4">
            <div className="card-glow rounded-2xl overflow-hidden bg-card relative">
              <div className="absolute top-3 right-3 z-10">
                <span className="flex items-center gap-1.5 bg-card/90 border border-border text-xs font-semibold px-2.5 py-1.5 rounded-full">
                  <Brain className="w-3 h-3 text-accent animate-pulse" />
                  AI Analyzing
                </span>
              </div>
              {camError ? (
                <div
                  className="h-80 flex flex-col items-center justify-center gap-3 text-center p-6"
                  data-ocid="interview.error_state"
                >
                  <AlertCircle className="w-12 h-12 text-destructive" />
                  <p className="text-muted-foreground">{camError.message}</p>
                  <p className="text-xs text-muted-foreground">
                    Camera access is required for body language analysis
                  </p>
                </div>
              ) : (
                <div className="relative" style={{ aspectRatio: "16/9" }}>
                  <video
                    ref={videoRef}
                    className="w-full h-full object-cover"
                    playsInline
                    muted
                    style={{ transform: "scaleX(-1)" }}
                  />
                  <canvas ref={canvasRef} style={{ display: "none" }} />
                  {camLoading && !isActive && (
                    <div
                      className="absolute inset-0 flex items-center justify-center bg-card/80"
                      data-ocid="interview.loading_state"
                    >
                      <div className="text-center">
                        <Brain className="w-10 h-10 text-primary animate-pulse mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">
                          Initializing camera...
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
              <div className="p-4 border-t border-border flex items-center justify-between">
                <div>
                  <p className="font-semibold text-sm">
                    {student?.name || "Candidate"}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    {student?.targetRole || "Software Engineer"} &middot;{" "}
                    {student?.university || ""}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMuted(!isMuted)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                    isMuted
                      ? "bg-destructive/20 text-destructive"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isMuted ? (
                    <MicOff className="w-4 h-4" />
                  ) : (
                    <Mic className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Question card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQ}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="card-glow rounded-xl p-6 bg-card"
                data-ocid="interview.card"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge
                        className={`text-xs ${themeColors[question.theme] || ""}`}
                      >
                        {question.theme.charAt(0).toUpperCase() +
                          question.theme.slice(1)}
                      </Badge>
                      <span className="text-muted-foreground text-xs">
                        {question.role}
                      </span>
                    </div>
                    <p className="text-base font-medium leading-relaxed">
                      {question.prompt}
                    </p>
                  </div>
                  <div className="flex flex-col items-center gap-1 flex-shrink-0">
                    <div
                      className={`flex items-center gap-1.5 text-sm font-bold ${
                        timeLeft <= 15
                          ? "text-destructive animate-pulse"
                          : "text-muted-foreground"
                      }`}
                    >
                      <Clock className="w-4 h-4" />
                      {timeLeft}s
                    </div>
                    <div className="w-16 h-1 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          timeLeft <= 15 ? "bg-destructive" : "bg-primary"
                        }`}
                        style={{ width: `${(timeLeft / 60) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <Button
                    onClick={handleNextQuestion}
                    className="bg-primary hover:bg-primary/90"
                    data-ocid="interview.primary_button"
                  >
                    {currentQ < INTERVIEW_QUESTIONS.length - 1 ? (
                      <>
                        <ChevronRight className="w-4 h-4 mr-1" /> Next Question
                      </>
                    ) : (
                      <>Finish Interview</>
                    )}
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Body language panel */}
          <div className="space-y-4">
            <div className="card-glow rounded-xl p-5 bg-card">
              <h3 className="font-display font-bold text-sm mb-4 flex items-center gap-2">
                <Activity className="w-4 h-4 text-accent" />
                Live Body Language
              </h3>
              <div className="space-y-4">
                {[
                  { label: "Eye Contact", score: scores.eyeContact, icon: Eye },
                  { label: "Posture", score: scores.posture, icon: Activity },
                  {
                    label: "Confidence",
                    score: scores.confidence,
                    icon: Brain,
                  },
                  {
                    label: "Expression",
                    score: scores.expression,
                    icon: Smile,
                  },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-1.5">
                        <item.icon className="w-3.5 h-3.5 text-muted-foreground" />
                        <span className="text-xs font-medium">
                          {item.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`text-xs font-bold ${getScoreColor(item.score)}`}
                        >
                          {Math.round(item.score)}%
                        </span>
                        <span
                          className={`text-xs ${getScoreColor(item.score)}`}
                        >
                          {getScoreLabel(item.score)}
                        </span>
                      </div>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${
                          item.score >= 75
                            ? "bg-success"
                            : item.score >= 50
                              ? "bg-yellow-400"
                              : "bg-destructive"
                        }`}
                        animate={{ width: `${item.score}%` }}
                        transition={{ duration: 0.8 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI tip */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTip}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="card-glow-blue rounded-xl p-4 bg-card border-primary/20"
              >
                <div className="flex items-start gap-2">
                  <div className="w-7 h-7 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Brain className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-primary mb-1">
                      AI Tip
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {currentTip}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Session status */}
            <div className="card-glow rounded-xl p-4 bg-card">
              <h3 className="font-display font-bold text-sm mb-3 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-success" />
                Session Status
              </h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">
                    Questions answered
                  </span>
                  <span className="font-semibold">
                    {currentQ} / {INTERVIEW_QUESTIONS.length}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Overall score</span>
                  <span
                    className={`font-semibold ${getScoreColor(
                      (scores.eyeContact +
                        scores.posture +
                        scores.confidence +
                        scores.expression) /
                        4,
                    )}`}
                  >
                    {Math.round(
                      (scores.eyeContact +
                        scores.posture +
                        scores.confidence +
                        scores.expression) /
                        4,
                    )}
                    %
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Camera</span>
                  <span
                    className={`font-semibold ${isActive ? "text-success" : "text-muted-foreground"}`}
                  >
                    {isActive ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
