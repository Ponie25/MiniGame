/**
 * Sudoku game over dialog component
 */

'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Trophy, RotateCcw, ArrowLeft, Timer, Lightbulb } from 'lucide-react';

interface SudokuGameOverDialogProps {
  open: boolean;
  won: boolean;
  duration: number;
  hintsUsed: number;
  mistakes: number;
  onRestart: () => void;
  onBackToMenu: () => void;
  onClose: () => void;
}

export function SudokuGameOverDialog({
  open,
  won,
  duration,
  hintsUsed,
  mistakes,
  onRestart,
  onBackToMenu,
  onClose,
}: SudokuGameOverDialogProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-center mb-4">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center animate-pop">
              <Trophy className="w-10 h-10 text-primary" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl">
            {won ? 'Puzzle Solved!' : 'Game Over'}
          </DialogTitle>
          <DialogDescription className="text-center text-base">
            {won
              ? 'Congratulations! You completed the puzzle!'
              : 'Better luck next time!'}
          </DialogDescription>
        </DialogHeader>

        {/* Game Stats */}
        <div className="grid grid-cols-3 gap-4 my-6">
          <div className="flex flex-col items-center gap-2 p-4 bg-muted rounded-lg">
            <Timer className="w-5 h-5 text-muted-foreground" />
            <div className="text-2xl font-bold">{formatTime(duration)}</div>
            <div className="text-xs text-muted-foreground">Time</div>
          </div>
          <div className="flex flex-col items-center gap-2 p-4 bg-muted rounded-lg">
            <Lightbulb className="w-5 h-5 text-muted-foreground" />
            <div className="text-2xl font-bold">{hintsUsed}</div>
            <div className="text-xs text-muted-foreground">Hints</div>
          </div>
          <div className="flex flex-col items-center gap-2 p-4 bg-muted rounded-lg">
            <span className="text-xl text-muted-foreground">✗</span>
            <div className="text-2xl font-bold">{mistakes}</div>
            <div className="text-xs text-muted-foreground">Mistakes</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2">
          <Button onClick={onRestart} size="lg" className="w-full">
            <RotateCcw className="mr-2 h-5 w-5" />
            Play Again
          </Button>
          <Button onClick={onBackToMenu} variant="outline" size="lg" className="w-full">
            <ArrowLeft className="mr-2 h-5 w-5" />
            Back to Menu
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

