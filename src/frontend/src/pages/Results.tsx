import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link, useLocation, useParams } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Brain,
  CheckCircle,
  Eye,
  RotateCcw,
  Smile,
  Trophy,
} from "lucide-react";
import { motion } from "motion/react";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

function getScoreColor(score: number): string {
  if (score >= 75) return "text-success";
  if (score >= 55) return "text-yellow-400";
  return "text-destructive";
}

function getGrade(score: number): string {
  if (score >= 85) return "A";
  if (score >= 75) return "B";
  if (score >= 60) return "C";
  if (score >= 50) return "D";
  return "F";
}

export default function Results() {
  const { sessionId } = useParams({ from: "/protected/results/$sessionId" });
  const location = useLocation();
  // @ts-ignore
  const state = location.state as { feedback?: ScoreState } | null;

  const feedback = state?.feedback;
  const eyeContact = feedback ? Number(feedback.eyeContact) : 72;
  const posture = feedback ? Number(feedback.posture) : 68;
  const confidence = feedback ? Number(feedback.confidence) : 74;
  const answerQuality = feedback ? Number(feedback.answerQuality) : 70;
  const overallFeedback =
    feedback?.overallFeedback ||
    "Good performance overall! Focus on maintaining consistent eye contact and confident posture throughout your interviews.";

  const overall = Math.round(
    (eyeContact + posture + confidence + answerQuality) / 4,
  );
  const grade = getGrade(overall);

  const radarData = [
    { subject: "Eye Contact", score: eyeContact, fullMark: 100 },
    { subject: "Posture", score: posture, fullMark: 100 },
    { subject: "Confidence", score: confidence, fullMark: 100 },
    { subject: "Answer Quality", score: answerQuality, fullMark: 100 },
  ];

  const metrics = [
    {
      label: "Eye Contact",
      score: eyeContact,
      icon: Eye,
      tip: "Maintain steady gaze at the camera",
    },
    {
      label: "Posture",
      score: posture,
      icon: Activity,
      tip: "Keep your back straight and shoulders back",
    },
    {
      label: "Confidence",
      score: confidence,
      icon: Brain,
      tip: "Speak clearly and project your voice",
    },
    {
      label: "Answer Quality",
      score: answerQuality,
      icon: Smile,
      tip: "Use the STAR method for structured answers",
    },
  ];

  return (
    <div className="min-h-screen bg-navy-gradient geometric-bg pt-20 pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Trophy className="w-8 h-8 text-yellow-400" />
            <h1 className="font-display text-3xl font-extrabold">
              Interview Complete!
            </h1>
          </div>
          <p className="text-muted-foreground">
            Session #{String(sessionId).slice(-6) || "000001"} · Here's your
            performance breakdown
          </p>
        </motion.div>

        {/* Overall score */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="card-glow-blue rounded-2xl p-8 bg-card mb-8 text-center"
          data-ocid="results.card"
        >
          <div className="flex items-center justify-center gap-8">
            <div>
              <div className="text-6xl font-display font-extrabold text-gradient-blue">
                {overall}
              </div>
              <div className="text-muted-foreground text-sm mt-1">
                Overall Score
              </div>
            </div>
            <div className="w-px h-16 bg-border" />
            <div>
              <div className="text-5xl font-display font-extrabold text-primary">
                {grade}
              </div>
              <div className="text-muted-foreground text-sm mt-1">Grade</div>
            </div>
            <div className="w-px h-16 bg-border" />
            <div className="text-left">
              <Badge
                className={`mb-2 ${
                  overall >= 75
                    ? "bg-success/20 text-success border-success/30"
                    : overall >= 55
                      ? "bg-yellow-400/20 text-yellow-400 border-yellow-400/30"
                      : "bg-destructive/20 text-destructive border-destructive/30"
                }`}
              >
                {overall >= 75
                  ? "Excellent"
                  : overall >= 55
                    ? "Good"
                    : "Needs Practice"}
              </Badge>
              <p className="text-muted-foreground text-xs max-w-xs">
                {overallFeedback}
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Radar chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="card-glow rounded-xl p-6 bg-card"
          >
            <h2 className="font-display font-bold text-base mb-4 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-primary" />
              Performance Radar
            </h2>
            <ResponsiveContainer width="100%" height={240}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="oklch(0.28 0.05 240)" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: "oklch(0.68 0.06 240)", fontSize: 11 }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={{ fill: "oklch(0.68 0.06 240)", fontSize: 10 }}
                />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="oklch(0.58 0.19 260)"
                  fill="oklch(0.58 0.19 260)"
                  fillOpacity={0.25}
                />
                <Tooltip
                  contentStyle={{
                    background: "oklch(0.21 0.05 240)",
                    border: "1px solid oklch(0.28 0.05 240)",
                    borderRadius: 8,
                  }}
                  labelStyle={{ color: "oklch(0.97 0.01 240)" }}
                  itemStyle={{ color: "oklch(0.58 0.19 260)" }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Score breakdown */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="card-glow rounded-xl p-6 bg-card"
          >
            <h2 className="font-display font-bold text-base mb-4 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-success" />
              Score Breakdown
            </h2>
            <div className="space-y-5">
              {metrics.map((m, i) => (
                <div key={m.label} data-ocid={`results.item.${i + 1}`}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <m.icon className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-medium">{m.label}</span>
                    </div>
                    <span
                      className={`text-sm font-bold ${getScoreColor(m.score)}`}
                    >
                      {m.score}%
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${
                        m.score >= 75
                          ? "bg-success"
                          : m.score >= 55
                            ? "bg-yellow-400"
                            : "bg-destructive"
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${m.score}%` }}
                      transition={{ duration: 1, delay: i * 0.1 + 0.4 }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{m.tip}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap gap-3 justify-center"
        >
          <Link to="/interview">
            <Button
              className="bg-primary hover:bg-primary/90 font-semibold px-6"
              data-ocid="results.primary_button"
            >
              <RotateCcw className="w-4 h-4 mr-2" /> Start Another Interview
            </Button>
          </Link>
          <Link to="/dashboard">
            <Button
              variant="outline"
              className="border-border"
              data-ocid="results.secondary_button"
            >
              <BarChart3 className="w-4 h-4 mr-2" /> View Dashboard
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
