/**
 * Minesweeper game board component
 */

'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, RotateCcw, Flag, Bomb, Timer, BarChart3, MousePointer } from 'lucide-react';
import { Cell, Difficulty } from '@/lib/minesweeper-logic';
import { ThemeToggle } from '../game/theme-toggle';
import { useState } from 'react';

interface MinesweeperBoardProps {
  board: Cell[];
  rows: number;
  cols: number;
  difficulty: Difficulty;
  timer: number;
  remainingFlags: number;
  gameOver: boolean;
  gameWon: boolean;
  onCellClick: (index: number) => void;
  onCellRightClick: (index: number, e?: React.MouseEvent) => void;
  onChordClick: (index: number) => void;
  onRestart: () => void;
  onBackToMenu: () => void;
  onShowStats?: () => void;
}

export function MinesweeperBoard({
  board,
  cols,
  difficulty,
  timer,
  remainingFlags,
  gameOver,
  onCellClick,
  onCellRightClick,
  onChordClick,
  onRestart,
  onBackToMenu,
  onShowStats,
}: MinesweeperBoardProps) {
  // Mode state: 'click' or 'flag'
  const [mode, setMode] = useState<'click' | 'flag'>('click');

  // Format timer as MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Get cell size based on board dimensions
  const getCellSize = () => {
    if (cols <= 9) {
      return 'w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-xs sm:text-sm md:text-base';
    } else if (cols <= 16) {
      return 'w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-xs';
    } else {
      return 'w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-xs';
    }
  };



  // Render cell content
  const renderCellContent = (cell: Cell) => {
    if (cell.state === 'flagged') {
      return <Flag className="w-3 h-3 sm:w-4 sm:h-4 text-red-500" />;
    }

    if (cell.state === 'revealed') {
      if (cell.isMine) {
        return <Bomb className="w-3 h-3 sm:w-4 sm:h-4" />;
      }
      if (cell.adjacentMines > 0) {
        return (
          <span className="font-bold">
            {cell.adjacentMines}
          </span>
        );
      }
    }

    return null;
  };

  // Handle cell interaction
  const handleCellMouseDown = (index: number, e: React.MouseEvent) => {
    e.preventDefault();
    const cell = board[index];

    // Middle click or Ctrl+Left click = chord
    if (e.button === 1 || (e.button === 0 && e.ctrlKey)) {
      onChordClick(index);
    }
    // Right click = flag (always)
    else if (e.button === 2) {
      onCellRightClick(index, e);
    }
    // Left click behavior depends on mode and cell state
    else if (e.button === 0 && !e.ctrlKey) {
      // If cell is revealed with a number, chord click it
      if (cell.state === 'revealed' && cell.adjacentMines > 0) {
        onChordClick(index);
      }
      // If in flag mode, place flag
      else if (mode === 'flag') {
        onCellRightClick(index, e);
      }
      // Otherwise, reveal cell
      else {
        onCellClick(index);
      }
    }
  };

  // Handle touch/click for mobile
  const handleCellClick = (index: number) => {
    const cell = board[index];

    // If cell is revealed with a number, chord click it
    if (cell.state === 'revealed' && cell.adjacentMines > 0) {
      onChordClick(index);
    }
    // If in flag mode, place flag
    else if (mode === 'flag' && cell.state === 'hidden') {
      onCellRightClick(index);
    }
    // Otherwise, reveal cell
    else if (cell.state === 'hidden') {
      onCellClick(index);
    }
  };

  const cellSize = getCellSize();
  const difficultyLabel = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);

  return (
    <div className="min-h-screen flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <Button variant="outline" size="sm" className="sm:h-10" onClick={onBackToMenu}>
            <ArrowLeft className="mr-1 sm:mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Back to Menu</span>
            <span className="sm:hidden">Back</span>
          </Button>
          <Badge variant="outline" className="text-sm sm:text-base px-3 py-1">
            {difficultyLabel}
          </Badge>
          <div className="flex gap-2">
            <ThemeToggle />
            {onShowStats && (
              <Button
                variant="outline"
                size="icon"
                onClick={onShowStats}
              >
                <BarChart3 className="h-5 w-5" />
              </Button>
            )}
          </div>
        </div>

        {/* Game Info Bar */}
        <div className="flex items-center justify-center gap-3 sm:gap-6 mb-3 sm:mb-4">
          <Card className="flex-1 max-w-xs">
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-center justify-center gap-2">
                <Flag className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-xl sm:text-2xl font-bold">{remainingFlags}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="flex-1 max-w-xs">
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-center justify-center gap-2">
                <Timer className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                <span className="text-xl sm:text-2xl font-bold font-mono">{formatTime(timer)}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Game Board */}
        <div className="flex flex-col items-center gap-3 sm:gap-4">
          <Card className="w-full overflow-auto">
            <CardContent className="p-2 sm:p-3 md:p-4 flex justify-center">
              <div
                className="grid gap-0.5 sm:gap-1"
                style={{
                  gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                }}
                onContextMenu={(e) => e.preventDefault()}
              >
                {board.map((cell, index) => {
                  const isRevealed = cell.state === 'revealed';
                  const isClickableNumber = isRevealed && cell.adjacentMines > 0;

                  return (
                    <button
                      key={index}
                      onClick={() => handleCellClick(index)}
                      onMouseDown={(e) => handleCellMouseDown(index, e)}
                      onContextMenu={(e) => e.preventDefault()}
                      disabled={gameOver}
                      className={`
                        ${cellSize}
                        border border-border rounded-sm
                        font-bold transition-all
                        flex items-center justify-center
                        disabled:cursor-not-allowed
                        ${
                          isRevealed
                            ? isClickableNumber
                              ? 'bg-muted hover:bg-primary/20 cursor-pointer active:scale-95'
                              : 'bg-muted'
                            : 'bg-card hover:bg-muted active:scale-95'
                        }
                        ${cell.state === 'flagged' && !gameOver ? 'bg-primary/10' : ''}
                      `}
                    >
                      {renderCellContent(cell)}
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Control Buttons */}
          <div className="flex gap-2 sm:gap-3 w-full max-w-md px-2 sm:px-0">
            <Button
              onClick={() => setMode(mode === 'click' ? 'flag' : 'click')}
              variant={mode === 'flag' ? 'default' : 'outline'}
              className="flex-1"
            >
              {mode === 'click' ? (
                <>
                  <MousePointer className="mr-1 sm:mr-2 h-4 w-4" />
                  Click Mode
                </>
              ) : (
                <>
                  <Flag className="mr-1 sm:mr-2 h-4 w-4" />
                  Flag Mode
                </>
              )}
            </Button>
            <Button onClick={onRestart} variant="outline" className="flex-1">
              <RotateCcw className="mr-1 sm:mr-2 h-4 w-4" />
              Restart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

