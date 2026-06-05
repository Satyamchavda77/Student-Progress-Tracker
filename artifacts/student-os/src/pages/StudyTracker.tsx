import { useState } from "react";
import { 
  useListStudySessions, useCreateStudySession, useUpdateStudySession, useDeleteStudySession, getListStudySessionsQueryKey 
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
import { Search, Plus, Trash2, Edit2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  subject: z.string().min(1, "Subject is required"),
  topic: z.string().min(1, "Topic is required"),
  durationHours: z.coerce.number().min(0.1, "Duration must be > 0"),
  date: z.string().min(1, "Date is required"),
});

export default function StudyTracker() {
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editSession, setEditSession] = useState<any>(null);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: sessions, isLoading } = useListStudySessions(
    { search: search || undefined, subject: subject || undefined },
    { query: { queryKey: getListStudySessionsQueryKey({ search: search || undefined, subject: subject || undefined }) } }
  );

  const createMutation = useCreateStudySession();
  const updateMutation = useUpdateStudySession();
  const deleteMutation = useDeleteStudySession();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { subject: "", topic: "", durationHours: 1, date: format(new Date(), "yyyy-MM-dd") },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    if (editSession) {
      updateMutation.mutate({ id: editSession.id, data }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListStudySessionsQueryKey() });
          setEditSession(null);
          toast({ title: "Session updated" });
        }
      });
    } else {
      createMutation.mutate({ data }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListStudySessionsQueryKey() });
          setIsAddOpen(false);
          form.reset();
          toast({ title: "Session added" });
        }
      });
    }
  };

  const openEdit = (session: any) => {
    form.reset({
      subject: session.subject,
      topic: session.topic,
      durationHours: session.durationHours,
      date: format(new Date(session.date), "yyyy-MM-dd")
    });
    setEditSession(session);
  };

  const handleDelete = (id: number) => {
    if (confirm("Delete this session?")) {
      deleteMutation.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListStudySessionsQueryKey() });
          toast({ title: "Session deleted" });
        }
      });
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Study Tracker</h1>
          <p className="text-muted-foreground">Log your study hours and topics covered.</p>
        </div>
        <Button onClick={() => { form.reset(); setIsAddOpen(true); }} className="gap-2">
          <Plus className="w-4 h-4" /> Add Session
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search topics..." 
            value={search} 
            onChange={(e) => setSearch(e.target.value)} 
            className="pl-9"
          />
        </div>
        <Input 
          placeholder="Filter by subject" 
          value={subject} 
          onChange={(e) => setSubject(e.target.value)} 
          className="w-full sm:w-64"
        />
      </div>

      <div className="grid gap-4">
        {isLoading ? (
          [1,2,3].map(i => <Skeleton key={i} className="h-24 w-full rounded-lg" />)
        ) : sessions?.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground bg-card rounded-lg border">No sessions found. Start tracking!</div>
        ) : (
          sessions?.map(session => (
            <Card key={session.id}>
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-lg">{session.topic}</h3>
                  <div className="text-sm text-muted-foreground flex gap-2 items-center">
                    <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-xs font-medium">{session.subject}</span>
                    <span>•</span>
                    <span>{session.durationHours} hrs</span>
                    <span>•</span>
                    <span>{format(new Date(session.date), "MMM d, yyyy")}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" onClick={() => openEdit(session)}>
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDelete(session.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <Dialog open={isAddOpen || !!editSession} onOpenChange={(open) => {
        if (!open) { setIsAddOpen(false); setEditSession(null); }
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editSession ? "Edit Session" : "Add Study Session"}</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="subject" render={({ field }) => (
                <FormItem><FormLabel>Subject</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="topic" render={({ field }) => (
                <FormItem><FormLabel>Topic</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="durationHours" render={({ field }) => (
                <FormItem><FormLabel>Duration (Hours)</FormLabel><FormControl><Input type="number" step="0.1" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="date" render={({ field }) => (
                <FormItem><FormLabel>Date</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <Button type="submit" className="w-full" disabled={createMutation.isPending || updateMutation.isPending}>
                {editSession ? "Save Changes" : "Add Session"}
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
