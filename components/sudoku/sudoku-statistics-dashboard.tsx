/**
 * Sudoku statistics dashboard component
 */

'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import * as LucideIcons from 'lucide-react';
import { Trophy, TrendingUp, Target, Clock, Calendar, Lightbulb } from 'lucide-react';
import { SudokuStats, SudokuAchievement, GameHistory } from '@/lib/sudoku-data';

interface SudokuStatisticsDashboardProps {
  stats: SudokuStats;
  achievements: SudokuAchievement[];
  history: GameHistory[];
}

export function SudokuStatisticsDashboard({
  stats,
  achievements,
  history,
}: SudokuStatisticsDashboardProps) {
  const winRate = stats.gamesPlayed > 0 ? (stats.gamesWon / stats.gamesPlayed) * 100 : 0;
  const avgTime = stats.gamesWon > 0 ? Math.floor(stats.totalTime / stats.gamesWon) : 0;

  const formatTime = (seconds: number | null) => {
    if (seconds === null) return 'N/A';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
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
      <TabsContent value="overview" className="space-y-4">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-primary" />
                <CardTitle className="text-base">Games Won</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.gamesWon}</div>
              <p className="text-sm text-muted-foreground mt-1">
                out of {stats.gamesPlayed} played
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                <CardTitle className="text-base">Win Rate</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{winRate.toFixed(1)}%</div>
              <Progress value={winRate} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                <CardTitle className="text-base">Average Time</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{formatTime(avgTime)}</div>
              <p className="text-sm text-muted-foreground mt-1">per completed game</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                <CardTitle className="text-base">Total Playtime</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {Math.floor(stats.totalTime / 3600)}h {Math.floor((stats.totalTime % 3600) / 60)}m
              </div>
              <p className="text-sm text-muted-foreground mt-1">time spent playing</p>
            </CardContent>
          </Card>
        </div>

        {/* Best Times */}
        <Card>
          <CardHeader>
            <CardTitle>Best Times</CardTitle>
            <CardDescription>Your fastest completion times</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">Easy</Badge>
                </div>
                <span className="font-mono font-bold">{formatTime(stats.bestTimes.easy)}</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">Medium</Badge>
                </div>
                <span className="font-mono font-bold">{formatTime(stats.bestTimes.medium)}</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">Hard</Badge>
                </div>
                <span className="font-mono font-bold">{formatTime(stats.bestTimes.hard)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Additional Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Additional Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">Total Hints Used</span>
                </div>
                <span className="font-bold">{stats.hintsUsed}</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">✗</span>
                  <span className="text-sm">Total Mistakes</span>
                </div>
                <span className="font-bold">{stats.mistakesMade}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* Achievements Tab */}
      <TabsContent value="achievements" className="space-y-4">
        <div className="grid gap-4">
          {achievements.map((achievement) => (
            <Card
              key={achievement.id}
              className={achievement.unlocked ? 'border-primary' : 'opacity-60'}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">{getIconComponent(achievement.icon)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold truncate">{achievement.title}</h3>
                        <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      </div>
                    </div>
                    {achievement.maxProgress > 1 && (
                      <div className="space-y-1">
                        <Progress
                          value={(achievement.progress / achievement.maxProgress) * 100}
                          className="h-2"
                        />
                        <p className="text-xs text-muted-foreground">
                          {achievement.progress} / {achievement.maxProgress}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </TabsContent>

      {/* History Tab */}
      <TabsContent value="history" className="space-y-4">
        {history.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Calendar className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">No games played yet</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {[...history].reverse().map((game, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                          game.completed ? 'bg-primary/10' : 'bg-muted'
                        }`}
                      >
                        {game.completed ? (
                          <Trophy className="w-5 h-5 text-primary" />
                        ) : (
                          <span className="text-lg">✗</span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline">
                            {game.difficulty.charAt(0).toUpperCase() + game.difficulty.slice(1)}
                          </Badge>
                          <span className="text-sm font-mono font-bold">
                            {formatTime(game.duration)}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground truncate">
                          {formatDate(game.timestamp)}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3 text-sm flex-shrink-0">
                      <div className="text-center">
                        <div className="font-bold">{game.hintsUsed}</div>
                        <div className="text-xs text-muted-foreground">Hints</div>
                      </div>
                      <div className="text-center">
                        <div className="font-bold">{game.mistakes}</div>
                        <div className="text-xs text-muted-foreground">Errors</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </TabsContent>
    </Tabs>
  );
}

