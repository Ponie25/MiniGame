'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { GameSelection } from '@/components/game-selection';

// Tic Tac Toe imports
import { GameMenu } from '@/components/game/game-menu';
import { GameBoard } from '@/components/game/game-board';
import { WinnerDialog } from '@/components/game/winner-dialog';
import { StatisticsDashboard } from '@/components/statistics-dashboard';
import { useGameState } from '@/hooks/use-game-state';

// Minesweeper imports
import { MinesweeperMenu } from '@/components/minesweeper/minesweeper-menu';
import { MinesweeperBoard } from '@/components/minesweeper/minesweeper-board';
import { MinesweeperGameOverDialog } from '@/components/minesweeper/minesweeper-game-over-dialog';
import { MinesweeperStatisticsDashboard } from '@/components/minesweeper/minesweeper-statistics-dashboard';
import { useMinesweeperState } from '@/hooks/use-minesweeper-state';

// Sudoku imports
import { SudokuMenu } from '@/components/sudoku/sudoku-menu';
import { SudokuBoard } from '@/components/sudoku/sudoku-board';
import { SudokuGameOverDialog } from '@/components/sudoku/sudoku-game-over-dialog';
import { SudokuStatisticsDashboard } from '@/components/sudoku/sudoku-statistics-dashboard';
import { useSudokuState } from '@/hooks/use-sudoku-state';

type GameType = 'tictactoe' | 'minesweeper' | 'sudoku' | null;

export default function Home() {
  const [selectedGame, setSelectedGame] = useState<GameType>(null);
  const [showStats, setShowStats] = useState(false);

  // Tic Tac Toe state
  const [tttState, tttActions] = useGameState();

  // Minesweeper state
  const minesweeperState = useMinesweeperState();

  // Sudoku state
  const sudokuState = useSudokuState();

  // Game selection screen
  if (selectedGame === null) {
    return <GameSelection onSelectGame={setSelectedGame} />;
  }

  // Tic Tac Toe game
  if (selectedGame === 'tictactoe') {
    // Show menu if game hasn't started
    if (!tttState.gameStarted) {
      return (
        <>
          <GameMenu
            onStartGame={tttActions.startGame}
            onShowStats={() => setShowStats(true)}
            onBackToGameSelection={() => setSelectedGame(null)}
          />

          {/* Statistics Dialog */}
          {tttState.stats && (
            <Dialog open={showStats} onOpenChange={setShowStats}>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl">Statistics & Achievements</DialogTitle>
                  <DialogDescription>
                    Track your progress and unlock achievements
                  </DialogDescription>
                </DialogHeader>
                <StatisticsDashboard
                  stats={tttState.stats}
                  achievements={tttState.achievements}
                  history={tttState.history}
                />
              </DialogContent>
            </Dialog>
          )}
        </>
      );
    }

    // Show game board
    return (
      <>
        <GameBoard
          board={tttState.board}
          boardSize={tttState.boardSize}
          winningLine={tttState.winningLine}
          isXNext={tttState.isXNext}
          winner={tttState.winner}
          lastWinner={tttState.lastWinner}
          scores={tttState.scores}
          onCellClick={tttActions.handleClick}
          onReset={tttActions.resetBoard}
          onBackToMenu={tttActions.backToMenu}
          onShowStats={() => setShowStats(true)}
        />

        {/* Winner Dialog */}
        <WinnerDialog
          open={tttState.showWinnerDialog}
          winner={tttState.winner}
          scores={tttState.scores}
          onAction={tttActions.handleWinnerDialogAction}
          onOpenChange={tttActions.setShowWinnerDialog}
        />

        {/* Statistics Dialog */}
        {tttState.stats && (
          <Dialog open={showStats} onOpenChange={setShowStats}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl">Statistics & Achievements</DialogTitle>
                <DialogDescription>
                  Track your progress and unlock achievements
                </DialogDescription>
              </DialogHeader>
              <StatisticsDashboard
                stats={tttState.stats}
                achievements={tttState.achievements}
                history={tttState.history}
              />
            </DialogContent>
          </Dialog>
        )}
      </>
    );
  }

  // Minesweeper game
  if (selectedGame === 'minesweeper') {
    // Show menu if game hasn't started
    if (!minesweeperState.state.gameStarted) {
      return (
        <>
          <MinesweeperMenu
            onStartGame={minesweeperState.startGame}
            onShowStats={() => setShowStats(true)}
            onBackToGameSelection={() => setSelectedGame(null)}
          />

          {/* Statistics Dialog */}
          {minesweeperState.state.stats && (
            <Dialog open={showStats} onOpenChange={setShowStats}>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl">Statistics & Achievements</DialogTitle>
                  <DialogDescription>
                    Track your progress and unlock achievements
                  </DialogDescription>
                </DialogHeader>
                <MinesweeperStatisticsDashboard
                  stats={minesweeperState.state.stats}
                  achievements={minesweeperState.state.achievements}
                  history={minesweeperState.state.history}
                />
              </DialogContent>
            </Dialog>
          )}
        </>
      );
    }

    // Show game board
    return (
      <>
        <MinesweeperBoard
          board={minesweeperState.state.board}
          rows={minesweeperState.state.rows}
          cols={minesweeperState.state.cols}
          difficulty={minesweeperState.state.difficulty}
          timer={minesweeperState.state.timer}
          remainingFlags={minesweeperState.getRemainingFlags()}
          gameOver={minesweeperState.state.gameOver}
          gameWon={minesweeperState.state.gameWon}
          onCellClick={minesweeperState.handleCellClick}
          onCellRightClick={minesweeperState.handleCellRightClick}
          onChordClick={minesweeperState.handleChordClick}
          onRestart={minesweeperState.restartGame}
          onBackToMenu={minesweeperState.backToMenu}
          onShowStats={() => setShowStats(true)}
        />

        {/* Game Over Dialog */}
        <MinesweeperGameOverDialog
          open={minesweeperState.state.showGameOverDialog}
          won={minesweeperState.state.gameWon}
          duration={minesweeperState.state.timer}
          flagsUsed={minesweeperState.state.totalMines - minesweeperState.getRemainingFlags()}
          onRestart={minesweeperState.restartGame}
          onBackToMenu={minesweeperState.backToMenu}
          onClose={minesweeperState.closeGameOverDialog}
        />

        {/* Statistics Dialog */}
        {minesweeperState.state.stats && (
          <Dialog open={showStats} onOpenChange={setShowStats}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl">Statistics & Achievements</DialogTitle>
                <DialogDescription>
                  Track your progress and unlock achievements
                </DialogDescription>
              </DialogHeader>
              <MinesweeperStatisticsDashboard
                stats={minesweeperState.state.stats}
                achievements={minesweeperState.state.achievements}
                history={minesweeperState.state.history}
              />
            </DialogContent>
          </Dialog>
        )}
      </>
    );
  }

  // Sudoku game
  if (selectedGame === 'sudoku') {
    // Show menu if game hasn't started
    if (!sudokuState.state.gameStarted) {
      return (
        <>
          <SudokuMenu
            onStartGame={sudokuState.actions.startGame}
            onShowStats={() => setShowStats(true)}
            onBackToGameSelection={() => setSelectedGame(null)}
          />

          {/* Statistics Dialog */}
          {sudokuState.state.stats && (
            <Dialog open={showStats} onOpenChange={setShowStats}>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl">Statistics & Achievements</DialogTitle>
                  <DialogDescription>
                    Track your progress and unlock achievements
                  </DialogDescription>
                </DialogHeader>
                <SudokuStatisticsDashboard
                  stats={sudokuState.state.stats}
                  achievements={sudokuState.state.achievements}
                  history={sudokuState.state.history}
                />
              </DialogContent>
            </Dialog>
          )}
        </>
      );
    }

    // Show game board
    return (
      <>
        <SudokuBoard
          cells={sudokuState.state.cells}
          difficulty={sudokuState.state.difficulty!}
          timer={sudokuState.state.timer}
          selectedCell={sudokuState.state.selectedCell}
          noteMode={sudokuState.state.noteMode}
          hintsUsed={sudokuState.state.hintsUsed}
          mistakes={sudokuState.state.mistakes}
          gameOver={sudokuState.state.gameOver}
          onCellClick={sudokuState.actions.selectCell}
          onNumberClick={sudokuState.actions.setCellValue}
          onClearCell={sudokuState.actions.clearCell}
          onToggleNoteMode={sudokuState.actions.toggleNoteMode}
          onSelectColor={sudokuState.actions.setSelectedColor}
          onHint={sudokuState.actions.getHint}
          onRestart={sudokuState.actions.restartGame}
          onBackToMenu={sudokuState.actions.backToMenu}
          onShowStats={() => setShowStats(true)}
        />

        {/* Game Over Dialog */}
        <SudokuGameOverDialog
          open={sudokuState.state.showGameOverDialog}
          won={sudokuState.state.gameWon}
          duration={sudokuState.state.timer}
          hintsUsed={sudokuState.state.hintsUsed}
          mistakes={sudokuState.state.mistakes}
          onRestart={sudokuState.actions.restartGame}
          onBackToMenu={sudokuState.actions.backToMenu}
          onClose={sudokuState.actions.closeGameOverDialog}
        />

        {/* Statistics Dialog */}
        {sudokuState.state.stats && (
          <Dialog open={showStats} onOpenChange={setShowStats}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl">Statistics & Achievements</DialogTitle>
                <DialogDescription>
                  Track your progress and unlock achievements
                </DialogDescription>
              </DialogHeader>
              <SudokuStatisticsDashboard
                stats={sudokuState.state.stats}
                achievements={sudokuState.state.achievements}
                history={sudokuState.state.history}
              />
            </DialogContent>
          </Dialog>
        )}
      </>
    );
  }

  return null;
}
