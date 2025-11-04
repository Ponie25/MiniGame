/**
 * Sudoku statistics and achievements management
 */

import { Difficulty } from './sudoku-logic';

export interface SudokuStats {
  gamesPlayed: number;
  gamesWon: number;
  totalTime: number;
  bestTimes: {
    easy: number | null;
    medium: number | null;
    hard: number | null;
  };
  hintsUsed: number;
  mistakesMade: number;
}

export interface SudokuAchievement {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  unlocked: boolean;
  progress: number;
  maxProgress: number;
}

export interface GameHistory {
  difficulty: Difficulty;
  duration: number;
  hintsUsed: number;
  mistakes: number;
  completed: boolean;
  timestamp: string;
}

const STORAGE_KEY_STATS = 'sudoku-stats';
const STORAGE_KEY_ACHIEVEMENTS = 'sudoku-achievements';
const STORAGE_KEY_HISTORY = 'sudoku-history';

/**
 * Get initial statistics
 */
export function getInitialStats(): SudokuStats {
  if (typeof window === 'undefined') {
    return {
      gamesPlayed: 0,
      gamesWon: 0,
      totalTime: 0,
      bestTimes: { easy: null, medium: null, hard: null },
      hintsUsed: 0,
      mistakesMade: 0,
    };
  }

  const stored = localStorage.getItem(STORAGE_KEY_STATS);
  if (stored) {
    return JSON.parse(stored);
  }

  return {
    gamesPlayed: 0,
    gamesWon: 0,
    totalTime: 0,
    bestTimes: { easy: null, medium: null, hard: null },
    hintsUsed: 0,
    mistakesMade: 0,
  };
}

/**
 * Save statistics
 */
export function saveStats(stats: SudokuStats): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY_STATS, JSON.stringify(stats));
}

/**
 * Get initial achievements
 */
export function getInitialAchievements(): SudokuAchievement[] {
  if (typeof window === 'undefined') {
    return getDefaultAchievements();
  }

  const stored = localStorage.getItem(STORAGE_KEY_ACHIEVEMENTS);
  if (stored) {
    return JSON.parse(stored);
  }

  return getDefaultAchievements();
}

/**
 * Default achievements
 */
function getDefaultAchievements(): SudokuAchievement[] {
  return [
    {
      id: 'first_win',
      title: 'First Victory',
      description: 'Complete your first puzzle',
      icon: 'Trophy',
      unlocked: false,
      progress: 0,
      maxProgress: 1,
    },
    {
      id: 'speed_demon',
      title: 'Speed Demon',
      description: 'Complete an easy puzzle in under 5 minutes',
      icon: 'Zap',
      unlocked: false,
      progress: 0,
      maxProgress: 1,
    },
    {
      id: 'no_hints',
      title: 'Pure Skill',
      description: 'Complete a puzzle without using hints',
      icon: 'Brain',
      unlocked: false,
      progress: 0,
      maxProgress: 1,
    },
    {
      id: 'perfect_game',
      title: 'Flawless',
      description: 'Complete a puzzle without mistakes',
      icon: 'Gem',
      unlocked: false,
      progress: 0,
      maxProgress: 1,
    },
    {
      id: 'win_streak',
      title: 'On Fire',
      description: 'Win 5 games in a row',
      icon: 'Flame',
      unlocked: false,
      progress: 0,
      maxProgress: 5,
    },
    {
      id: 'games_10',
      title: 'Getting Started',
      description: 'Play 10 games',
      icon: 'Gamepad2',
      unlocked: false,
      progress: 0,
      maxProgress: 10,
    },
    {
      id: 'games_50',
      title: 'Dedicated Player',
      description: 'Play 50 games',
      icon: 'Target',
      unlocked: false,
      progress: 0,
      maxProgress: 50,
    },
    {
      id: 'hard_master',
      title: 'Sudoku Master',
      description: 'Complete 10 hard puzzles',
      icon: 'Crown',
      unlocked: false,
      progress: 0,
      maxProgress: 10,
    },
    {
      id: 'all_difficulties',
      title: 'Well Rounded',
      description: 'Win at least once on each difficulty',
      icon: 'Star',
      unlocked: false,
      progress: 0,
      maxProgress: 3,
    },
    {
      id: 'time_master',
      title: 'Time Master',
      description: 'Spend 10 hours playing Sudoku',
      icon: 'Clock',
      unlocked: false,
      progress: 0,
      maxProgress: 36000, // 10 hours in seconds
    },
  ];
}

/**
 * Save achievements
 */
export function saveAchievements(achievements: SudokuAchievement[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY_ACHIEVEMENTS, JSON.stringify(achievements));
}

/**
 * Get game history
 */
export function getGameHistory(): GameHistory[] {
  if (typeof window === 'undefined') return [];

  const stored = localStorage.getItem(STORAGE_KEY_HISTORY);
  if (stored) {
    return JSON.parse(stored);
  }

  return [];
}

/**
 * Save game history
 */
export function saveGameHistory(history: GameHistory[]): void {
  if (typeof window === 'undefined') return;
  // Keep only last 50 games
  const trimmed = history.slice(-50);
  localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(trimmed));
}

/**
 * Update statistics after a game
 */
export function updateStatsAfterGame(
  stats: SudokuStats,
  difficulty: Difficulty,
  duration: number,
  hintsUsed: number,
  mistakes: number,
  won: boolean
): SudokuStats {
  const newStats = { ...stats };
  
  newStats.gamesPlayed++;
  if (won) {
    newStats.gamesWon++;
    newStats.totalTime += duration;
    
    // Update best time
    if (!newStats.bestTimes[difficulty] || duration < newStats.bestTimes[difficulty]!) {
      newStats.bestTimes[difficulty] = duration;
    }
  }
  
  newStats.hintsUsed += hintsUsed;
  newStats.mistakesMade += mistakes;
  
  return newStats;
}

/**
 * Check and unlock achievements
 */
export function checkAchievements(
  achievements: SudokuAchievement[],
  stats: SudokuStats,
  difficulty: Difficulty,
  duration: number,
  hintsUsed: number,
  mistakes: number,
  won: boolean,
  history: GameHistory[]
): { achievements: SudokuAchievement[]; newlyUnlocked: SudokuAchievement[] } {
  const updated = [...achievements];
  const newlyUnlocked: SudokuAchievement[] = [];

  // First Victory
  if (won && !updated[0].unlocked) {
    updated[0].progress = 1;
    updated[0].unlocked = true;
    newlyUnlocked.push(updated[0]);
  }

  // Speed Demon
  if (won && difficulty === 'easy' && duration < 300 && !updated[1].unlocked) {
    updated[1].progress = 1;
    updated[1].unlocked = true;
    newlyUnlocked.push(updated[1]);
  }

  // Pure Skill
  if (won && hintsUsed === 0 && !updated[2].unlocked) {
    updated[2].progress = 1;
    updated[2].unlocked = true;
    newlyUnlocked.push(updated[2]);
  }

  // Flawless
  if (won && mistakes === 0 && !updated[3].unlocked) {
    updated[3].progress = 1;
    updated[3].unlocked = true;
    newlyUnlocked.push(updated[3]);
  }

  // On Fire (5 wins in a row)
  const recentGames = history.slice(-5);
  const winStreak = recentGames.every(game => game.completed);
  if (winStreak && recentGames.length === 5) {
    updated[4].progress = 5;
    if (!updated[4].unlocked) {
      updated[4].unlocked = true;
      newlyUnlocked.push(updated[4]);
    }
  } else {
    updated[4].progress = recentGames.filter(g => g.completed).length;
  }

  // Getting Started (10 games)
  updated[5].progress = stats.gamesPlayed;
  if (stats.gamesPlayed >= 10 && !updated[5].unlocked) {
    updated[5].unlocked = true;
    newlyUnlocked.push(updated[5]);
  }

  // Dedicated Player (50 games)
  updated[6].progress = stats.gamesPlayed;
  if (stats.gamesPlayed >= 50 && !updated[6].unlocked) {
    updated[6].unlocked = true;
    newlyUnlocked.push(updated[6]);
  }

  // Sudoku Master (10 hard puzzles)
  const hardWins = history.filter(g => g.difficulty === 'hard' && g.completed).length;
  updated[7].progress = hardWins;
  if (hardWins >= 10 && !updated[7].unlocked) {
    updated[7].unlocked = true;
    newlyUnlocked.push(updated[7]);
  }

  // Well Rounded (win on all difficulties)
  const easyWin = history.some(g => g.difficulty === 'easy' && g.completed);
  const mediumWin = history.some(g => g.difficulty === 'medium' && g.completed);
  const hardWin = history.some(g => g.difficulty === 'hard' && g.completed);
  updated[8].progress = [easyWin, mediumWin, hardWin].filter(Boolean).length;
  if (easyWin && mediumWin && hardWin && !updated[8].unlocked) {
    updated[8].unlocked = true;
    newlyUnlocked.push(updated[8]);
  }

  // Time Master (10 hours)
  updated[9].progress = stats.totalTime;
  if (stats.totalTime >= 36000 && !updated[9].unlocked) {
    updated[9].unlocked = true;
    newlyUnlocked.push(updated[9]);
  }

  return { achievements: updated, newlyUnlocked };
}

