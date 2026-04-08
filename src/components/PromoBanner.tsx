import { ArrowRight } from "lucide-react";

const PromoBanner = () => (
  <section className="relative overflow-hidden min-h-[280px] flex items-center justify-center">
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: "url(https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1400&q=80)" }}
    />
    <div className="absolute inset-0 bg-secondary/85" />
    <div className="relative z-10 text-center px-5 py-14 max-w-2xl mx-auto">
      <h2 className="font-heading font-bold text-[clamp(22px,3vw,36px)] text-secondary-foreground mb-3">
        Events specially curated for you!
      </h2>
      <p className="text-secondary-foreground/70 text-base mb-8">
        Discover events that match your interests and never miss out on what matters.
      </p>
      <button className="bg-primary text-primary-foreground font-heading font-bold text-sm px-8 py-3.5 rounded-lg border-none hover:brightness-110 transition-all inline-flex items-center gap-2">
        Get Started <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  </section>
);

export default PromoBanner;
