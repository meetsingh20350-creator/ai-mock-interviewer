import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  Brain,
  Briefcase,
  Camera,
  CheckCircle,
  Code,
  Heart,
  Layout,
  Play,
  Shield,
  Star,
  TrendingUp,
  Users,
  Video,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const FEATURES = [
  {
    icon: Camera,
    title: "Live Camera Analysis",
    desc: "Real-time video capture analyzes your expressions, posture, and body language as you answer.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Brain,
    title: "AI Body Language Coach",
    desc: "Get instant feedback on eye contact, posture, confidence, and presentation style.",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    desc: "Track improvement over sessions with detailed charts and score breakdowns.",
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    icon: Layout,
    title: "Curated Question Bank",
    desc: "200+ questions across HR, Technical, Behavioral, and Domain categories.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
];

const TOPICS = [
  {
    icon: Code,
    label: "Technical",
    color: "text-primary",
    bg: "bg-primary/10",
    count: "85 questions",
  },
  {
    icon: Briefcase,
    label: "HR Round",
    color: "text-accent",
    bg: "bg-accent/10",
    count: "60 questions",
  },
  {
    icon: Heart,
    label: "Behavioral",
    color: "text-success",
    bg: "bg-success/10",
    count: "55 questions",
  },
  {
    icon: TrendingUp,
    label: "Domain",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    count: "45 questions",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Create Your Profile",
    desc: "Enter your academic background, target role, and experience level.",
  },
  {
    num: "02",
    title: "Choose Your Topics",
    desc: "Select interview topics: technical, HR, behavioral, or domain-specific.",
  },
  {
    num: "03",
    title: "Start Mock Interview",
    desc: "Answer questions live on camera while AI analyzes your body language.",
  },
  {
    num: "04",
    title: "Review & Improve",
    desc: "Get detailed feedback and track your progress on the dashboard.",
  },
];

const STATS = [
  { label: "Students Prepared", value: "12,400+" },
  { label: "Mock Interviews", value: "48,000+" },
  { label: "Success Rate", value: "94%" },
  { label: "Companies Covered", value: "500+" },
];

export default function Landing() {
  const { identity, login, loginStatus } = useInternetIdentity();
  const isLoggingIn = loginStatus === "logging-in";

  return (
    <div className="min-h-screen bg-navy-gradient geometric-bg">
      {/* Hero */}
      <section className="pt-28 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-6 bg-primary/15 text-primary border-primary/30 hover:bg-primary/20 px-3 py-1">
                <Zap className="w-3 h-3 mr-1" />
                AI-Powered Interview Training
              </Badge>
              <h1 className="font-display text-5xl sm:text-6xl font-extrabold leading-tight mb-6">
                Ace Every
                <span className="text-gradient-blue block">
                  Interview with AI
                </span>
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-lg">
                Practice with AI-powered mock interviews, get real-time body
                language feedback, and land your dream placement with
                confidence.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {identity ? (
                  <Link to="/interview">
                    <Button
                      size="lg"
                      className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8"
                      data-ocid="hero.primary_button"
                    >
                      Start Mock Interview{" "}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                ) : (
                  <Button
                    size="lg"
                    onClick={login}
                    disabled={isLoggingIn}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8"
                    data-ocid="hero.primary_button"
                  >
                    {isLoggingIn ? "Signing in..." : "Get Started Free"}{" "}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                )}
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border text-foreground hover:bg-muted"
                >
                  <Play className="w-4 h-4 mr-2" /> Watch Demo
                </Button>
              </div>
              <div className="flex flex-wrap gap-3">
                {[
                  "No credit card required",
                  "Free forever plan",
                  "5 min setup",
                ].map((t) => (
                  <span
                    key={t}
                    className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-full border border-border"
                  >
                    <CheckCircle className="w-3 h-3 text-success" />
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden border border-border card-glow-blue bg-card">
                <img
                  src="/assets/generated/hero-interview.dim_1200x600.jpg"
                  alt="AI Mock Interview Platform"
                  className="w-full h-72 object-cover opacity-70"
                />
                <div className="absolute top-4 left-4">
                  <span className="flex items-center gap-1.5 bg-destructive/90 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    LIVE
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="flex items-center gap-1.5 bg-card/90 border border-border text-xs font-semibold px-3 py-1.5 rounded-full">
                    <Brain className="w-3 h-3 text-accent" />
                    AI Analyzing...
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-card/95 to-transparent p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold">Priya Sharma</p>
                      <p className="text-xs text-muted-foreground">
                        SDE Intern Candidate &middot; IIT Bombay
                      </p>
                    </div>
                    <div className="flex gap-2">
                      {["Eye Contact: 92%", "Posture: Good"].map((t) => (
                        <span
                          key={t}
                          className="text-xs bg-success/20 text-success border border-success/30 px-2 py-1 rounded-full"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="font-display text-3xl font-extrabold text-gradient-blue">
                  {s.value}
                </p>
                <p className="text-muted-foreground text-sm mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-accent/10 text-accent border-accent/30">
              Features
            </Badge>
            <h2 className="font-display text-4xl font-bold mb-4">
              Everything You Need to
              <span className="text-gradient-blue"> Succeed</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive interview preparation platform designed for students
              and placement aspirants.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.2 }}
                className="card-glow rounded-xl p-6 bg-card hover:border-primary/30 transition-all duration-300"
              >
                <div
                  className={`w-10 h-10 rounded-lg ${f.bg} flex items-center justify-center mb-4`}
                >
                  <f.icon className={`w-5 h-5 ${f.color}`} />
                </div>
                <h3 className="font-display font-bold text-base mb-2">
                  {f.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold mb-3">
              Interview <span className="text-gradient-blue">Categories</span>
            </h2>
            <p className="text-muted-foreground">
              Choose from 4 question categories tailored to your needs
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {TOPICS.map((t, i) => (
              <motion.div
                key={t.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="card-glow rounded-xl p-6 bg-card text-center hover:card-glow-blue transition-all duration-300 cursor-pointer group"
                data-ocid={`topics.item.${i + 1}`}
              >
                <div
                  className={`w-12 h-12 rounded-xl ${t.bg} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}
                >
                  <t.icon className={`w-6 h-6 ${t.color}`} />
                </div>
                <h3 className="font-display font-bold text-base mb-1">
                  {t.label}
                </h3>
                <p className="text-muted-foreground text-xs">{t.count}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold mb-3">
              How It <span className="text-gradient-blue">Works</span>
            </h2>
            <p className="text-muted-foreground">
              Get interview-ready in 4 simple steps
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                className="relative"
              >
                <div className="card-glow rounded-xl p-6 bg-card h-full">
                  <span className="font-display text-4xl font-extrabold text-primary/20 block mb-3">
                    {s.num}
                  </span>
                  <h3 className="font-display font-bold text-base mb-2">
                    {s.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{s.desc}</p>
                </div>
                {i < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-5 h-5 text-primary/40" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card-glow-blue rounded-2xl p-12 bg-card text-center"
          >
            <div className="flex items-center justify-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  className="w-5 h-5 fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>
            <h2 className="font-display text-4xl font-extrabold mb-4">
              Ready to Land Your{" "}
              <span className="text-gradient-blue">Dream Job?</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              Join thousands of students who improved their interview skills
              with PrepMaster AI.
            </p>
            {identity ? (
              <Link to="/interview">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-10"
                  data-ocid="cta.primary_button"
                >
                  Start Free Mock Interview{" "}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            ) : (
              <Button
                size="lg"
                onClick={login}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-10"
                data-ocid="cta.primary_button"
              >
                Start Free Mock Interview{" "}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}
            <p className="text-muted-foreground text-sm mt-4">
              <Users className="w-4 h-4 inline mr-1" /> 12,400+ students already
              practicing
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
