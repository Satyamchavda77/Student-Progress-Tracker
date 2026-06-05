import { useState } from "react";
import {
  useListWeakTopics, useCreateWeakTopic, useUpdateWeakTopic, useDeleteWeakTopic, getListWeakTopicsQueryKey
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Plus, Trash2, RefreshCw, Target, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const REVIEW_INTERVALS = [1, 3, 7, 14, 30];

function getIntervalLabel(reviewCount: number): string {
  const days = REVIEW_INTERVALS[Math.min(reviewCount, REVIEW_INTERVALS.length - 1)];
  return `${days}d`;
}

function formatNextReview(date: string | null | undefined, dueForReview: boolean | undefined): { label: string; urgent: boolean } {
  if (!date) return { label: "Due now", urgent: true };
  if (dueForReview) return { label: "Due today", urgent: true };
  const d = new Date(date + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.round((d.getTime() - today.getTime()) / 86400000);
  if (diff <= 0) return { label: "Due today", urgent: true };
  if (diff === 1) return { label: "Due tomorrow", urgent: false };
  return { label: `Due in ${diff}d`, urgent: false };
}

const formSchema = z.object({
  subject: z.string().min(1, "Subject is required"),
  topic: z.string().min(1, "Topic is required"),
});

type FilterType = "all" | "due" | "upcoming";

export default function WeakTopics() {
  const [filter, setFilter] = useState<FilterType>("all");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: topics, isLoading } = useListWeakTopics(
    filter === "due" ? { dueToday: "true" } : {},
    { query: { queryKey: getListWeakTopicsQueryKey(filter === "due" ? { dueToday: "true" } : {}) } }
  );

  const createMutation = useCreateWeakTopic();
  const updateMutation = useUpdateWeakTopic();
  const deleteMutation = useDeleteWeakTopic();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { subject: "", topic: "" },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    createMutation.mutate({ data: { ...data, status: "pending" } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListWeakTopicsQueryKey() });
        setIsAddOpen(false);
        form.reset();
        toast({ title: "Weak topic added — review starts tomorrow!" });
      }
    });
  };

  const handleMarkRevised = (topic: { id: number; reviewCount: number }) => {
    updateMutation.mutate({ id: topic.id, data: { markRevised: true } as any }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListWeakTopicsQueryKey() });
        const nextInterval = getIntervalLabel(topic.reviewCount + 1);
        toast({ title: "Marked as revised!", description: `Next review in ${nextInterval}` });
      }
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("Delete this topic?")) {
      deleteMutation.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListWeakTopicsQueryKey() });
          toast({ title: "Topic deleted" });
        }
      });
    }
  };

  const dueCount = topics?.filter((t) => t.dueForReview).length ?? 0;

  const displayed = filter === "upcoming"
    ? topics?.filter((t) => !t.dueForReview) ?? []
    : topics ?? [];

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-5">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Weak Topics</h1>
          <p className="text-muted-foreground text-sm">Spaced repetition keeps forgetting at bay.</p>
        </div>
        <Button onClick={() => setIsAddOpen(true)} className="gap-2">
          <Plus className="w-4 h-4" /> Add Topic
        </Button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1.5 bg-muted/50 p-1 rounded-lg w-fit">
        <Button variant={filter === "all" ? "secondary" : "ghost"} size="sm" className="h-7 px-3 text-xs" onClick={() => setFilter("all")}>All</Button>
        <Button variant={filter === "due" ? "secondary" : "ghost"} size="sm" className="h-7 px-3 text-xs gap-1.5" onClick={() => setFilter("due")}>
          <AlertCircle className="w-3 h-3" />
          Due Today
          {dueCount > 0 && <span className="bg-orange-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs leading-none">{dueCount}</span>}
        </Button>
        <Button variant={filter === "upcoming" ? "secondary" : "ghost"} size="sm" className="h-7 px-3 text-xs gap-1.5" onClick={() => setFilter("upcoming")}>
          <Clock className="w-3 h-3" />
          Upcoming
        </Button>
      </div>

      {/* Spaced repetition legend */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
        <span className="font-medium">Review intervals:</span>
        {REVIEW_INTERVALS.map((d, i) => (
          <span key={d} className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-primary/60 inline-block" />
            Rev {i + 1}: {d === 30 ? "30d (max)" : `${d}d`}
          </span>
        ))}
      </div>

      {/* Topic grid */}
      <div className="grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
          [1,2,3].map(i => <Skeleton key={i} className="h-36 w-full rounded-xl" />)
        ) : displayed.length === 0 ? (
          <div className="col-span-full text-center py-12 text-muted-foreground bg-card rounded-xl border flex flex-col items-center gap-2">
            <Target className="w-8 h-8 text-muted-foreground/40" />
            {filter === "due" ? "No topics due today. Great job staying on top!" : "No topics here yet."}
          </div>
        ) : (
          displayed.map((topic) => {
            const { label: reviewLabel, urgent } = formatNextReview(topic.nextReviewDate, topic.dueForReview);
            return (
              <Card key={topic.id} className={`transition-all ${urgent ? "border-orange-300 dark:border-orange-700 shadow-sm" : "border-border"}`}>
                <CardContent className="p-4 flex flex-col h-full gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold leading-tight">{topic.topic}</h3>
                      <span className="inline-block mt-1 bg-primary/10 text-primary px-2 py-0.5 rounded text-xs font-medium">{topic.subject}</span>
                    </div>
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive shrink-0" onClick={() => handleDelete(topic.id)}>
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    {urgent && (
                      <Badge variant="outline" className="text-xs border-orange-300 text-orange-700 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/20 gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {reviewLabel}
                      </Badge>
                    )}
                    {!urgent && (
                      <Badge variant="outline" className="text-xs gap-1">
                        <Clock className="w-3 h-3" />
                        {reviewLabel}
                      </Badge>
                    )}
                    <Badge variant="outline" className="text-xs">
                      Rev #{topic.reviewCount}
                    </Badge>
                  </div>

                  {/* Review interval progress dots */}
                  <div className="flex items-center gap-1.5">
                    {REVIEW_INTERVALS.map((_, i) => (
                      <div key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${i < topic.reviewCount ? "bg-green-500" : "bg-muted"}`} />
                    ))}
                  </div>

                  <Button
                    size="sm"
                    variant={urgent ? "default" : "outline"}
                    className="w-full gap-2 mt-auto"
                    onClick={() => handleMarkRevised(topic)}
                    disabled={updateMutation.isPending}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Mark Revised
                  </Button>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Add Weak Topic</DialogTitle></DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="subject" render={({ field }) => (
                <FormItem><FormLabel>Subject</FormLabel><FormControl><Input {...field} placeholder="e.g. Physics" /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="topic" render={({ field }) => (
                <FormItem><FormLabel>Topic</FormLabel><FormControl><Input {...field} placeholder="e.g. Rotational Dynamics" /></FormControl><FormMessage /></FormItem>
              )} />
              <p className="text-xs text-muted-foreground">First review will be scheduled for tomorrow. Each revision extends the interval.</p>
              <Button type="submit" className="w-full" disabled={createMutation.isPending}>Add Topic</Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
