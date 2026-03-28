import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, CheckCircle, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function LoginPage() {
  const { login, loginStatus } = useInternetIdentity();
  const isLoggingIn = loginStatus === "logging-in";

  return (
    <div className="min-h-screen bg-navy-gradient geometric-bg flex flex-col items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card-glow-blue rounded-2xl p-10 bg-card max-w-md w-full text-center"
        data-ocid="login.modal"
      >
        <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-6">
          <Brain className="w-9 h-9 text-primary" />
        </div>
        <h1 className="font-display text-3xl font-extrabold mb-2">
          Prep<span className="text-gradient-blue">Master AI</span>
        </h1>
        <p className="text-muted-foreground mb-8">
          AI-powered mock interview platform for placement success
        </p>

        <div className="space-y-3 mb-8">
          {[
            "Real-time body language analysis",
            "200+ curated interview questions",
            "Performance analytics & tracking",
          ].map((f) => (
            <div
              key={f}
              className="flex items-center gap-2.5 text-sm text-muted-foreground"
            >
              <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
              {f}
            </div>
          ))}
        </div>

        <Button
          onClick={login}
          disabled={isLoggingIn}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-5 text-base"
          data-ocid="login.primary_button"
        >
          {isLoggingIn ? (
            <>
              <Zap className="w-4 h-4 mr-2 animate-spin" /> Signing In...
            </>
          ) : (
            <>
              Sign In to Get Started <ArrowRight className="w-4 h-4 ml-2" />
            </>
          )}
        </Button>

        <p className="text-muted-foreground text-xs mt-4">
          Secure sign-in · No passwords required
        </p>
      </motion.div>
    </div>
  );
}
