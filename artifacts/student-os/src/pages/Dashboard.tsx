import { useGetDashboardStats } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Flame, Target, TrendingUp } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { data: stats, isLoading } = useGetDashboardStats({ query: { queryKey: ["/api/dashboard/stats"] } });

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of your preparation progress.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="Total Study Hours" 
          value={stats?.totalStudyHours} 
          icon={<Clock className="h-4 w-4 text-primary" />} 
          isLoading={isLoading} 
          suffix=" hrs"
        />
        <StatCard 
          title="Current Streak" 
          value={stats?.currentStreak} 
          icon={<Flame className="h-4 w-4 text-orange-500" />} 
          isLoading={isLoading}
          suffix=" days"
        />
        <StatCard 
          title="Mock Tests Taken" 
          value={stats?.totalMockTests} 
          icon={<Target className="h-4 w-4 text-green-500" />} 
          isLoading={isLoading}
        />
        <StatCard 
          title="Weak Topics" 
          value={stats?.weakTopicsCount} 
          icon={<TrendingUp className="h-4 w-4 text-destructive" />} 
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, isLoading, suffix = "" }: { title: string, value?: number, icon: React.ReactNode, isLoading: boolean, suffix?: string }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-8 w-20" />
        ) : (
          <div className="text-2xl font-bold">
            {value || 0}{suffix}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
