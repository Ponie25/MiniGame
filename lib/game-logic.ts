/**
 * Pure functions for game logic calculations
 */

export type Player = 'X' | 'O' | null;
export type WinCondition = 3 | 4 | 5;

export interface WinResult {
  winner: Player | null;
  line: number[];
}

/**
 * Calculate the winner of the game
 */
export function calculateWinner(
  squares: Player[],
  boardSize: number,
  winCondition: WinCondition
): WinResult {
  const size = boardSize;
  const winLength = winCondition;

  // Check rows
  for (let row = 0; row < size; row++) {
    for (let col = 0; col <= size - winLength; col++) {
      const line = Array.from({ length: winLength }, (_, i) => row * size + col + i);
      const values = line.map(i => squares[i]);
      if (values[0] && values.every(v => v === values[0])) {
        return { winner: values[0], line };
      }
    }
  }

  // Check columns
  for (let col = 0; col < size; col++) {
    for (let row = 0; row <= size - winLength; row++) {
      const line = Array.from({ length: winLength }, (_, i) => (row + i) * size + col);
      const values = line.map(i => squares[i]);
      if (values[0] && values.every(v => v === values[0])) {
        return { winner: values[0], line };
      }
    }
  }

  // Check diagonals (top-left to bottom-right)
  for (let row = 0; row <= size - winLength; row++) {
    for (let col = 0; col <= size - winLength; col++) {
      const line = Array.from({ length: winLength }, (_, i) => (row + i) * size + col + i);
      const values = line.map(i => squares[i]);
      if (values[0] && values.every(v => v === values[0])) {
        return { winner: values[0], line };
      }
    }
  }

  // Check diagonals (top-right to bottom-left)
  for (let row = 0; row <= size - winLength; row++) {
    for (let col = winLength - 1; col < size; col++) {
      const line = Array.from({ length: winLength }, (_, i) => (row + i) * size + col - i);
      const values = line.map(i => squares[i]);
      if (values[0] && values.every(v => v === values[0])) {
        return { winner: values[0], line };
      }
    }
  }

  return { winner: null, line: [] };
}

/**
 * Check if the board is full (draw condition)
 */
export function isBoardFull(squares: Player[]): boolean {
  return squares.every(square => square !== null);
}

/**
 * Get board size based on win condition
 */
export function getBoardSize(winCondition: WinCondition): number {
  const sizeMap: Record<WinCondition, number> = {
    3: 7,
    4: 8,
    5: 9,
  };
  return sizeMap[winCondition];
}

