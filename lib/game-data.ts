import { GameStats, Achievement, GameHistory } from './types';

const STATS_KEY = 'tictactoe_stats';
const ACHIEVEMENTS_KEY = 'tictactoe_achievements';
const HISTORY_KEY = 'tictactoe_history';

export const defaultStats: GameStats = {
  totalGames: 0,
  wins: { X: 0, O: 0 },
  draws: 0,
  currentStreak: 0,
  longestStreak: 0,
  totalPlayTime: 0,
  averageGameTime: 0,
  gamesPerMode: { '3': 0, '4': 0, '5': 0 },
  lastPlayed: null,
};

export const achievementDefinitions: Achievement[] = [
  {
    id: 'first_win',
    title: 'First Victory',
    description: 'Win your first game',
    icon: '🎉',
    unlocked: false,
  },
  {
    id: 'win_10',
    title: 'Veteran Player',
    description: 'Win 10 games',
    icon: '🏆',
    unlocked: false,
    progress: 0,
    maxProgress: 10,
  },
  {
    id: 'win_50',
    title: 'Champion',
    description: 'Win 50 games',
    icon: '👑',
    unlocked: false,
    progress: 0,
    maxProgress: 50,
  },
  {
    id: 'win_100',
    title: 'Legend',
    description: 'Win 100 games',
    icon: '⭐',
    unlocked: false,
    progress: 0,
    maxProgress: 100,
  },
  {
    id: 'play_all_modes',
    title: 'Mode Master',
    description: 'Play all three game modes',
    icon: '🎮',
    unlocked: false,
    progress: 0,
    maxProgress: 3,
  },
  {
    id: 'streak_5',
    title: 'Hot Streak',
    description: 'Win 5 games in a row',
    icon: '🔥',
    unlocked: false,
    progress: 0,
    maxProgress: 5,
  },
  {
    id: 'streak_10',
    title: 'Unstoppable',
    description: 'Win 10 games in a row',
    icon: '⚡',
    unlocked: false,
    progress: 0,
    maxProgress: 10,
  },
  {
    id: 'play_100',
    title: 'Dedicated',
    description: 'Play 100 games',
    icon: '💪',
    unlocked: false,
    progress: 0,
    maxProgress: 100,
  },
  {
    id: 'quick_win',
    title: 'Speed Demon',
    description: 'Win a game in under 30 seconds',
    icon: '⚡',
    unlocked: false,
  },
  {
    id: 'marathon',
    title: 'Marathon Player',
    description: 'Play for 1 hour total',
    icon: '⏱️',
    unlocked: false,
    progress: 0,
    maxProgress: 3600,
  },
];

// Load stats from localStorage
export const loadStats = (): GameStats => {
  if (typeof window === 'undefined') return defaultStats;
  
  const stored = localStorage.getItem(STATS_KEY);
  if (!stored) return defaultStats;
  
  try {
    return JSON.parse(stored);
  } catch {
    return defaultStats;
  }
};

// Save stats to localStorage
export const saveStats = (stats: GameStats): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
};

// Load achievements from localStorage
export const loadAchievements = (): Achievement[] => {
  if (typeof window === 'undefined') return achievementDefinitions;
  
  const stored = localStorage.getItem(ACHIEVEMENTS_KEY);
  if (!stored) return achievementDefinitions;
  
  try {
    return JSON.parse(stored);
  } catch {
    return achievementDefinitions;
  }
};

// Save achievements to localStorage
export const saveAchievements = (achievements: Achievement[]): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(achievements));
};

// Load game history from localStorage
export const loadHistory = (): GameHistory[] => {
  if (typeof window === 'undefined') return [];
  
  const stored = localStorage.getItem(HISTORY_KEY);
  if (!stored) return [];
  
  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
};

// Save game history to localStorage
export const saveHistory = (history: GameHistory[]): void => {
  if (typeof window === 'undefined') return;
  // Keep only last 50 games
  const trimmed = history.slice(-50);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(trimmed));
};

// Check and unlock achievements
export const checkAchievements = (
  stats: GameStats,
  achievements: Achievement[],
  lastGameDuration?: number
): { achievements: Achievement[]; newlyUnlocked: Achievement[] } => {
  const updated = [...achievements];
  const newlyUnlocked: Achievement[] = [];

  const totalWins = stats.wins.X + stats.wins.O;
  const modesPlayed = Object.values(stats.gamesPerMode).filter(count => count > 0).length;

  updated.forEach((achievement) => {
    if (achievement.unlocked) return;

    let shouldUnlock = false;

    switch (achievement.id) {
      case 'first_win':
        shouldUnlock = totalWins >= 1;
        break;
      case 'win_10':
        achievement.progress = totalWins;
        shouldUnlock = totalWins >= 10;
        break;
      case 'win_50':
        achievement.progress = totalWins;
        shouldUnlock = totalWins >= 50;
        break;
      case 'win_100':
        achievement.progress = totalWins;
        shouldUnlock = totalWins >= 100;
        break;
      case 'play_all_modes':
        achievement.progress = modesPlayed;
        shouldUnlock = modesPlayed >= 3;
        break;
      case 'streak_5':
        achievement.progress = stats.currentStreak;
        shouldUnlock = stats.currentStreak >= 5;
        break;
      case 'streak_10':
        achievement.progress = stats.currentStreak;
        shouldUnlock = stats.currentStreak >= 10;
        break;
      case 'play_100':
        achievement.progress = stats.totalGames;
        shouldUnlock = stats.totalGames >= 100;
        break;
      case 'quick_win':
        shouldUnlock = lastGameDuration !== undefined && lastGameDuration < 30;
        break;
      case 'marathon':
        achievement.progress = stats.totalPlayTime;
        shouldUnlock = stats.totalPlayTime >= 3600;
        break;
    }

    if (shouldUnlock) {
      achievement.unlocked = true;
      achievement.unlockedAt = new Date().toISOString();
      newlyUnlocked.push(achievement);
    }
  });

  return { achievements: updated, newlyUnlocked };
};

// Update stats after a game
export const updateStatsAfterGame = (
  currentStats: GameStats,
  winner: 'X' | 'O' | 'Draw',
  mode: 3 | 4 | 5,
  duration: number
): GameStats => {
  const newStats = { ...currentStats };
  
  newStats.totalGames += 1;
  newStats.gamesPerMode[mode] += 1;
  newStats.totalPlayTime += duration;
  newStats.averageGameTime = newStats.totalPlayTime / newStats.totalGames;
  newStats.lastPlayed = new Date().toISOString();

  if (winner === 'Draw') {
    newStats.draws += 1;
    newStats.currentStreak = 0;
  } else {
    newStats.wins[winner] += 1;
    newStats.currentStreak += 1;
    if (newStats.currentStreak > newStats.longestStreak) {
      newStats.longestStreak = newStats.currentStreak;
    }
  }

  return newStats;
};

// Add game to history
export const addGameToHistory = (
  winner: 'X' | 'O' | 'Draw',
  mode: 3 | 4 | 5,
  duration: number,
  moves: number
): void => {
  const history = loadHistory();
  const newGame: GameHistory = {
    id: Date.now().toString(),
    winner,
    mode,
    duration,
    timestamp: new Date().toISOString(),
    moves,
  };
  history.push(newGame);
  saveHistory(history);
};

