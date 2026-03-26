import { format } from "date-fns";
import { MapPin, Clock } from "lucide-react";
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
      className="bg-card rounded-xl overflow-hidden shadow-md hover:-translate-y-1 hover:shadow-xl transition-all duration-200 group block"
    >
      <div className="relative h-[200px] bg-muted overflow-hidden">
        {event.image_url ? (
          <img src={event.image_url} alt={event.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-400" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-ev-purple/30 to-primary/30 flex items-center justify-center">
            <CategoryIcon iconName={event.categories?.icon || null} className="w-12 h-12 text-primary-foreground/60" />
          </div>
        )}
        {event.categories && (
          <span className="absolute bottom-0 left-0 bg-secondary text-secondary-foreground text-xs font-bold px-3 py-1 rounded-tr-md">
            {event.categories.name}
          </span>
        )}
        {event.location && (
          <span className="absolute top-3 left-3 bg-primary/85 text-primary-foreground text-xs font-bold px-2.5 py-1 rounded-md backdrop-blur-sm">
            {event.location}
          </span>
        )}
      </div>

      <div className="flex gap-3.5 p-4">
        <div className="min-w-[48px] flex flex-col items-center pt-0.5 flex-shrink-0">
          <span className="text-ev-purple font-heading text-xs font-bold uppercase tracking-wide">
            {format(eventDate, "MMM")}
          </span>
          <span className="font-heading text-xl font-extrabold text-card-foreground leading-tight text-center">
            {format(eventDate, "dd")}
          </span>
        </div>

        <div className="flex-1 min-w-0 flex flex-col gap-1">
          <h3 className="text-[15px] font-bold text-card-foreground leading-snug line-clamp-2">
            {event.title}
          </h3>
          {event.venue && (
            <p className="text-sm font-semibold text-muted-foreground leading-snug flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate">{event.venue}</span>
            </p>
          )}
          <p className="text-xs text-ev-lgray uppercase tracking-wide flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {format(eventDate, "h:mm a")}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm font-bold text-card-foreground">
              {event.is_free ? "Free" : `$${event.price}`}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
