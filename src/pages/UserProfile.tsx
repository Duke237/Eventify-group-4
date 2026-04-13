import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { User, Ticket, Settings, Calendar, Save, Camera } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const tabs = [
  { id: "events", label: "My Events", icon: Calendar },
  { id: "tickets", label: "My Tickets", icon: Ticket },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

const UserProfile = () => {
  const { user, profile, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<string>("settings");
  const [fullName, setFullName] = useState(profile?.full_name || "");
  const [bio, setBio] = useState("");
  const [saving, setSaving] = useState(false);
  const [myEvents, setMyEvents] = useState<any[]>([]);
  const [myTickets, setMyTickets] = useState<any[]>([]);

  useEffect(() => {
    if (!user) { navigate("/"); return; }
    setFullName(profile?.full_name || "");
    // Fetch my events
    supabase.from("events").select("*").eq("creator_id", user.id).order("date", { ascending: false }).then(({ data }) => setMyEvents(data || []));
    // Fetch my tickets
    supabase.from("event_registrations").select("*, events(id, title, date)").eq("user_id", user.id).order("created_at", { ascending: false }).then(({ data }) => setMyTickets(data || []));
  }, [user, profile, navigate]);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    await supabase.from("profiles").update({ full_name: fullName.trim() }).eq("user_id", user.id);
    await refreshProfile();
    setSaving(false);
    toast({ title: "Profile updated!" });
  };

  const inputCls = "w-full h-11 bg-muted border border-border rounded-lg px-4 text-sm text-foreground outline-none focus:border-secondary transition-colors placeholder:text-muted-foreground";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar onOpenAuth={() => {}} onCreateEvent={() => {}} />
      <div className="flex-1 max-w-3xl mx-auto w-full px-5 py-10">
        {/* Profile Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-ev-purple flex items-center justify-center text-foreground font-heading font-bold text-2xl">
              {(profile?.full_name || user?.email || "?")[0].toUpperCase()}
            </div>
            <button className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-secondary flex items-center justify-center border-2 border-[#2B293D]">
              <Camera className="w-3.5 h-3.5 text-primary" />
            </button>
          </div>
          <div>
            <h1 className="font-heading font-bold text-xl text-foreground">{profile?.full_name || "User"}</h1>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 border-b border-border">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-heading font-semibold border-b-2 transition-colors bg-transparent ${activeTab === t.id ? "text-secondary border-secondary" : "text-muted-foreground border-transparent hover:text-foreground"}`}
            >
              <t.icon className="w-4 h-4" /> {t.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "settings" && (
          <div className="flex flex-col gap-4 max-w-md">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-muted-foreground font-heading font-semibold">Full Name</label>
              <input value={fullName} onChange={(e) => setFullName(e.target.value)} className={inputCls} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-muted-foreground font-heading font-semibold">Email</label>
              <input value={user?.email || ""} disabled className={`${inputCls} opacity-60`} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-muted-foreground font-heading font-semibold">Bio</label>
              <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={3} className={`${inputCls} h-auto py-3 resize-none`} placeholder="Tell us about yourself..." />
            </div>
            <button onClick={handleSave} disabled={saving} className="self-start flex items-center gap-2 h-10 px-6 bg-secondary text-primary rounded-lg font-heading font-bold text-sm hover:brightness-95 transition-all disabled:opacity-50 border-none">
              <Save className="w-4 h-4" /> {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        )}

        {activeTab === "events" && (
          <div className="flex flex-col gap-3">
            {myEvents.length === 0 ? (
              <p className="text-muted-foreground text-sm py-10 text-center">You haven't created any events yet.</p>
            ) : myEvents.map((ev) => (
              <div key={ev.id} onClick={() => navigate(`/event/${ev.id}`)} className="flex items-center gap-4 bg-muted rounded-xl p-4 border border-border cursor-pointer hover:border-secondary/50 transition-colors">
                <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-[#4a4862]">
                  {ev.image_url ? <img src={ev.image_url} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center"><Calendar className="w-5 h-5 text-muted-foreground" /></div>}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading font-semibold text-foreground text-sm truncate">{ev.title}</h3>
                  <p className="text-xs text-muted-foreground">{new Date(ev.date).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "tickets" && (
          <div className="flex flex-col gap-3">
            {myTickets.length === 0 ? (
              <p className="text-muted-foreground text-sm py-10 text-center">No tickets yet.</p>
            ) : myTickets.map((t) => (
              <div key={t.id} onClick={() => navigate(`/event/${t.events?.id}`)} className="flex items-center gap-4 bg-muted rounded-xl p-4 border border-border cursor-pointer hover:border-secondary/50 transition-colors">
                <Ticket className="w-5 h-5 text-secondary shrink-0" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading font-semibold text-foreground text-sm truncate">{t.events?.title || "Event"}</h3>
                  <p className="text-xs text-muted-foreground">{t.events?.date ? new Date(t.events.date).toLocaleDateString() : ""}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default UserProfile;
