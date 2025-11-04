export interface GameStats {
  totalGames: number;
  wins: { X: number; O: number };
  draws: number;
  currentStreak: number;
  longestStreak: number;
  totalPlayTime: number; // in seconds
  averageGameTime: number; // in seconds
  gamesPerMode: {
    '3': number;
    '4': number;
    '5': number;
  };
  lastPlayed: string | null;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  progress?: number;
  maxProgress?: number;
}

export interface GameHistory {
  id: string;
  winner: 'X' | 'O' | 'Draw';
  mode: 3 | 4 | 5;
  duration: number; // in seconds
  timestamp: string;
  moves: number;
}

