/**
 * Winner dialog component
 */

'use client';

import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Trophy, Sparkles, Home as HomeIcon, RotateCcw } from 'lucide-react';
import { Player } from '@/lib/game-logic';

interface WinnerDialogProps {
  open: boolean;
  winner: Player | 'Draw' | null;
  scores: { X: number; O: number; draws: number };
  onAction: (action: 'menu' | 'again') => void;
  onOpenChange: (open: boolean) => void;
}

export function WinnerDialog({ open, winner, scores, onAction, onOpenChange }: WinnerDialogProps) {
  if (!winner) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex flex-col items-center gap-4 py-4">
            {winner === 'Draw' ? (
              <div className="p-4 bg-muted rounded-full">
                <Sparkles className="w-12 h-12 text-muted-foreground" />
              </div>
            ) : (
              <div className="p-4 bg-primary/10 rounded-full animate-bounce-slow">
                <Trophy className="w-12 h-12 text-primary" />
              </div>
            )}
            <DialogTitle className="text-3xl text-center">
              {winner === 'Draw' ? "It's a Draw!" : `Player ${winner} Wins!`}
            </DialogTitle>
            <DialogDescription className="text-center text-base">
              {winner === 'Draw' 
                ? 'Well played! Try again for a winner.' 
                : 'Congratulations on your victory!'}
            </DialogDescription>
          </div>
        </DialogHeader>

        {/* Current Scores */}
        <div className="grid grid-cols-3 gap-4 py-4">
          <div className="text-center">
            <Badge variant="outline" className="mb-2">Player X</Badge>
            <div className="text-2xl font-bold">{scores.X}</div>
            <div className="text-xs text-muted-foreground">wins</div>
          </div>
          <div className="text-center">
            <Badge variant="outline" className="mb-2">Draws</Badge>
            <div className="text-2xl font-bold">{scores.draws}</div>
            <div className="text-xs text-muted-foreground">games</div>
          </div>
          <div className="text-center">
            <Badge variant="outline" className="mb-2">Player O</Badge>
            <div className="text-2xl font-bold">{scores.O}</div>
            <div className="text-xs text-muted-foreground">wins</div>
          </div>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button
            variant="outline"
            onClick={() => onAction('menu')}
            className="flex-1"
          >
            <HomeIcon className="mr-2 h-4 w-4" />
            Back to Menu
          </Button>
          <Button
            onClick={() => onAction('again')}
            className="flex-1"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Play Again
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

