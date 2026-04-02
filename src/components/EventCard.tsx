import { format } from "date-fns";
import { MapPin, Clock, Users } from "lucide-react";
import { Link } from "react-router-dom";
import type { Tables } from "@/integrations/supabase/types";
import { CategoryIcon } from "@/lib/categoryIcons";

interface EventCardProps {
  event: Tables<"events"> & { categories?: { name: string; icon: string | null } | null };
}

const EventCard = ({ event }: EventCardProps) => {
  const eventDate = new Date(event.date);

  return (
    <Link
      to={`/event/${event.id}`}
      className="bg-card rounded-2xl overflow-hidden shadow-md hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300 group block border border-border/50"
    >
      <div className="relative h-[200px] bg-muted overflow-hidden">
        {event.image_url ? (
          <img src={event.image_url} alt={event.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-ev-purple/30 to-primary/30 flex items-center justify-center">
            <CategoryIcon iconName={event.categories?.icon || null} className="w-12 h-12 text-primary-foreground/60" />
          </div>
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        
        {event.categories && (
          <span className="absolute top-3 left-3 bg-secondary text-secondary-foreground text-xs font-bold px-3 py-1 rounded-full shadow-sm">
            {event.categories.name}
          </span>
        )}
        {event.location && (
          <span className="absolute bottom-3 left-3 bg-card/90 backdrop-blur-sm text-card-foreground text-xs font-semibold px-2.5 py-1 rounded-md flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {event.location}
          </span>
        )}
        
        {/* Date badge */}
        <div className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm rounded-lg px-2.5 py-1.5 text-center shadow-sm">
          <span className="block text-ev-purple font-heading text-[10px] font-bold uppercase tracking-wider leading-none">
            {format(eventDate, "MMM")}
          </span>
          <span className="block font-heading text-lg font-extrabold text-card-foreground leading-tight">
            {format(eventDate, "dd")}
          </span>
        </div>
      </div>

      <div className="p-4 flex flex-col gap-2">
        <h3 className="text-[15px] font-heading font-bold text-card-foreground leading-snug line-clamp-2 group-hover:text-ev-purple transition-colors">
          {event.title}
        </h3>
        
        <div className="flex flex-col gap-1.5">
          {event.venue && (
            <p className="text-sm text-muted-foreground leading-snug flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-ev-purple flex-shrink-0" />
              <span className="truncate">{event.venue}</span>
            </p>
          )}
          <p className="text-xs text-muted-foreground flex items-center gap-1.5">
            <Clock className="w-3 h-3 text-ev-purple" />
            {format(eventDate, "EEEE, h:mm a")}
          </p>
          {event.capacity && (
            <p className="text-xs text-muted-foreground flex items-center gap-1.5">
              <Users className="w-3 h-3 text-ev-purple" />
              {event.capacity} spots
            </p>
          )}
        </div>

        <div className="flex items-center justify-between mt-2 pt-2 border-t border-border/50">
          <span className="text-sm font-heading font-bold text-card-foreground">
            {event.is_free ? "Free" : `$${event.price}`}
          </span>
          <span className="text-xs font-heading font-semibold text-ev-purple group-hover:translate-x-0.5 transition-transform">
            View Details →
          </span>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
