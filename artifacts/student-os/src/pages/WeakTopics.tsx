import { useState } from "react";
import { 
  useListWeakTopics, useCreateWeakTopic, useUpdateWeakTopic, useDeleteWeakTopic, getListWeakTopicsQueryKey 
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Plus, Trash2, CheckCircle, Target } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  subject: z.string().min(1, "Subject is required"),
  topic: z.string().min(1, "Topic is required"),
});

export default function WeakTopics() {
  const [filter, setFilter] = useState<"all" | "pending" | "revised">("all");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: topics, isLoading } = useListWeakTopics(
    { status: filter !== "all" ? filter : undefined },
    { query: { queryKey: getListWeakTopicsQueryKey({ status: filter !== "all" ? filter : undefined }) } }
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
        toast({ title: "Weak topic added" });
      }
    });
  };

  const handleToggleStatus = (topic: any) => {
    const newStatus = topic.status === "pending" ? "revised" : "pending";
    updateMutation.mutate({ id: topic.id, data: { status: newStatus } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListWeakTopicsQueryKey() });
        toast({ title: `Marked as ${newStatus}` });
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

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Weak Topics</h1>
          <p className="text-muted-foreground">Keep track of areas needing more attention.</p>
        </div>
        <Button onClick={() => setIsAddOpen(true)} className="gap-2">
          <Plus className="w-4 h-4" /> Add Topic
        </Button>
      </div>

      <div className="flex gap-2 bg-card p-1 rounded-lg border w-fit">
        <Button variant={filter === "all" ? "secondary" : "ghost"} size="sm" onClick={() => setFilter("all")}>All</Button>
        <Button variant={filter === "pending" ? "secondary" : "ghost"} size="sm" onClick={() => setFilter("pending")}>Pending</Button>
        <Button variant={filter === "revised" ? "secondary" : "ghost"} size="sm" onClick={() => setFilter("revised")}>Revised</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
          [1,2,3].map(i => <Skeleton key={i} className="h-24 w-full rounded-lg" />)
        ) : topics?.length === 0 ? (
          <div className="col-span-full text-center py-12 text-muted-foreground bg-card rounded-lg border flex flex-col items-center justify-center gap-2">
            <Target className="w-8 h-8 text-muted-foreground/50" />
            No weak topics found. Good job!
          </div>
        ) : (
          topics?.map(topic => (
            <Card key={topic.id} className={`transition-colors ${topic.status === 'revised' ? 'bg-muted/50 border-dashed' : 'border-l-4 border-l-destructive'}`}>
              <CardContent className="p-4 flex flex-col h-full justify-between gap-4">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className={`font-semibold text-lg ${topic.status === 'revised' ? 'line-through text-muted-foreground' : ''}`}>{topic.topic}</h3>
                  </div>
                  <span className="inline-block mt-2 bg-primary/10 text-primary px-2 py-0.5 rounded text-xs font-medium">{topic.subject}</span>
                </div>
                
                <div className="flex justify-between items-center pt-2 border-t">
                  <Button 
                    variant={topic.status === "revised" ? "outline" : "default"} 
                    size="sm" 
                    className="gap-2 text-xs h-8"
                    onClick={() => handleToggleStatus(topic)}
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    {topic.status === "revised" ? "Mark Pending" : "Mark Revised"}
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => handleDelete(topic.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Weak Topic</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="subject" render={({ field }) => (
                <FormItem><FormLabel>Subject</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="topic" render={({ field }) => (
                <FormItem><FormLabel>Topic</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <Button type="submit" className="w-full" disabled={createMutation.isPending}>Add Topic</Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
