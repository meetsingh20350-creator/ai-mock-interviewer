import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Brain,
  Clock,
  Eye,
  Smile,
  Star,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  useInterviewHistory,
  usePerformanceAnalytics,
} from "../hooks/useQueries";

const MOCK_HISTORY = [
  { date: "Jan 15", score: 62, role: "Software Engineer" },
  { date: "Jan 22", score: 68, role: "Full Stack Developer" },
  { date: "Feb 3", score: 71, role: "Software Engineer" },
  { date: "Feb 14", score: 75, role: "Backend Developer" },
  { date: "Mar 2", score: 79, role: "Software Engineer" },
  { date: "Mar 15", score: 83, role: "Full Stack Developer" },
];

function getScoreColor(score: number): string {
  if (score >= 75) return "text-success";
  if (score >= 55) return "text-yellow-400";
  return "text-destructive";
}

function getBadgeClass(score: number): string {
  if (score >= 75) return "bg-success/20 text-success border-success/30";
  if (score >= 55)
    return "bg-yellow-400/20 text-yellow-400 border-yellow-400/30";
  return "bg-destructive/20 text-destructive border-destructive/30";
}

export default function Dashboard() {
  const { data: analytics, isLoading: analyticsLoading } =
    usePerformanceAnalytics();
  const { data: history, isLoading: histLoading } = useInterviewHistory();

  const sessionCount = analytics
    ? Number(analytics.sessionCount)
    : MOCK_HISTORY.length;
  const avgEyeContact = analytics ? Number(analytics.avgEyeContact) : 74;
  const avgPosture = analytics ? Number(analytics.avgPosture) : 70;
  const avgConfidence = analytics ? Number(analytics.avgConfidence) : 76;
  const avgAnswerQuality = analytics ? Number(analytics.avgAnswerQuality) : 71;
  const avgOverall = Math.round(
    (avgEyeContact + avgPosture + avgConfidence + avgAnswerQuality) / 4,
  );

  const chartData = useMemo(() => {
    if (history && history.length > 0) {
      return history.map((s, i) => ({
        date: `Session ${i + 1}`,
        score: s.feedback
          ? Math.round(
              (Number(s.feedback.eyeContact) +
                Number(s.feedback.posture) +
                Number(s.feedback.confidence) +
                Number(s.feedback.answerQuality)) /
                4,
            )
          : 0,
        role: s.questions[0]?.role || "Interview",
      }));
    }
    return MOCK_HISTORY;
  }, [history]);

  const bestScore =
    chartData.length > 0 ? Math.max(...chartData.map((d) => d.score)) : 0;

  const metrics = [
    { label: "Eye Contact", score: avgEyeContact, icon: Eye },
    { label: "Posture", score: avgPosture, icon: Activity },
    { label: "Confidence", score: avgConfidence, icon: Brain },
    { label: "Answer Quality", score: avgAnswerQuality, icon: Smile },
  ];

  return (
    <div className="min-h-screen bg-navy-gradient geometric-bg pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl font-extrabold mb-1">
              Dashboard
            </h1>
            <p className="text-muted-foreground">
              Track your interview performance over time
            </p>
          </div>
          <Link to="/interview">
            <Button
              className="bg-primary hover:bg-primary/90 font-semibold"
              data-ocid="dashboard.primary_button"
            >
              New Interview <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: "Total Sessions",
              value: sessionCount.toString(),
              icon: BarChart3,
              color: "text-primary",
              bg: "bg-primary/10",
            },
            {
              label: "Average Score",
              value: `${avgOverall}%`,
              icon: TrendingUp,
              color: "text-accent",
              bg: "bg-accent/10",
            },
            {
              label: "Best Score",
              value: `${bestScore}%`,
              icon: Trophy,
              color: "text-yellow-400",
              bg: "bg-yellow-400/10",
            },
            {
              label: "Hours Practiced",
              value: `${sessionCount}h`,
              icon: Clock,
              color: "text-success",
              bg: "bg-success/10",
            },
          ].map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="card-glow rounded-xl p-5 bg-card"
              data-ocid={`dashboard.item.${i + 1}`}
            >
              <div
                className={`w-10 h-10 rounded-lg ${card.bg} flex items-center justify-center mb-3`}
              >
                <card.icon className={`w-5 h-5 ${card.color}`} />
              </div>
              <p className="text-2xl font-display font-extrabold">
                {analyticsLoading ? "—" : card.value}
              </p>
              <p className="text-muted-foreground text-xs mt-1">{card.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Line chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 card-glow rounded-xl p-6 bg-card"
          >
            <h2 className="font-display font-bold text-base mb-5 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              Score Trend
            </h2>
            {histLoading ? (
              <Skeleton className="h-52 w-full bg-muted" />
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={chartData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="oklch(0.28 0.05 240)"
                  />
                  <XAxis
                    dataKey="date"
                    tick={{ fill: "oklch(0.68 0.06 240)", fontSize: 11 }}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tick={{ fill: "oklch(0.68 0.06 240)", fontSize: 11 }}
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
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="oklch(0.58 0.19 260)"
                    strokeWidth={2.5}
                    dot={{ fill: "oklch(0.58 0.19 260)", r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </motion.div>

          {/* Score breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card-glow rounded-xl p-6 bg-card"
          >
            <h2 className="font-display font-bold text-base mb-5 flex items-center gap-2">
              <Activity className="w-4 h-4 text-accent" />
              Skill Breakdown
            </h2>
            <div className="space-y-4">
              {analyticsLoading
                ? [1, 2, 3, 4].map((n) => (
                    <Skeleton key={n} className="h-8 bg-muted" />
                  ))
                : metrics.map((m, i) => (
                    <div key={m.label}>
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-1.5">
                          <m.icon className="w-3.5 h-3.5 text-muted-foreground" />
                          <span className="text-xs font-medium">{m.label}</span>
                        </div>
                        <span
                          className={`text-xs font-bold ${getScoreColor(m.score)}`}
                        >
                          {m.score}%
                        </span>
                      </div>
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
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
                    </div>
                  ))}
            </div>
          </motion.div>
        </div>

        {/* Recent interviews */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card-glow rounded-xl p-6 bg-card"
        >
          <h2 className="font-display font-bold text-base mb-5 flex items-center gap-2">
            <Clock className="w-4 h-4 text-muted-foreground" />
            Recent Interviews
          </h2>
          {chartData.length === 0 ? (
            <div
              className="text-center py-10"
              data-ocid="dashboard.empty_state"
            >
              <Brain className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground">
                No interviews yet. Start your first mock interview!
              </p>
              <Link to="/interview">
                <Button
                  className="mt-4 bg-primary hover:bg-primary/90"
                  data-ocid="dashboard.primary_button"
                >
                  Start Interview
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {chartData.map((session, i) => (
                <div
                  key={session.date}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  data-ocid="dashboard.row"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <Star className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{session.role}</p>
                      <p className="text-muted-foreground text-xs">
                        {session.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      className={`text-xs ${getBadgeClass(session.score)}`}
                    >
                      {session.score}%
                    </Badge>
                    <Link
                      to="/results/$sessionId"
                      params={{ sessionId: String(i + 1) }}
                    >
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-xs text-muted-foreground hover:text-foreground"
                      >
                        View
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
