import type { Tables } from "@/integrations/supabase/types";

interface CategoryFilterProps {
  categories: Tables<"categories">[];
  selected: string | null;
  onSelect: (id: string | null) => void;
}

const CategoryFilter = ({ categories, selected, onSelect }: CategoryFilterProps) => {
  return (
    <div className="flex gap-2.5 flex-wrap mb-7">
      <button
        onClick={() => onSelect(null)}
        className={`px-5 py-1.5 rounded-full border-[1.5px] text-sm font-bold transition-all ${
          !selected
            ? "bg-primary text-primary-foreground border-primary"
            : "bg-card text-muted-foreground border-border hover:bg-primary hover:text-primary-foreground hover:border-primary"
        }`}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id === selected ? null : cat.id)}
          className={`px-5 py-1.5 rounded-full border-[1.5px] text-sm font-bold transition-all ${
            selected === cat.id
              ? "bg-primary text-primary-foreground border-primary"
              : "bg-card text-muted-foreground border-border hover:bg-primary hover:text-primary-foreground hover:border-primary"
          }`}
        >
          {cat.icon} {cat.name}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
