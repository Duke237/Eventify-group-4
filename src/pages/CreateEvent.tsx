import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Upload, X, Plus, Trash2, ArrowLeft, ArrowRight, Check, ImageIcon, MapPin, Calendar, Ticket as TicketIcon, ChevronDown } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const STEPS = ["Basic Info", "Date & Location", "Tickets", "Media"];

const CreateEvent = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState(0);
  const [categories, setCategories] = useState<Tables<"categories">[]>([]);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Step 1
  const [title, setTitle] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");

  // Step 2
  const [date, setDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [location, setLocation] = useState("");
  const [venue, setVenue] = useState("");

  // Step 3
  const [isFree, setIsFree] = useState(true);
  const [tiers, setTiers] = useState([{ name: "General Admission", price: "", qty: "", desc: "" }]);

  // Step 4
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    if (!user) navigate("/");
    supabase.from("categories").select("*").then(({ data }) => { if (data) setCategories(data); });
  }, [user, navigate]);

  const addTag = () => {
    const t = tagInput.trim();
    if (t && !tags.includes(t) && tags.length < 8) { setTags([...tags, t]); setTagInput(""); }
  };

  const addTier = () => setTiers([...tiers, { name: "", price: "", qty: "", desc: "" }]);
  const removeTier = (i: number) => setTiers(tiers.filter((_, idx) => idx !== i));
  const updateTier = (i: number, key: string, val: string) => {
    const copy = [...tiers];
    (copy[i] as any)[key] = val;
    setTiers(copy);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 50 * 1024 * 1024) { toast({ title: "File too large", description: "Max 50MB", variant: "destructive" }); return; }
    setImageFile(file);
    setImageUrl("");
    setImagePreview(URL.createObjectURL(file));
  };

  const removeImage = () => { setImageFile(null); setImagePreview(null); setImageUrl(""); if (fileInputRef.current) fileInputRef.current.value = ""; };

  const handlePublish = async () => {
    if (!user) return;
    setLoading(true);

    let finalImageUrl = imageUrl.trim() || null;
    if (imageFile) {
      const ext = imageFile.name.split(".").pop();
      const path = `${user.id}/${Date.now()}.${ext}`;
      const { error } = await supabase.storage.from("event-images").upload(path, imageFile);
      if (!error) {
        const { data: urlData } = supabase.storage.from("event-images").getPublicUrl(path);
        finalImageUrl = urlData.publicUrl;
      }
    }

    const price = isFree ? 0 : parseFloat(tiers[0]?.price || "0");
    const capacity = isFree ? null : parseInt(tiers.reduce((s, t) => s + (parseInt(t.qty) || 0), 0).toString()) || null;

    const { error } = await supabase.from("events").insert({
      creator_id: user.id,
      title: title.trim(),
      description: description.trim() || null,
      date: new Date(date).toISOString(),
      end_date: endDate ? new Date(endDate).toISOString() : null,
      location: location.trim() || null,
      venue: venue.trim() || null,
      category_id: categoryId || null,
      image_url: finalImageUrl,
      is_free: isFree,
      price,
      capacity,
    });

    setLoading(false);
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Event Published!", description: "Your event is now live." });
      navigate("/");
    }
  };

  const canNext = () => {
    if (step === 0) return title.trim().length > 0;
    if (step === 1) return date.length > 0;
    if (step === 2) return true;
    return true;
  };

  const inputCls = "w-full h-11 bg-muted border border-border rounded-lg px-4 text-sm text-foreground outline-none focus:border-secondary transition-colors placeholder:text-muted-foreground";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar onOpenAuth={() => {}} onCreateEvent={() => {}} />

      <div className="flex-1 max-w-2xl mx-auto w-full px-5 py-10">
        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-heading font-bold shrink-0 ${i < step ? "bg-secondary text-primary" : i === step ? "bg-secondary text-primary" : "bg-muted text-muted-foreground"}`}>
                {i < step ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`text-xs font-heading hidden sm:block ${i <= step ? "text-foreground" : "text-muted-foreground"}`}>{s}</span>
              {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 ${i < step ? "bg-secondary" : "bg-muted"}`} />}
            </div>
          ))}
        </div>

        {/* Step 1: Basic Info */}
        {step === 0 && (
          <div className="flex flex-col gap-5">
            <h2 className="font-heading font-bold text-xl text-foreground flex items-center gap-2">
              <TicketIcon className="w-5 h-5 text-secondary" /> Basic Information
            </h2>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-muted-foreground font-heading font-semibold">Event Name *</label>
              <input value={title} onChange={(e) => setTitle(e.target.value)} className={inputCls} placeholder="Give your event a catchy name" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-muted-foreground font-heading font-semibold">Category</label>
              <div className="relative">
                <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className={`${inputCls} appearance-none`}>
                  <option value="">Select category</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-muted-foreground font-heading font-semibold">Description</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={5} className={`${inputCls} h-auto py-3 resize-none`} placeholder="Tell people what your event is about..." />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-muted-foreground font-heading font-semibold">Tags</label>
              <div className="flex flex-wrap gap-2 mb-1">
                {tags.map((t) => (
                  <span key={t} className="inline-flex items-center gap-1 bg-ev-purple/30 text-secondary text-xs px-2.5 py-1 rounded-full font-heading">
                    {t}
                    <button onClick={() => setTags(tags.filter((x) => x !== t))} className="bg-transparent border-none text-secondary/60 hover:text-secondary"><X className="w-3 h-3" /></button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTag(); } }} className={inputCls} placeholder="Add a tag and press Enter" />
                <button type="button" onClick={addTag} className="px-4 h-11 bg-muted border border-border rounded-lg text-muted-foreground hover:text-foreground hover:border-secondary transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Date & Location */}
        {step === 1 && (
          <div className="flex flex-col gap-5">
            <h2 className="font-heading font-bold text-xl text-foreground flex items-center gap-2">
              <Calendar className="w-5 h-5 text-secondary" /> Date & Location
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-muted-foreground font-heading font-semibold">Start Date & Time *</label>
                <input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} className={inputCls} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-muted-foreground font-heading font-semibold">End Date & Time</label>
                <input type="datetime-local" value={endDate} onChange={(e) => setEndDate(e.target.value)} className={inputCls} />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-muted-foreground font-heading font-semibold flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" /> Location
              </label>
              <input value={location} onChange={(e) => setLocation(e.target.value)} className={inputCls} placeholder="City, Country" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-muted-foreground font-heading font-semibold">Venue</label>
              <input value={venue} onChange={(e) => setVenue(e.target.value)} className={inputCls} placeholder="Venue name or address" />
            </div>
            {/* Map placeholder */}
            <div className="w-full h-40 rounded-xl bg-muted border border-border flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <span className="text-xs text-muted-foreground">Map preview will appear here</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Tickets */}
        {step === 2 && (
          <div className="flex flex-col gap-5">
            <h2 className="font-heading font-bold text-xl text-foreground flex items-center gap-2">
              <TicketIcon className="w-5 h-5 text-secondary" /> Tickets & Pricing
            </h2>
            <div className="flex gap-3">
              <button onClick={() => setIsFree(true)} className={`flex-1 h-11 rounded-lg font-heading font-semibold text-sm border transition-all ${isFree ? "bg-secondary text-primary border-secondary" : "bg-transparent border-border text-muted-foreground hover:border-secondary"}`}>
                Free Event
              </button>
              <button onClick={() => setIsFree(false)} className={`flex-1 h-11 rounded-lg font-heading font-semibold text-sm border transition-all ${!isFree ? "bg-secondary text-primary border-secondary" : "bg-transparent border-border text-muted-foreground hover:border-secondary"}`}>
                Paid Event
              </button>
            </div>
            {!isFree && (
              <div className="flex flex-col gap-3">
                {tiers.map((tier, i) => (
                  <div key={i} className="bg-muted rounded-xl p-4 border border-border">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-muted-foreground font-heading font-semibold">Tier {i + 1}</span>
                      {tiers.length > 1 && (
                        <button onClick={() => removeTier(i)} className="text-red-400 hover:text-red-300 bg-transparent border-none">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <div className="flex flex-col gap-2.5">
                      <input value={tier.name} onChange={(e) => updateTier(i, "name", e.target.value)} className={inputCls} placeholder="Ticket name (e.g. VIP)" />
                      <div className="grid grid-cols-2 gap-2.5">
                        <input type="number" step="0.01" min="0" value={tier.price} onChange={(e) => updateTier(i, "price", e.target.value)} className={inputCls} placeholder="Price ($)" />
                        <input type="number" min="1" value={tier.qty} onChange={(e) => updateTier(i, "qty", e.target.value)} className={inputCls} placeholder="Quantity" />
                      </div>
                      <input value={tier.desc} onChange={(e) => updateTier(i, "desc", e.target.value)} className={inputCls} placeholder="Short description" />
                    </div>
                  </div>
                ))}
                <button onClick={addTier} className="flex items-center gap-2 text-secondary text-sm font-heading font-semibold bg-transparent border-none hover:underline self-start">
                  <Plus className="w-4 h-4" /> Add Another Tier
                </button>
              </div>
            )}
          </div>
        )}

        {/* Step 4: Media */}
        {step === 3 && (
          <div className="flex flex-col gap-5">
            <h2 className="font-heading font-bold text-xl text-foreground flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-secondary" /> Event Media
            </h2>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-muted-foreground font-heading font-semibold">Event Photo</label>
              {imagePreview ? (
                <div className="relative w-full h-52 rounded-xl overflow-hidden border border-border">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  <button type="button" onClick={removeImage} className="absolute top-3 right-3 bg-black/60 text-foreground rounded-full p-1.5 border-none hover:bg-black/80">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full h-52 border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-secondary hover:bg-secondary/5 transition-colors"
                >
                  <Upload className="w-10 h-10 text-muted-foreground" />
                  <div className="text-center">
                    <p className="text-sm text-foreground font-heading font-semibold">Drag & Drop or Click to Upload</p>
                    <p className="text-xs text-muted-foreground mt-1">JPG, PNG, WebP, HEIC up to 50MB</p>
                  </div>
                </div>
              )}
              <input ref={fileInputRef} type="file" accept="image/*,.heic,.heif,.webp,.avif,.svg,.bmp,.tiff,.tif" onChange={handleFileSelect} className="hidden" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-muted-foreground font-heading font-semibold">Or paste image URL</label>
              <input value={imageUrl} onChange={(e) => { setImageUrl(e.target.value); setImageFile(null); setImagePreview(null); }} className={inputCls} placeholder="https://..." disabled={!!imageFile} />
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          {step > 0 ? (
            <button onClick={() => setStep(step - 1)} className="flex items-center gap-2 h-11 px-6 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-white transition-colors bg-transparent font-heading font-semibold text-sm">
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
          ) : <div />}
          {step < STEPS.length - 1 ? (
            <button onClick={() => setStep(step + 1)} disabled={!canNext()} className="flex items-center gap-2 h-11 px-8 rounded-lg bg-secondary text-primary border-none font-heading font-bold text-sm hover:brightness-95 transition-all disabled:opacity-40">
              Next <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button onClick={handlePublish} disabled={loading} className="flex items-center gap-2 h-11 px-8 rounded-lg bg-secondary text-primary border-none font-heading font-bold text-sm hover:brightness-95 transition-all disabled:opacity-50">
              {loading ? "Publishing..." : "Publish Event"}
            </button>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CreateEvent;
