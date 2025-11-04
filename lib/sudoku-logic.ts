/**
 * Sudoku game logic
 */

export type Difficulty = 'easy' | 'medium' | 'hard';
export type CellColor = 'none' | 'red' | 'blue' | 'green' | 'yellow' | 'purple' | 'orange';

export interface Cell {
  value: number; // 0 = empty, 1-9 = filled
  isFixed: boolean; // true if it's part of the initial puzzle
  isValid: boolean; // true if the current value doesn't violate rules
  notes: number[]; // for note-taking mode
  color: CellColor; // for color marking cells
}

export interface SudokuBoard {
  cells: Cell[];
  difficulty: Difficulty;
}

export const DIFFICULTY_CONFIG = {
  easy: { cellsToRemove: 35 }, // ~35 empty cells
  medium: { cellsToRemove: 45 }, // ~45 empty cells
  hard: { cellsToRemove: 55 }, // ~55 empty cells
};

/**
 * Create an empty Sudoku board
 */
export function createEmptyBoard(): Cell[] {
  return Array(81).fill(null).map(() => ({
    value: 0,
    isFixed: false,
    isValid: true,
    notes: [],
    color: 'none' as CellColor,
  }));
}

/**
 * Generate a complete valid Sudoku solution
 */
export function generateSolution(): number[] {
  const board = Array(81).fill(0);
  fillBoard(board);
  return board;
}

/**
 * Fill the board using backtracking
 */
function fillBoard(board: number[]): boolean {
  const emptyIndex = board.findIndex(val => val === 0);
  if (emptyIndex === -1) return true; // Board is complete

  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5);
  
  for (const num of numbers) {
    if (isValidPlacement(board, emptyIndex, num)) {
      board[emptyIndex] = num;
      if (fillBoard(board)) return true;
      board[emptyIndex] = 0;
    }
  }
  
  return false;
}

/**
 * Check if placing a number at an index is valid
 */
export function isValidPlacement(board: number[], index: number, num: number): boolean {
  if (num === 0) return true; // Empty cell is always valid
  
  const row = Math.floor(index / 9);
  const col = index % 9;
  
  // Check row
  for (let c = 0; c < 9; c++) {
    if (c !== col && board[row * 9 + c] === num) return false;
  }
  
  // Check column
  for (let r = 0; r < 9; r++) {
    if (r !== row && board[r * 9 + col] === num) return false;
  }
  
  // Check 3x3 box
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if ((r !== row || c !== col) && board[r * 9 + c] === num) return false;
    }
  }
  
  return true;
}

/**
 * Generate a Sudoku puzzle by removing cells from a complete solution
 * Uses a balanced approach to ensure even distribution across rows, columns, and boxes
 */
export function generatePuzzle(difficulty: Difficulty): Cell[] {
  const solution = generateSolution();
  const cells = solution.map(value => ({
    value,
    isFixed: true,
    isValid: true,
    notes: [],
    color: 'none' as CellColor,
  }));

  const cellsToRemove = DIFFICULTY_CONFIG[difficulty].cellsToRemove;

  // Calculate min and max clues per row/col/box
  const targetPerGroup = cellsToRemove / 9;
  const minCluesPerGroup = Math.max(2, Math.floor(9 - targetPerGroup - 1)); // At least 2 clues per row/col/box
  const maxRemovalsPerGroup = 9 - minCluesPerGroup; // Max cells to remove per row/col/box

  // Track how many cells removed from each row, column, and box
  const rowRemovals = Array(9).fill(0);
  const colRemovals = Array(9).fill(0);
  const boxRemovals = Array(9).fill(0);
  const removed = new Set<number>();

  // Create a list of all cell indices and shuffle
  const allIndices = Array.from({ length: 81 }, (_, i) => i);

  // Strategy: Remove cells in rounds to ensure even distribution
  let attempts = 0;
  const maxAttempts = cellsToRemove * 10; // Prevent infinite loops

  while (removed.size < cellsToRemove && attempts < maxAttempts) {
    attempts++;

    // Shuffle indices for this round
    const shuffled = [...allIndices].sort(() => Math.random() - 0.5);

    for (const index of shuffled) {
      if (removed.size >= cellsToRemove) break;
      if (removed.has(index)) continue;

      const row = Math.floor(index / 9);
      const col = index % 9;
      const box = Math.floor(row / 3) * 3 + Math.floor(col / 3);

      // Check if we can remove this cell without violating constraints
      if (rowRemovals[row] < maxRemovalsPerGroup &&
          colRemovals[col] < maxRemovalsPerGroup &&
          boxRemovals[box] < maxRemovalsPerGroup) {

        // Additional check: ensure we're not creating too much imbalance
        const maxCurrent = Math.max(...rowRemovals, ...colRemovals, ...boxRemovals);
        const minCurrent = Math.min(...rowRemovals, ...colRemovals, ...boxRemovals);

        // Only remove if it doesn't create too much imbalance (difference > 3)
        if (maxCurrent - minCurrent < 3 ||
            (rowRemovals[row] <= maxCurrent - 1 &&
             colRemovals[col] <= maxCurrent - 1 &&
             boxRemovals[box] <= maxCurrent - 1)) {

          removed.add(index);
          rowRemovals[row]++;
          colRemovals[col]++;
          boxRemovals[box]++;
        }
      }
    }
  }

  // If we couldn't remove enough cells (rare), force remove remaining with relaxed constraints
  if (removed.size < cellsToRemove) {
    const remaining = allIndices
      .filter(i => !removed.has(i))
      .sort(() => Math.random() - 0.5);

    for (const index of remaining) {
      if (removed.size >= cellsToRemove) break;

      const row = Math.floor(index / 9);
      const col = index % 9;
      const box = Math.floor(row / 3) * 3 + Math.floor(col / 3);

      // Still enforce minimum clues
      if (rowRemovals[row] < maxRemovalsPerGroup &&
          colRemovals[col] < maxRemovalsPerGroup &&
          boxRemovals[box] < maxRemovalsPerGroup) {
        removed.add(index);
        rowRemovals[row]++;
        colRemovals[col]++;
        boxRemovals[box]++;
      }
    }
  }

  // Apply removals
  removed.forEach(index => {
    cells[index].value = 0;
    cells[index].isFixed = false;
  });

  return cells;
}

/**
 * Validate the entire board
 */
export function validateBoard(cells: Cell[]): Cell[] {
  const board = cells.map(cell => cell.value);
  
  return cells.map((cell, index) => {
    if (cell.value === 0) {
      return { ...cell, isValid: true };
    }
    
    const isValid = isValidPlacement(board, index, cell.value);
    return { ...cell, isValid };
  });
}

/**
 * Check if the puzzle is solved
 */
export function isSolved(cells: Cell[]): boolean {
  // Check if all cells are filled
  if (cells.some(cell => cell.value === 0)) return false;
  
  // Check if all cells are valid
  const validatedCells = validateBoard(cells);
  return validatedCells.every(cell => cell.isValid);
}

/**
 * Get hint - find an empty cell and fill it with the correct value
 */
export function getHint(cells: Cell[]): number | null {
  const emptyCells = cells
    .map((cell, index) => ({ cell, index }))
    .filter(({ cell }) => !cell.isFixed && cell.value === 0);
  
  if (emptyCells.length === 0) return null;
  
  // Return a random empty cell index
  const randomIndex = Math.floor(Math.random() * emptyCells.length);
  return emptyCells[randomIndex].index;
}

/**
 * Solve the puzzle using backtracking (for hint system)
 */
export function solvePuzzle(cells: Cell[]): number[] {
  const board = cells.map(cell => cell.value);
  fillBoard(board);
  return board;
}

/**
 * Get conflicting cells for a given index
 */
export function getConflictingCells(cells: Cell[], index: number): number[] {
  const cell = cells[index];
  if (cell.value === 0) return [];
  
  const conflicts: number[] = [];
  const row = Math.floor(index / 9);
  const col = index % 9;
  
  // Check row
  for (let c = 0; c < 9; c++) {
    const idx = row * 9 + c;
    if (idx !== index && cells[idx].value === cell.value) {
      conflicts.push(idx);
    }
  }
  
  // Check column
  for (let r = 0; r < 9; r++) {
    const idx = r * 9 + col;
    if (idx !== row * 9 + col && cells[idx].value === cell.value) {
      conflicts.push(idx);
    }
  }
  
  // Check 3x3 box
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      const idx = r * 9 + c;
      if (idx !== index && cells[idx].value === cell.value) {
        conflicts.push(idx);
      }
    }
  }
  
  return [...new Set(conflicts)];
}

