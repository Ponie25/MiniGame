/**
 * Game board component
 */

'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, RotateCcw, Trophy, BarChart3 } from 'lucide-react';
import { Player } from '@/lib/game-logic';
import { ThemeToggle } from './theme-toggle';

interface GameBoardProps {
  board: Player[];
  boardSize: number;
  winningLine: number[];
  isXNext: boolean;
  winner: Player | 'Draw' | null;
  lastWinner: Player | 'Draw' | null;
  scores: { X: number; O: number; draws: number };
  onCellClick: (index: number) => void;
  onReset: () => void;
  onBackToMenu: () => void;
  onShowStats?: () => void;
}

export function GameBoard({
  board,
  boardSize,
  winningLine,
  isXNext,
  winner,
  lastWinner,
  scores,
  onCellClick,
  onReset,
  onBackToMenu,
  onShowStats,
}: GameBoardProps) {
  // Responsive cell sizes based on board size and screen size
  const getCellSizeClasses = () => {
    if (boardSize <= 7) {
      return 'w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 text-lg sm:text-xl md:text-2xl';
    } else if (boardSize === 8) {
      return 'w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 text-base sm:text-lg md:text-xl';
    } else {
      return 'w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-12 lg:h-12 text-sm sm:text-base md:text-lg';
    }
  };

  const cellSize = getCellSizeClasses();

  return (
    <div className="min-h-screen flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <Button variant="outline" size="sm" className="sm:h-10" onClick={onBackToMenu}>
            <ArrowLeft className="mr-1 sm:mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Back to Menu</span>
            <span className="sm:hidden">Back</span>
          </Button>
          <div className="flex gap-2">
            <ThemeToggle />
            {onShowStats && (
              <Button variant="outline" size="icon" onClick={onShowStats}>
                <BarChart3 className="h-5 w-5" />
              </Button>
            )}
          </div>
        </div>

        {/* Player Cards - Mobile: Top Row */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:hidden mb-4">
          {/* Player X Score */}
          <Card className={lastWinner === 'X' ? 'ring-2 ring-primary' : ''}>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between text-base">
                <span>Player X</span>
                <Badge variant={isXNext && !winner ? 'default' : 'outline'} className="text-xs">
                  {isXNext && !winner ? 'Turn' : 'Wait'}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-3xl font-bold text-center">{scores.X}</div>
              <div className="text-xs text-muted-foreground text-center mt-1">Wins</div>
              {lastWinner === 'X' && (
                <div className="flex items-center justify-center mt-2 animate-fade-in">
                  <Badge variant="default" className="gap-1 text-xs">
                    <Trophy className="w-3 h-3" />
                    Won
                  </Badge>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Player O Score */}
          <Card className={lastWinner === 'O' ? 'ring-2 ring-primary' : ''}>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between text-base">
                <span>Player O</span>
                <Badge variant={!isXNext && !winner ? 'default' : 'outline'} className="text-xs">
                  {!isXNext && !winner ? 'Turn' : 'Wait'}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-3xl font-bold text-center">{scores.O}</div>
              <div className="text-xs text-muted-foreground text-center mt-1">Wins</div>
              {lastWinner === 'O' && (
                <div className="flex items-center justify-center mt-2 animate-fade-in">
                  <Badge variant="default" className="gap-1 text-xs">
                    <Trophy className="w-3 h-3" />
                    Won
                  </Badge>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:grid lg:grid-cols-[1fr_auto_1fr] gap-6 items-start">
          {/* Player X Score - Desktop */}
          <Card className={lastWinner === 'X' ? 'ring-2 ring-primary' : ''}>
            <CardHeader className="pb-6">
              <CardTitle className="flex items-center justify-between text-lg">
                <span>Player X</span>
                <Badge variant={isXNext && !winner ? 'default' : 'outline'}>
                  {isXNext && !winner ? 'Your Turn' : 'Waiting'}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-4xl font-bold text-center">{scores.X}</div>
              <div className="text-sm text-muted-foreground text-center mt-2">Wins</div>
              {lastWinner === 'X' && (
                <div className="flex items-center justify-center mt-3 animate-fade-in">
                  <Badge variant="default" className="gap-1">
                    <Trophy className="w-3 h-3" />
                    Last Won
                  </Badge>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Game Board - Desktop */}
          <div className="flex flex-col items-center gap-4">
            <Card className="w-fit">
              <CardContent className="p-6">
                <div
                  className="grid gap-2"
                  style={{
                    gridTemplateColumns: `repeat(${boardSize}, minmax(0, 1fr))`,
                  }}
                >
                  {board.map((cell, index) => (
                    <button
                      key={index}
                      onClick={() => onCellClick(index)}
                      disabled={!!cell || !!winner}
                      className={`
                        ${cellSize}
                        border-2 border-border rounded-lg
                        font-bold transition-all
                        hover:border-primary hover:scale-105
                        disabled:cursor-not-allowed
                        ${cell ? 'animate-pop' : ''}
                        ${winningLine.includes(index) ? 'bg-primary/20 border-primary' : 'bg-card'}
                        ${!cell && !winner ? 'hover:bg-muted' : ''}
                      `}
                    >
                      {cell}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3 w-full max-w-xs">
              <Button onClick={onReset} variant="outline" size="lg" className="flex-1">
                <RotateCcw className="mr-2 h-4 w-4" />
                New Round
              </Button>
            </div>
          </div>

          {/* Player O Score - Desktop */}
          <Card className={lastWinner === 'O' ? 'ring-2 ring-primary' : ''}>
            <CardHeader className="pb-6">
              <CardTitle className="flex items-center justify-between text-lg">
                <span>Player O</span>
                <Badge variant={!isXNext && !winner ? 'default' : 'outline'}>
                  {!isXNext && !winner ? 'Your Turn' : 'Waiting'}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-4xl font-bold text-center">{scores.O}</div>
              <div className="text-sm text-muted-foreground text-center mt-2">Wins</div>
              {lastWinner === 'O' && (
                <div className="flex items-center justify-center mt-3 animate-fade-in">
                  <Badge variant="default" className="gap-1">
                    <Trophy className="w-3 h-3" />
                    Last Won
                  </Badge>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Game Board - Mobile (Full Width) */}
        <div className="lg:hidden flex flex-col items-center gap-3">
          <Card className="w-full">
            <CardContent className="p-3 flex justify-center">
              <div
                className="grid gap-1"
                style={{
                  gridTemplateColumns: `repeat(${boardSize}, minmax(0, 1fr))`,
                }}
              >
                {board.map((cell, index) => (
                  <button
                    key={index}
                    onClick={() => onCellClick(index)}
                    disabled={!!cell || !!winner}
                    className={`
                      ${cellSize}
                      border-2 border-border rounded-md
                      font-bold transition-all
                      active:scale-95
                      disabled:cursor-not-allowed
                      ${cell ? 'animate-pop' : ''}
                      ${winningLine.includes(index) ? 'bg-primary/20 border-primary' : 'bg-card'}
                      ${!cell && !winner ? 'active:bg-muted' : ''}
                    `}
                  >
                    {cell}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-2 w-full px-2">
            <Button onClick={onReset} variant="outline" className="flex-1">
              <RotateCcw className="mr-1 h-4 w-4" />
              New Round
            </Button>
          </div>
        </div>

        {/* Draws - Centered below */}
        {scores.draws > 0 && (
          <div className="mt-6 flex justify-center">
            <Card className={lastWinner === 'Draw' ? 'ring-2 ring-muted-foreground' : ''}>
              <CardContent className="py-3 px-6">
                <div className="flex items-center gap-3">
                  <div>
                    <div className="text-2xl font-bold text-center">{scores.draws}</div>
                    <div className="text-xs text-muted-foreground text-center">Draws</div>
                  </div>
                  {lastWinner === 'Draw' && (
                    <Badge variant="outline" className="animate-fade-in">
                      Last Result
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

