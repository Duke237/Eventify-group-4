import { ArrowRight } from "lucide-react";

const PromoBanner = () => (
  <section className="relative overflow-hidden min-h-[300px] flex items-center justify-center">
    {/* Yellow background */}
    <div className="absolute inset-0 bg-secondary" />
    {/* Decorative wave pattern */}
    <svg className="absolute bottom-0 left-0 w-full opacity-20" viewBox="0 0 1440 200" fill="none">
      <path d="M0 80C360 160 720 0 1080 80C1260 120 1380 100 1440 80V200H0V80Z" fill="hsl(var(--primary))" />
    </svg>
    <svg className="absolute top-0 right-0 w-1/2 opacity-10" viewBox="0 0 600 300" fill="none">
      <circle cx="300" cy="0" r="300" fill="hsl(var(--primary))" />
    </svg>

    <div className="relative z-10 text-center px-5 py-16 max-w-2xl mx-auto">
      <h2 className="font-heading font-bold text-[clamp(22px,3vw,36px)] text-secondary-foreground mb-3">
        Events specially curated for you!
      </h2>
      <p className="text-secondary-foreground/70 text-base mb-8">
        Get event suggestions tailored to your interests! Don't let your favorite events slip away.
      </p>
      <button className="bg-primary text-primary-foreground font-heading font-bold text-sm px-8 py-3.5 rounded-lg border-none hover:brightness-110 transition-all inline-flex items-center gap-2">
        Get Started <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  </section>
);

export default PromoBanner;
