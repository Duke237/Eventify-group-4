import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { ChevronRight } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";
import EventCard from "@/components/EventCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type EventWithCategory = Tables<"events"> & { categories: { name: string; icon: string | null } | null };

const CategoryPage = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [events, setEvents] = useState<EventWithCategory[]>([]);
  const [category, setCategory] = useState<Tables<"categories"> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!categoryId) return;
    const fetch = async () => {
      const { data: cat } = await supabase.from("categories").select("*").eq("id", categoryId).single();
      setCategory(cat);
      const { data } = await supabase.from("events").select("*, categories(name, icon)").eq("category_id", categoryId).order("date");
      setEvents((data as EventWithCategory[]) || []);
      setLoading(false);
    };
    fetch();
  }, [categoryId]);

  return (
    <div className="min-h-screen bg-[#F5F5F8] flex flex-col">
      <Navbar onOpenAuth={() => {}} onCreateEvent={() => {}} />

      {/* Banner */}
      <div className="bg-primary py-10 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3 font-heading">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-foreground">{category?.name || "Category"}</span>
          </div>
          <h1 className="font-heading font-bold text-3xl text-foreground">{category?.name || "Events"}</h1>
        </div>
      </div>

      <div className="flex-1 max-w-6xl mx-auto w-full px-5 py-8">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((i) => <div key={i} className="h-72 rounded-2xl bg-white animate-pulse" />)}
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground font-heading mb-4 text-lg">No events in this category yet</p>
            <Link to="/" className="inline-flex h-10 px-6 items-center bg-secondary text-primary rounded-lg font-heading font-bold text-sm hover:brightness-95 transition-all">
              Browse All Events
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {events.map((ev) => <EventCard key={ev.id} event={ev} />)}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default CategoryPage;
