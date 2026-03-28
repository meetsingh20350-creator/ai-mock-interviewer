import { Theme } from "../backend.d";

export interface LocalQuestion {
  theme: Theme;
  role: string;
  prompt: string;
}

export const SAMPLE_QUESTIONS: LocalQuestion[] = [
  // Technical
  {
    theme: Theme.technical,
    role: "Software Engineer",
    prompt:
      "Explain the difference between synchronous and asynchronous programming. Can you give examples?",
  },
  {
    theme: Theme.technical,
    role: "Software Engineer",
    prompt:
      "What is the time complexity of binary search and how does it work?",
  },
  {
    theme: Theme.technical,
    role: "Software Engineer",
    prompt: "Describe the concept of RESTful APIs. What makes an API RESTful?",
  },
  {
    theme: Theme.technical,
    role: "Software Engineer",
    prompt:
      "What is the difference between SQL and NoSQL databases? When would you use each?",
  },
  {
    theme: Theme.technical,
    role: "Software Engineer",
    prompt:
      "Explain how React hooks like useState and useEffect work under the hood.",
  },
  // HR
  {
    theme: Theme.hr,
    role: "Software Engineer",
    prompt:
      "Tell me about yourself and your journey into software engineering.",
  },
  {
    theme: Theme.hr,
    role: "Software Engineer",
    prompt:
      "What are your greatest strengths and how have they helped you in your work?",
  },
  {
    theme: Theme.hr,
    role: "Software Engineer",
    prompt: "Where do you see yourself professionally in the next 5 years?",
  },
  {
    theme: Theme.hr,
    role: "Software Engineer",
    prompt: "Why are you interested in this role and our company specifically?",
  },
  {
    theme: Theme.hr,
    role: "Software Engineer",
    prompt:
      "Describe a situation where you had a conflict with a team member and how you resolved it.",
  },
  // Behavioral
  {
    theme: Theme.behavioral,
    role: "Software Engineer",
    prompt:
      "Tell me about a time you faced a significant technical challenge. How did you approach and solve it?",
  },
  {
    theme: Theme.behavioral,
    role: "Software Engineer",
    prompt:
      "Describe a project where you had to learn a new technology quickly. What was your approach?",
  },
  {
    theme: Theme.behavioral,
    role: "Software Engineer",
    prompt:
      "Give an example of when you had to make a difficult decision under pressure.",
  },
  {
    theme: Theme.behavioral,
    role: "Software Engineer",
    prompt:
      "Tell me about a time you received critical feedback. How did you handle it?",
  },
  {
    theme: Theme.behavioral,
    role: "Software Engineer",
    prompt:
      "Describe a situation where you went above and beyond what was expected of you.",
  },
  // Domain
  {
    theme: Theme.domain,
    role: "Software Engineer",
    prompt:
      "What are the key principles of agile software development methodology?",
  },
  {
    theme: Theme.domain,
    role: "Software Engineer",
    prompt:
      "How do you ensure code quality in your projects? What tools and practices do you use?",
  },
  {
    theme: Theme.domain,
    role: "Software Engineer",
    prompt:
      "Explain the concept of microservices architecture and its advantages over monolithic systems.",
  },
  {
    theme: Theme.domain,
    role: "Data Scientist",
    prompt: "Explain the bias-variance tradeoff in machine learning models.",
  },
  {
    theme: Theme.domain,
    role: "Data Scientist",
    prompt: "How would you handle missing data in a large dataset?",
  },
  {
    theme: Theme.domain,
    role: "Software Engineer",
    prompt:
      "What is CI/CD and why is it important in modern software development?",
  },
  {
    theme: Theme.domain,
    role: "Software Engineer",
    prompt: "Describe the SOLID principles of object-oriented design.",
  },
];

export const BODY_LANGUAGE_TIPS = [
  "Maintain steady eye contact with the camera lens",
  "Sit up straight and keep your shoulders back",
  "Speak at a measured, confident pace",
  "Avoid fidgeting or excessive hand movements",
  "Keep your facial expression engaged and attentive",
  "Nod occasionally to show you're engaged",
  "Breathe deeply to project confidence",
  "Keep your head level — avoid looking down or up excessively",
];
