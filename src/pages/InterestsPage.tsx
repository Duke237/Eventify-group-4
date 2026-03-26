import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import type { Tables } from "@/integrations/supabase/types";
import { Check, ArrowRight } from "lucide-react";
import { CategoryIcon } from "@/lib/categoryIcons";
import Navbar from "@/components/Navbar";

const InterestsPage = () => {
  const { user, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [categories, setCategories] = useState<Tables<"categories">[]>([]);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.from("categories").select("*").then(({ data }) => {
      if (data) setCategories(data);
    });
  }, []);

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleContinue = async () => {
    if (!user || selected.size === 0) return;
    setLoading(true);

    const inserts = Array.from(selected).map((category_id) => ({
      user_id: user.id,
      category_id,
    }));

    const { error: insertError } = await supabase.from("user_interests").insert(inserts);
    if (insertError) {
      toast({ title: "Error", description: insertError.message, variant: "destructive" });
      setLoading(false);
      return;
    }

    await supabase.from("profiles").update({ interests_selected: true }).eq("user_id", user.id);
    await refreshProfile();
    setLoading(false);
    navigate("/");
  };

  const handleSkip = async () => {
    if (user) {
      await supabase.from("profiles").update({ interests_selected: true }).eq("user_id", user.id);
      await refreshProfile();
    }
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar onOpenAuth={() => {}} onCreateEvent={() => {}} />

      {/* Header */}
      <div className="bg-primary px-5 md:px-16 py-8 border-b-4 border-secondary">
        <h1 className="font-heading font-extrabold text-xl md:text-2xl text-secondary mb-1">
          Share your interests with us
        </h1>
        <p className="text-primary-foreground/60 text-sm">
          Select categories you're interested in to get personalized recommendations.
        </p>
      </div>

      {/* List-style interests */}
      <section className="flex-1 px-5 md:px-16 py-6 max-w-3xl w-full mx-auto">
        <div className="divide-y divide-border">
          {categories.map((cat) => {
            const isSelected = selected.has(cat.id);
            return (
              <button
                key={cat.id}
                onClick={() => toggle(cat.id)}
                className={`w-full flex items-center gap-4 py-4 px-3 text-left bg-transparent border-none transition-colors hover:bg-muted/50 group ${
                  isSelected ? "bg-muted/30" : ""
                }`}
              >
                {/* Icon */}
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                  isSelected ? "bg-ev-purple text-card" : "bg-muted text-muted-foreground"
                }`}>
                  <CategoryIcon iconName={cat.icon} className="w-5 h-5" />
                </div>

                {/* Name */}
                <span className={`font-heading font-semibold text-sm flex-1 ${
                  isSelected ? "text-foreground" : "text-muted-foreground"
                }`}>
                  {cat.name}
                </span>

                {/* Checkbox */}
                <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                  isSelected
                    ? "bg-secondary border-secondary"
                    : "border-input bg-transparent group-hover:border-muted-foreground"
                }`}>
                  {isSelected && <Check className="w-4 h-4 text-secondary-foreground" />}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Sticky bottom bar */}
      <div className="sticky bottom-0 bg-card border-t border-border py-4 px-5 md:px-16 flex items-center justify-between gap-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <button
          onClick={handleSkip}
          className="px-6 py-3 rounded-lg border-2 border-border bg-transparent text-foreground font-heading font-bold text-sm hover:bg-muted transition-colors"
        >
          Skip
        </button>
        <button
          onClick={handleContinue}
          disabled={loading || selected.size === 0}
          className="flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-secondary border-none font-heading font-bold text-sm hover:brightness-110 transition-all disabled:opacity-50"
        >
          {loading ? "Saving..." : `Continue (${selected.size})`}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default InterestsPage;
