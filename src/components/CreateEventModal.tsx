import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import type { Tables } from "@/integrations/supabase/types";

interface CreateEventModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CreateEventModal = ({ isOpen, onClose }: CreateEventModalProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [categories, setCategories] = useState<Tables<"categories">[]>([]);
  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [venue, setVenue] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isFree, setIsFree] = useState(true);
  const [price, setPrice] = useState("");
  const [capacity, setCapacity] = useState("");

  useEffect(() => {
    supabase.from("categories").select("*").then(({ data }) => {
      if (data) setCategories(data);
    });
  }, []);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);

    const { error } = await supabase.from("events").insert({
      creator_id: user.id,
      title: title.trim(),
      description: description.trim() || null,
      date: new Date(date).toISOString(),
      location: location.trim() || null,
      venue: venue.trim() || null,
      category_id: categoryId || null,
      image_url: imageUrl.trim() || null,
      is_free: isFree,
      price: isFree ? 0 : parseFloat(price) || 0,
      capacity: capacity ? parseInt(capacity) : null,
    });

    setLoading(false);

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Event created!", description: "Your event is now live." });
      onClose();
      setTitle(""); setDescription(""); setDate(""); setLocation(""); setVenue("");
      setCategoryId(""); setImageUrl(""); setIsFree(true); setPrice(""); setCapacity("");
    }
  };

  const inputCls = "w-full h-11 border-[1.5px] border-input rounded-lg px-3 text-sm text-foreground outline-none focus:border-primary transition-colors bg-transparent";

  return (
    <div className="fixed inset-0 z-[1000] bg-foreground/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="w-full max-w-lg bg-card rounded-2xl shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-5 border-b">
          <h2 className="font-heading font-bold text-xl text-card-foreground">Create Event</h2>
          <button onClick={onClose} className="bg-transparent border-none text-muted-foreground hover:text-foreground p-1 rounded-md">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-3 max-h-[70vh] overflow-y-auto">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-muted-foreground font-semibold">Event Title *</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} required className={inputCls} placeholder="My Awesome Event" />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs text-muted-foreground font-semibold">Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className={`${inputCls} h-auto py-2 resize-none`} placeholder="Tell people about your event..." />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs text-muted-foreground font-semibold">Date & Time *</label>
              <input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} required className={inputCls} />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-muted-foreground font-semibold">Category</label>
              <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className={inputCls}>
                <option value="">Select...</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs text-muted-foreground font-semibold">Location</label>
              <input value={location} onChange={(e) => setLocation(e.target.value)} className={inputCls} placeholder="City, Country" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-muted-foreground font-semibold">Venue</label>
              <input value={venue} onChange={(e) => setVenue(e.target.value)} className={inputCls} placeholder="Convention Center" />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs text-muted-foreground font-semibold">Image URL</label>
            <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className={inputCls} placeholder="https://..." />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs text-muted-foreground font-semibold">Pricing</label>
              <div className="flex gap-3 items-center">
                <label className="flex items-center gap-1.5 text-sm cursor-pointer">
                  <input type="radio" checked={isFree} onChange={() => setIsFree(true)} className="accent-ev-purple" /> Free
                </label>
                <label className="flex items-center gap-1.5 text-sm cursor-pointer">
                  <input type="radio" checked={!isFree} onChange={() => setIsFree(false)} className="accent-ev-purple" /> Paid
                </label>
              </div>
              {!isFree && (
                <input type="number" step="0.01" min="0" value={price} onChange={(e) => setPrice(e.target.value)} className={inputCls} placeholder="Price ($)" />
              )}
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-muted-foreground font-semibold">Capacity</label>
              <input type="number" min="1" value={capacity} onChange={(e) => setCapacity(e.target.value)} className={inputCls} placeholder="Unlimited" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 bg-secondary text-secondary-foreground border-none rounded-lg font-heading text-base font-bold mt-2 hover:brightness-95 transition-all disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Event"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateEventModal;
