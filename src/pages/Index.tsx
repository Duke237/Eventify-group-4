import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import type { Tables } from "@/integrations/supabase/types";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ExploreCategories from "@/components/ExploreCategories";
import EventFilterChips from "@/components/EventFilterChips";
import EventCard from "@/components/EventCard";
import PromoBanner from "@/components/PromoBanner";
import NewsletterStrip from "@/components/NewsletterStrip";
import AuthModal from "@/components/AuthModal";
import CreateEventModal from "@/components/CreateEventModal";
import Footer from "@/components/Footer";
import { Plus, Calendar } from "lucide-react";

type EventWithCategory = Tables<"events"> & { categories: { name: string; icon: string | null } | null };

const Index = () => {
  const { user, profile, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [events, setEvents] = useState<EventWithCategory[]>([]);
  const [selectedChip, setSelectedChip] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [authModal, setAuthModal] = useState<{ open: boolean; mode: "login" | "signup" }>({ open: false, mode: "login" });
  const [createModal, setCreateModal] = useState(false);
  const [eventsLoading, setEventsLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && user && profile && !profile.interests_selected) {
      navigate("/interests");
    }
  }, [authLoading, user, profile, navigate]);

  useEffect(() => {
    const fetchEvents = async () => {
      const { data } = await supabase
        .from("events")
        .select("*, categories(name, icon)")
        .order("date", { ascending: true });
      if (data) setEvents(data as EventWithCategory[]);
      setEventsLoading(false);
    };
    fetchEvents();

    const channel = supabase
      .channel("events-realtime")
      .on("postgres_changes", { event: "*", schema: "public", table: "events" }, () => {
        fetchEvents();
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  // Filter events by chip
  const now = new Date();
  const filtered = events.filter((ev) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = !q || ev.title.toLowerCase().includes(q) || ev.location?.toLowerCase().includes(q) || ev.venue?.toLowerCase().includes(q);
    if (!matchesSearch) return false;

    if (selectedChip === "All") return true;
    const evDate = new Date(ev.date);
    if (selectedChip === "Today") return evDate.toDateString() === now.toDateString();
    if (selectedChip === "Tomorrow") {
      const tomorrow = new Date(now);
      tomorrow.setDate(tomorrow.getDate() + 1);
      return evDate.toDateString() === tomorrow.toDateString();
    }
    if (selectedChip === "This Weekend") {
      const day = now.getDay();
      const sat = new Date(now);
      sat.setDate(now.getDate() + (6 - day));
      const sun = new Date(sat);
      sun.setDate(sat.getDate() + 1);
      return evDate.toDateString() === sat.toDateString() || evDate.toDateString() === sun.toDateString();
    }
    if (selectedChip === "Free") return ev.is_free === true;
    return true;
  });

  const handleCreateEvent = () => {
    if (!user) {
      setAuthModal({ open: true, mode: "login" });
    } else {
      navigate("/create-event");
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar
        onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
        onCreateEvent={handleCreateEvent}
      />

      <Hero searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      {/* Explore Categories */}
      <ExploreCategories />

      {/* Popular Events in Mumbai */}
      <section id="events" className="bg-card px-5 md:px-16 py-14">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading font-bold text-[clamp(20px,2.5vw,28px)] text-foreground mb-5">
            Popular Events in Mumbai
          </h2>

          <EventFilterChips active={selectedChip} onSelect={setSelectedChip} />

          {eventsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {[1, 2, 3].map((i) => (
                <div key={i} className="rounded-xl overflow-hidden">
                  <div className="h-[200px] animate-shimmer rounded-xl" />
                  <div className="pt-3 space-y-2">
                    <div className="h-4 w-3/4 animate-shimmer rounded" />
                    <div className="h-3 w-1/2 animate-shimmer rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <Calendar className="w-14 h-14 text-muted-foreground/40 mx-auto mb-4" />
              <h3 className="font-heading font-bold text-xl text-foreground mb-2">No events found</h3>
              <p className="text-muted-foreground mb-6">Be the first to create an event!</p>
              <button
                onClick={handleCreateEvent}
                className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-6 py-3 rounded-lg font-heading font-bold border-none hover:brightness-95 transition-all"
              >
                <Plus className="w-5 h-5" /> Create Event
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filtered.slice(0, 6).map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
              <div className="text-center mt-10">
                <button className="px-12 py-3 rounded-lg border border-foreground text-foreground font-heading font-medium text-sm bg-transparent hover:bg-foreground hover:text-card transition-all">
                  See More
                </button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Discover Best of Online Events */}
      <section className="bg-card px-5 md:px-16 py-14 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading font-bold text-[clamp(20px,2.5vw,28px)] text-foreground mb-7">
            Discover Best of Online Events
          </h2>

          {eventsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {[1, 2, 3].map((i) => (
                <div key={i} className="rounded-xl overflow-hidden">
                  <div className="h-[200px] animate-shimmer rounded-xl" />
                  <div className="pt-3 space-y-2">
                    <div className="h-4 w-3/4 animate-shimmer rounded" />
                    <div className="h-3 w-1/2 animate-shimmer rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {events
                  .filter((ev) => ev.location?.toLowerCase() === "online")
                  .slice(0, 6)
                  .map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                {events.filter((ev) => ev.location?.toLowerCase() === "online").length === 0 && (
                  <p className="text-muted-foreground col-span-3 text-center py-10">No online events yet.</p>
                )}
              </div>
              {events.filter((ev) => ev.location?.toLowerCase() === "online").length > 0 && (
                <div className="text-center mt-10">
                  <button className="px-12 py-3 rounded-lg border border-foreground text-foreground font-heading font-medium text-sm bg-transparent hover:bg-foreground hover:text-card transition-all">
                    See More
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Promo Banner */}
      <PromoBanner />

      {/* Create Event Banner */}
      <section className="relative overflow-hidden min-h-[260px] flex items-center justify-between gap-8 flex-wrap px-5 md:px-16 py-14">
        <div className="absolute inset-0 bg-primary" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-ev-purple/60" />
        <div className="relative z-10">
          <h2 className="font-heading font-bold text-[clamp(20px,2.8vw,34px)] text-secondary mb-3">
            Create an event with Eventify
          </h2>
          <p className="text-primary-foreground/60 text-base max-w-[600px]">
            Got something planned? Create and manage your events, and reach your audience in real-time.
          </p>
        </div>
        <button
          onClick={handleCreateEvent}
          className="relative z-10 flex items-center gap-3 bg-secondary text-secondary-foreground px-9 py-4 rounded-lg border-none font-heading text-lg font-bold hover:brightness-95 hover:-translate-y-0.5 transition-all flex-shrink-0"
        >
          <Calendar className="w-5 h-5" /> Create Event
        </button>
      </section>

      {/* Newsletter */}
      <NewsletterStrip />

      <Footer />

      <AuthModal
        isOpen={authModal.open}
        mode={authModal.mode}
        onClose={() => setAuthModal({ open: false, mode: "login" })}
        onSwitchMode={(mode) => setAuthModal({ open: true, mode })}
      />

      <CreateEventModal
        isOpen={createModal}
        onClose={() => setCreateModal(false)}
      />
    </div>
  );
};

export default Index;
