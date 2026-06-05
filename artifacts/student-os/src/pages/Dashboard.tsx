import { useState } from "react";
import { useGetDashboardStats, useUpsertStudyGoal, getGetDashboardStatsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { BookOpen, Flame, Trophy, Target, Zap, Star, Bell, Settings } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

function LevelBadge({ level }: { level: number }) {
  const colors = ["bg-gray-400","bg-green-500","bg-blue-500","bg-purple-500","bg-yellow-500","bg-orange-500","bg-red-600","bg-pink-500","bg-indigo-500","bg-cyan-500","bg-emerald-600"];
  const c = colors[Math.min(level - 1, colors.length - 1)];
  return (
    <span className={`inline-flex items-center justify-center w-9 h-9 rounded-full text-white text-sm font-bold shadow ${c}`}>
      {level}
    </span>
  );
}

export default function Dashboard() {
  const { data: stats, isLoading } = useGetDashboardStats();
  const [goalOpen, setGoalOpen] = useState(false);
  const [goalInput, setGoalInput] = useState("6");
  const upsertGoal = useUpsertStudyGoal();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const todayPct = stats ? Math.min(100, Math.round((stats.todayHours / stats.targetHoursPerDay) * 100)) : 0;
  const levelRange = stats ? (stats.xpForNextLevel ?? 100) - (stats.xp - (stats.xpInCurrentLevel ?? 0)) : 100;
  const xpPct = stats ? Math.min(100, Math.round(((stats.xpInCurrentLevel ?? 0) / levelRange) * 100)) : 0;

  const earnedBadges = (stats?.badges ?? []).filter((b) => b.earned);
  const unearnedBadges = (stats?.badges ?? []).filter((b) => !b.earned);

  const handleSaveGoal = () => {
    const val = parseFloat(goalInput);
    if (isNaN(val) || val <= 0) return;
    upsertGoal.mutate({ data: { targetHoursPerDay: val } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetDashboardStatsQueryKey() });
        setGoalOpen(false);
        toast({ title: "Daily goal updated!" });
      },
    });
  };

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground text-sm">Your prep command center</p>
        </div>
        <Button variant="outline" size="sm" className="gap-2" onClick={() => { setGoalInput(String(stats?.targetHoursPerDay ?? 6)); setGoalOpen(true); }}>
          <Settings className="w-4 h-4" />
          <span className="hidden sm:inline">Set Goal</span>
        </Button>
      </div>

      {/* Review alert */}
      {!isLoading && (stats?.dueForReviewCount ?? 0) > 0 && (
        <Link href="/weak-topics">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 cursor-pointer hover:bg-orange-100 dark:hover:bg-orange-950/50 transition-colors">
            <Bell className="w-5 h-5 text-orange-500 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-orange-800 dark:text-orange-200">
                {stats!.dueForReviewCount} topic{stats!.dueForReviewCount > 1 ? "s" : ""} due for review today
              </p>
              <p className="text-xs text-orange-600 dark:text-orange-400">Tap to review now →</p>
            </div>
          </div>
        </Link>
      )}

      {/* Daily Goal + XP row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center">
                  <Target className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="font-semibold text-sm">Today's Goal</span>
              </div>
              {isLoading ? <Skeleton className="h-5 w-20" /> : (
                <span className="text-sm text-muted-foreground font-medium tabular-nums">
                  {stats?.todayHours ?? 0}h / {stats?.targetHoursPerDay ?? 6}h
                </span>
              )}
            </div>
            {isLoading ? <Skeleton className="h-3 w-full rounded-full" /> : <Progress value={todayPct} className="h-3" />}
            <div className="flex justify-between mt-2">
              <span className="text-xs text-muted-foreground">{stats?.todaySessions ?? 0} sessions today</span>
              <span className={`text-xs font-semibold ${todayPct >= 100 ? "text-green-600 dark:text-green-400" : "text-muted-foreground"}`}>
                {todayPct >= 100 ? "🎉 Goal reached!" : `${todayPct}%`}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                </div>
                <span className="font-semibold text-sm">Level & XP</span>
              </div>
              {isLoading ? <Skeleton className="h-9 w-9 rounded-full" /> : <LevelBadge level={stats?.level ?? 1} />}
            </div>
            {isLoading ? <Skeleton className="h-3 w-full rounded-full" /> : (
              <div className="h-3 w-full rounded-full bg-muted overflow-hidden">
                <div className="h-full rounded-full bg-purple-500 transition-all" style={{ width: `${xpPct}%` }} />
              </div>
            )}
            <div className="flex justify-between mt-2">
              <span className="text-xs text-muted-foreground">{stats?.xp ?? 0} XP total</span>
              <span className="text-xs text-muted-foreground">
                {stats?.xpInCurrentLevel ?? 0}/{levelRange} → Lv {(stats?.level ?? 1) + 1}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 4 stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Study Hours", value: isLoading ? null : `${stats?.totalStudyHours ?? 0}h`, icon: BookOpen, color: "text-blue-600", bg: "bg-blue-50 dark:bg-blue-900/20" },
          { label: "Current Streak", value: isLoading ? null : `${stats?.currentStreak ?? 0}d`, icon: Flame, color: "text-orange-500", bg: "bg-orange-50 dark:bg-orange-900/20" },
          { label: "Mock Tests", value: isLoading ? null : String(stats?.totalMockTests ?? 0), icon: Trophy, color: "text-green-600", bg: "bg-green-50 dark:bg-green-900/20" },
          { label: "Weak Topics", value: isLoading ? null : String(stats?.weakTopicsCount ?? 0), icon: Target, color: "text-red-500", bg: "bg-red-50 dark:bg-red-900/20" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-3 sm:p-4">
              <div className={`w-8 h-8 rounded-lg ${s.bg} flex items-center justify-center mb-2`}>
                <s.icon className={`w-4 h-4 ${s.color}`} />
              </div>
              {s.value === null ? <Skeleton className="h-7 w-14 mb-1" /> : (
                <div className="text-xl sm:text-2xl font-bold">{s.value}</div>
              )}
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Streak Records */}
      <Card>
        <CardContent className="p-4 sm:p-5">
          <div className="flex items-center gap-2 mb-4">
            <Flame className="w-5 h-5 text-orange-500" />
            <span className="font-semibold">Streak Records</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="text-center p-4 rounded-xl bg-orange-50 dark:bg-orange-950/20 border border-orange-100 dark:border-orange-900">
              <div className="text-3xl sm:text-4xl font-bold text-orange-500">{isLoading ? "—" : (stats?.currentStreak ?? 0)}</div>
              <div className="text-xs text-muted-foreground mt-1">Current Streak</div>
              <div className="text-xs text-orange-600 dark:text-orange-400 font-medium mt-0.5">🔥 days in a row</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-100 dark:border-yellow-900">
              <div className="text-3xl sm:text-4xl font-bold text-yellow-600">{isLoading ? "—" : (stats?.longestStreak ?? 0)}</div>
              <div className="text-xs text-muted-foreground mt-1">Longest Streak</div>
              <div className="text-xs text-yellow-600 font-medium mt-0.5">🏆 all-time record</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card>
        <CardHeader className="pb-3 pt-4 px-4 sm:px-5">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" />
              Achievements
            </CardTitle>
            <span className="text-xs text-muted-foreground">{earnedBadges.length} / {stats?.badges.length ?? 0} earned</span>
          </div>
        </CardHeader>
        <CardContent className="px-4 sm:px-5 pb-4">
          {isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[1,2,3,4].map(i => <Skeleton key={i} className="h-20 rounded-xl" />)}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[...earnedBadges, ...unearnedBadges].map((badge) => (
                <div key={badge.id} className={`flex flex-col items-center gap-1 p-3 rounded-xl border text-center transition-all ${badge.earned ? "bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800" : "bg-muted/20 border-border opacity-40 grayscale"}`}>
                  <span className="text-2xl">{badge.emoji}</span>
                  <span className="text-xs font-semibold leading-tight">{badge.label}</span>
                  <span className="text-xs text-muted-foreground leading-tight">{badge.description}</span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Goal dialog */}
      <Dialog open={goalOpen} onOpenChange={setGoalOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Set Daily Study Goal</DialogTitle></DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Target hours per day</Label>
              <Input type="number" min="0.5" max="24" step="0.5" value={goalInput} onChange={(e) => setGoalInput(e.target.value)} />
            </div>
            <Button className="w-full" onClick={handleSaveGoal} disabled={upsertGoal.isPending}>Save Goal</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
