import type { Tables } from "@/integrations/supabase/types";
import { CategoryIcon } from "@/lib/categoryIcons";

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
        className={`flex items-center gap-1.5 px-4 py-2 rounded-full border-[1.5px] font-heading text-xs font-bold transition-all ${
          !selected
            ? "bg-primary text-primary-foreground border-primary"
            : "bg-card text-muted-foreground border-border hover:border-primary hover:text-foreground"
        }`}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(selected === cat.id ? null : cat.id)}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full border-[1.5px] font-heading text-xs font-bold transition-all ${
            selected === cat.id
              ? "bg-primary text-primary-foreground border-primary"
              : "bg-card text-muted-foreground border-border hover:border-primary hover:text-foreground"
          }`}
        >
          <CategoryIcon iconName={cat.icon} className="w-3.5 h-3.5" />
          {cat.name}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
