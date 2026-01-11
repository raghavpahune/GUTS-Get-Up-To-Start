
import { AppState, GoalType, ChallengeType, Alarm, Task } from './types';

const STORAGE_KEY = 'guts_v2_state';

const DEFAULT_STATE: AppState = {
  user: {
    name: '',
    goal: GoalType.PERSONAL,
    level: 1,
    xp: 0,
    streak: 0,
    trees: 0,
    badges: [],
    onboarded: false,
    mysteryBoxAvailable: false
  },
  alarms: [],
  tasks: [],
  focus: {
    isActive: false,
    startTime: null,
    duration: 25,
    blockedApps: ['Instagram', 'YouTube', 'TikTok'],
    isEmergencyActive: false,
    emergencyStartTime: null,
    isLocked: false,
    lockEndTime: null
  },
  activeView: 'dashboard',
  isAlarmRinging: false,
  activeAlarmId: null,
  isVigilancePending: false,
  vigilanceEndTime: null
};

class GutsStore {
  private state: AppState;
  private listeners: Set<() => void> = new Set();

  constructor() {
    this.state = this.loadState();
  }

  private loadState(): AppState {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return DEFAULT_STATE;
      const parsed = JSON.parse(saved);
      
      // Ensure numerical values like vigilanceEndTime are handled correctly after parse
      return {
        ...DEFAULT_STATE,
        ...parsed,
        user: { ...DEFAULT_STATE.user, ...parsed.user },
        focus: { ...DEFAULT_STATE.focus, ...parsed.focus }
      };
    } catch (e) {
      return DEFAULT_STATE;
    }
  }

  private saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    this.notify();
  }

  getState(): AppState { return this.state; }

  setState(updater: (prev: AppState) => Partial<AppState>) {
    const patch = updater(this.state);
    this.state = { ...this.state, ...patch };
    this.saveState();
  }

  // Updated to return a function that explicitly returns void (avoiding boolean return from Set.delete)
  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() { this.listeners.forEach(l => l()); }

  completeOnboarding(name: string, goal: GoalType) {
    this.setState(s => ({ user: { ...s.user, name, goal, onboarded: true } }));
  }

  addXP(amount: number) {
    this.setState(s => {
      const newXp = s.user.xp + amount;
      const newLevel = Math.floor(newXp / 100) + 1;
      const leveledUp = newLevel > s.user.level;
      
      let newBadges = [...s.user.badges];
      if (s.user.streak === 7 && !newBadges.includes('🔥 Early Riser')) newBadges.push('🔥 Early Riser');
      if (s.user.trees === 10 && !newBadges.includes('🌳 Forest Master')) newBadges.push('🌳 Forest Master');

      return {
        user: {
          ...s.user,
          xp: newXp,
          level: newLevel,
          badges: newBadges,
          mysteryBoxAvailable: s.user.mysteryBoxAvailable || leveledUp
        }
      };
    });
  }

  claimMysteryBox() {
    const reward = Math.floor(Math.random() * 40) + 10;
    this.addXP(reward);
    this.setState(s => ({ user: { ...s.user, mysteryBoxAvailable: false } }));
    return reward;
  }

  addTask(title: string) {
    const newTask: Task = { id: Date.now().toString(), title, completed: false, createdAt: Date.now() };
    this.setState(s => ({ tasks: [newTask, ...s.tasks] }));
  }

  toggleTask(id: string) {
    this.setState(s => {
      const tasks = s.tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
      const t = tasks.find(x => x.id === id);
      if (t?.completed) this.addXP(30);
      return { tasks };
    });
  }

  addAlarm(time: string, challengeType: ChallengeType, days: string[]) {
    this.setState(s => ({ alarms: [...s.alarms, { id: Date.now().toString(), time, challengeType, days, isActive: true }] }));
  }

  deleteAlarm(id: string) { this.setState(s => ({ alarms: s.alarms.filter(a => a.id !== id) })); }

  toggleAlarm(id: string) {
    this.setState(s => ({ alarms: s.alarms.map(a => a.id === id ? { ...a, isActive: !a.isActive } : a) }));
  }

  triggerAlarm(id: string) { this.setState(() => ({ isAlarmRinging: true, activeAlarmId: id, isVigilancePending: false })); }

  dismissAlarm() {
    this.setState(() => ({
      isAlarmRinging: false,
      isVigilancePending: true,
      vigilanceEndTime: Date.now() + (10 * 60 * 1000)
    }));
  }

  completeVigilance() {
    this.addXP(50);
    this.setState(s => ({
      isVigilancePending: false,
      vigilanceEndTime: null,
      user: { ...s.user, streak: s.user.streak + 1 }
    }));
  }

  failVigilance() {
    // If they fail the 10m buffer, restart alarm
    this.setState(() => ({ isVigilancePending: false, vigilanceEndTime: null, isAlarmRinging: true }));
  }

  startFocus(minutes: number) {
    this.setState(s => ({ focus: { ...s.focus, isActive: true, startTime: Date.now(), duration: minutes } }));
  }

  cancelFocus() {
    this.setState(s => ({ focus: { ...s.focus, isActive: false, startTime: null } }));
  }

  endFocus() {
    const duration = this.state.focus.duration;
    this.addXP(Math.round(20 * (duration / 60)));
    this.setState(s => ({
      focus: { ...s.focus, isActive: false, startTime: null },
      user: { ...s.user, trees: s.user.trees + 1 }
    }));
  }

  requestEmergency() {
    this.setState(s => ({
      focus: { ...s.focus, isEmergencyActive: true, emergencyStartTime: Date.now() }
    }));
  }

  lockPhone(duration: number) {
    this.setState(s => ({
      focus: { ...s.focus, isLocked: true, lockEndTime: Date.now() + (duration * 60 * 1000) }
    }));
  }
}

export const globalStore = new GutsStore();
