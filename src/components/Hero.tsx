import { useState, useEffect } from "react";
import { Search } from "lucide-react";

const heroImages = [
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1400&q=80",
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1400&q=80",
  "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=1400&q=80",
  "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=1400&q=80",
  "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1400&q=80",
];

interface HeroProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const Hero = ({ searchQuery, onSearchChange }: HeroProps) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[420px] md:min-h-[520px] flex items-center overflow-hidden">
      {/* Sliding backgrounds */}
      {heroImages.map((img, i) => (
        <div
          key={i}
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out"
          style={{
            backgroundImage: `url(${img})`,
            opacity: i === current ? 1 : 0,
          }}
        />
      ))}
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-primary/60" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-transparent" />

      <div className="relative z-10 max-w-[880px] px-5 md:px-16 py-14 md:py-16">
        <h1 className="font-heading font-extrabold text-[clamp(26px,3.8vw,52px)] text-card leading-tight mb-10">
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
          <button className="bg-primary text-secondary border-none px-8 font-heading text-sm font-bold flex items-center gap-2 self-stretch hover:brightness-110 transition-all flex-shrink-0">
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">Search</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
