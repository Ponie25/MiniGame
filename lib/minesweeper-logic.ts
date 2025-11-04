/**
 * Pure functions for Minesweeper game logic
 */

export type CellState = 'hidden' | 'revealed' | 'flagged';

export interface Cell {
  isMine: boolean;
  adjacentMines: number;
  state: CellState;
  row: number;
  col: number;
}

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface BoardConfig {
  rows: number;
  cols: number;
  mines: number;
}

export const DIFFICULTY_CONFIG: Record<Difficulty, BoardConfig> = {
  easy: { rows: 9, cols: 9, mines: 10 },
  medium: { rows: 16, cols: 16, mines: 40 },
  hard: { rows: 16, cols: 30, mines: 99 },
};

/**
 * Create an empty board with no mines
 */
export function createEmptyBoard(rows: number, cols: number): Cell[] {
  const board: Cell[] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      board.push({
        isMine: false,
        adjacentMines: 0,
        state: 'hidden',
        row,
        col,
      });
    }
  }
  return board;
}

/**
 * Place mines on the board, avoiding the first clicked cell
 */
export function placeMines(
  board: Cell[],
  rows: number,
  cols: number,
  mineCount: number,
  firstClickIndex: number
): Cell[] {
  const newBoard = [...board];
  const totalCells = rows * cols;
  const availableIndices = Array.from({ length: totalCells }, (_, i) => i).filter(
    (i) => i !== firstClickIndex
  );

  // Shuffle and pick mine positions
  for (let i = availableIndices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [availableIndices[i], availableIndices[j]] = [availableIndices[j], availableIndices[i]];
  }

  const mineIndices = availableIndices.slice(0, mineCount);

  // Place mines
  mineIndices.forEach((index) => {
    newBoard[index] = { ...newBoard[index], isMine: true };
  });

  // Calculate adjacent mines for each cell
  return calculateAdjacentMines(newBoard, rows, cols);
}

/**
 * Calculate the number of adjacent mines for each cell
 */
export function calculateAdjacentMines(board: Cell[], rows: number, cols: number): Cell[] {
  const newBoard = [...board];

  for (let i = 0; i < board.length; i++) {
    if (board[i].isMine) continue;

    const { row, col } = board[i];
    let count = 0;

    // Check all 8 adjacent cells
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;

        const newRow = row + dr;
        const newCol = col + dc;

        if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols) {
          const adjacentIndex = newRow * cols + newCol;
          if (board[adjacentIndex].isMine) {
            count++;
          }
        }
      }
    }

    newBoard[i] = { ...newBoard[i], adjacentMines: count };
  }

  return newBoard;
}

/**
 * Reveal a cell and recursively reveal adjacent empty cells
 */
export function revealCell(
  board: Cell[],
  index: number,
  rows: number,
  cols: number
): Cell[] {
  const newBoard = [...board];
  const cell = newBoard[index];

  // Don't reveal if already revealed or flagged
  if (cell.state !== 'hidden') return newBoard;

  // Reveal the cell
  newBoard[index] = { ...cell, state: 'revealed' };

  // If it's a mine, game over
  if (cell.isMine) return newBoard;

  // If it has adjacent mines, stop here
  if (cell.adjacentMines > 0) return newBoard;

  // Recursively reveal adjacent cells (flood fill)
  const { row, col } = cell;
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;

      const newRow = row + dr;
      const newCol = col + dc;

      if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols) {
        const adjacentIndex = newRow * cols + newCol;
        if (newBoard[adjacentIndex].state === 'hidden') {
          newBoard.splice(0, newBoard.length, ...revealCell(newBoard, adjacentIndex, rows, cols));
        }
      }
    }
  }

  return newBoard;
}

/**
 * Toggle flag on a cell
 */
export function toggleFlag(board: Cell[], index: number): Cell[] {
  const newBoard = [...board];
  const cell = newBoard[index];

  if (cell.state === 'revealed') return newBoard;

  newBoard[index] = {
    ...cell,
    state: cell.state === 'flagged' ? 'hidden' : 'flagged',
  };

  return newBoard;
}

/**
 * Check if the game is won (all non-mine cells revealed)
 */
export function checkWin(board: Cell[]): boolean {
  return board.every((cell) => {
    if (cell.isMine) return cell.state === 'hidden' || cell.state === 'flagged';
    return cell.state === 'revealed';
  });
}

/**
 * Check if the game is lost (mine revealed)
 */
export function checkLoss(board: Cell[]): boolean {
  return board.some((cell) => cell.isMine && cell.state === 'revealed');
}

/**
 * Reveal all mines (for game over)
 */
export function revealAllMines(board: Cell[]): Cell[] {
  return board.map((cell) => {
    if (cell.isMine && cell.state !== 'flagged') {
      return { ...cell, state: 'revealed' as CellState };
    }
    return cell;
  });
}

/**
 * Count remaining flags
 */
export function countFlags(board: Cell[]): number {
  return board.filter((cell) => cell.state === 'flagged').length;
}

/**
 * Get cell index from row and col
 */
export function getCellIndex(row: number, col: number, cols: number): number {
  return row * cols + col;
}

/**
 * Chord click - reveal adjacent cells if flags match adjacent mines
 */
export function chordClick(
  board: Cell[],
  index: number,
  rows: number,
  cols: number
): Cell[] {
  const cell = board[index];

  // Only chord on revealed cells with adjacent mines
  if (cell.state !== 'revealed' || cell.adjacentMines === 0) return board;

  const { row, col } = cell;
  let flagCount = 0;
  const adjacentHiddenCells: number[] = [];

  // Count adjacent flags and collect hidden cells
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;

      const newRow = row + dr;
      const newCol = col + dc;

      if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols) {
        const adjacentIndex = newRow * cols + newCol;
        const adjacentCell = board[adjacentIndex];

        if (adjacentCell.state === 'flagged') {
          flagCount++;
        } else if (adjacentCell.state === 'hidden') {
          adjacentHiddenCells.push(adjacentIndex);
        }
      }
    }
  }

  // If flag count matches adjacent mines, reveal all hidden adjacent cells
  if (flagCount === cell.adjacentMines) {
    let newBoard = [...board];
    adjacentHiddenCells.forEach((cellIndex) => {
      newBoard = revealCell(newBoard, cellIndex, rows, cols);
    });
    return newBoard;
  }

  return board;
}

