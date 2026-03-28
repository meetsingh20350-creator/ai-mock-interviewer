import Int "mo:core/Int";
import Time "mo:core/Time";
import Map "mo:core/Map";
import List "mo:core/List";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  type Theme = {
    #technical;
    #hr;
    #behavioral;
    #domain;
  };

  type Student = {
    name : Text;
    university : Text;
    major : Text;
    targetRole : Text;
    experienceLevel : Text;
  };

  type Question = {
    prompt : Text;
    theme : Theme;
    role : Text;
  };

  type InterviewSession = {
    studentId : Principal;
    questions : [Question];
    startTime : Time.Time;
    endTime : ?Time.Time;
    feedback : ?{
      eyeContact : Nat;
      posture : Nat;
      confidence : Nat;
      answerQuality : Nat;
      overallFeedback : Text;
    };
  };

  // Students
  module Student {
    public func compareByName(s1 : Student, s2 : Student) : Order.Order {
      Text.compare(s1.name, s2.name);
    };
  };

  let students = Map.empty<Principal, Student>();

  // Questions
  module Question {
    public func compareByRole(q1 : Question, q2 : Question) : Order.Order {
      Text.compare(q1.role, q2.role);
    };
  };

  let questions = List.empty<Question>();

  // Interview Sessions
  module InterviewSession {
    public func compareByStartTime(s1 : InterviewSession, s2 : InterviewSession) : Order.Order {
      Int.compare(s1.startTime, s2.startTime);
    };
  };

  let sessions = Map.empty<Nat, InterviewSession>();
  var nextSessionId = 0;

  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Management (required by frontend)
  public type UserProfile = {
    name : Text;
    university : Text;
    major : Text;
    targetRole : Text;
    experienceLevel : Text;
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    students.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    students.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    students.add(caller, profile);
  };

  // Student Management
  public shared ({ caller }) func saveStudent(student : Student) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    students.add(
      caller,
      {
        name = student.name;
        university = student.university;
        major = student.major;
        targetRole = student.targetRole;
        experienceLevel = student.experienceLevel;
      },
    );
  };

  public query ({ caller }) func getStudent() : async Student {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view their profile");
    };
    switch (students.get(caller)) {
      case (null) { Runtime.trap("Student not found") };
      case (?student) { student };
    };
  };

  public query ({ caller }) func getAllStudents() : async [Student] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all students");
    };
    students.values().toArray().sort(Student.compareByName);
  };

  // Question Management
  public shared ({ caller }) func addQuestion(prompt : Text, theme : Theme, role : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add questions");
    };
    let question : Question = {
      prompt;
      theme;
      role;
    };
    questions.add(question);
  };

  public query ({ caller }) func getQuestionsByTopicAndRole(theme : Theme, role : Text) : async [Question] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view questions");
    };
    questions.toArray().filter(
      func(q) {
        q.theme == theme and q.role == role
      }
    ).sort(Question.compareByRole);
  };

  // Interview Session Management
  public shared ({ caller }) func createInterviewSession(studentId : Principal, questionList : [Question]) : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can start an interview session");
    };
    // Users can only create sessions for themselves, admins can create for anyone
    if (caller != studentId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only create sessions for yourself");
    };
    let ?student = students.get(studentId) else {
      Runtime.trap("Student does not exist");
    };
    let sessionId = nextSessionId;
    let session : InterviewSession = {
      studentId;
      questions = questionList;
      startTime = Time.now();
      endTime = null;
      feedback = null;
    };
    sessions.add(sessionId, session);
    nextSessionId += 1;
    sessionId;
  };

  public shared ({ caller }) func completeSession(sessionId : Nat, feedback : {
    eyeContact : Nat;
    posture : Nat;
    confidence : Nat;
    answerQuality : Nat;
    overallFeedback : Text;
  }) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can complete sessions");
    };
    let ?session = sessions.get(sessionId) else {
      Runtime.trap("Session does not exist");
    };
    // Users can only complete their own sessions, admins can complete any
    if (caller != session.studentId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only complete your own sessions");
    };
    let completedSession : InterviewSession = {
      studentId = session.studentId;
      questions = session.questions;
      startTime = session.startTime;
      endTime = ?Time.now();
      feedback = ?feedback;
    };
    sessions.add(sessionId, completedSession);
  };

  public query ({ caller }) func getInterviewHistory(studentId : Principal) : async [InterviewSession] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can access interview history");
    };
    // Users can only view their own history, admins can view anyone's
    if (caller != studentId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own interview history");
    };
    sessions.values().toArray().filter(func(s) { s.studentId == studentId }).sort(InterviewSession.compareByStartTime);
  };

  public query ({ caller }) func getPerformanceAnalytics(studentId : Principal) : async {
    avgEyeContact : Nat;
    avgPosture : Nat;
    avgConfidence : Nat;
    avgAnswerQuality : Nat;
    sessionCount : Nat;
  } {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view analytics");
    };
    // Users can only view their own analytics, admins can view anyone's
    if (caller != studentId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own analytics");
    };

    var totalEyeContact = 0;
    var totalPosture = 0;
    var totalConfidence = 0;
    var totalAnswerQuality = 0;
    var count = 0;

    sessions.values().toArray().filter(func(s) { s.studentId == studentId }).forEach(
      func(session) {
        switch (session.feedback) {
          case (null) {};
          case (?fb) {
            totalEyeContact += fb.eyeContact;
            totalPosture += fb.posture;
            totalConfidence += fb.confidence;
            totalAnswerQuality += fb.answerQuality;
            count += 1;
          };
        };
      }
    );

    if (count == 0) {
      return {
        avgEyeContact = 0;
        avgPosture = 0;
        avgConfidence = 0;
        avgAnswerQuality = 0;
        sessionCount = 0;
      };
    };

    {
      avgEyeContact = totalEyeContact / count;
      avgPosture = totalPosture / count;
      avgConfidence = totalConfidence / count;
      avgAnswerQuality = totalAnswerQuality / count;
      sessionCount = count;
    };
  };
};
