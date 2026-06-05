import { useUser } from "@clerk/react";
import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Mail, Calendar, Key } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Profile() {
  const { user, isLoaded } = useUser();
  const { toast } = useToast();

  if (!isLoaded || !user) {
    return null; // Or a skeleton
  }

  const primaryEmail = user.primaryEmailAddress?.emailAddress;
  const joinDate = user.createdAt ? format(new Date(user.createdAt), "MMMM d, yyyy") : "Unknown";

  // Simulate change password trigger, actual implementation via Clerk components or API
  const handlePasswordReset = async () => {
    try {
      // In a real scenario, this might redirect to a Clerk-managed page or use clerk components
      toast({ title: "A password reset link would be sent in a production environment." });
    } catch (e) {
      toast({ title: "Failed to initiate password reset", variant: "destructive" });
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
        <p className="text-muted-foreground mt-1">Manage your account settings.</p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center gap-6">
          <Avatar className="h-20 w-20">
            <AvatarImage src={user.imageUrl} />
            <AvatarFallback className="text-2xl">{user.firstName?.charAt(0) || "U"}</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-2xl">{user.fullName || "User"}</CardTitle>
            <CardDescription className="text-base mt-1 flex items-center gap-2">
              <Mail className="w-4 h-4" /> {primaryEmail}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-1 p-4 bg-muted/50 rounded-lg">
              <span className="text-sm font-medium text-muted-foreground flex items-center gap-2"><Calendar className="w-4 h-4" /> Member Since</span>
              <span className="text-lg">{joinDate}</span>
            </div>
          </div>

          <div className="pt-6 border-t space-y-4">
            <h3 className="font-semibold text-lg">Security</h3>
            <div className="flex items-center justify-between p-4 bg-card border rounded-lg">
              <div className="space-y-1">
                <p className="font-medium flex items-center gap-2"><Key className="w-4 h-4" /> Password</p>
                <p className="text-sm text-muted-foreground">Manage your password and security settings via your account portal.</p>
              </div>
              <Button variant="outline" onClick={handlePasswordReset}>Change Password</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
