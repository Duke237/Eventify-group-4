import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import type { Tables } from "@/integrations/supabase/types";
import { Check, ArrowRight } from "lucide-react";
import { CategoryIcon } from "@/lib/categoryIcons";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar onOpenAuth={() => {}} onCreateEvent={() => {}} />

      {/* Hero banner */}
      <div className="bg-primary px-5 md:px-16 py-10">
        <h1 className="font-heading font-extrabold text-2xl md:text-3xl text-secondary mb-2">
          Share your interests with us.
        </h1>
        <p className="text-primary-foreground/70 text-sm md:text-base max-w-lg">
          Select your favorite categories so we can recommend the best events for you.
        </p>
      </div>

      {/* Interests grid */}
      <section className="flex-1 px-5 md:px-16 py-10">
        <div className="space-y-8">
          {categories.map((cat) => (
            <div key={cat.id} className="space-y-3">
              <div className="flex items-center gap-3">
                <CategoryIcon iconName={cat.icon} className="w-5 h-5 text-ev-purple" />
                <h2 className="font-heading font-bold text-base text-foreground">{cat.name}</h2>
              </div>

              <button
                onClick={() => toggle(cat.id)}
                className={`relative w-full rounded-xl overflow-hidden border-2 transition-all duration-200 group ${
                  selected.has(cat.id)
                    ? "border-secondary shadow-lg"
                    : "border-border hover:border-secondary/40 hover:shadow-sm"
                }`}
              >
                {/* Image with overlay */}
                <div className="h-[140px] sm:h-[160px] bg-muted overflow-hidden relative">
                  {cat.image_url ? (
                    <img
                      src={cat.image_url}
                      alt={cat.name}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-ev-purple/20 to-primary/20 flex items-center justify-center">
                      <CategoryIcon iconName={cat.icon} className="w-12 h-12 text-muted-foreground/40" />
                    </div>
                  )}

                  {/* Selected checkmark */}
                  {selected.has(cat.id) && (
                    <div className="absolute top-3 right-3 w-7 h-7 bg-secondary rounded-full flex items-center justify-center shadow-md">
                      <Check className="w-4 h-4 text-secondary-foreground" />
                    </div>
                  )}

                  {/* Bottom label */}
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-foreground/70 to-transparent p-3 pt-8">
                    <span className="text-card font-heading font-bold text-sm">{cat.name}</span>
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* Action buttons */}
        <div className="sticky bottom-0 bg-background/95 backdrop-blur-sm border-t py-4 mt-8 -mx-5 px-5 md:-mx-16 md:px-16 flex items-center justify-between gap-3">
          <button
            onClick={() => {
              if (user) {
                supabase.from("profiles").update({ interests_selected: true }).eq("user_id", user.id).then(() => {
                  refreshProfile();
                  navigate("/");
                });
              } else {
                navigate("/");
              }
            }}
            className="px-6 py-3 rounded-lg border-2 border-border bg-transparent text-foreground font-heading font-bold text-sm hover:bg-muted transition-colors"
          >
            Skip
          </button>
          <button
            onClick={handleContinue}
            disabled={loading || selected.size === 0}
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground border-none font-heading font-bold text-sm hover:brightness-110 transition-all disabled:opacity-50"
          >
            {loading ? "Saving..." : `Continue (${selected.size})`}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default InterestsPage;
