import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useNavigate } from "@tanstack/react-router";
import {
  Brain,
  CheckCircle,
  GraduationCap,
  Loader2,
  Target,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useSaveProfile } from "../hooks/useQueries";

const STEPS = [
  { id: 1, label: "Personal Info", icon: User },
  { id: 2, label: "Academic Background", icon: GraduationCap },
  { id: 3, label: "Career Goals", icon: Target },
];

const EXP_LEVELS = [
  "Fresher",
  "0-1 years",
  "1-2 years",
  "2-4 years",
  "4+ years",
];
const TARGET_ROLES = [
  "Software Engineer",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Data Scientist",
  "Data Analyst",
  "Product Manager",
  "DevOps Engineer",
  "Machine Learning Engineer",
  "Business Analyst",
  "Other",
];

export default function Profile() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const { mutateAsync, isPending } = useSaveProfile();
  const [form, setForm] = useState({
    name: "",
    university: "",
    major: "",
    experienceLevel: "",
    targetRole: "",
  });

  const update = (key: string, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleNext = () => {
    if (step === 1 && !form.name.trim()) {
      toast.error("Please enter your name");
      return;
    }
    if (step === 2 && (!form.university.trim() || !form.major.trim())) {
      toast.error("Please fill in your academic details");
      return;
    }
    if (step < 3) setStep((s) => s + 1);
  };

  const handleSubmit = async () => {
    if (!form.experienceLevel || !form.targetRole) {
      toast.error("Please complete all fields");
      return;
    }
    try {
      await mutateAsync(form);
      toast.success("Profile saved successfully!");
      navigate({ to: "/interview" });
    } catch {
      toast.error("Failed to save profile. Please try again.");
    }
  };

  const progress = Math.round(((step - 1) / (STEPS.length - 1)) * 100) + 33;

  return (
    <div className="min-h-screen bg-navy-gradient geometric-bg pt-20 pb-12 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-4">
            <Brain className="w-8 h-8 text-primary" />
          </div>
          <h1 className="font-display text-3xl font-extrabold mb-2">
            Set Up Your Profile
          </h1>
          <p className="text-muted-foreground">
            Help us personalize your interview experience
          </p>
        </motion.div>

        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center flex-1">
              <button
                type="button"
                onClick={() => step > s.id && setStep(s.id)}
                className={`flex items-center gap-2 ${step > s.id ? "cursor-pointer" : "cursor-default"}`}
                data-ocid="profile.tab"
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    step > s.id
                      ? "bg-success text-white"
                      : step === s.id
                        ? "bg-primary text-white"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step > s.id ? <CheckCircle className="w-4 h-4" /> : s.id}
                </div>
                <span
                  className={`text-xs hidden sm:block ${
                    step === s.id
                      ? "text-foreground font-medium"
                      : "text-muted-foreground"
                  }`}
                >
                  {s.label}
                </span>
              </button>
              {i < STEPS.length - 1 && (
                <div className="flex-1 mx-2 h-0.5 bg-border">
                  <div
                    className="h-full bg-primary transition-all duration-500"
                    style={{ width: step > s.id ? "100%" : "0%" }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Form card */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="card-glow rounded-2xl p-8 bg-card"
        >
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold mb-1">
                  Personal Information
                </h2>
                <p className="text-muted-foreground text-sm">
                  Tell us about yourself
                </p>
              </div>
              <div>
                <Label
                  htmlFor="name"
                  className="text-sm font-medium mb-2 block"
                >
                  Full Name
                </Label>
                <Input
                  id="name"
                  placeholder="e.g. Arjun Sharma"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  className="bg-muted border-border"
                  data-ocid="profile.input"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold mb-1">
                  Academic Background
                </h2>
                <p className="text-muted-foreground text-sm">
                  Your educational details help us tailor questions
                </p>
              </div>
              <div className="space-y-4">
                <div>
                  <Label
                    htmlFor="university"
                    className="text-sm font-medium mb-2 block"
                  >
                    University / College
                  </Label>
                  <Input
                    id="university"
                    placeholder="e.g. IIT Delhi, NIT Trichy"
                    value={form.university}
                    onChange={(e) => update("university", e.target.value)}
                    className="bg-muted border-border"
                    data-ocid="profile.input"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="major"
                    className="text-sm font-medium mb-2 block"
                  >
                    Major / Field of Study
                  </Label>
                  <Input
                    id="major"
                    placeholder="e.g. Computer Science, Electronics"
                    value={form.major}
                    onChange={(e) => update("major", e.target.value)}
                    className="bg-muted border-border"
                    data-ocid="profile.input"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold mb-1">
                  Career Goals
                </h2>
                <p className="text-muted-foreground text-sm">
                  Help us match the right questions for your target role
                </p>
              </div>
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium mb-2 block">
                    Experience Level
                  </Label>
                  <Select
                    value={form.experienceLevel}
                    onValueChange={(v) => update("experienceLevel", v)}
                  >
                    <SelectTrigger
                      className="bg-muted border-border"
                      data-ocid="profile.select"
                    >
                      <SelectValue placeholder="Select experience level" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border">
                      {EXP_LEVELS.map((l) => (
                        <SelectItem key={l} value={l}>
                          {l}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium mb-2 block">
                    Target Role
                  </Label>
                  <Select
                    value={form.targetRole}
                    onValueChange={(v) => update("targetRole", v)}
                  >
                    <SelectTrigger
                      className="bg-muted border-border"
                      data-ocid="profile.select"
                    >
                      <SelectValue placeholder="Select target role" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border">
                      {TARGET_ROLES.map((r) => (
                        <SelectItem key={r} value={r}>
                          {r}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1}
              className="border-border"
              data-ocid="profile.secondary_button"
            >
              Back
            </Button>
            {step < 3 ? (
              <Button
                onClick={handleNext}
                className="bg-primary hover:bg-primary/90"
                data-ocid="profile.primary_button"
              >
                Continue
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={isPending}
                className="bg-primary hover:bg-primary/90"
                data-ocid="profile.submit_button"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving...
                  </>
                ) : (
                  "Complete Setup"
                )}
              </Button>
            )}
          </div>
        </motion.div>

        <div className="mt-6 card-glow rounded-xl p-4 bg-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">
              Profile completion
            </span>
            <span className="text-sm font-semibold text-primary">
              {progress}%
            </span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary rounded-full"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
