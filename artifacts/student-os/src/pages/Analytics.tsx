import { useGetAnalytics } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis
} from "recharts";

const COLORS = ["#7C3AED", "#06B6D4", "#34D399", "#FBBF24", "#F87171"];

const tooltipStyle = {
  backgroundColor: "hsl(var(--card))",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "10px",
  color: "hsl(var(--foreground))",
  boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
};

export default function Analytics() {
  const { data, isLoading } = useGetAnalytics();

  const radarData = (data?.subjectPerformance ?? []).map((s) => ({
    subject: s.subject.length > 8 ? s.subject.slice(0, 8) + "…" : s.subject,
    hours: s.totalHours,
    sessions: s.sessionCount,
  }));

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground text-sm mt-0.5">Deep dive into your performance data.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Weekly Study Hours */}
        <Card>
          <CardHeader className="pb-2 pt-5 px-5">
            <CardTitle className="text-sm font-semibold tracking-wider uppercase text-muted-foreground">Weekly Study Hours</CardTitle>
          </CardHeader>
          <CardContent className="px-5 pb-5">
            <div className="h-[240px]">
              {isLoading ? <Skeleton className="w-full h-full" /> : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data?.weeklyStudyHours ?? []} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="day" fontSize={11} tickLine={false} axisLine={false} tick={{ fill: "hsl(var(--muted-foreground))" }} />
                    <YAxis fontSize={11} tickLine={false} axisLine={false} tick={{ fill: "hsl(var(--muted-foreground))" }} />
                    <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
                    <Bar dataKey="hours" fill={COLORS[0]} radius={[4,4,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Monthly Study Trend */}
        <Card>
          <CardHeader className="pb-2 pt-5 px-5">
            <CardTitle className="text-sm font-semibold tracking-wider uppercase text-muted-foreground">Monthly Trend (4 weeks)</CardTitle>
          </CardHeader>
          <CardContent className="px-5 pb-5">
            <div className="h-[240px]">
              {isLoading ? <Skeleton className="w-full h-full" /> : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data?.monthlyStudyHours ?? []} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="week" fontSize={11} tickLine={false} axisLine={false} tick={{ fill: "hsl(var(--muted-foreground))" }} />
                    <YAxis fontSize={11} tickLine={false} axisLine={false} tick={{ fill: "hsl(var(--muted-foreground))" }} />
                    <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
                    <Bar dataKey="hours" fill={COLORS[1]} radius={[4,4,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Mock Score Trend */}
        <Card>
          <CardHeader className="pb-2 pt-5 px-5">
            <CardTitle className="text-sm font-semibold tracking-wider uppercase text-muted-foreground">Mock Score Trend</CardTitle>
          </CardHeader>
          <CardContent className="px-5 pb-5">
            <div className="h-[240px]">
              {isLoading ? <Skeleton className="w-full h-full" /> : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data?.mockScoreTrend ?? []} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="date" fontSize={11} tickFormatter={(v) => v.slice(5)} tick={{ fill: "hsl(var(--muted-foreground))" }} />
                    <YAxis domain={[0, 100]} fontSize={11} tickLine={false} axisLine={false} tick={{ fill: "hsl(var(--muted-foreground))" }} tickFormatter={(v) => `${v}%`} />
                    <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}%`, "Score"]} />
                    <Line type="monotone" dataKey="percentage" stroke={COLORS[0]} strokeWidth={2.5} dot={{ r: 3, fill: COLORS[0] }} activeDot={{ r: 5, fill: COLORS[0], boxShadow: "0 0 8px #7C3AED" }} />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Time by Subject (Donut) */}
        <Card>
          <CardHeader className="pb-2 pt-5 px-5">
            <CardTitle className="text-sm font-semibold tracking-wider uppercase text-muted-foreground">Time by Subject</CardTitle>
          </CardHeader>
          <CardContent className="px-5 pb-5">
            <div className="h-[240px]">
              {isLoading ? <Skeleton className="w-full h-full" /> : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={data?.subjectDistribution ?? []} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={3} dataKey="hours" nameKey="subject">
                      {(data?.subjectDistribution ?? []).map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} strokeWidth={0} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}h`, "Hours"]} />
                    <Legend iconSize={8} iconType="circle" wrapperStyle={{ fontSize: "11px", color: "hsl(var(--muted-foreground))" }} />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Subject Performance Table */}
      <Card>
        <CardHeader className="pb-2 pt-5 px-5">
          <CardTitle className="text-sm font-semibold tracking-wider uppercase text-muted-foreground">Subject-wise Performance</CardTitle>
        </CardHeader>
        <CardContent className="px-5 pb-5">
          {isLoading ? (
            <div className="space-y-2">{[1,2,3].map(i => <Skeleton key={i} className="h-12 w-full rounded" />)}</div>
          ) : (data?.subjectPerformance ?? []).length === 0 ? (
            <p className="text-muted-foreground text-sm py-4 text-center">No session data yet. Start studying to see subject stats!</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-muted-foreground" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                    <th className="text-left pb-3 font-medium">Subject</th>
                    <th className="text-right pb-3 font-medium">Total Hrs</th>
                    <th className="text-right pb-3 font-medium">Sessions</th>
                    <th className="text-right pb-3 font-medium">Avg / Session</th>
                    <th className="text-right pb-3 font-medium hidden sm:table-cell">Share</th>
                  </tr>
                </thead>
                <tbody>
                  {(data?.subjectPerformance ?? [])
                    .sort((a, b) => b.totalHours - a.totalHours)
                    .map((s, i) => {
                      const total = (data?.subjectPerformance ?? []).reduce((acc, x) => acc + x.totalHours, 0);
                      const share = total > 0 ? Math.round((s.totalHours / total) * 100) : 0;
                      return (
                        <tr
                          key={s.subject}
                          className="border-b last:border-0 transition-colors"
                          style={{ borderColor: "rgba(255,255,255,0.04)" }}
                          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(255,255,255,0.02)"; }}
                          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = ""; }}
                        >
                          <td className="py-3 flex items-center gap-2.5">
                            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                            {s.subject}
                          </td>
                          <td className="py-3 text-right font-medium tabular-nums">{s.totalHours}h</td>
                          <td className="py-3 text-right text-muted-foreground tabular-nums">{s.sessionCount}</td>
                          <td className="py-3 text-right text-muted-foreground tabular-nums">{s.avgSessionHours}h</td>
                          <td className="py-3 text-right hidden sm:table-cell">
                            <div className="flex items-center justify-end gap-2">
                              <div className="w-16 h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
                                <div className="h-full rounded-full" style={{ width: `${share}%`, backgroundColor: COLORS[i % COLORS.length] }} />
                              </div>
                              <span className="text-xs text-muted-foreground w-8 text-right">{share}%</span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Subject Radar */}
      {!isLoading && radarData.length >= 3 && (
        <Card>
          <CardHeader className="pb-2 pt-5 px-5">
            <CardTitle className="text-sm font-semibold tracking-wider uppercase text-muted-foreground">Subject Balance Radar</CardTitle>
          </CardHeader>
          <CardContent className="px-5 pb-5">
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.07)" />
                  <PolarAngleAxis dataKey="subject" fontSize={11} tick={{ fill: "hsl(var(--muted-foreground))" }} />
                  <Radar name="Hours" dataKey="hours" stroke={COLORS[0]} fill={COLORS[0]} fillOpacity={0.12} strokeWidth={2} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}h`, "Hours"]} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
