/**
 * Minesweeper statistics dashboard component
 */

'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Target, TrendingUp, Flame, Clock, Trophy, Bomb } from 'lucide-react';
import { MinesweeperStats, MinesweeperAchievement, MinesweeperGameHistory } from '@/lib/minesweeper-data';
import * as LucideIcons from 'lucide-react';

interface MinesweeperStatisticsDashboardProps {
  stats: MinesweeperStats;
  achievements: MinesweeperAchievement[];
  history: MinesweeperGameHistory[];
}

export function MinesweeperStatisticsDashboard({
  stats,
  achievements,
  history,
}: MinesweeperStatisticsDashboardProps) {
  const winRate = stats.totalGames > 0 ? ((stats.gamesWon / stats.totalGames) * 100).toFixed(1) : '0.0';
  const avgTime = stats.gamesWon > 0 ? Math.round(stats.totalTime / stats.gamesWon) : 0;

  const formatTime = (seconds: number | null) => {
    if (seconds === null) return 'N/A';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
  };

  const getIconComponent = (iconName: string) => {
    const Icon = (LucideIcons as Record<string, React.ComponentType<{ className?: string }>>)[iconName];
    return Icon ? <Icon className="w-8 h-8" /> : null;
  };

  return (
    <Tabs defaultValue="overview" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="achievements">Achievements</TabsTrigger>
        <TabsTrigger value="history">History</TabsTrigger>
      </TabsList>

      {/* Overview Tab */}
      <TabsContent value="overview" className="space-y-4 mt-4">
        {/* Stats Cards */}
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Games</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalGames}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stats.gamesWon} wins • {stats.gamesLost} losses
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Win Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{winRate}%</div>
              <Progress value={parseFloat(winRate)} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
              <Flame className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.currentStreak}</div>
              <p className="text-xs text-muted-foreground mt-1">Best: {stats.bestStreak}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatTime(avgTime)}</div>
              <p className="text-xs text-muted-foreground mt-1">Per win</p>
            </CardContent>
          </Card>
        </div>

        {/* Best Times */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Best Times</CardTitle>
            <CardDescription>Your fastest completion times</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge variant="outline">Easy</Badge>
              </div>
              <span className="font-mono font-bold">{formatTime(stats.bestTime.easy)}</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge variant="outline">Medium</Badge>
              </div>
              <span className="font-mono font-bold">{formatTime(stats.bestTime.medium)}</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge variant="outline">Hard</Badge>
              </div>
              <span className="font-mono font-bold">{formatTime(stats.bestTime.hard)}</span>
            </div>
          </CardContent>
        </Card>

        {/* Additional Stats */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Additional Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Perfect Games</span>
              <span className="font-bold">{stats.perfectGames}</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Total Flags Placed</span>
              <span className="font-bold">{stats.totalFlags}</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Total Cells Revealed</span>
              <span className="font-bold">{stats.totalCellsRevealed}</span>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* Achievements Tab */}
      <TabsContent value="achievements" className="space-y-4 mt-4">
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
          {achievements.map((achievement) => (
            <Card
              key={achievement.id}
              className={achievement.unlocked ? 'border-primary' : 'opacity-60'}
            >
              <CardHeader className="pb-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">{getIconComponent(achievement.icon)}</div>
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-base leading-tight mb-1">
                      {achievement.title}
                    </CardTitle>
                    <CardDescription className="text-sm leading-snug">
                      {achievement.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-bold">
                    {achievement.progress} / {achievement.maxProgress}
                  </span>
                </div>
                <Progress
                  value={(achievement.progress / achievement.maxProgress) * 100}
                  className="h-2"
                />
                {achievement.unlocked && achievement.unlockedAt && (
                  <p className="text-xs text-muted-foreground mt-3">
                    Unlocked on {new Date(achievement.unlockedAt).toLocaleDateString()}
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </TabsContent>

      {/* History Tab */}
      <TabsContent value="history" className="space-y-3 mt-4">
        {history.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              No games played yet. Start playing to see your history!
            </CardContent>
          </Card>
        ) : (
          history.map((game) => (
            <Card key={game.id}>
              <CardContent className="py-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="flex-shrink-0">
                      {game.result === 'win' ? (
                        <Trophy className="w-5 h-5 text-green-500" />
                      ) : (
                        <Bomb className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold">
                          {game.result === 'win' ? 'Victory' : 'Defeat'}
                        </p>
                        <Badge variant="outline">
                          {game.difficulty}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {formatTime(game.duration)} • {game.flagsUsed} flags • {game.cellsRevealed}{' '}
                        cells
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground flex-shrink-0">
                    {formatDateTime(game.timestamp)}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </TabsContent>
    </Tabs>
  );
}

