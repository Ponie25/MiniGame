/**
 * Minesweeper statistics, achievements, and history management
 */

import { Difficulty } from './minesweeper-logic';

export interface MinesweeperStats {
  totalGames: number;
  gamesWon: number;
  gamesLost: number;
  totalTime: number; // in seconds
  bestTime: {
    easy: number | null;
    medium: number | null;
    hard: number | null;
  };
  gamesByDifficulty: {
    easy: number;
    medium: number;
    hard: number;
  };
  currentStreak: number;
  bestStreak: number;
  perfectGames: number; // Games won without any wrong flags
  totalFlags: number;
  totalCellsRevealed: number;
}

export interface MinesweeperAchievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  unlockedAt?: string;
}

export interface MinesweeperGameHistory {
  id: string;
  timestamp: string;
  difficulty: Difficulty;
  result: 'win' | 'loss';
  duration: number; // in seconds
  flagsUsed: number;
  cellsRevealed: number;
}

const STORAGE_KEY_STATS = 'minesweeper_stats';
const STORAGE_KEY_ACHIEVEMENTS = 'minesweeper_achievements';
const STORAGE_KEY_HISTORY = 'minesweeper_history';

/**
 * Get initial stats
 */
export function getInitialStats(): MinesweeperStats {
  if (typeof window === 'undefined') {
    return createDefaultStats();
  }

  const stored = localStorage.getItem(STORAGE_KEY_STATS);
  if (stored) {
    return JSON.parse(stored);
  }

  return createDefaultStats();
}

function createDefaultStats(): MinesweeperStats {
  return {
    totalGames: 0,
    gamesWon: 0,
    gamesLost: 0,
    totalTime: 0,
    bestTime: {
      easy: null,
      medium: null,
      hard: null,
    },
    gamesByDifficulty: {
      easy: 0,
      medium: 0,
      hard: 0,
    },
    currentStreak: 0,
    bestStreak: 0,
    perfectGames: 0,
    totalFlags: 0,
    totalCellsRevealed: 0,
  };
}

/**
 * Save stats to localStorage
 */
export function saveStats(stats: MinesweeperStats): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY_STATS, JSON.stringify(stats));
}

/**
 * Update stats after a game
 */
export function updateStats(
  stats: MinesweeperStats,
  difficulty: Difficulty,
  result: 'win' | 'loss',
  duration: number,
  flagsUsed: number,
  cellsRevealed: number,
  isPerfect: boolean
): MinesweeperStats {
  const newStats = { ...stats };

  newStats.totalGames++;
  newStats.gamesByDifficulty[difficulty]++;
  newStats.totalTime += duration;
  newStats.totalFlags += flagsUsed;
  newStats.totalCellsRevealed += cellsRevealed;

  if (result === 'win') {
    newStats.gamesWon++;
    newStats.currentStreak++;
    newStats.bestStreak = Math.max(newStats.bestStreak, newStats.currentStreak);

    // Update best time
    const currentBest = newStats.bestTime[difficulty];
    if (currentBest === null || duration < currentBest) {
      newStats.bestTime[difficulty] = duration;
    }

    if (isPerfect) {
      newStats.perfectGames++;
    }
  } else {
    newStats.gamesLost++;
    newStats.currentStreak = 0;
  }

  saveStats(newStats);
  return newStats;
}

/**
 * Get initial achievements
 */
export function getInitialAchievements(): MinesweeperAchievement[] {
  if (typeof window === 'undefined') {
    return createDefaultAchievements();
  }

  const stored = localStorage.getItem(STORAGE_KEY_ACHIEVEMENTS);
  if (stored) {
    return JSON.parse(stored);
  }

  return createDefaultAchievements();
}

function createDefaultAchievements(): MinesweeperAchievement[] {
  return [
    {
      id: 'first_win',
      title: 'First Victory',
      description: 'Win your first game',
      icon: 'Trophy',
      unlocked: false,
      progress: 0,
      maxProgress: 1,
    },
    {
      id: 'speed_demon',
      title: 'Speed Demon',
      description: 'Win an easy game in under 60 seconds',
      icon: 'Zap',
      unlocked: false,
      progress: 0,
      maxProgress: 1,
    },
    {
      id: 'perfect_game',
      title: 'Perfect Game',
      description: 'Win without placing any wrong flags',
      icon: 'Gem',
      unlocked: false,
      progress: 0,
      maxProgress: 1,
    },
    {
      id: 'win_streak_5',
      title: 'On Fire',
      description: 'Win 5 games in a row',
      icon: 'Flame',
      unlocked: false,
      progress: 0,
      maxProgress: 5,
    },
    {
      id: 'win_streak_10',
      title: 'Unstoppable',
      description: 'Win 10 games in a row',
      icon: 'Rocket',
      unlocked: false,
      progress: 0,
      maxProgress: 10,
    },
    {
      id: 'games_played_10',
      title: 'Getting Started',
      description: 'Play 10 games',
      icon: 'Gamepad2',
      unlocked: false,
      progress: 0,
      maxProgress: 10,
    },
    {
      id: 'games_played_50',
      title: 'Dedicated Player',
      description: 'Play 50 games',
      icon: 'Target',
      unlocked: false,
      progress: 0,
      maxProgress: 50,
    },
    {
      id: 'games_played_100',
      title: 'Minesweeper Master',
      description: 'Play 100 games',
      icon: 'Crown',
      unlocked: false,
      progress: 0,
      maxProgress: 100,
    },
    {
      id: 'hard_mode_win',
      title: 'Expert',
      description: 'Win a hard difficulty game',
      icon: 'Award',
      unlocked: false,
      progress: 0,
      maxProgress: 1,
    },
    {
      id: 'all_difficulties',
      title: 'Well Rounded',
      description: 'Win at least one game on each difficulty',
      icon: 'Star',
      unlocked: false,
      progress: 0,
      maxProgress: 3,
    },
  ];
}

/**
 * Save achievements to localStorage
 */
export function saveAchievements(achievements: MinesweeperAchievement[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY_ACHIEVEMENTS, JSON.stringify(achievements));
}

/**
 * Check and update achievements
 */
export function checkAchievements(
  achievements: MinesweeperAchievement[],
  stats: MinesweeperStats,
  lastGame: {
    difficulty: Difficulty;
    result: 'win' | 'loss';
    duration: number;
    isPerfect: boolean;
  }
): { achievements: MinesweeperAchievement[]; newlyUnlocked: MinesweeperAchievement[] } {
  const newAchievements = [...achievements];
  const newlyUnlocked: MinesweeperAchievement[] = [];

  const updateAchievement = (id: string, progress: number) => {
    const achievement = newAchievements.find((a) => a.id === id);
    if (!achievement || achievement.unlocked) return;

    achievement.progress = Math.min(progress, achievement.maxProgress);

    if (achievement.progress >= achievement.maxProgress && !achievement.unlocked) {
      achievement.unlocked = true;
      achievement.unlockedAt = new Date().toISOString();
      newlyUnlocked.push(achievement);
    }
  };

  // First Victory
  if (lastGame.result === 'win') {
    updateAchievement('first_win', 1);
  }

  // Speed Demon
  if (lastGame.result === 'win' && lastGame.difficulty === 'easy' && lastGame.duration < 60) {
    updateAchievement('speed_demon', 1);
  }

  // Perfect Game
  if (lastGame.result === 'win' && lastGame.isPerfect) {
    updateAchievement('perfect_game', 1);
  }

  // Win Streaks
  updateAchievement('win_streak_5', stats.currentStreak);
  updateAchievement('win_streak_10', stats.currentStreak);

  // Games Played
  updateAchievement('games_played_10', stats.totalGames);
  updateAchievement('games_played_50', stats.totalGames);
  updateAchievement('games_played_100', stats.totalGames);

  // Hard Mode Win
  if (lastGame.result === 'win' && lastGame.difficulty === 'hard') {
    updateAchievement('hard_mode_win', 1);
  }

  // All Difficulties
  const difficultiesWon = [
    stats.gamesByDifficulty.easy > 0 && stats.gamesWon > 0,
    stats.gamesByDifficulty.medium > 0 && stats.gamesWon > 0,
    stats.gamesByDifficulty.hard > 0 && stats.gamesWon > 0,
  ].filter(Boolean).length;
  updateAchievement('all_difficulties', difficultiesWon);

  saveAchievements(newAchievements);
  return { achievements: newAchievements, newlyUnlocked };
}

/**
 * Get game history
 */
export function getGameHistory(): MinesweeperGameHistory[] {
  if (typeof window === 'undefined') return [];

  const stored = localStorage.getItem(STORAGE_KEY_HISTORY);
  if (stored) {
    return JSON.parse(stored);
  }

  return [];
}

/**
 * Add game to history
 */
export function addGameToHistory(
  difficulty: Difficulty,
  result: 'win' | 'loss',
  duration: number,
  flagsUsed: number,
  cellsRevealed: number
): MinesweeperGameHistory[] {
  const history = getGameHistory();

  const newGame: MinesweeperGameHistory = {
    id: Date.now().toString(),
    timestamp: new Date().toISOString(),
    difficulty,
    result,
    duration,
    flagsUsed,
    cellsRevealed,
  };

  const newHistory = [newGame, ...history].slice(0, 50); // Keep last 50 games

  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(newHistory));
  }

  return newHistory;
}

