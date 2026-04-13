import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { format } from "date-fns";
import { Ticket, Calendar, MapPin, ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const MyTickets = () => {
  const { user } = useAuth();
  const [tickets, setTickets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const fetch = async () => {
      const { data } = await supabase
        .from("event_registrations")
        .select("*, events(id, title, date, venue, location, image_url)")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      setTickets(data || []);
      setLoading(false);
    };
    fetch();
  }, [user]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar onOpenAuth={() => {}} onCreateEvent={() => {}} />
      <div className="flex-1 max-w-3xl mx-auto w-full px-5 py-10">
        <h1 className="font-heading font-bold text-2xl text-foreground mb-6 flex items-center gap-2">
          <Ticket className="w-6 h-6 text-secondary" /> My Tickets
        </h1>

        {loading ? (
          <div className="flex flex-col gap-3">
            {[1, 2, 3].map((i) => <div key={i} className="h-24 rounded-xl bg-muted animate-pulse" />)}
          </div>
        ) : tickets.length === 0 ? (
          <div className="text-center py-20">
            <Ticket className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground font-heading mb-4">No tickets yet</p>
            <Link to="/" className="inline-flex h-10 px-6 items-center bg-secondary text-primary rounded-lg font-heading font-bold text-sm hover:brightness-95 transition-all">
              Browse Events
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {tickets.map((t) => {
              const ev = t.events;
              return (
                <div key={t.id} className="flex items-center gap-4 bg-muted rounded-xl p-4 border border-border">
                  <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-[#4a4862]">
                    {ev?.image_url ? (
                      <img src={ev.image_url} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center"><Ticket className="w-6 h-6 text-muted-foreground" /></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-heading font-semibold text-foreground text-sm truncate">{ev?.title || "Event"}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-muted-foreground flex items-center gap-1"><Calendar className="w-3 h-3" /> {ev?.date ? format(new Date(ev.date), "MMM d, yyyy") : ""}</span>
                      {ev?.venue && <span className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="w-3 h-3" /> {ev.venue}</span>}
                    </div>
                    <span className={`inline-block mt-1.5 text-xs font-heading font-semibold px-2 py-0.5 rounded-full ${t.payment_status === "paid" ? "bg-green-500/20 text-green-400" : "bg-secondary/20 text-secondary"}`}>
                      {t.payment_status === "paid" ? "Paid" : "Free"}
                    </span>
                  </div>
                  <Link to={`/event/${ev?.id}`} className="shrink-0 flex items-center gap-1 px-4 h-9 rounded-lg border border-secondary text-secondary text-xs font-heading font-semibold hover:bg-secondary/10 transition-colors">
                    <ExternalLink className="w-3.5 h-3.5" /> View
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default MyTickets;
