import { useState, useEffect, useRef } from "react";
import { Search, MapPin, ChevronDown } from "lucide-react";

const heroImages = [
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1400&q=80",
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1400&q=80",
  "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=1400&q=80",
  "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=1400&q=80",
  "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1400&q=80",
];

const cities = ["Mumbai", "Delhi", "Bangalore", "Chennai", "Kolkata", "Online", "Detect My Location"];

interface HeroProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const Hero = ({ searchQuery, onSearchChange }: HeroProps) => {
  const [current, setCurrent] = useState(0);
  const [selectedCity, setSelectedCity] = useState("Mumbai");
  const [cityOpen, setCityOpen] = useState(false);
  const cityRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Close city dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (cityRef.current && !cityRef.current.contains(e.target as Node)) setCityOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <section className="relative min-h-[420px] md:min-h-[520px] flex items-center overflow-hidden">
      {heroImages.map((img, i) => (
        <div
          key={i}
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out"
          style={{ backgroundImage: `url(${img})`, opacity: i === current ? 1 : 0 }}
        />
      ))}
      <div className="absolute inset-0 bg-primary/70" />

      <div className="relative z-10 w-full max-w-[900px] mx-auto px-5 md:px-16 py-14 md:py-20">
        <h1 className="font-heading font-extrabold text-[clamp(24px,3.6vw,48px)] text-card leading-tight mb-3">
          Don't miss out!
          <br />
          Explore the <span className="text-secondary">vibrant events</span>
          <br className="hidden sm:block" /> happening locally and globally.
        </h1>
        <p className="text-card/60 text-base mb-8 max-w-lg">
          Find concerts, meetups, workshops and more — curated for you.
        </p>

        {/* Search bar */}
        <div className="bg-card rounded-xl flex flex-col sm:flex-row items-stretch shadow-2xl overflow-visible relative">
          {/* Search input */}
          <div className="flex-1 flex items-center gap-3 px-5">
            <Search className="w-5 h-5 text-muted-foreground flex-shrink-0" />
            <input
              type="text"
              placeholder="Search Events, Categories, Location…"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="flex-1 border-none outline-none font-heading text-sm text-card-foreground py-4 bg-transparent min-w-0 placeholder:text-muted-foreground/50"
            />
          </div>

          {/* Divider */}
          <div className="hidden sm:block w-px bg-border self-stretch my-3" />

          {/* Location picker */}
          <div className="relative" ref={cityRef}>
            <button
              onClick={() => setCityOpen(!cityOpen)}
              className="flex items-center gap-2 px-5 py-4 bg-transparent border-none text-card-foreground font-heading text-sm font-medium hover:bg-muted/50 transition-colors whitespace-nowrap"
            >
              <MapPin className="w-4 h-4 text-ev-purple" />
              {selectedCity}
              <ChevronDown className={`w-3.5 h-3.5 text-muted-foreground transition-transform duration-200 ${cityOpen ? "rotate-180" : ""}`} />
            </button>
            {cityOpen && (
              <div className="absolute top-full left-0 mt-1 bg-card rounded-lg shadow-xl border min-w-[200px] py-1 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                {cities.map((city) => (
                  <button
                    key={city}
                    onClick={() => { setSelectedCity(city); setCityOpen(false); }}
                    className={`w-full text-left px-4 py-2.5 text-sm font-heading hover:bg-muted transition-colors bg-transparent border-none ${
                      city === selectedCity ? "text-ev-purple font-bold" : "text-card-foreground"
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Search button */}
          <button className="bg-primary text-secondary border-none px-7 font-heading text-sm font-bold flex items-center justify-center gap-2 py-3.5 sm:py-0 sm:self-stretch sm:rounded-none sm:rounded-r-xl hover:brightness-110 transition-all flex-shrink-0">
            <Search className="w-4 h-4" />
            Search
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
