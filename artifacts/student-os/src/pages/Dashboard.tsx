import { useState } from "react";
import { useGetDashboardStats, useUpsertStudyGoal, getGetDashboardStatsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { BookOpen, Flame, Trophy, Target, Zap, Bell, Crosshair, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

function GlowBar({ pct, color, glow }: { pct: number; color: string; glow: string }) {
  return (
    <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
      <div
        className="h-full rounded-full transition-all duration-700"
        style={{ width: `${pct}%`, backgroundColor: color, boxShadow: `0 0 10px ${glow}` }}
      />
    </div>
  );
}

function StatCard({ label, value, icon: Icon, iconColor, isLoading }: {
  label: string; value: string | null; icon: React.ElementType; iconColor: string; isLoading: boolean;
}) {
  return (
    <div
      className="p-4 rounded-xl flex flex-col gap-3"
      style={{ backgroundColor: "hsl(var(--card))", border: "1px solid rgba(255,255,255,0.07)" }}
    >
      <Icon className="w-4 h-4 flex-shrink-0" style={{ color: iconColor }} />
      {isLoading || value === null
        ? <Skeleton className="h-7 w-14" />
        : <div className="text-2xl font-mono font-bold tracking-tight">{value}</div>
      }
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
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
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-6">

      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Your prep command center</p>
        </div>
        <button
          onClick={() => { setGoalInput(String(stats?.targetHoursPerDay ?? 6)); setGoalOpen(true); }}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all"
          style={{
            backgroundColor: "rgba(124,58,237,0.12)",
            border: "1px solid rgba(124,58,237,0.35)",
            color: "#C4B5FD",
          }}
        >
          <Crosshair className="w-4 h-4" />
          <span className="hidden sm:inline">Set Goal</span>
        </button>
      </div>

      {/* Review alert */}
      {!isLoading && (stats?.dueForReviewCount ?? 0) > 0 && (
        <Link href="/weak-topics">
          <div
            className="flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors"
            style={{
              backgroundColor: "rgba(251,146,60,0.08)",
              border: "1px solid rgba(251,146,60,0.25)",
            }}
          >
            <Bell className="w-5 h-5 flex-shrink-0" style={{ color: "#FB923C" }} />
            <div className="flex-1">
              <p className="text-sm font-medium" style={{ color: "#FED7AA" }}>
                {stats!.dueForReviewCount} topic{stats!.dueForReviewCount > 1 ? "s" : ""} due for review today
              </p>
              <p className="text-xs mt-0.5" style={{ color: "rgba(251,146,60,0.7)" }}>Tap to review now →</p>
            </div>
          </div>
        </Link>
      )}

      {/* Daily Goal + XP */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="w-4 h-4 text-cyan-400" />
                <span className="font-semibold text-sm tracking-wider uppercase text-xs">Daily Goal</span>
              </div>
              {isLoading
                ? <Skeleton className="h-4 w-20" />
                : <span className="text-xs text-muted-foreground font-medium tabular-nums">
                    {stats?.todayHours ?? 0}h / {stats?.targetHoursPerDay ?? 6}h
                  </span>
              }
            </div>
            {isLoading
              ? <Skeleton className="h-1.5 w-full rounded-full" />
              : <GlowBar pct={todayPct} color="#06B6D4" glow="rgba(6,182,212,0.6)" />
            }
            <div className="flex justify-between mt-3">
              <span className="text-xs text-muted-foreground">{stats?.todaySessions ?? 0} sessions today</span>
              <span className="text-xs font-medium" style={{ color: todayPct >= 100 ? "#34D399" : "hsl(var(--muted-foreground))" }}>
                {todayPct >= 100 ? "🎉 Complete!" : `${todayPct}%`}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Zap className="w-4 h-4 text-violet-400" />
                <span className="font-semibold text-xs tracking-wider uppercase">Experience</span>
              </div>
              {isLoading
                ? <Skeleton className="h-5 w-12 rounded" />
                : <span
                    className="text-xs font-bold px-2 py-0.5 rounded"
                    style={{ backgroundColor: "rgba(124,58,237,0.2)", color: "#C4B5FD" }}
                  >
                    Lv {stats?.level ?? 1}
                  </span>
              }
            </div>
            {isLoading
              ? <Skeleton className="h-1.5 w-full rounded-full" />
              : <GlowBar pct={xpPct} color="#7C3AED" glow="rgba(124,58,237,0.7)" />
            }
            <div className="flex justify-between mt-3">
              <span className="text-xs text-muted-foreground">{stats?.xp ?? 0} XP total</span>
              <span className="text-xs text-muted-foreground tabular-nums">
                {stats?.xpInCurrentLevel ?? 0}/{levelRange} → Lv {(stats?.level ?? 1) + 1}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard label="Study Hours" value={isLoading ? null : `${stats?.totalStudyHours ?? 0}h`} icon={BookOpen} iconColor="#60A5FA" isLoading={isLoading} />
        <StatCard label="Current Streak" value={isLoading ? null : `${stats?.currentStreak ?? 0}d`} icon={Flame} iconColor="#FB923C" isLoading={isLoading} />
        <StatCard label="Mock Tests" value={isLoading ? null : String(stats?.totalMockTests ?? 0)} icon={Trophy} iconColor="#34D399" isLoading={isLoading} />
        <StatCard label="Weak Topics" value={isLoading ? null : String(stats?.weakTopicsCount ?? 0)} icon={Target} iconColor="#F87171" isLoading={isLoading} />
      </div>

      {/* Streak Records */}
      <Card>
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-5">
            <Flame className="w-4 h-4 text-orange-400" />
            <span className="font-semibold text-sm tracking-wider uppercase text-xs">Consistency</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div
              className="text-center p-4 rounded-xl"
              style={{ backgroundColor: "rgba(251,146,60,0.06)", border: "1px solid rgba(251,146,60,0.15)" }}
            >
              <div
                className="text-4xl font-mono font-bold"
                style={{ color: "#FB923C", textShadow: "0 0 20px rgba(251,146,60,0.4)" }}
              >
                {isLoading ? "—" : (stats?.currentStreak ?? 0)}
              </div>
              <div className="text-xs text-muted-foreground mt-1">Current Streak</div>
              <div className="text-xs font-medium mt-0.5" style={{ color: "rgba(251,146,60,0.7)" }}>🔥 days in a row</div>
            </div>
            <div
              className="text-center p-4 rounded-xl"
              style={{ backgroundColor: "rgba(253,224,71,0.05)", border: "1px solid rgba(253,224,71,0.12)" }}
            >
              <div className="text-4xl font-mono font-bold text-white">
                {isLoading ? "—" : (stats?.longestStreak ?? 0)}
              </div>
              <div className="text-xs text-muted-foreground mt-1">Longest Streak</div>
              <div className="text-xs font-medium mt-0.5" style={{ color: "rgba(253,224,71,0.6)" }}>🏆 all-time record</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card>
        <CardHeader className="pb-3 pt-5 px-5">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm tracking-wider uppercase flex items-center gap-2">
              <span className="text-violet-400">◆</span>
              Badges
            </CardTitle>
            <span className="text-xs text-muted-foreground">{earnedBadges.length} / {stats?.badges.length ?? 0} earned</span>
          </div>
        </CardHeader>
        <CardContent className="px-5 pb-5">
          {isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[1,2,3,4].map(i => <Skeleton key={i} className="h-24 rounded-xl" />)}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[...earnedBadges, ...unearnedBadges].map((badge) => (
                <div
                  key={badge.id}
                  className="flex flex-col items-center gap-2 p-3 rounded-xl border text-center transition-all"
                  style={badge.earned
                    ? {
                        borderColor: "rgba(167,139,250,0.3)",
                        backgroundColor: "rgba(124,58,237,0.06)",
                        boxShadow: "inset 0 0 20px rgba(124,58,237,0.08)",
                      }
                    : {
                        borderColor: "rgba(255,255,255,0.04)",
                        backgroundColor: "transparent",
                        opacity: 0.3,
                        filter: "grayscale(1)",
                      }
                  }
                >
                  <span className="text-2xl">{badge.emoji}</span>
                  <span className="text-xs font-semibold leading-tight">{badge.label}</span>
                  <span className="text-[10px] text-muted-foreground leading-tight">{badge.description}</span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Goal Dialog */}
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
