import { format } from "date-fns";
import { Star, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import type { Tables } from "@/integrations/supabase/types";

interface EventCardProps {
  event: Tables<"events"> & { categories?: { name: string; icon: string | null } | null };
}

const EventCard = ({ event }: EventCardProps) => {
  const eventDate = new Date(event.date);

  return (
    <Link
      to={`/event/${event.id}`}
      className="group block"
    >
      {/* Image */}
      <div className="relative h-[200px] bg-muted rounded-xl overflow-hidden mb-3">
        {event.image_url ? (
          <img src={event.image_url} alt={event.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-ev-purple/30 to-primary/30 flex items-center justify-center">
            <Tag className="w-12 h-12 text-primary-foreground/60" />
          </div>
        )}
      </div>

      {/* Body: date on left, details on right */}
      <div className="flex gap-3">
        {/* Date block */}
        <div className="flex flex-col items-center flex-shrink-0 pt-0.5">
          <span className="text-ev-purple font-heading text-xs font-bold uppercase tracking-wider leading-none">
            {format(eventDate, "MMM")}
          </span>
          <span className="font-heading text-[22px] font-extrabold text-foreground leading-tight">
            {format(eventDate, "dd")}
          </span>
        </div>

        {/* Event details */}
        <div className="flex flex-col gap-0.5 min-w-0 flex-1">
          <h3 className="text-[15px] font-heading font-bold text-foreground leading-snug line-clamp-2 group-hover:text-ev-purple transition-colors">
            {event.title}
          </h3>
          {event.venue && (
            <p className="text-[13px] text-ev-gray leading-snug truncate">
              {event.venue}{event.location ? `, ${event.location}` : ""}
            </p>
          )}
          <p className="text-xs text-ev-lgray">
            {format(eventDate, "h:mm a")} {event.end_date ? `- ${format(new Date(event.end_date), "h:mm a")}` : ""}
          </p>
          <div className="flex items-center gap-3 mt-0.5">
            <span className="text-xs text-foreground flex items-center gap-1">
              <Tag className="w-3 h-3" />
              {event.is_free ? "FREE" : `INR ${event.price}`}
            </span>
            {event.capacity && (
              <span className="text-xs text-ev-lgray flex items-center gap-1">
                <Star className="w-3 h-3" /> {event.capacity} interested
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
