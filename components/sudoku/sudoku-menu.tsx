/**
 * Sudoku game menu component
 */

'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Grid3x3, BarChart3, ArrowLeft, Lightbulb, Pencil, Eraser } from 'lucide-react';
import { Difficulty } from '@/lib/sudoku-logic';
import { ThemeToggle } from '../game/theme-toggle';

interface SudokuMenuProps {
  onStartGame: (difficulty: Difficulty) => void;
  onShowStats: () => void;
  onBackToGameSelection: () => void;
}

export function SudokuMenu({ onStartGame, onShowStats, onBackToGameSelection }: SudokuMenuProps) {
  const difficulties: Array<{
    id: Difficulty;
    name: string;
    description: string;
    emptyCells: string;
  }> = [
    {
      id: 'easy',
      name: 'Easy',
      description: 'Perfect for beginners',
      emptyCells: '~35 empty cells',
    },
    {
      id: 'medium',
      name: 'Medium',
      description: 'A balanced challenge',
      emptyCells: '~45 empty cells',
    },
    {
      id: 'hard',
      name: 'Hard',
      description: 'For expert players',
      emptyCells: '~55 empty cells',
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Grid3x3 className="w-12 h-12 text-primary" />
            <h1 className="text-4xl sm:text-5xl font-bold">Sudoku</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Fill the grid with numbers 1-9
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-3 mb-8">
          <Button variant="outline" onClick={onBackToGameSelection}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Games
          </Button>
          <ThemeToggle />
          <Button variant="outline" size="icon" onClick={onShowStats}>
            <BarChart3 className="h-5 w-5" />
          </Button>
        </div>

        {/* Difficulty Selection */}
        <div className="grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-3 mb-8">
          {difficulties.map((diff) => (
            <Card
              key={diff.id}
              className="cursor-pointer transition-all hover:border-primary hover:shadow-lg"
              onClick={() => onStartGame(diff.id)}
            >
              <CardHeader>
                <CardTitle className="text-2xl">{diff.name}</CardTitle>
                <CardDescription>{diff.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Difficulty:</span>
                    <span className="font-medium">{diff.emptyCells}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* How to Play */}
        <Card>
          <CardHeader>
            <CardTitle>How to Play</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex gap-3">
                <Grid3x3 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium mb-1">Fill the Grid</p>
                  <p className="text-sm text-muted-foreground">
                    Each row, column, and 3×3 box must contain numbers 1-9
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Pencil className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium mb-1">Note Mode</p>
                  <p className="text-sm text-muted-foreground">
                    Use notes to mark possible numbers for a cell
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Lightbulb className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium mb-1">Get Hints</p>
                  <p className="text-sm text-muted-foreground">
                    Stuck? Use hints to reveal a cell
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Eraser className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium mb-1">Clear Cells</p>
                  <p className="text-sm text-muted-foreground">
                    Remove incorrect numbers and try again
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

