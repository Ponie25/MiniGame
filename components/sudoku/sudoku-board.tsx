/**
 * Sudoku game board component
 */

'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, RotateCcw, Timer, Lightbulb, Pencil, Eraser, BarChart3 } from 'lucide-react';
import { Cell, CellColor, Difficulty } from '@/lib/sudoku-logic';
import { ThemeToggle } from '../game/theme-toggle';

interface SudokuBoardProps {
  cells: Cell[];
  difficulty: Difficulty;
  timer: number;
  selectedCell: number | null;
  noteMode: boolean;
  hintsUsed: number;
  mistakes: number;
  gameOver: boolean;
  onCellClick: (index: number) => void;
  onNumberClick: (num: number) => void;
  onClearCell: () => void;
  onToggleNoteMode: () => void;
  onSelectColor: (color: CellColor) => void;
  onHint: () => void;
  onRestart: () => void;
  onBackToMenu: () => void;
  onShowStats?: () => void;
}

export function SudokuBoard({
  cells,
  difficulty,
  timer,
  selectedCell,
  noteMode,
  hintsUsed,
  mistakes,
  gameOver,
  onCellClick,
  onNumberClick,
  onClearCell,
  onToggleNoteMode,
  onSelectColor,
  onHint,
  onRestart,
  onBackToMenu,
  onShowStats,
}: SudokuBoardProps) {
  // Format timer as MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const difficultyLabel = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);

  // Get background color class for cell
  const getCellColorClass = (color: CellColor) => {
    switch (color) {
      case 'red': return 'bg-red-500/20 dark:bg-red-500/30';
      case 'blue': return 'bg-blue-500/20 dark:bg-blue-500/30';
      case 'green': return 'bg-green-500/20 dark:bg-green-500/30';
      case 'yellow': return 'bg-yellow-500/20 dark:bg-yellow-500/30';
      case 'purple': return 'bg-purple-500/20 dark:bg-purple-500/30';
      case 'orange': return 'bg-orange-500/20 dark:bg-orange-500/30';
      default: return '';
    }
  };

  // Render cell content
  const renderCellContent = (cell: Cell) => {
    if (cell.value !== 0) {
      // Check if the value is wrong (doesn't match solution)
      const isWrong = !cell.isFixed && !cell.isValid;

      return (
        <span
          className={`text-xl sm:text-2xl font-bold ${
            cell.isFixed
              ? 'text-foreground'
              : isWrong
              ? 'text-red-500'
              : 'text-primary'
          }`}
        >
          {cell.value}
        </span>
      );
    }

    if (cell.notes && cell.notes.length > 0) {
      return (
        <div className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 flex flex-wrap gap-0.5 max-w-[70%] pointer-events-none">
          {cell.notes.map(num => (
            <span
              key={num}
              className="text-[11px] sm:text-xs text-blue-500 dark:text-blue-400 font-semibold leading-none"
            >
              {num}
            </span>
          ))}
        </div>
      );
    }

    return null;
  };

  // Get cell border classes for 3x3 box highlighting
  const getCellBorderClass = (index: number) => {
    const row = Math.floor(index / 9);
    const col = index % 9;
    const classes = ['border border-border'];

    // Thicker borders for 3x3 boxes (only inner lines, not outer edges)
    // Using muted-foreground for less bright borders
    if (col % 3 === 0 && col !== 0) classes.push('border-l-[2px] sm:border-l-[3px] border-l-muted-foreground');
    if (row % 3 === 0 && row !== 0) classes.push('border-t-[2px] sm:border-t-[3px] border-t-muted-foreground');

    return classes.join(' ');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-2 sm:p-3">
      <div className="w-full max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-2 sm:mb-3">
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
        <div className="flex justify-center gap-4 mb-2 sm:mb-3">
          <div className="flex items-center gap-1.5">
            <Timer className="w-4 h-4" />
            <span className="text-sm font-bold font-mono">{formatTime(timer)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Lightbulb className="w-4 h-4" />
            <span className="text-sm font-bold">{hintsUsed}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-bold">✗</span>
            <span className="text-sm font-bold">{mistakes}</span>
          </div>
          {noteMode && (
            <Badge variant="default" className="text-xs">
              <Pencil className="w-3 h-3 mr-1" />
              Note Mode
            </Badge>
          )}
        </div>

        {/* Main Game Area - Grid on left, Controls on right (desktop) */}
        <div className="flex flex-col lg:flex-row gap-4 items-start justify-center">
          {/* Sudoku Grid */}
          <div className="w-full lg:w-auto flex justify-center">
            <Card style={{ width: '550px', maxWidth: '100%' }}>
              <CardContent className="p-3 sm:p-4">
                <div
                  className="grid grid-cols-9 gap-0 bg-card border-2 border-border"
                  style={{
                    width: '100%',
                    aspectRatio: '1 / 1',
                  }}
                >
                  {cells.map((cell, index) => {
                  const isSelected = selectedCell === index;
                  const row = Math.floor(index / 9);
                  const col = index % 9;
                  const isHighlighted =
                    selectedCell !== null &&
                    (Math.floor(selectedCell / 9) === row ||
                      (selectedCell % 9) === col ||
                      (Math.floor(selectedCell / 9 / 3) === Math.floor(row / 3) &&
                        Math.floor((selectedCell % 9) / 3) === Math.floor(col / 3)));

                  // Check if this cell has the same number as the selected cell
                  const selectedCellValue = selectedCell !== null ? cells[selectedCell].value : 0;
                  const isSameNumber =
                    selectedCellValue !== 0 &&
                    cell.value === selectedCellValue &&
                    cell.value !== 0;

                  return (
                    <button
                      key={index}
                      onClick={() => onCellClick(index)}
                      disabled={gameOver}
                      className={`
                        relative
                        aspect-square
                        ${getCellBorderClass(index)}
                        flex items-center justify-center
                        transition-all
                        disabled:cursor-not-allowed
                        ${
                          cell.color !== 'none'
                            ? getCellColorClass(cell.color)
                            : isSelected
                            ? 'bg-primary/20'
                            : isSameNumber
                            ? 'bg-primary/20'
                            : isHighlighted
                            ? 'bg-primary/5'
                            : 'bg-card hover:bg-muted'
                        }
                        ${isSelected ? 'ring-2 ring-primary ring-inset' : ''}
                        ${!cell.isValid && cell.value !== 0 ? 'bg-destructive/20' : ''}
                        ${!gameOver && !cell.isFixed ? 'cursor-pointer active:scale-95' : ''}
                      `}
                    >
                      {renderCellContent(cell)}
                    </button>
                  );
                })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Controls Panel - Right side on desktop, below on mobile */}
          <div className="w-full lg:w-56 flex flex-col gap-3">
            {/* Number Pad */}
            <div>
              <h3 className="text-xs font-semibold mb-2 text-muted-foreground">NUMBERS</h3>
              <div className="grid grid-cols-9 lg:grid-cols-3 gap-1.5">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
                  <Button
                    key={num}
                    variant="outline"
                    className="h-10 text-base font-bold"
                    onClick={() => onNumberClick(num)}
                    disabled={gameOver}
                  >
                    {num}
                  </Button>
                ))}
              </div>
            </div>

            {/* Control Buttons */}
            <div>
              <h3 className="text-xs font-semibold mb-2 text-muted-foreground">CONTROLS</h3>
              <div className="grid grid-cols-2 gap-1.5">
                <Button
                  onClick={onToggleNoteMode}
                  variant={noteMode ? 'default' : 'outline'}
                  size="sm"
                  className="w-full justify-start"
                >
                  <Pencil className="mr-1 h-4 w-4" />
                  <span className="hidden xl:inline">Notes</span>
                  <span className="xl:hidden">Note</span>
                </Button>
                <Button onClick={onClearCell} variant="outline" size="sm" className="w-full justify-start" disabled={gameOver}>
                  <Eraser className="mr-1 h-4 w-4" />
                  Clear
                </Button>
                <Button onClick={onHint} variant="outline" size="sm" className="w-full justify-start" disabled={gameOver}>
                  <Lightbulb className="mr-1 h-4 w-4" />
                  Hint
                </Button>
                <Button onClick={onRestart} variant="outline" size="sm" className="w-full justify-start">
                  <RotateCcw className="mr-1 h-4 w-4" />
                  Restart
                </Button>
              </div>
            </div>

            {/* Color Markers */}
            <div>
              <h3 className="text-xs font-semibold mb-2 text-muted-foreground">COLORS</h3>
              <div className="grid grid-cols-3 gap-1.5">
                {(['red', 'blue', 'green', 'yellow', 'purple', 'orange'] as CellColor[]).map(color => (
                  <Button
                    key={color}
                    variant="outline"
                    size="sm"
                    className="w-full h-10"
                    onClick={() => onSelectColor(color)}
                    disabled={gameOver}
                  >
                    <div className={`w-4 h-4 rounded-full ${
                      color === 'red' ? 'bg-red-500' :
                      color === 'blue' ? 'bg-blue-500' :
                      color === 'green' ? 'bg-green-500' :
                      color === 'yellow' ? 'bg-yellow-500' :
                      color === 'purple' ? 'bg-purple-500' :
                      'bg-orange-500'
                    }`} />
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

