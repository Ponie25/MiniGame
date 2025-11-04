'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GameStats, Achievement, GameHistory } from '@/lib/types';
import { Target, Flame, Clock, TrendingUp, Calendar } from 'lucide-react';

interface StatisticsProps {
  stats: GameStats;
  achievements: Achievement[];
  history: GameHistory[];
}

export function StatisticsDashboard({ stats, achievements, history }: StatisticsProps) {
  const totalWins = stats.wins.X + stats.wins.O;
  const winRate = stats.totalGames > 0 ? ((totalWins / stats.totalGames) * 100).toFixed(1) : '0';
  const unlockedCount = achievements.filter(a => a.unlocked).length;
  
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) return `${hours}h ${minutes}m`;
    if (minutes > 0) return `${minutes}m ${secs}s`;
    return `${secs}s`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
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
      hour12: true
    });
  };

  return (
    <Tabs defaultValue="overview" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="achievements">
          Achievements
          {unlockedCount > 0 && (
            <Badge variant="secondary" className="ml-2">
              {unlockedCount}/{achievements.length}
            </Badge>
          )}
        </TabsTrigger>
        <TabsTrigger value="history">History</TabsTrigger>
      </TabsList>

      <TabsContent value="overview" className="space-y-4 mt-4">
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Total Games</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalGames}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stats.wins.X} X wins, {stats.wins.O} O wins, {stats.draws} draws
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Win Rate</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{winRate}%</div>
              <p className="text-xs text-muted-foreground mt-1">
                {totalWins} total wins
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
                <Flame className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.currentStreak}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Best: {stats.longestStreak}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Play Time</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatTime(stats.totalPlayTime)}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Avg: {formatTime(Math.floor(stats.averageGameTime))}
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Games by Mode</CardTitle>
            <CardDescription>Distribution across different game modes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">3 in a Row</span>
                <span className="text-sm text-muted-foreground">{stats.gamesPerMode['3']} games</span>
              </div>
              <Progress value={(stats.gamesPerMode['3'] / stats.totalGames) * 100 || 0} />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">4 in a Row</span>
                <span className="text-sm text-muted-foreground">{stats.gamesPerMode['4']} games</span>
              </div>
              <Progress value={(stats.gamesPerMode['4'] / stats.totalGames) * 100 || 0} />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">5 in a Row</span>
                <span className="text-sm text-muted-foreground">{stats.gamesPerMode['5']} games</span>
              </div>
              <Progress value={(stats.gamesPerMode['5'] / stats.totalGames) * 100 || 0} />
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="achievements" className="space-y-4 mt-4">
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
          {achievements.map((achievement) => (
            <Card key={achievement.id} className={achievement.unlocked ? 'border-primary' : 'opacity-60'}>
              <CardHeader className="pb-4">
                <div className="flex items-start gap-3">
                  <div className="text-3xl flex-shrink-0">{achievement.icon}</div>
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-base leading-tight mb-1">{achievement.title}</CardTitle>
                    <CardDescription className="text-sm leading-snug">{achievement.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              {achievement.maxProgress && (
                <CardContent className="pt-0">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">
                        {achievement.progress || 0} / {achievement.maxProgress}
                      </span>
                    </div>
                    <Progress
                      value={((achievement.progress || 0) / achievement.maxProgress) * 100}
                      className="h-2"
                    />
                  </div>
                  {achievement.unlocked && achievement.unlockedAt && (
                    <p className="text-xs text-muted-foreground mt-3">
                      Unlocked on {formatDate(achievement.unlockedAt)}
                    </p>
                  )}
                </CardContent>
              )}
              {achievement.unlocked && achievement.unlockedAt && !achievement.maxProgress && (
                <CardContent className="pt-0">
                  <p className="text-xs text-muted-foreground">
                    Unlocked on {formatDate(achievement.unlockedAt)}
                  </p>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="history" className="space-y-4 mt-4">
        {history.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No games played yet</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-2">
            {history.slice().reverse().map((game) => (
              <Card key={game.id}>
                <CardContent className="py-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <div className={`text-2xl flex-shrink-0 ${game.winner === 'Draw' ? 'opacity-50' : ''}`}>
                        {game.winner === 'Draw' ? '🤝' : game.winner === 'X' ? '❌' : '⭕'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium">
                          {game.winner === 'Draw' ? 'Draw' : `Player ${game.winner} Won`}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {game.mode} in a Row • {game.moves} moves • {formatTime(game.duration)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm text-muted-foreground">
                        {formatDateTime(game.timestamp)}
                      </p>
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

