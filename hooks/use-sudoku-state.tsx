/**
 * Custom hook for managing Sudoku game state
 */

'use client';

import { useState, useCallback, useEffect } from 'react';
import { toast } from 'sonner';
import {
  Cell,
  CellColor,
  Difficulty,
  generatePuzzle,
  validateBoard,
  isSolved,
  solvePuzzle,
} from '@/lib/sudoku-logic';
import {
  SudokuStats,
  SudokuAchievement,
  GameHistory,
  getInitialStats,
  getInitialAchievements,
  getGameHistory,
  saveStats,
  saveAchievements,
  saveGameHistory,
  updateStatsAfterGame,
  checkAchievements,
} from '@/lib/sudoku-data';

interface SudokuState {
  difficulty: Difficulty | null;
  cells: Cell[];
  solution: number[];
  selectedCell: number | null;
  noteMode: boolean;
  gameStarted: boolean;
  gameOver: boolean;
  gameWon: boolean;
  timer: number;
  timerInterval: NodeJS.Timeout | null;
  hintsUsed: number;
  mistakes: number;
  showGameOverDialog: boolean;
  stats: SudokuStats;
  achievements: SudokuAchievement[];
  history: GameHistory[];
}

export function useSudokuState() {
  const [state, setState] = useState<SudokuState>({
    difficulty: null,
    cells: [],
    solution: [],
    selectedCell: null,
    noteMode: false,
    gameStarted: false,
    gameOver: false,
    gameWon: false,
    timer: 0,
    timerInterval: null,
    hintsUsed: 0,
    mistakes: 0,
    showGameOverDialog: false,
    stats: getInitialStats(),
    achievements: getInitialAchievements(),
    history: getGameHistory(),
  });

  // Timer effect
  useEffect(() => {
    if (state.gameStarted && !state.gameOver) {
      const interval = setInterval(() => {
        setState(prev => ({ ...prev, timer: prev.timer + 1 }));
      }, 1000);

      setState(prev => ({ ...prev, timerInterval: interval }));

      return () => clearInterval(interval);
    } else if (state.timerInterval) {
      clearInterval(state.timerInterval);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.gameStarted, state.gameOver]);

  // Start a new game
  const startGame = useCallback((difficulty: Difficulty) => {
    const cells = generatePuzzle(difficulty);
    const solution = solvePuzzle(cells);
    
    setState({
      difficulty,
      cells,
      solution,
      selectedCell: null,
      noteMode: false,
      gameStarted: true,
      gameOver: false,
      gameWon: false,
      timer: 0,
      timerInterval: null,
      hintsUsed: 0,
      mistakes: 0,
      showGameOverDialog: false,
      stats: getInitialStats(),
      achievements: getInitialAchievements(),
      history: getGameHistory(),
    });
  }, []);

  // Select a cell
  const selectCell = useCallback((index: number) => {
    setState(prev => ({
      ...prev,
      selectedCell: prev.selectedCell === index ? null : index,
    }));
  }, []);

  // Toggle note mode
  const toggleNoteMode = useCallback(() => {
    setState(prev => ({ ...prev, noteMode: !prev.noteMode }));
  }, []);

  // Set selected color - applies to currently selected cell
  const setSelectedColor = useCallback((color: CellColor) => {
    setState(prev => {
      // If no cell is selected, just return
      if (prev.selectedCell === null) {
        return prev;
      }

      // Apply color to the selected cell
      const newCells = prev.cells.map((c, i) => {
        if (i === prev.selectedCell) {
          // Toggle color: if cell already has this color, remove it
          return { ...c, color: c.color === color ? 'none' : color };
        }
        return c;
      });

      return { ...prev, cells: newCells };
    });
  }, []);

  // Set cell value
  const setCellValue = useCallback((value: number) => {
    setState(prev => {
      if (prev.selectedCell === null) return prev;
      if (prev.cells[prev.selectedCell].isFixed) return prev;
      if (prev.gameOver) return prev;

      const newCells = prev.cells.map((c, i) => {
        if (i === prev.selectedCell) {
          return { ...c }; // Create a new cell object
        }
        return c;
      });
      const cell = newCells[prev.selectedCell];

      if (prev.noteMode) {
        // Toggle note (only on empty cells)
        if (cell.value !== 0) return prev;

        if (cell.notes.includes(value)) {
          cell.notes = cell.notes.filter(n => n !== value);
        } else {
          cell.notes = [...cell.notes, value].sort();
        }

        return {
          ...prev,
          cells: newCells,
        };
      } else {
        // Set value
        cell.value = value;
        cell.notes = []; // Clear notes when setting value

        // Check if it's correct
        let newMistakes = prev.mistakes;
        if (value !== 0 && value !== prev.solution[prev.selectedCell]) {
          newMistakes++;
          toast.error('Incorrect!', {
            description: 'That number doesn\'t fit here.',
          });
        }

        // Validate board
        const validatedCells = validateBoard(newCells);
        
        // Check if solved
        const solved = isSolved(validatedCells);
        
        if (solved) {
          // Game won!
          const newStats = updateStatsAfterGame(
            prev.stats,
            prev.difficulty!,
            prev.timer,
            prev.hintsUsed,
            newMistakes,
            true
          );
          
          const newHistory: GameHistory = {
            difficulty: prev.difficulty!,
            duration: prev.timer,
            hintsUsed: prev.hintsUsed,
            mistakes: newMistakes,
            completed: true,
            timestamp: new Date().toISOString(),
          };
          
          const updatedHistory = [...prev.history, newHistory];
          
          const { achievements: newAchievements, newlyUnlocked } = checkAchievements(
            prev.achievements,
            newStats,
            prev.difficulty!,
            prev.timer,
            prev.hintsUsed,
            newMistakes,
            true,
            updatedHistory
          );
          
          saveStats(newStats);
          saveAchievements(newAchievements);
          saveGameHistory(updatedHistory);
          
          // Show achievement toasts
          newlyUnlocked.forEach(achievement => {
            toast.success('Achievement Unlocked!', {
              description: `${achievement.title}: ${achievement.description}`,
            });
          });
          
          return {
            ...prev,
            cells: validatedCells,
            gameOver: true,
            gameWon: true,
            showGameOverDialog: true,
            mistakes: newMistakes,
            stats: newStats,
            achievements: newAchievements,
            history: updatedHistory,
          };
        }
        
        return {
          ...prev,
          cells: validatedCells,
          mistakes: newMistakes,
        };
      }
    });
  }, []);

  // Clear cell
  const clearCell = useCallback(() => {
    setState(prev => {
      if (prev.selectedCell === null) return prev;
      if (prev.cells[prev.selectedCell].isFixed) return prev;
      if (prev.gameOver) return prev;

      const newCells = [...prev.cells];
      newCells[prev.selectedCell].value = 0;
      newCells[prev.selectedCell].notes = [];

      const validatedCells = validateBoard(newCells);

      return { ...prev, cells: validatedCells };
    });
  }, []);

  // Get hint
  const getHint = useCallback(() => {
    setState(prev => {
      if (prev.gameOver) return prev;

      // If a cell is selected and it's empty, fill it with the solution
      // Otherwise, find first empty cell and fill with solution
      let hintIndex = -1;

      if (prev.selectedCell !== null &&
          !prev.cells[prev.selectedCell].isFixed &&
          prev.cells[prev.selectedCell].value === 0) {
        hintIndex = prev.selectedCell;
      } else {
        hintIndex = prev.cells.findIndex(cell => !cell.isFixed && cell.value === 0);
      }

      if (hintIndex === -1) return prev;

      const newCells = prev.cells.map((c, i) => {
        if (i === hintIndex) {
          return { ...c, value: prev.solution[hintIndex], notes: [] };
        }
        return c;
      });

      const validatedCells = validateBoard(newCells);
      const solved = isSolved(validatedCells);

      toast.success('Hint used!', {
        description: 'A cell has been filled for you.',
      });

      if (solved) {
        // Game won with hint
        const newStats = updateStatsAfterGame(
          prev.stats,
          prev.difficulty!,
          prev.timer,
          prev.hintsUsed + 1,
          prev.mistakes,
          true
        );
        
        const newHistory: GameHistory = {
          difficulty: prev.difficulty!,
          duration: prev.timer,
          hintsUsed: prev.hintsUsed + 1,
          mistakes: prev.mistakes,
          completed: true,
          timestamp: new Date().toISOString(),
        };
        
        const updatedHistory = [...prev.history, newHistory];
        
        const { achievements: newAchievements, newlyUnlocked } = checkAchievements(
          prev.achievements,
          newStats,
          prev.difficulty!,
          prev.timer,
          prev.hintsUsed + 1,
          prev.mistakes,
          true,
          updatedHistory
        );
        
        saveStats(newStats);
        saveAchievements(newAchievements);
        saveGameHistory(updatedHistory);
        
        newlyUnlocked.forEach(achievement => {
          toast.success('Achievement Unlocked!', {
            description: `${achievement.title}: ${achievement.description}`,
          });
        });
        
        return {
          ...prev,
          cells: validatedCells,
          gameOver: true,
          gameWon: true,
          showGameOverDialog: true,
          hintsUsed: prev.hintsUsed + 1,
          stats: newStats,
          achievements: newAchievements,
          history: updatedHistory,
        };
      }

      return {
        ...prev,
        cells: validatedCells,
        hintsUsed: prev.hintsUsed + 1,
        selectedCell: hintIndex,
      };
    });
  }, []);

  // Restart game
  const restartGame = useCallback(() => {
    if (state.difficulty) {
      startGame(state.difficulty);
    }
  }, [state.difficulty, startGame]);

  // Back to menu
  const backToMenu = useCallback(() => {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
    }
    setState(prev => ({
      ...prev,
      gameStarted: false,
      difficulty: null,
    }));
  }, [state.timerInterval]);

  // Close game over dialog
  const closeGameOverDialog = useCallback(() => {
    setState(prev => ({ ...prev, showGameOverDialog: false }));
  }, []);

  return {
    state,
    actions: {
      startGame,
      selectCell,
      toggleNoteMode,
      setSelectedColor,
      setCellValue,
      clearCell,
      getHint,
      restartGame,
      backToMenu,
      closeGameOverDialog,
    },
  };
}

