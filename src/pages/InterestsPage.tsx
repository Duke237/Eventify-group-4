import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import type { Tables } from "@/integrations/supabase/types";
import { Check } from "lucide-react";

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
      <div className="flex-1 flex flex-col items-center justify-center px-5 py-12">
        <div className="max-w-2xl w-full text-center">
          <h1 className="font-heading font-extrabold text-3xl md:text-4xl text-foreground mb-3">
            What are you into? 🎯
          </h1>
          <p className="text-muted-foreground text-base mb-10 max-w-md mx-auto">
            Select your interests so we can personalize your event feed.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-10">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => toggle(cat.id)}
                className={`relative flex flex-col items-center gap-3 p-5 rounded-xl border-2 transition-all duration-200 ${
                  selected.has(cat.id)
                    ? "bg-secondary/20 border-secondary shadow-md scale-[1.03]"
                    : "bg-card border-border hover:border-secondary/50 hover:shadow-sm"
                }`}
              >
                {selected.has(cat.id) && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-secondary rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-secondary-foreground" />
                  </div>
                )}
                <span className="text-3xl">{cat.icon}</span>
                <span className="font-heading font-semibold text-sm text-card-foreground">{cat.name}</span>
              </button>
            ))}
          </div>

          <div className="flex gap-3 justify-center">
            <button
              onClick={() => navigate("/")}
              className="px-8 py-3 rounded-lg border-2 border-border bg-transparent text-foreground font-heading font-bold text-base hover:bg-muted transition-colors"
            >
              Skip
            </button>
            <button
              onClick={handleContinue}
              disabled={loading || selected.size === 0}
              className="px-8 py-3 rounded-lg bg-secondary text-secondary-foreground border-none font-heading font-bold text-base hover:brightness-95 transition-all disabled:opacity-50"
            >
              {loading ? "Saving..." : `Continue (${selected.size})`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterestsPage;
