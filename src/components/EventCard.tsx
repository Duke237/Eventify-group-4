import { useState } from "react";
import { format } from "date-fns";
import { MapPin, Clock, Users, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import type { Tables } from "@/integrations/supabase/types";
import { CategoryIcon } from "@/lib/categoryIcons";

interface EventCardProps {
  event: Tables<"events"> & { categories?: { name: string; icon: string | null } | null };
}

const EventCard = ({ event }: EventCardProps) => {
  const eventDate = new Date(event.date);
  const [liked, setLiked] = useState(false);

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setLiked(!liked);
  };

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
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Category badge bottom-left */}
        {event.categories && (
          <span className="absolute bottom-3 left-3 bg-secondary text-secondary-foreground text-xs font-bold px-3 py-1 rounded-full shadow-sm">
            {event.categories.name}
          </span>
        )}

        {/* Heart wishlist button top-right */}
        <button
          onClick={handleLike}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center border-none shadow-sm hover:scale-110 transition-transform cursor-pointer"
        >
          <Heart
            className={`w-4.5 h-4.5 transition-colors ${liked ? "fill-destructive text-destructive" : "text-muted-foreground"}`}
          />
        </button>

        {/* Location badge top-left */}
        {event.location && (
          <span className="absolute top-3 left-3 bg-primary/80 backdrop-blur-sm text-primary-foreground text-xs font-semibold px-2.5 py-1 rounded-md flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {event.location}
          </span>
        )}
      </div>

      {/* Body: date on left, details on right */}
      <div className="p-4 flex gap-4">
        {/* Date block */}
        <div className="flex flex-col items-center flex-shrink-0 pt-0.5">
          <span className="text-ev-purple font-heading text-[11px] font-bold uppercase tracking-wider leading-none">
            {format(eventDate, "MMM")}
          </span>
          <span className="font-heading text-[22px] font-extrabold text-card-foreground leading-tight">
            {format(eventDate, "dd")}
          </span>
        </div>

        {/* Event details */}
        <div className="flex flex-col gap-1.5 min-w-0 flex-1">
          <h3 className="text-[15px] font-heading font-bold text-card-foreground leading-snug line-clamp-2 group-hover:text-ev-purple transition-colors">
            {event.title}
          </h3>
          {event.venue && (
            <p className="text-[13px] text-ev-gray leading-snug truncate">
              {event.venue}
            </p>
          )}
          <p className="text-xs text-ev-lgray uppercase tracking-wide">
            {format(eventDate, "h:mm a")} {event.end_date ? `- ${format(new Date(event.end_date), "h:mm a")}` : ""}
          </p>
          <div className="flex items-center justify-between mt-1">
            <span className="text-sm font-heading font-bold text-card-foreground">
              {event.is_free ? "Free" : `$${event.price}`}
            </span>
            {event.capacity && (
              <span className="text-xs text-ev-lgray flex items-center gap-1">
                <Users className="w-3 h-3" /> {event.capacity} going
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
