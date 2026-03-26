import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { format } from "date-fns";
import { ArrowLeft, MapPin, Clock, Calendar, Users, DollarSign } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";
import { CategoryIcon } from "@/lib/categoryIcons";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type EventWithCategory = Tables<"events"> & { categories: { name: string; icon: string | null } | null };

const EventDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [event, setEvent] = useState<EventWithCategory | null>(null);
  const [creator, setCreator] = useState<Tables<"profiles"> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const fetchEvent = async () => {
      const { data } = await supabase
        .from("events")
        .select("*, categories(name, icon)")
        .eq("id", id)
        .single();
      if (data) {
        setEvent(data as EventWithCategory);
        const { data: prof } = await supabase.from("profiles").select("*").eq("user_id", data.creator_id).single();
        setCreator(prof);
      }
      setLoading(false);
    };
    fetchEvent();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-shimmer w-20 h-20 rounded-full" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <h1 className="font-heading font-bold text-2xl text-foreground">Event not found</h1>
        <Link to="/" className="text-ev-purple font-heading font-semibold hover:underline flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Back to events
        </Link>
      </div>
    );
  }

  const eventDate = new Date(event.date);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar onOpenAuth={() => {}} onCreateEvent={() => {}} />

      {/* Hero image */}
      <div className="relative h-[250px] sm:h-[300px] md:h-[400px] bg-primary overflow-hidden">
        {event.image_url ? (
          <img src={event.image_url} alt={event.title} className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-ev-purple/40 to-primary flex items-center justify-center">
            <CategoryIcon iconName={event.categories?.icon || null} className="w-20 h-20 text-primary-foreground/40" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
        <Link to="/" className="absolute top-5 left-5 z-10 flex items-center gap-2 bg-card/90 backdrop-blur-sm text-card-foreground px-4 py-2 rounded-lg font-heading text-sm font-semibold hover:bg-card transition-colors shadow-md">
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>
      </div>

      <div className="max-w-4xl mx-auto px-5 -mt-16 relative z-10 w-full">
        <div className="bg-card rounded-2xl shadow-xl p-5 sm:p-6 md:p-10">
          {event.categories && (
            <span className="inline-flex items-center gap-1.5 bg-secondary text-secondary-foreground text-xs font-bold px-3 py-1 rounded-full mb-4">
              <CategoryIcon iconName={event.categories.icon} className="w-3.5 h-3.5" />
              {event.categories.name}
            </span>
          )}

          <h1 className="font-heading font-extrabold text-xl sm:text-2xl md:text-4xl text-card-foreground mb-6">
            {event.title}
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div className="flex items-center gap-3 text-muted-foreground">
              <Calendar className="w-5 h-5 text-ev-purple flex-shrink-0" />
              <div>
                <p className="font-semibold text-card-foreground text-sm">{format(eventDate, "EEEE, MMMM d, yyyy")}</p>
                <p className="text-sm flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {format(eventDate, "h:mm a")}</p>
              </div>
            </div>

            {event.venue && (
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-ev-purple flex-shrink-0" />
                <div>
                  <p className="font-semibold text-card-foreground text-sm">{event.venue}</p>
                  {event.location && <p className="text-sm">{event.location}</p>}
                </div>
              </div>
            )}

            <div className="flex items-center gap-3 text-muted-foreground">
              <DollarSign className="w-5 h-5 text-ev-purple flex-shrink-0" />
              <p className="font-semibold text-card-foreground text-sm">
                {event.is_free ? "Free Event" : `$${event.price}`}
              </p>
            </div>

            {event.capacity && (
              <div className="flex items-center gap-3 text-muted-foreground">
                <Users className="w-5 h-5 text-ev-purple flex-shrink-0" />
                <p className="font-semibold text-card-foreground text-sm">
                  {event.capacity} spots
                </p>
              </div>
            )}
          </div>

          {event.description && (
            <div className="border-t pt-6">
              <h2 className="font-heading font-bold text-lg text-card-foreground mb-3">About This Event</h2>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap text-sm">{event.description}</p>
            </div>
          )}

          {creator && (
            <div className="border-t pt-6 mt-6">
              <h2 className="font-heading font-bold text-lg text-card-foreground mb-3">Organized By</h2>
              <p className="text-muted-foreground font-semibold">{creator.full_name || "Anonymous"}</p>
            </div>
          )}
        </div>
      </div>

      <div className="h-16" />
      <Footer />
    </div>
  );
};

export default EventDetail;
