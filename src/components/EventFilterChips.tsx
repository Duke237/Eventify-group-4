interface EventFilterChipsProps {
  active: string;
  onSelect: (chip: string) => void;
}

const chips = ["All", "Today", "Tomorrow", "This Weekend", "Free"];

const EventFilterChips = ({ active, onSelect }: EventFilterChipsProps) => (
  <div className="flex gap-2 flex-wrap mb-7">
    {chips.map((chip) => (
      <button
        key={chip}
        onClick={() => onSelect(chip)}
        className={`px-5 py-2 rounded-full font-heading text-xs font-bold transition-all border-[1.5px] ${
          active === chip
            ? "bg-primary text-primary-foreground border-primary"
            : "bg-card text-muted-foreground border-border hover:border-primary hover:text-foreground"
        }`}
      >
        {chip}
      </button>
    ))}
  </div>
);

export default EventFilterChips;
