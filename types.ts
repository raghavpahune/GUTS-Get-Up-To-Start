
export enum GoalType {
  ACADEMIC = 'Academic Success',
  STARTUP = 'Build my Startup',
  FITNESS = 'Health & Fitness',
  CAREER = 'Career Growth',
  PERSONAL = 'Personal Project'
}

export enum ChallengeType {
  PHOTO = 'Photo Verification',
  MATH = 'Math Equations',
  TYPING = 'Typing Challenge'
}

export interface Alarm {
  id: string;
  time: string;
  days: string[];
  isActive: boolean;
  challengeType: ChallengeType;
  lastCompleted?: string;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
}

export interface FocusSession {
  isActive: boolean;
  startTime: number | null;
  duration: number; // minutes
  blockedApps: string[];
  isEmergencyActive: boolean;
  emergencyStartTime: number | null;
  isLocked: boolean;
  lockEndTime: number | null;
}

export interface UserStats {
  name: string;
  goal: GoalType;
  level: number;
  xp: number;
  streak: number;
  trees: number;
  badges: string[];
  onboarded: boolean;
  mysteryBoxAvailable: boolean;
}

export interface AppState {
  user: UserStats;
  alarms: Alarm[];
  tasks: Task[];
  focus: FocusSession;
  activeView: 'dashboard' | 'alarms' | 'focus' | 'progress' | 'motivation' | 'insights';
  isAlarmRinging: boolean;
  activeAlarmId: string | null;
  isVigilancePending: boolean;
  vigilanceEndTime: number | null;
}
