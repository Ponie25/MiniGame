/**
 * Minesweeper game menu component
 */

'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bomb, BarChart3, ArrowLeft, MousePointer, Flag, Hash, Zap } from 'lucide-react';
import { Difficulty } from '@/lib/minesweeper-logic';
import { ThemeToggle } from '../game/theme-toggle';

interface MinesweeperMenuProps {
  onStartGame: (difficulty: Difficulty) => void;
  onShowStats: () => void;
  onBackToGameSelection: () => void;
}

export function MinesweeperMenu({ onStartGame, onShowStats, onBackToGameSelection }: MinesweeperMenuProps) {
  const difficulties: Array<{
    id: Difficulty;
    name: string;
    description: string;
    board: string;
    mines: number;
  }> = [
    {
      id: 'easy',
      name: 'Easy',
      description: 'Perfect for beginners',
      board: '9×9',
      mines: 10,
    },
    {
      id: 'medium',
      name: 'Medium',
      description: 'A balanced challenge',
      board: '16×16',
      mines: 40,
    },
    {
      id: 'hard',
      name: 'Hard',
      description: 'For expert players',
      board: '16×30',
      mines: 99,
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Bomb className="w-12 h-12 text-primary" />
            <h1 className="text-4xl sm:text-5xl font-bold">Minesweeper</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Clear the board without hitting any mines!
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
        <div className="grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-3">
          {difficulties.map((diff) => (
            <Card
              key={diff.id}
              className="cursor-pointer transition-all hover:scale-105 hover:border-primary border-2"
              onClick={() => onStartGame(diff.id)}
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{diff.name}</span>
                  <Bomb className="w-5 h-5" />
                </CardTitle>
                <CardDescription>{diff.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Board Size</span>
                    <Badge variant="outline">{diff.board}</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Mines</span>
                    <Badge variant="outline">{diff.mines}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Instructions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-lg">How to Play</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-2 text-sm">
              <div className="flex items-start gap-2">
                <MousePointer className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Left Click</p>
                  <p className="text-muted-foreground">Reveal a cell</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Flag className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Right Click / Long Press</p>
                  <p className="text-muted-foreground">Place or remove flag</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Hash className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Numbers</p>
                  <p className="text-muted-foreground">Show adjacent mine count</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Zap className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Middle Click / Ctrl+Click</p>
                  <p className="text-muted-foreground">Chord - reveal adjacent cells</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

