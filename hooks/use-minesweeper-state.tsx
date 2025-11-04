/**
 * Custom hook for managing Minesweeper game state
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Cell,
  Difficulty,
  DIFFICULTY_CONFIG,
  createEmptyBoard,
  placeMines,
  revealCell,
  toggleFlag,
  checkWin,
  checkLoss,
  revealAllMines,
  countFlags,
  chordClick,
} from '@/lib/minesweeper-logic';
import {
  MinesweeperStats,
  MinesweeperAchievement,
  MinesweeperGameHistory,
  getInitialStats,
  getInitialAchievements,
  getGameHistory,
  updateStats,
  checkAchievements,
  addGameToHistory,
} from '@/lib/minesweeper-data';

export interface MinesweeperGameState {
  difficulty: Difficulty;
  board: Cell[];
  rows: number;
  cols: number;
  totalMines: number;
  gameStarted: boolean;
  gameOver: boolean;
  gameWon: boolean;
  firstClick: boolean;
  timer: number;
  timerInterval: NodeJS.Timeout | null;
  showGameOverDialog: boolean;
  stats: MinesweeperStats | null;
  achievements: MinesweeperAchievement[];
  history: MinesweeperGameHistory[];
}

export function useMinesweeperState() {
  const [state, setState] = useState<MinesweeperGameState>(() => {
    const config = DIFFICULTY_CONFIG.easy;
    return {
      difficulty: 'easy',
      board: createEmptyBoard(config.rows, config.cols),
      rows: config.rows,
      cols: config.cols,
      totalMines: config.mines,
      gameStarted: false,
      gameOver: false,
      gameWon: false,
      firstClick: true,
      timer: 0,
      timerInterval: null,
      showGameOverDialog: false,
      stats: null,
      achievements: [],
      history: [],
    };
  });

  // Load stats, achievements, and history on mount
  useEffect(() => {
    setState((prev) => ({
      ...prev,
      stats: getInitialStats(),
      achievements: getInitialAchievements(),
      history: getGameHistory(),
    }));
  }, []);

  // Timer effect - only runs after first click
  useEffect(() => {
    if (state.gameStarted && !state.gameOver && !state.firstClick) {
      const interval = setInterval(() => {
        setState((prev) => ({ ...prev, timer: prev.timer + 1 }));
      }, 1000);

      setState((prev) => ({ ...prev, timerInterval: interval }));

      return () => clearInterval(interval);
    } else if (state.timerInterval) {
      clearInterval(state.timerInterval);
      setState((prev) => ({ ...prev, timerInterval: null }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.gameStarted, state.gameOver, state.firstClick]);

  /**
   * Start a new game with selected difficulty
   */
  const startGame = useCallback((difficulty: Difficulty) => {
    const config = DIFFICULTY_CONFIG[difficulty];
    setState({
      difficulty,
      board: createEmptyBoard(config.rows, config.cols),
      rows: config.rows,
      cols: config.cols,
      totalMines: config.mines,
      gameStarted: true, // Changed to true so board shows immediately
      gameOver: false,
      gameWon: false,
      firstClick: true,
      timer: 0,
      timerInterval: null,
      showGameOverDialog: false,
      stats: getInitialStats(),
      achievements: getInitialAchievements(),
      history: getGameHistory(),
    });
  }, []);

  /**
   * Handle game end (win or loss)
   */
  const handleGameEnd = useCallback((
    currentState: MinesweeperGameState,
    finalBoard: Cell[],
    won: boolean
  ) => {
    if (!currentState.stats) return;

    const flagsUsed = countFlags(finalBoard);
    const cellsRevealed = finalBoard.filter((c) => c.state === 'revealed').length;
    const isPerfect = won && flagsUsed === currentState.totalMines;

    // Update stats
    const newStats = updateStats(
      currentState.stats,
      currentState.difficulty,
      won ? 'win' : 'loss',
      currentState.timer,
      flagsUsed,
      cellsRevealed,
      isPerfect
    );

    // Check achievements
    const { achievements: newAchievements, newlyUnlocked } = checkAchievements(
      currentState.achievements,
      newStats,
      {
        difficulty: currentState.difficulty,
        result: won ? 'win' : 'loss',
        duration: currentState.timer,
        isPerfect,
      }
    );

    // Add to history
    const newHistory = addGameToHistory(
      currentState.difficulty,
      won ? 'win' : 'loss',
      currentState.timer,
      flagsUsed,
      cellsRevealed
    );

    // Update state
    setState((prev) => ({
      ...prev,
      stats: newStats,
      achievements: newAchievements,
      history: newHistory,
    }));

    // Show achievement toasts
    if (typeof window !== 'undefined') {
      newlyUnlocked.forEach((achievement) => {
        setTimeout(() => {
          const event = new CustomEvent('achievement-unlocked', {
            detail: achievement,
          });
          window.dispatchEvent(event);
        }, 500);
      });
    }
  }, []);

  /**
   * Handle cell click (reveal)
   */
  const handleCellClick = useCallback(
    (index: number) => {
      if (state.gameOver || state.board[index].state !== 'hidden') return;

      setState((prev) => {
        let newBoard = [...prev.board];

        // First click - place mines and start timer
        if (prev.firstClick) {
          newBoard = placeMines(newBoard, prev.rows, prev.cols, prev.totalMines, index);
          newBoard = revealCell(newBoard, index, prev.rows, prev.cols);

          return {
            ...prev,
            board: newBoard,
            gameStarted: true,
            firstClick: false,
          };
        }

        // Reveal the cell
        newBoard = revealCell(newBoard, index, prev.rows, prev.cols);

        // Check for loss
        if (checkLoss(newBoard)) {
          newBoard = revealAllMines(newBoard);
          handleGameEnd(prev, newBoard, false);
          return {
            ...prev,
            board: newBoard,
            gameOver: true,
            gameWon: false,
            showGameOverDialog: true,
          };
        }

        // Check for win
        if (checkWin(newBoard)) {
          handleGameEnd(prev, newBoard, true);
          return {
            ...prev,
            board: newBoard,
            gameOver: true,
            gameWon: true,
            showGameOverDialog: true,
          };
        }

        return { ...prev, board: newBoard };
      });
    },
    [state.gameOver, state.board, handleGameEnd]
  );

  /**
   * Handle cell right-click (flag)
   */
  const handleCellRightClick = useCallback(
    (index: number, e?: React.MouseEvent) => {
      if (e) e.preventDefault();
      if (state.gameOver) return;

      setState((prev) => {
        const newBoard = toggleFlag(prev.board, index);
        return { ...prev, board: newBoard };
      });
    },
    [state.gameOver]
  );

  /**
   * Handle chord click (middle click or ctrl+click)
   */
  const handleChordClick = useCallback(
    (index: number) => {
      if (state.gameOver) return;

      setState((prev) => {
        let newBoard = chordClick(prev.board, index, prev.rows, prev.cols);

        // Check for loss
        if (checkLoss(newBoard)) {
          newBoard = revealAllMines(newBoard);
          handleGameEnd(prev, newBoard, false);
          return {
            ...prev,
            board: newBoard,
            gameOver: true,
            gameWon: false,
            showGameOverDialog: true,
          };
        }

        // Check for win
        if (checkWin(newBoard)) {
          handleGameEnd(prev, newBoard, true);
          return {
            ...prev,
            board: newBoard,
            gameOver: true,
            gameWon: true,
            showGameOverDialog: true,
          };
        }

        return { ...prev, board: newBoard };
      });
    },
    [state.gameOver, handleGameEnd]
  );

  /**
   * Restart the current game
   */
  const restartGame = useCallback(() => {
    setState((prev) => ({
      ...prev,
      board: createEmptyBoard(prev.rows, prev.cols),
      gameStarted: false,
      gameOver: false,
      gameWon: false,
      firstClick: true,
      timer: 0,
      showGameOverDialog: false,
    }));
  }, []);

  /**
   * Back to menu
   */
  const backToMenu = useCallback(() => {
    setState((prev) => {
      if (prev.timerInterval) {
        clearInterval(prev.timerInterval);
      }
      const config = DIFFICULTY_CONFIG.easy;
      return {
        difficulty: 'easy',
        board: createEmptyBoard(config.rows, config.cols),
        rows: config.rows,
        cols: config.cols,
        totalMines: config.mines,
        gameStarted: false,
        gameOver: false,
        gameWon: false,
        firstClick: true,
        timer: 0,
        timerInterval: null,
        showGameOverDialog: false,
        stats: prev.stats,
        achievements: prev.achievements,
        history: prev.history,
      };
    });
  }, []);

  /**
   * Close game over dialog
   */
  const closeGameOverDialog = useCallback(() => {
    setState((prev) => ({ ...prev, showGameOverDialog: false }));
  }, []);

  /**
   * Get remaining flags count
   */
  const getRemainingFlags = useCallback(() => {
    return state.totalMines - countFlags(state.board);
  }, [state.totalMines, state.board]);

  return {
    state,
    startGame,
    handleCellClick,
    handleCellRightClick,
    handleChordClick,
    restartGame,
    backToMenu,
    closeGameOverDialog,
    getRemainingFlags,
  };
}

