
# GUTS – Get Up To Start 🦁
### The Ruthless, Behavioral Anti-Procrastination System.

**GUTS** is a production-ready, demo-stable productivity engine built for the **GDG On Campus Hackathon**. Unlike standard planners that rely on willpower, GUTS uses militant behavioral psychology and **Google Gemini AI** to force real-world action.

---

## 🛑 The Problem
Planning is easy. **Starting is hard.** Most users fail because of:
1. **Weak Alarms:** Snoozing and returning to sleep (Relapse).
2. **Post-Wake Relapse:** Waking up but staying on the phone for hours.
3. **Focus Drift:** Constant distraction from social media apps.

## 🔥 The Solution
GUTS eliminates the option to fail through three core pillars:
1. **Unstoppable Alarms:** Required live photo verification (Face/Toothbrush) powered by Gemini Vision.
2. **Relapse Guard:** A 10-minute vigilance window after waking up that re-triggers the alarm if inactivity is detected.
3. **Hard-Lock Focus:** A Forest-style Pomodoro system that plants trees and locks distracting apps.

---

## 🛠 Core Features

### 1. Unstoppable Alarm System (Alarmy-Inspired)
- **Live Photo Mission:** Alarms only stop when Gemini confirms a live face-scan or toothbrush.
- **Cheating Disabled:** Gallery uploads are blocked; live camera feed only.
- **Loud Looping Audio:** High-decibel audio that prevents ignores.

### 2. Post-Alarm Relapse Guard
- **10-Minute Buffer:** Tracks the user after the alarm is dismissed.
- **Vigilance Test:** At 10 minutes, users must pass a high-speed tapping challenge.
- **Failure Penalty:** Failing or closing the app re-triggers the emergency alarm instantly.

### 3. Forest-Style Focus (Hard Lock)
- **Growth Logic:** Plant a seed 🌱 and grow a tree 🌳 by staying focused.
- **Distraction Penalty:** Closing the focus screen or using blocked apps kills the tree.
- **Emergency Unlock:** 60-second "Safety Valve" that penalizes the user with a subsequent 1-minute hard lockout.

### 4. Streak & XP Gamification
- **XP Rewards:** Earn XP for waking up, passing tests, and finishing focus sessions.
- **Warrior Levels:** Level up to unlock new themes, avatars, and streak shields.
- **Badge Gallery:** Earn rewards for consistency (e.g., "7-Day Early Bird").

### 5. AI Motivation (Google Gemini)
- **Coach GUTS:** Personalized, aggressive, goal-oriented briefings.
- **Behavioral Insights:** AI predicts "Risk of Relapse" based on historical Thursday/Friday dips.

---

## 🧪 Tech Stack
- **Web:** React 19, TypeScript, Tailwind CSS, Persistent State Store.
- **Mobile:** Flutter (Android Production Ready).
- **Backend:** Firebase (Auth, Firestore, Hosting).
- **AI:** Google Gemini API (3-Flash-Preview, 2.5-Flash-TTS).

---

## 📋 Permissions Required
- **Camera:** For live AI mission verification.
- **Microphone:** For Gemini-powered voice coaching.
- **Storage:** For persistent local state parsing.
- **Notification/System Overlay:** To ensure alarms cannot be bypassed.

---

## 🚀 Setup & Run
1. **Prerequisites:** A valid `GOOGLE_API_KEY` with Gemini access.
2. **Installation:**
   ```bash
   npm install
   ```
3. **Environment:**
   Ensure `process.env.API_KEY` is configured in your deployment environment.
4. **Execution:**
   ```bash
   npm run start
   ```

---

## 🎯 Demo Flow for Judges (3 Minutes)
1. **Onboarding (30s):** Set a warrior name and pick a goal (e.g., "Launch my Startup").
2. **Alarm Mission (60s):** Set an alarm for 1 minute from now. Experience the loud trigger and dismiss it via the **Face-Scan Photo Mission**.
3. **Relapse Guard (30s):** See the "Vigilance HUD" appear. Explain how failing the tap-test resets the alarm.
4. **Focus & Forest (30s):** Start a 25m focus session. Show the tree growth and explain the "Distraction Lock."
5. **Insights & Motivation (30s):** Visit "Coach GUTS" for a Gemini-generated briefing and view behavioral analytics.

---

## 🛡 License
Distributed under the MIT License. See `LICENSE` for more information.

**Built for GDG On Campus Hackathon 2024/25. Failure is not an option.**
