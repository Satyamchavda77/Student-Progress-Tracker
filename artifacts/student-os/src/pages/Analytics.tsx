import { useGetAnalytics } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis
} from "recharts";

const COLORS = ["hsl(217,91%,60%)", "hsl(142,71%,45%)", "hsl(280,67%,55%)", "hsl(35,92%,50%)", "hsl(0,72%,51%)"];

const tooltipStyle = { backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", color: "hsl(var(--foreground))" };

export default function Analytics() {
  const { data, isLoading } = useGetAnalytics();

  const radarData = (data?.subjectPerformance ?? []).map((s) => ({
    subject: s.subject.length > 8 ? s.subject.slice(0, 8) + "…" : s.subject,
    hours: s.totalHours,
    sessions: s.sessionCount,
  }));

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-5">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground text-sm">Deep dive into your performance data.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Weekly Study Hours */}
        <Card>
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-base">Weekly Study Hours</CardTitle></CardHeader>
          <CardContent className="px-4 pb-4">
            <div className="h-[240px]">
              {isLoading ? <Skeleton className="w-full h-full" /> : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data?.weeklyStudyHours ?? []} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis dataKey="day" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "hsl(var(--muted))" }} />
                    <Bar dataKey="hours" fill={COLORS[0]} radius={[4,4,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Monthly Study Trend */}
        <Card>
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-base">Monthly Trend (4 weeks)</CardTitle></CardHeader>
          <CardContent className="px-4 pb-4">
            <div className="h-[240px]">
              {isLoading ? <Skeleton className="w-full h-full" /> : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data?.monthlyStudyHours ?? []} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis dataKey="week" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "hsl(var(--muted))" }} />
                    <Bar dataKey="hours" fill={COLORS[1]} radius={[4,4,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Mock Score Trend */}
        <Card>
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-base">Mock Score Trend</CardTitle></CardHeader>
          <CardContent className="px-4 pb-4">
            <div className="h-[240px]">
              {isLoading ? <Skeleton className="w-full h-full" /> : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data?.mockScoreTrend ?? []} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis dataKey="date" fontSize={12} tickFormatter={(v) => v.slice(5)} />
                    <YAxis domain={[0, 100]} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
                    <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}%`, "Score"]} />
                    <Line type="monotone" dataKey="percentage" stroke={COLORS[2]} strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Time by Subject (Pie) */}
        <Card>
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-base">Time by Subject</CardTitle></CardHeader>
          <CardContent className="px-4 pb-4">
            <div className="h-[240px]">
              {isLoading ? <Skeleton className="w-full h-full" /> : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={data?.subjectDistribution ?? []} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={2} dataKey="hours" nameKey="subject">
                      {(data?.subjectDistribution ?? []).map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}h`, "Hours"]} />
                    <Legend iconSize={10} wrapperStyle={{ fontSize: "12px" }} />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Subject Performance Table */}
      <Card>
        <CardHeader className="pb-2 pt-4 px-4 sm:px-5">
          <CardTitle className="text-base">Subject-wise Performance</CardTitle>
        </CardHeader>
        <CardContent className="px-4 sm:px-5 pb-4">
          {isLoading ? (
            <div className="space-y-2">{[1,2,3].map(i => <Skeleton key={i} className="h-12 w-full rounded" />)}</div>
          ) : (data?.subjectPerformance ?? []).length === 0 ? (
            <p className="text-muted-foreground text-sm py-4 text-center">No session data yet. Start studying to see subject stats!</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-muted-foreground">
                    <th className="text-left pb-2 font-medium">Subject</th>
                    <th className="text-right pb-2 font-medium">Total Hrs</th>
                    <th className="text-right pb-2 font-medium">Sessions</th>
                    <th className="text-right pb-2 font-medium">Avg / Session</th>
                    <th className="text-right pb-2 font-medium hidden sm:table-cell">Share</th>
                  </tr>
                </thead>
                <tbody>
                  {(data?.subjectPerformance ?? [])
                    .sort((a, b) => b.totalHours - a.totalHours)
                    .map((s, i) => {
                      const total = (data?.subjectPerformance ?? []).reduce((acc, x) => acc + x.totalHours, 0);
                      const share = total > 0 ? Math.round((s.totalHours / total) * 100) : 0;
                      return (
                        <tr key={s.subject} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                          <td className="py-3 flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                            {s.subject}
                          </td>
                          <td className="py-3 text-right font-medium tabular-nums">{s.totalHours}h</td>
                          <td className="py-3 text-right text-muted-foreground tabular-nums">{s.sessionCount}</td>
                          <td className="py-3 text-right text-muted-foreground tabular-nums">{s.avgSessionHours}h</td>
                          <td className="py-3 text-right hidden sm:table-cell">
                            <div className="flex items-center justify-end gap-2">
                              <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden">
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

      {/* Subject Radar (only if 3+ subjects) */}
      {!isLoading && radarData.length >= 3 && (
        <Card>
          <CardHeader className="pb-2 pt-4 px-4 sm:px-5">
            <CardTitle className="text-base">Subject Balance Radar</CardTitle>
          </CardHeader>
          <CardContent className="px-4 sm:px-5 pb-4">
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis dataKey="subject" fontSize={12} />
                  <Radar name="Hours" dataKey="hours" stroke={COLORS[0]} fill={COLORS[0]} fillOpacity={0.2} strokeWidth={2} />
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
