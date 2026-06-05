export interface Badge {
  id: string;
  label: string;
  emoji: string;
  earned: boolean;
  description: string;
}

const LEVEL_THRESHOLDS = [0, 100, 300, 600, 1000, 1500, 2200, 3100, 4200, 5500, 7000];

export function computeXp(params: {
  totalStudyHours: number;
  totalMockTests: number;
  revisedTopicsCount: number;
  currentStreak: number;
}): number {
  const sessionXp = Math.floor(params.totalStudyHours * 10);
  const testXp = params.totalMockTests * 20;
  const topicXp = params.revisedTopicsCount * 15;
  const streakBonus = params.currentStreak >= 7 ? 50 : params.currentStreak >= 3 ? 20 : 0;
  return sessionXp + testXp + topicXp + streakBonus;
}

export function computeLevel(xp: number): {
  level: number;
  xpForNextLevel: number;
  xpInCurrentLevel: number;
} {
  let level = 1;
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_THRESHOLDS[i]) {
      level = i + 1;
      break;
    }
  }
  const currentLevelXp = LEVEL_THRESHOLDS[level - 1] ?? 0;
  const nextLevelXp = LEVEL_THRESHOLDS[level] ?? LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1] + 2000;
  return {
    level,
    xpForNextLevel: nextLevelXp,
    xpInCurrentLevel: xp - currentLevelXp,
  };
}

export function computeBadges(params: {
  totalStudyHours: number;
  totalSessions: number;
  currentStreak: number;
  longestStreak: number;
  totalMockTests: number;
  bestMockScore: number;
  revisedTopicsCount: number;
  totalWeakTopics: number;
}): Badge[] {
  return [
    {
      id: "first_step",
      label: "First Step",
      emoji: "🚀",
      earned: params.totalSessions >= 1,
      description: "Log your first study session",
    },
    {
      id: "study_warrior",
      label: "Study Warrior",
      emoji: "⚔️",
      earned: params.currentStreak >= 7,
      description: "Maintain a 7-day study streak",
    },
    {
      id: "streak_legend",
      label: "Streak Legend",
      emoji: "🔥",
      earned: params.longestStreak >= 30,
      description: "Achieve a 30-day study streak",
    },
    {
      id: "mock_master",
      label: "Mock Master",
      emoji: "🏆",
      earned: params.totalMockTests >= 10,
      description: "Complete 10 mock tests",
    },
    {
      id: "perfectionist",
      label: "Perfectionist",
      emoji: "💯",
      earned: params.bestMockScore >= 90,
      description: "Score 90%+ on a mock test",
    },
    {
      id: "centurion",
      label: "Centurion",
      emoji: "⭐",
      earned: params.totalStudyHours >= 100,
      description: "Study for 100+ total hours",
    },
    {
      id: "topic_conqueror",
      label: "Topic Conqueror",
      emoji: "💪",
      earned: params.revisedTopicsCount >= 10,
      description: "Revise 10 weak topics",
    },
    {
      id: "consistent",
      label: "Consistent",
      emoji: "📅",
      earned: params.longestStreak >= 14,
      description: "Maintain a 14-day streak",
    },
  ];
}

export function computeNextReviewDate(reviewCount: number): string {
  const intervals = [1, 3, 7, 14, 30];
  const days = intervals[Math.min(reviewCount, intervals.length - 1)];
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

export function computeStreak(uniqueDates: string[]): number {
  if (uniqueDates.length === 0) return 0;
  const sorted = [...uniqueDates].sort().reverse();
  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 0; i < sorted.length; i++) {
    const d = new Date(sorted[i] + "T00:00:00");
    d.setHours(0, 0, 0, 0);
    const expected = new Date(today);
    expected.setDate(today.getDate() - i);
    if (d.getTime() === expected.getTime()) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}
