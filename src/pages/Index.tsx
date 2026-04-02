import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import type { Tables } from "@/integrations/supabase/types";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryFilter from "@/components/CategoryFilter";
import EventCard from "@/components/EventCard";
import AuthModal from "@/components/AuthModal";
import CreateEventModal from "@/components/CreateEventModal";
import Footer from "@/components/Footer";
import { Plus, Calendar } from "lucide-react";

type EventWithCategory = Tables<"events"> & { categories: { name: string; icon: string | null } | null };

const Index = () => {
  const { user, profile, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [events, setEvents] = useState<EventWithCategory[]>([]);
  const [categories, setCategories] = useState<Tables<"categories">[]>([]);
  const [selectedCat, setSelectedCat] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [authModal, setAuthModal] = useState<{ open: boolean; mode: "login" | "signup" }>({ open: false, mode: "login" });
  const [createModal, setCreateModal] = useState(false);
  const [eventsLoading, setEventsLoading] = useState(true);

  // Redirect to interests if needed
  useEffect(() => {
    if (!authLoading && user && profile && !profile.interests_selected) {
      navigate("/interests");
    }
  }, [authLoading, user, profile, navigate]);

  // Fetch categories
  useEffect(() => {
    supabase.from("categories").select("*").then(({ data }) => {
      if (data) setCategories(data);
    });
  }, []);

  // Fetch events + realtime subscription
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

  // Filter events
  const filtered = events.filter((ev) => {
    const matchesCat = !selectedCat || ev.category_id === selectedCat;
    const q = searchQuery.toLowerCase();
    const matchesSearch = !q || ev.title.toLowerCase().includes(q) || ev.location?.toLowerCase().includes(q) || ev.venue?.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const handleCreateEvent = () => {
    if (!user) {
      setAuthModal({ open: true, mode: "login" });
    } else {
      setCreateModal(true);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar
        onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
        onCreateEvent={handleCreateEvent}
      />

      <Hero searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      {/* Events Section */}
      <section className="px-5 md:px-16 py-14">
        <h2 className="font-heading font-bold text-[clamp(20px,2.5vw,34px)] text-foreground mb-7">
          Upcoming Events
        </h2>

        <CategoryFilter categories={categories} selected={selectedCat} onSelect={setSelectedCat} />

        {eventsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-card rounded-xl overflow-hidden shadow-md">
                <div className="h-[200px] animate-shimmer" />
                <div className="p-4 space-y-3">
                  <div className="h-4 w-3/4 animate-shimmer rounded" />
                  <div className="h-3 w-1/2 animate-shimmer rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <Calendar className="w-14 h-14 text-muted-foreground/40 mx-auto mb-4" />
            <h3 className="font-heading font-bold text-xl text-foreground mb-2">No events yet</h3>
            <p className="text-muted-foreground mb-6">Be the first to create an event!</p>
            <button
              onClick={handleCreateEvent}
              className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-6 py-3 rounded-lg font-heading font-bold border-none hover:brightness-95 transition-all"
            >
              <Plus className="w-5 h-5" /> Create Event
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>

      {/* Create Event Banner */}
      <section className="relative overflow-hidden min-h-[260px] flex items-center justify-between gap-8 flex-wrap px-5 md:px-16 py-14">
        <div className="absolute inset-0 bg-primary" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-ev-purple/60" />
        <div className="relative z-10">
          <h2 className="font-heading font-bold text-[clamp(20px,2.8vw,34px)] text-secondary mb-3">
            Make your own Event
          </h2>
          <p className="text-primary-foreground/70 text-base max-w-[600px]">
            Create and manage your events. Reach your audience in real-time.
          </p>
        </div>
        <button
          onClick={handleCreateEvent}
          className="relative z-10 flex items-center gap-3 bg-secondary text-secondary-foreground px-9 py-4 rounded-lg border-none font-heading text-lg font-bold hover:brightness-95 hover:-translate-y-0.5 transition-all flex-shrink-0"
        >
          <Plus className="w-5 h-5" /> Create Event
        </button>
      </section>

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
