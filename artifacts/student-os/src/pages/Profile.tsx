import { useUser } from "@clerk/react";
import { useGetUserProgress } from "@workspace/api-client-react";
import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Mail, Calendar, Flame, Zap, Star } from "lucide-react";

function LevelBadge({ level }: { level: number }) {
  const colors = ["bg-gray-400","bg-green-500","bg-blue-500","bg-purple-500","bg-yellow-500","bg-orange-500","bg-red-600","bg-pink-500","bg-indigo-500","bg-cyan-500","bg-emerald-600"];
  const c = colors[Math.min(level - 1, colors.length - 1)];
  return (
    <span className={`inline-flex items-center justify-center w-10 h-10 rounded-full text-white font-bold text-sm shadow ${c}`}>
      Lv{level}
    </span>
  );
}

export default function Profile() {
  const { user, isLoaded } = useUser();
  const { data: progress, isLoading } = useGetUserProgress();

  if (!isLoaded) return null;

  const primaryEmail = user?.primaryEmailAddress?.emailAddress;
  const joinDate = user?.createdAt ? format(new Date(user.createdAt), "MMMM d, yyyy") : "Unknown";

  const levelRange = progress ? (progress.xpForNextLevel ?? 100) - (progress.xp - (progress.xpInCurrentLevel ?? 0)) : 100;
  const xpPct = progress ? Math.min(100, Math.round(((progress.xpInCurrentLevel ?? 0) / levelRange) * 100)) : 0;

  const earnedBadges = (progress?.badges ?? []).filter((b) => b.earned);
  const unearnedBadges = (progress?.badges ?? []).filter((b) => !b.earned);

  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto space-y-5">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Profile</h1>
        <p className="text-muted-foreground text-sm">Your progress and achievements</p>
      </div>

      {/* User info */}
      <Card>
        <CardContent className="p-5">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16 sm:h-20 sm:w-20">
              <AvatarImage src={user?.imageUrl} />
              <AvatarFallback className="text-2xl">{user?.firstName?.charAt(0) ?? "U"}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 flex-wrap">
                <h2 className="text-xl font-bold">{user?.fullName ?? "User"}</h2>
                {isLoading ? <Skeleton className="h-10 w-10 rounded-full" /> : <LevelBadge level={progress?.level ?? 1} />}
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">{primaryEmail}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-0.5">
                <Calendar className="w-4 h-4 flex-shrink-0" />
                <span>Joined {joinDate}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* XP & Level */}
      <Card>
        <CardContent className="p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-purple-500" />
            <span className="font-semibold">Experience Points</span>
          </div>
          {isLoading ? (
            <Skeleton className="h-4 w-full rounded-full" />
          ) : (
            <>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Level {progress?.level}</span>
                <span className="text-muted-foreground tabular-nums">{progress?.xp} / {progress?.xpForNextLevel} XP</span>
              </div>
              <div className="h-4 w-full rounded-full bg-muted overflow-hidden">
                <div className="h-full rounded-full bg-purple-500 transition-all" style={{ width: `${xpPct}%` }} />
              </div>
              <div className="text-xs text-muted-foreground">{progress?.xpInCurrentLevel} XP in this level — {levelRange - (progress?.xpInCurrentLevel ?? 0)} more to level up</div>
              <div className="grid grid-cols-3 gap-3 pt-1">
                <div className="text-center p-3 rounded-lg bg-muted/50">
                  <div className="text-lg font-bold">{progress?.xp ?? 0}</div>
                  <div className="text-xs text-muted-foreground">Total XP</div>
                </div>
                <div className="text-center p-3 rounded-lg bg-orange-50 dark:bg-orange-950/20">
                  <div className="text-lg font-bold text-orange-500 flex items-center justify-center gap-1">
                    <Flame className="w-4 h-4" />{progress?.currentStreak ?? 0}
                  </div>
                  <div className="text-xs text-muted-foreground">Current Streak</div>
                </div>
                <div className="text-center p-3 rounded-lg bg-yellow-50 dark:bg-yellow-950/20">
                  <div className="text-lg font-bold text-yellow-600">🏆 {progress?.longestStreak ?? 0}</div>
                  <div className="text-xs text-muted-foreground">Best Streak</div>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Subject stats */}
      {!isLoading && (progress?.subjectStats ?? []).length > 0 && (
        <Card>
          <CardHeader className="pb-2 pt-4 px-5"><CardTitle className="text-base">Subject Breakdown</CardTitle></CardHeader>
          <CardContent className="px-5 pb-4">
            <div className="space-y-3">
              {(progress?.subjectStats ?? []).sort((a, b) => b.totalHours - a.totalHours).map((s) => {
                const total = (progress?.subjectStats ?? []).reduce((acc, x) => acc + x.totalHours, 0);
                const pct = total > 0 ? Math.round((s.totalHours / total) * 100) : 0;
                return (
                  <div key={s.subject}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium">{s.subject}</span>
                      <span className="text-muted-foreground tabular-nums">{s.totalHours}h · {s.sessionCount} sessions</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                      <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Achievements */}
      <Card>
        <CardHeader className="pb-2 pt-4 px-5">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" />
              Achievements
            </CardTitle>
            <span className="text-xs text-muted-foreground">{earnedBadges.length} / {(progress?.badges.length ?? 0)} earned</span>
          </div>
        </CardHeader>
        <CardContent className="px-5 pb-4">
          {isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[1,2,3,4].map(i => <Skeleton key={i} className="h-20 rounded-xl" />)}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[...earnedBadges, ...unearnedBadges].map((badge) => (
                <div key={badge.id} className={`flex flex-col items-center gap-1 p-3 rounded-xl border text-center ${badge.earned ? "bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800" : "bg-muted/20 border-border opacity-40 grayscale"}`}>
                  <span className="text-2xl">{badge.emoji}</span>
                  <span className="text-xs font-semibold leading-tight">{badge.label}</span>
                  <span className="text-xs text-muted-foreground leading-tight">{badge.description}</span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
