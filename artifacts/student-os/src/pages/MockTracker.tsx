import { useState } from "react";
import { 
  useListMockTests, useCreateMockTest, useUpdateMockTest, useDeleteMockTest, getListMockTestsQueryKey 
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Plus, Trash2, Edit2, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const formSchema = z.object({
  testName: z.string().min(1, "Test name is required"),
  marksObtained: z.coerce.number().min(0, "Marks cannot be negative"),
  totalMarks: z.coerce.number().min(1, "Total marks must be > 0"),
  date: z.string().min(1, "Date is required"),
});

export default function MockTracker() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editTest, setEditTest] = useState<any>(null);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: tests, isLoading } = useListMockTests({ query: { queryKey: getListMockTestsQueryKey() } });

  const createMutation = useCreateMockTest();
  const updateMutation = useUpdateMockTest();
  const deleteMutation = useDeleteMockTest();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { testName: "", marksObtained: 0, totalMarks: 300, date: format(new Date(), "yyyy-MM-dd") },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    if (editTest) {
      updateMutation.mutate({ id: editTest.id, data }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListMockTestsQueryKey() });
          setEditTest(null);
          toast({ title: "Mock test updated" });
        }
      });
    } else {
      createMutation.mutate({ data }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListMockTestsQueryKey() });
          setIsAddOpen(false);
          form.reset();
          toast({ title: "Mock test added" });
        }
      });
    }
  };

  const openEdit = (test: any) => {
    form.reset({
      testName: test.testName,
      marksObtained: test.marksObtained,
      totalMarks: test.totalMarks,
      date: format(new Date(test.date), "yyyy-MM-dd")
    });
    setEditTest(test);
  };

  const handleDelete = (id: number) => {
    if (confirm("Delete this test?")) {
      deleteMutation.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListMockTestsQueryKey() });
          toast({ title: "Test deleted" });
        }
      });
    }
  };

  const chartData = tests?.slice().reverse().map(t => ({
    name: t.testName,
    percentage: t.percentage || Number(((t.marksObtained / t.totalMarks) * 100).toFixed(1))
  })) || [];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Mock Tracker</h1>
          <p className="text-muted-foreground">Monitor your test scores and trends.</p>
        </div>
        <Button onClick={() => { form.reset(); setIsAddOpen(true); }} className="gap-2">
          <Plus className="w-4 h-4" /> Add Test
        </Button>
      </div>

      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" /> Performance Trend
          </h2>
          <div className="h-[300px] w-full">
            {isLoading ? <Skeleton className="w-full h-full" /> : (
              chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[0, 100]} tickFormatter={(val) => `${val}%`} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                      itemStyle={{ color: 'hsl(var(--primary))' }}
                    />
                    <Line type="monotone" dataKey="percentage" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 4, fill: 'hsl(var(--primary))' }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">No data for chart</div>
              )
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
          [1,2,3].map(i => <Skeleton key={i} className="h-32 w-full rounded-lg" />)
        ) : tests?.length === 0 ? (
          <div className="col-span-full text-center py-12 text-muted-foreground bg-card rounded-lg border">No tests found. Add your first mock test!</div>
        ) : (
          tests?.map(test => {
            const percentage = test.percentage || ((test.marksObtained / test.totalMarks) * 100).toFixed(1);
            return (
              <Card key={test.id} className="relative overflow-hidden group">
                <div className={`absolute top-0 left-0 w-1 h-full ${Number(percentage) >= 80 ? 'bg-green-500' : Number(percentage) >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`} />
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-lg line-clamp-1">{test.testName}</h3>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(test)}>
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => handleDelete(test.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-3xl font-bold">{test.marksObtained}<span className="text-lg text-muted-foreground font-normal">/{test.totalMarks}</span></div>
                      <div className="text-sm text-muted-foreground mt-1">{format(new Date(test.date), "MMM d, yyyy")}</div>
                    </div>
                    <div className="text-xl font-bold text-primary">{percentage}%</div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      <Dialog open={isAddOpen || !!editTest} onOpenChange={(open) => {
        if (!open) { setIsAddOpen(false); setEditTest(null); }
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editTest ? "Edit Mock Test" : "Add Mock Test"}</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="testName" render={({ field }) => (
                <FormItem><FormLabel>Test Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="marksObtained" render={({ field }) => (
                  <FormItem><FormLabel>Marks Obtained</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="totalMarks" render={({ field }) => (
                  <FormItem><FormLabel>Total Marks</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
              </div>
              <FormField control={form.control} name="date" render={({ field }) => (
                <FormItem><FormLabel>Date</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <Button type="submit" className="w-full" disabled={createMutation.isPending || updateMutation.isPending}>
                {editTest ? "Save Changes" : "Add Test"}
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
