/**
 * Custom hook for managing game state
 */

import { useState, useEffect } from 'react';
import { Player, WinCondition, calculateWinner, isBoardFull, getBoardSize } from '@/lib/game-logic';
import { GameStats, Achievement, GameHistory } from '@/lib/types';
import {
  loadStats,
  saveStats,
  loadAchievements,
  saveAchievements,
  loadHistory,
  checkAchievements,
  updateStatsAfterGame,
  addGameToHistory
} from '@/lib/game-data';
import { toast } from 'sonner';
import { AchievementToast } from '@/components/achievement-toast';

export interface GameState {
  winCondition: WinCondition;
  boardSize: number;
  board: Player[];
  isXNext: boolean;
  winner: Player | 'Draw' | null;
  lastWinner: Player | 'Draw' | null;
  winningLine: number[];
  gameStarted: boolean;
  scores: { X: number; O: number; draws: number };
  showWinnerDialog: boolean;
  gameStartTime: number;
  moveCount: number;
  stats: GameStats | null;
  achievements: Achievement[];
  history: GameHistory[];
}

export interface GameActions {
  startGame: (condition: WinCondition) => void;
  handleClick: (index: number) => void;
  resetBoard: () => void;
  backToMenu: () => void;
  handleWinnerDialogAction: (action: 'menu' | 'again') => void;
  setShowWinnerDialog: (show: boolean) => void;
}

export function useGameState(): [GameState, GameActions] {
  const [winCondition, setWinCondition] = useState<WinCondition>(3);
  const [boardSize, setBoardSize] = useState(7);
  const [board, setBoard] = useState<Player[]>(Array(boardSize * boardSize).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState<Player | 'Draw' | null>(null);
  const [lastWinner, setLastWinner] = useState<Player | 'Draw' | null>(null);
  const [winningLine, setWinningLine] = useState<number[]>([]);
  const [gameStarted, setGameStarted] = useState(false);
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });
  const [showWinnerDialog, setShowWinnerDialog] = useState(false);
  const [gameStartTime, setGameStartTime] = useState<number>(0);
  const [moveCount, setMoveCount] = useState(0);
  const [stats, setStats] = useState<GameStats | null>(() => loadStats());
  const [achievements, setAchievements] = useState<Achievement[]>(() => loadAchievements());
  const [history, setHistory] = useState<GameHistory[]>(() => loadHistory());

  // Reset board when size changes
  // This effect intentionally sets state when dependencies change
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    setBoard(Array(boardSize * boardSize).fill(null));
    setWinner(null);
    setWinningLine([]);
    setIsXNext(true);
  }, [boardSize, winCondition]);

  const startGame = (condition: WinCondition) => {
    setWinCondition(condition);
    const newSize = getBoardSize(condition);
    setBoardSize(newSize);
    setBoard(Array(newSize * newSize).fill(null));
    setIsXNext(true);
    setWinner(null);
    setWinningLine([]);
    setGameStarted(true);
    setGameStartTime(Date.now());
    setMoveCount(0);
  };

  const handleClick = (index: number) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setMoveCount(prev => prev + 1);

    const result = calculateWinner(newBoard, boardSize, winCondition);

    if (result.winner) {
      setWinner(result.winner);
      setLastWinner(result.winner);
      setWinningLine(result.line);
      setScores(prev => ({ ...prev, [result.winner as 'X' | 'O']: prev[result.winner as 'X' | 'O'] + 1 }));

      // Update stats and achievements
      if (stats) {
        const duration = Math.floor((Date.now() - gameStartTime) / 1000);
        const moves = moveCount + 1;
        const newStats = updateStatsAfterGame(stats, result.winner, winCondition, duration);
        setStats(newStats);
        saveStats(newStats);
        addGameToHistory(result.winner, winCondition, duration, moves);
        setHistory(loadHistory());

        const { achievements: updatedAchievements, newlyUnlocked } = checkAchievements(
          newStats,
          achievements,
          duration
        );
        setAchievements(updatedAchievements);
        saveAchievements(updatedAchievements);

        newlyUnlocked.forEach((achievement) => {
          toast(<AchievementToast achievement={achievement} />, { duration: 5000 });
        });
      }

      setTimeout(() => setShowWinnerDialog(true), 500);
    } else if (isBoardFull(newBoard)) {
      setWinner('Draw');
      setLastWinner('Draw');
      setScores(prev => ({ ...prev, draws: prev.draws + 1 }));

      // Update stats for draw
      if (stats) {
        const duration = Math.floor((Date.now() - gameStartTime) / 1000);
        const moves = moveCount + 1;
        const newStats = updateStatsAfterGame(stats, 'Draw', winCondition, duration);
        setStats(newStats);
        saveStats(newStats);
        addGameToHistory('Draw', winCondition, duration, moves);
        setHistory(loadHistory());

        const { achievements: updatedAchievements, newlyUnlocked } = checkAchievements(
          newStats,
          achievements,
          duration
        );
        setAchievements(updatedAchievements);
        saveAchievements(updatedAchievements);

        newlyUnlocked.forEach((achievement) => {
          toast(<AchievementToast achievement={achievement} />, { duration: 5000 });
        });
      }

      setTimeout(() => setShowWinnerDialog(true), 500);
    } else {
      setIsXNext(!isXNext);
    }
  };

  const resetBoard = () => {
    setBoard(Array(boardSize * boardSize).fill(null));
    setIsXNext(true);
    setWinner(null);
    setWinningLine([]);
    setGameStartTime(Date.now());
    setMoveCount(0);
  };

  const backToMenu = () => {
    setGameStarted(false);
    setBoard(Array(boardSize * boardSize).fill(null));
    setIsXNext(true);
    setWinner(null);
    setLastWinner(null);
    setWinningLine([]);
    setScores({ X: 0, O: 0, draws: 0 });
  };

  const handleWinnerDialogAction = (action: 'menu' | 'again') => {
    setShowWinnerDialog(false);
    if (action === 'menu') {
      backToMenu();
    } else {
      resetBoard();
    }
  };

  const state: GameState = {
    winCondition,
    boardSize,
    board,
    isXNext,
    winner,
    lastWinner,
    winningLine,
    gameStarted,
    scores,
    showWinnerDialog,
    gameStartTime,
    moveCount,
    stats,
    achievements,
    history,
  };

  const actions: GameActions = {
    startGame,
    handleClick,
    resetBoard,
    backToMenu,
    handleWinnerDialogAction,
    setShowWinnerDialog,
  };

  return [state, actions];
}

