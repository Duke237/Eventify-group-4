import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useAdminCheck } from "@/hooks/useAdminCheck";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Users, Calendar, Activity, Mail, Shield, Ban, Trash2, Send,
  ArrowLeft, Search, UserCheck, UserX, RefreshCw, Eye, X, Check,
} from "lucide-react";
import { format } from "date-fns";

interface AuthUser {
  id: string;
  email: string;
  created_at: string;
  last_sign_in_at: string | null;
  user_metadata: { full_name?: string };
}

interface ProfileRow {
  user_id: string;
  full_name: string | null;
  banned: boolean;
  created_at: string;
}

interface EventRow {
  id: string;
  title: string;
  date: string;
  location: string | null;
  creator_id: string;
  created_at: string;
  capacity: number | null;
  is_free: boolean | null;
}

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isAdmin, loading: adminLoading } = useAdminCheck();
  const { toast } = useToast();

  const [authUsers, setAuthUsers] = useState<AuthUser[]>([]);
  const [profiles, setProfiles] = useState<ProfileRow[]>([]);
  const [events, setEvents] = useState<EventRow[]>([]);
  const [activityLogs, setActivityLogs] = useState<any[]>([]);
  const [searchUsers, setSearchUsers] = useState("");
  const [searchEvents, setSearchEvents] = useState("");
  const [loadingAction, setLoadingAction] = useState<string | null>(null);
  const [dataLoading, setDataLoading] = useState(true);

  // Email composer state
  const [emailSubject, setEmailSubject] = useState("");
  const [emailContent, setEmailContent] = useState("");
  const [selectedRecipients, setSelectedRecipients] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);

  useEffect(() => {
    if (!adminLoading && !isAdmin) {
      navigate("/");
    }
  }, [adminLoading, isAdmin, navigate]);

  const fetchData = async () => {
    setDataLoading(true);

    // Fetch auth users via admin edge function
    const { data: usersData } = await supabase.functions.invoke("admin-actions", {
      body: { action: "list_users" },
    });
    if (usersData?.users) setAuthUsers(usersData.users);

    // Fetch profiles
    const { data: profilesData } = await supabase.from("profiles").select("user_id, full_name, banned, created_at");
    if (profilesData) setProfiles(profilesData as ProfileRow[]);

    // Fetch events
    const { data: eventsData } = await supabase.from("events").select("id, title, date, location, creator_id, created_at, capacity, is_free").order("created_at", { ascending: false });
    if (eventsData) setEvents(eventsData);

    // Fetch activity logs
    const { data: logsData } = await supabase.from("activity_log").select("*").order("created_at", { ascending: false }).limit(100);
    if (logsData) setActivityLogs(logsData);

    setDataLoading(false);
  };

  useEffect(() => {
    if (isAdmin) fetchData();
  }, [isAdmin]);

  const getProfile = (userId: string) => profiles.find((p) => p.user_id === userId);
  const getUserEmail = (userId: string) => authUsers.find((u) => u.id === userId)?.email || "Unknown";

  const handleBan = async (userId: string, ban: boolean) => {
    setLoadingAction(userId);
    const { error } = await supabase.functions.invoke("admin-actions", {
      body: { action: ban ? "ban" : "unban", targetUserId: userId },
    });
    if (error) {
      toast({ title: "Error", description: "Failed to update user", variant: "destructive" });
    } else {
      toast({ title: ban ? "User Banned" : "User Unbanned" });
      fetchData();
    }
    setLoadingAction(null);
  };

  const handleDelete = async (userId: string) => {
    if (!confirm("Are you sure? This will permanently delete this user and all their data.")) return;
    setLoadingAction(userId);
    const { error } = await supabase.functions.invoke("admin-actions", {
      body: { action: "delete", targetUserId: userId },
    });
    if (error) {
      toast({ title: "Error", description: "Failed to delete user", variant: "destructive" });
    } else {
      toast({ title: "User Deleted" });
      fetchData();
    }
    setLoadingAction(null);
  };

  const handleSendEmail = async () => {
    if (selectedRecipients.length === 0 || !emailSubject.trim() || !emailContent.trim()) {
      toast({ title: "Missing fields", description: "Select recipients and fill subject & content", variant: "destructive" });
      return;
    }
    setSendingEmail(true);
    const { data, error } = await supabase.functions.invoke("admin-send-email", {
      body: {
        recipients: selectedRecipients,
        subject: emailSubject,
        htmlContent: emailContent,
      },
    });
    if (error) {
      toast({ title: "Error", description: "Failed to send emails", variant: "destructive" });
    } else {
      const sent = data?.results?.filter((r: any) => r.status === "sent").length || 0;
      toast({ title: "Emails Sent", description: `${sent}/${selectedRecipients.length} emails delivered` });
      setEmailSubject("");
      setEmailContent("");
      setSelectedRecipients([]);
      setSelectAll(false);
    }
    setSendingEmail(false);
  };

  const toggleRecipient = (email: string) => {
    setSelectedRecipients((prev) =>
      prev.includes(email) ? prev.filter((e) => e !== email) : [...prev, email]
    );
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedRecipients([]);
    } else {
      setSelectedRecipients(filteredUsers.map((u) => u.email).filter(Boolean));
    }
    setSelectAll(!selectAll);
  };

  const filteredUsers = authUsers.filter(
    (u) =>
      u.email?.toLowerCase().includes(searchUsers.toLowerCase()) ||
      u.user_metadata?.full_name?.toLowerCase().includes(searchUsers.toLowerCase())
  );

  const filteredEvents = events.filter(
    (e) =>
      e.title.toLowerCase().includes(searchEvents.toLowerCase()) ||
      e.location?.toLowerCase().includes(searchEvents.toLowerCase())
  );

  if (adminLoading || dataLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <RefreshCw className="w-8 h-8 animate-spin text-primary" />
          <p className="text-muted-foreground font-heading font-medium">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) return null;

  const totalUsers = authUsers.length;
  const bannedUsers = profiles.filter((p) => p.banned).length;
  const totalEvents = events.length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground px-3 sm:px-4 md:px-10 py-3 sm:py-4 flex items-center gap-2 sm:gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/")} className="text-primary-foreground hover:bg-primary-foreground/10 h-8 w-8 sm:h-10 sm:w-10">
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </Button>
        <Shield className="w-5 h-5 sm:w-6 sm:h-6" />
        <h1 className="font-heading font-bold text-base sm:text-lg md:text-xl">Admin</h1>
        <span className="ml-auto text-[10px] sm:text-xs text-primary-foreground/60 font-heading truncate max-w-[120px] sm:max-w-none">{user?.email}</span>
      </div>

      <div className="px-3 sm:px-4 md:px-10 py-4 sm:py-6 max-w-[1400px] mx-auto">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 mb-6 sm:mb-8">
          <Card className="border-none shadow-md">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-100"><Users className="w-5 h-5 text-blue-600" /></div>
              <div>
                <p className="text-2xl font-heading font-bold text-foreground">{totalUsers}</p>
                <p className="text-xs text-muted-foreground font-heading">Total Users</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-md">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-red-100"><Ban className="w-5 h-5 text-red-600" /></div>
              <div>
                <p className="text-2xl font-heading font-bold text-foreground">{bannedUsers}</p>
                <p className="text-xs text-muted-foreground font-heading">Banned</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-md">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-green-100"><Calendar className="w-5 h-5 text-green-600" /></div>
              <div>
                <p className="text-2xl font-heading font-bold text-foreground">{totalEvents}</p>
                <p className="text-xs text-muted-foreground font-heading">Events</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-md">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-purple-100"><Activity className="w-5 h-5 text-purple-600" /></div>
              <div>
                <p className="text-2xl font-heading font-bold text-foreground">{activityLogs.length}</p>
                <p className="text-xs text-muted-foreground font-heading">Activities</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="users" className="space-y-4">
          <TabsList className="bg-card border shadow-sm h-auto flex-wrap w-full justify-start">
            <TabsTrigger value="users" className="font-heading text-xs sm:text-sm gap-1 sm:gap-1.5"><Users className="w-3.5 h-3.5 sm:w-4 sm:h-4" /><span className="hidden sm:inline">Users</span></TabsTrigger>
            <TabsTrigger value="events" className="font-heading text-xs sm:text-sm gap-1 sm:gap-1.5"><Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" /><span className="hidden sm:inline">Events</span></TabsTrigger>
            <TabsTrigger value="activity" className="font-heading text-xs sm:text-sm gap-1 sm:gap-1.5"><Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4" /><span className="hidden sm:inline">Activity</span></TabsTrigger>
            <TabsTrigger value="email" className="font-heading text-xs sm:text-sm gap-1 sm:gap-1.5"><Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" /><span className="hidden sm:inline">Email</span></TabsTrigger>
          </TabsList>

          {/* Users Tab */}
          <TabsContent value="users">
            <Card className="border-none shadow-md">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <CardTitle className="font-heading text-lg">All Users ({filteredUsers.length})</CardTitle>
                  <div className="relative w-full max-w-xs">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input placeholder="Search users..." value={searchUsers} onChange={(e) => setSearchUsers(e.target.value)} className="pl-9" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="font-heading">Name</TableHead>
                        <TableHead className="font-heading">Email</TableHead>
                        <TableHead className="font-heading">Signed Up</TableHead>
                        <TableHead className="font-heading">Last Login</TableHead>
                        <TableHead className="font-heading">Status</TableHead>
                        <TableHead className="font-heading text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredUsers.map((u) => {
                        const profile = getProfile(u.id);
                        const isBanned = profile?.banned;
                        const isCurrentUser = u.id === user?.id;
                        return (
                          <TableRow key={u.id} className={isBanned ? "bg-red-50/50" : ""}>
                            <TableCell className="font-medium">
                              {u.user_metadata?.full_name || profile?.full_name || "—"}
                            </TableCell>
                            <TableCell className="text-muted-foreground text-sm">{u.email}</TableCell>
                            <TableCell className="text-sm text-muted-foreground">
                              {format(new Date(u.created_at), "MMM d, yyyy")}
                            </TableCell>
                            <TableCell className="text-sm text-muted-foreground">
                              {u.last_sign_in_at ? format(new Date(u.last_sign_in_at), "MMM d, yyyy HH:mm") : "Never"}
                            </TableCell>
                            <TableCell>
                              {isBanned ? (
                                <Badge variant="destructive" className="text-xs"><UserX className="w-3 h-3 mr-1" />Banned</Badge>
                              ) : (
                                <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-xs"><UserCheck className="w-3 h-3 mr-1" />Active</Badge>
                              )}
                            </TableCell>
                            <TableCell className="text-right">
                              {!isCurrentUser && (
                                <div className="flex items-center gap-1 justify-end">
                                  {isBanned ? (
                                    <Button size="sm" variant="outline" onClick={() => handleBan(u.id, false)} disabled={loadingAction === u.id} className="text-xs h-7 gap-1">
                                      <Check className="w-3 h-3" />Unban
                                    </Button>
                                  ) : (
                                    <Button size="sm" variant="outline" onClick={() => handleBan(u.id, true)} disabled={loadingAction === u.id} className="text-xs h-7 gap-1 text-orange-600 border-orange-200 hover:bg-orange-50">
                                      <Ban className="w-3 h-3" />Ban
                                    </Button>
                                  )}
                                  <Button size="sm" variant="outline" onClick={() => handleDelete(u.id)} disabled={loadingAction === u.id} className="text-xs h-7 gap-1 text-red-600 border-red-200 hover:bg-red-50">
                                    <Trash2 className="w-3 h-3" />Delete
                                  </Button>
                                </div>
                              )}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Events Tab */}
          <TabsContent value="events">
            <Card className="border-none shadow-md">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <CardTitle className="font-heading text-lg">All Events ({filteredEvents.length})</CardTitle>
                  <div className="relative w-full max-w-xs">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input placeholder="Search events..." value={searchEvents} onChange={(e) => setSearchEvents(e.target.value)} className="pl-9" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="font-heading">Title</TableHead>
                        <TableHead className="font-heading">Date</TableHead>
                        <TableHead className="font-heading">Location</TableHead>
                        <TableHead className="font-heading">Created By</TableHead>
                        <TableHead className="font-heading">Capacity</TableHead>
                        <TableHead className="font-heading">Price</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredEvents.map((ev) => (
                        <TableRow key={ev.id} className="cursor-pointer hover:bg-muted/50" onClick={() => navigate(`/event/${ev.id}`)}>
                          <TableCell className="font-medium">{ev.title}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {format(new Date(ev.date), "MMM d, yyyy HH:mm")}
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">{ev.location || "—"}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">{getUserEmail(ev.creator_id)}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">{ev.capacity ?? "∞"}</TableCell>
                          <TableCell>
                            {ev.is_free ? (
                              <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-xs">Free</Badge>
                            ) : (
                              <Badge variant="secondary" className="text-xs">Paid</Badge>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Activity Tab */}
          <TabsContent value="activity">
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="font-heading text-lg">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="font-heading">Action</TableHead>
                        <TableHead className="font-heading">By</TableHead>
                        <TableHead className="font-heading">Details</TableHead>
                        <TableHead className="font-heading">Time</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {activityLogs.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={4} className="text-center text-muted-foreground py-10">No activity yet</TableCell>
                        </TableRow>
                      ) : (
                        activityLogs.map((log) => (
                          <TableRow key={log.id}>
                            <TableCell>
                              <Badge variant="outline" className="text-xs font-heading capitalize">
                                {log.action.replace(/_/g, " ")}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-sm text-muted-foreground">
                              {getUserEmail(log.user_id)}
                            </TableCell>
                            <TableCell className="text-sm text-muted-foreground max-w-[300px] truncate">
                              {log.details ? JSON.stringify(log.details) : "—"}
                            </TableCell>
                            <TableCell className="text-sm text-muted-foreground">
                              {format(new Date(log.created_at), "MMM d, yyyy HH:mm")}
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Email Tab */}
          <TabsContent value="email">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Compose */}
              <Card className="border-none shadow-md">
                <CardHeader>
                  <CardTitle className="font-heading text-lg flex items-center gap-2"><Mail className="w-5 h-5" />Compose Email</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-heading font-medium text-foreground mb-1 block">Subject</label>
                    <Input placeholder="Email subject..." value={emailSubject} onChange={(e) => setEmailSubject(e.target.value)} />
                  </div>
                  <div>
                    <label className="text-sm font-heading font-medium text-foreground mb-1 block">
                      Content <span className="text-muted-foreground font-normal">(HTML supported)</span>
                    </label>
                    <textarea
                      className="flex min-h-[200px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      placeholder="Write your email content here... You can use HTML tags like <h2>, <p>, <img src='...'>, <a href='...'> etc."
                      value={emailContent}
                      onChange={(e) => setEmailContent(e.target.value)}
                    />
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">{selectedRecipients.length}</span> recipient(s) selected
                    </p>
                    <Button onClick={handleSendEmail} disabled={sendingEmail || selectedRecipients.length === 0} className="gap-2 font-heading font-bold">
                      {sendingEmail ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                      Send Email
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Recipients */}
              <Card className="border-none shadow-md">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="font-heading text-lg">Select Recipients</CardTitle>
                    <Button variant="outline" size="sm" onClick={handleSelectAll} className="text-xs h-7 font-heading">
                      {selectAll ? "Deselect All" : "Select All"}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="max-h-[400px] overflow-y-auto space-y-1">
                    {authUsers.map((u) => {
                      const isSelected = selectedRecipients.includes(u.email);
                      return (
                        <div
                          key={u.id}
                          onClick={() => toggleRecipient(u.email)}
                          className={`flex items-center gap-3 p-2.5 rounded-lg cursor-pointer transition-colors ${
                            isSelected ? "bg-primary/10 border border-primary/20" : "hover:bg-muted"
                          }`}
                        >
                          <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                            isSelected ? "bg-primary border-primary" : "border-muted-foreground/30"
                          }`}>
                            {isSelected && <Check className="w-3 h-3 text-primary-foreground" />}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium truncate">{u.user_metadata?.full_name || "—"}</p>
                            <p className="text-xs text-muted-foreground truncate">{u.email}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
