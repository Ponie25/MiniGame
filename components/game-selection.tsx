/**
 * Game selection menu component
 */

'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Grid3x3, Bomb } from 'lucide-react';

interface GameSelectionProps {
  onSelectGame: (game: 'tictactoe' | 'minesweeper' | 'sudoku') => void;
}

export function GameSelection({ onSelectGame }: GameSelectionProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl sm:text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">
            Mini Games
          </h1>
          <p className="text-muted-foreground text-lg">
            Choose your game and start playing!
          </p>
        </div>

        {/* Game Cards */}
        <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
          {/* Tic Tac Toe */}
          <Card
            className="cursor-pointer transition-all hover:scale-105 hover:border-primary border-2"
            onClick={() => onSelectGame('tictactoe')}
          >
            <CardHeader>
              <div className="flex items-center justify-center mb-4">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <Grid3x3 className="w-10 h-10 text-primary" />
                </div>
              </div>
              <CardTitle className="text-center text-2xl">Tic Tac Toe</CardTitle>
              <CardDescription className="text-center">
                Classic strategy game with multiple board sizes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>• 3 game modes (3, 4, 5 in a row)</p>
                <p>• Score tracking & statistics</p>
                <p>• Achievements & history</p>
              </div>
            </CardContent>
          </Card>

          {/* Minesweeper */}
          <Card
            className="cursor-pointer transition-all hover:scale-105 hover:border-primary border-2"
            onClick={() => onSelectGame('minesweeper')}
          >
            <CardHeader>
              <div className="flex items-center justify-center mb-4">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <Bomb className="w-10 h-10 text-primary" />
                </div>
              </div>
              <CardTitle className="text-center text-2xl">Minesweeper</CardTitle>
              <CardDescription className="text-center">
                Clear the board without hitting any mines
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>• 3 difficulty levels (Easy, Medium, Hard)</p>
                <p>• Timer & best time tracking</p>
                <p>• Achievements & history</p>
              </div>
            </CardContent>
          </Card>

          {/* Sudoku */}
          <Card
            className="cursor-pointer transition-all hover:scale-105 hover:border-primary border-2"
            onClick={() => onSelectGame('sudoku')}
          >
            <CardHeader>
              <div className="flex items-center justify-center mb-4">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <Grid3x3 className="w-10 h-10 text-primary" />
                </div>
              </div>
              <CardTitle className="text-center text-2xl">Sudoku</CardTitle>
              <CardDescription className="text-center">
                Fill the grid with numbers 1-9
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>• 3 difficulty levels (Easy, Medium, Hard)</p>
                <p>• Note-taking & hint system</p>
                <p>• Achievements & history</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

