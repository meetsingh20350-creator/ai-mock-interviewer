# AI Mock Interviewer

## Current State
New project. Empty backend and frontend scaffolding.

## Requested Changes (Diff)

### Add
- Student profile setup: name, university, major/field of study, target role/company type
- Interview session page with live camera feed and microphone
- AI body language analysis: posture detection, eye contact, facial expression feedback (using browser-based ML via TensorFlow.js / face-api.js)
- AI-generated interview questions based on student profile (domain-relevant)
- Real-time body language feedback overlay during interview
- Post-interview performance dashboard: scores for confidence, eye contact, posture, answer quality
- Interview history stored in backend
- Topics/categories selector (Tech, HR, Domain-specific, Behavioral)

### Modify
- N/A (new project)

### Remove
- N/A

## Implementation Plan
1. Backend: store student profiles, interview sessions, session results (scores, feedback)
2. Backend: provide interview questions by topic/role
3. Frontend: multi-step onboarding form (profile setup)
4. Frontend: live interview room with webcam, question display, body language overlay
5. Frontend: body language analysis using TensorFlow.js face-landmarks-detection or face-api.js for eye contact, head pose, and expression detection
6. Frontend: real-time feedback panel beside camera (posture tips, eye contact score)
7. Frontend: post-interview results page with score breakdown and improvement tips
8. Frontend: dashboard with interview history and progress charts
