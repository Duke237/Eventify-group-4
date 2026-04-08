import { Music, GraduationCap, Palette, Dumbbell, Cpu, Plane } from "lucide-react";

const categories = [
  { name: "Entertainment", icon: Music, img: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=300&q=80" },
  { name: "Educational & Business", icon: GraduationCap, img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=300&q=80" },
  { name: "Cultural & Arts", icon: Palette, img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=300&q=80" },
  { name: "Sports & Fitness", icon: Dumbbell, img: "https://images.unsplash.com/photo-1461896836934-bd45ba7b5441?w=300&q=80" },
  { name: "Technology & Innovation", icon: Cpu, img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=300&q=80" },
  { name: "Travel & Adventure", icon: Plane, img: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=300&q=80" },
];

const ExploreCategories = () => (
  <section className="bg-card py-14 px-5 md:px-16">
    <div className="max-w-6xl mx-auto">
      <h2 className="font-heading font-bold text-[clamp(20px,2.5vw,32px)] text-foreground mb-10 text-center">
        Explore Categories
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 justify-items-center">
        {categories.map((cat) => (
          <button
            key={cat.name}
            className="flex flex-col items-center gap-3 bg-transparent border-none cursor-pointer group"
          >
            <div className="w-[120px] h-[120px] md:w-[148px] md:h-[148px] rounded-full overflow-hidden shadow-lg group-hover:-translate-y-1.5 transition-transform duration-300">
              <img
                src={cat.img}
                alt={cat.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <span className="font-heading text-sm font-semibold text-foreground text-center leading-tight">
              {cat.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  </section>
);

export default ExploreCategories;
