import { Search } from "lucide-react";

interface HeroProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const Hero = ({ searchQuery, onSearchChange }: HeroProps) => {
  return (
    <section className="relative min-h-[420px] md:min-h-[520px] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-ev-purple/80" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(var(--ev-yellow)/0.15),_transparent_60%)]" />

      <div className="relative z-10 max-w-[880px] px-5 md:px-16 py-14 md:py-16">
        <h1 className="font-heading font-extrabold text-[clamp(26px,3.8vw,52px)] text-primary-foreground leading-tight mb-10">
          Don't miss out!
          <br />
          Explore the <span className="text-secondary">vibrant events</span> happening locally and globally.
        </h1>

        <div className="bg-card rounded-xl flex items-center shadow-2xl overflow-hidden">
          <div className="flex-1 flex items-center gap-3 px-5">
            <Search className="w-5 h-5 text-muted-foreground flex-shrink-0" />
            <input
              type="text"
              placeholder="Search events, categories, locations..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="flex-1 border-none outline-none font-heading text-sm text-card-foreground py-5 bg-transparent min-w-0 placeholder:text-muted-foreground/50"
            />
          </div>
          <button className="bg-primary text-primary-foreground border-none px-8 font-heading text-sm font-bold flex items-center gap-2 self-stretch hover:brightness-110 transition-all flex-shrink-0">
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">Search</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
