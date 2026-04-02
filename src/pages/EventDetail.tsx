import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { format } from "date-fns";
import { ArrowLeft, MapPin, Clock, Calendar, Users, DollarSign, Share2, Heart, ExternalLink } from "lucide-react";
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
  const [liked, setLiked] = useState(false);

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
  const endDate = event.end_date ? new Date(event.end_date) : null;

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: event.title, url: window.location.href });
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar onOpenAuth={() => {}} onCreateEvent={() => {}} />

      {/* Hero image */}
      <div className="relative h-[280px] sm:h-[340px] md:h-[440px] bg-primary overflow-hidden">
        {event.image_url ? (
          <img src={event.image_url} alt={event.title} className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-ev-purple/40 to-primary flex items-center justify-center">
            <CategoryIcon iconName={event.categories?.icon || null} className="w-24 h-24 text-primary-foreground/30" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
        
        <div className="absolute top-5 left-5 right-5 z-10 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 bg-card/90 backdrop-blur-sm text-card-foreground px-4 py-2 rounded-lg font-heading text-sm font-semibold hover:bg-card transition-colors shadow-md">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLiked(!liked)}
              className={`w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center shadow-md transition-all border-none ${liked ? 'bg-red-500 text-white' : 'bg-card/90 text-card-foreground hover:bg-card'}`}
            >
              <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={handleShare}
              className="w-10 h-10 rounded-full bg-card/90 backdrop-blur-sm text-card-foreground flex items-center justify-center shadow-md hover:bg-card transition-all border-none"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-5 -mt-20 relative z-10 w-full pb-10">
        <div className="bg-card rounded-2xl shadow-xl overflow-hidden">
          {/* Header section */}
          <div className="p-5 sm:p-6 md:p-10">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {event.categories && (
                <span className="inline-flex items-center gap-1.5 bg-secondary text-secondary-foreground text-xs font-bold px-3 py-1 rounded-full">
                  <CategoryIcon iconName={event.categories.icon} className="w-3.5 h-3.5" />
                  {event.categories.name}
                </span>
              )}
              {event.is_free && (
                <span className="inline-flex items-center bg-accent/20 text-accent-foreground text-xs font-bold px-3 py-1 rounded-full">
                  Free Event
                </span>
              )}
            </div>

            <h1 className="font-heading font-extrabold text-xl sm:text-2xl md:text-4xl text-card-foreground mb-2">
              {event.title}
            </h1>
            
            {creator && (
              <p className="text-muted-foreground text-sm mb-6">
                Organized by <span className="font-semibold text-card-foreground">{creator.full_name || "Anonymous"}</span>
              </p>
            )}

            {/* Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-start gap-4 bg-muted/50 rounded-xl p-4">
                <div className="w-10 h-10 rounded-lg bg-ev-purple/10 flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5 text-ev-purple" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-card-foreground text-sm">{format(eventDate, "EEEE, MMMM d, yyyy")}</p>
                  <p className="text-muted-foreground text-sm flex items-center gap-1 mt-0.5">
                    <Clock className="w-3.5 h-3.5" /> 
                    {format(eventDate, "h:mm a")}
                    {endDate && ` — ${format(endDate, "h:mm a")}`}
                  </p>
                </div>
              </div>

              {event.venue && (
                <div className="flex items-start gap-4 bg-muted/50 rounded-xl p-4">
                  <div className="w-10 h-10 rounded-lg bg-ev-purple/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-ev-purple" />
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-card-foreground text-sm">{event.venue}</p>
                    {event.location && (
                      <p className="text-muted-foreground text-sm mt-0.5 flex items-center gap-1">
                        <ExternalLink className="w-3 h-3" /> {event.location}
                      </p>
                    )}
                  </div>
                </div>
              )}

              <div className="flex items-start gap-4 bg-muted/50 rounded-xl p-4">
                <div className="w-10 h-10 rounded-lg bg-ev-purple/10 flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-5 h-5 text-ev-purple" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-card-foreground text-sm">
                    {event.is_free ? "Free Event" : `$${event.price}`}
                  </p>
                  <p className="text-muted-foreground text-xs mt-0.5">
                    {event.is_free ? "No ticket required" : "Per person"}
                  </p>
                </div>
              </div>

              {event.capacity && (
                <div className="flex items-start gap-4 bg-muted/50 rounded-xl p-4">
                  <div className="w-10 h-10 rounded-lg bg-ev-purple/10 flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-ev-purple" />
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-card-foreground text-sm">
                      {event.capacity} spots available
                    </p>
                    <p className="text-muted-foreground text-xs mt-0.5">Limited capacity</p>
                  </div>
                </div>
              )}
            </div>

            {/* Register Button */}
            <button className="w-full sm:w-auto bg-secondary text-secondary-foreground font-heading font-bold text-base px-10 py-3.5 rounded-xl border-none hover:brightness-95 hover:-translate-y-0.5 transition-all shadow-lg mb-8">
              {event.is_free ? "Register Now — It's Free" : `Get Tickets — $${event.price}`}
            </button>

            {/* Description */}
            {event.description && (
              <div className="border-t pt-8">
                <h2 className="font-heading font-bold text-lg text-card-foreground mb-4">About This Event</h2>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap text-sm">{event.description}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-auto" />
      <Footer />
    </div>
  );
};

export default EventDetail;
