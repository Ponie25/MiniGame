'use client';

import { Achievement } from '@/lib/types';
import { Trophy } from 'lucide-react';

interface AchievementToastProps {
  achievement: Achievement;
}

export function AchievementToast({ achievement }: AchievementToastProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
        <Trophy className="h-5 w-5 text-primary" />
      </div>
      <div className="flex-1">
        <p className="font-semibold">Achievement Unlocked!</p>
        <p className="text-sm">
          {achievement.icon} {achievement.title}
        </p>
      </div>
    </div>
  );
}

