/**
 * Game menu component for selecting game mode
 */

'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Grid3x3, Grid2x2, Layers, BarChart3, ArrowLeft } from 'lucide-react';
import { WinCondition } from '@/lib/game-logic';
import { ThemeToggle } from './theme-toggle';

interface GameMenuProps {
  onStartGame: (condition: WinCondition) => void;
  onShowStats: () => void;
  onBackToGameSelection?: () => void;
}

const gameModesConfig = [
  {
    condition: 3 as WinCondition,
    icon: Grid3x3,
    title: '3 in a Row',
    description: 'Classic mode on 7×7 board',
    boardSize: '7×7',
  },
  {
    condition: 4 as WinCondition,
    icon: Grid2x2,
    title: '4 in a Row',
    description: 'Medium challenge on 8×8 board',
    boardSize: '8×8',
  },
  {
    condition: 5 as WinCondition,
    icon: Layers,
    title: '5 in a Row',
    description: 'Hard mode on 9×9 board',
    boardSize: '9×9',
  },
];

export function GameMenu({ onStartGame, onShowStats, onBackToGameSelection }: GameMenuProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Grid3x3 className="w-12 h-12 text-primary" />
            <h1 className="text-4xl sm:text-5xl font-bold">Tic Tac Toe</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Choose your game mode
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-3 mb-8">
          {onBackToGameSelection && (
            <Button variant="outline" onClick={onBackToGameSelection}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Games
            </Button>
          )}
          <ThemeToggle />
          <Button variant="outline" size="icon" onClick={onShowStats}>
            <BarChart3 className="h-5 w-5" />
          </Button>
        </div>

        {/* Game Mode Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {gameModesConfig.map((mode) => {
            const Icon = mode.icon;
            return (
              <Card
                key={mode.condition}
                className="cursor-pointer transition-all hover:border-primary hover:shadow-lg group"
                onClick={() => onStartGame(mode.condition)}
              >
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">{mode.title}</CardTitle>
                  <CardDescription className="text-base">
                    {mode.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-sm text-muted-foreground">
                    Board Size: <span className="font-semibold">{mode.boardSize}</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

