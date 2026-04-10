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
        className={`px-5 py-2 rounded-full font-heading text-xs font-medium transition-all border ${
          active === chip
            ? "bg-foreground text-card border-foreground"
            : "bg-transparent text-ev-gray border-ev-lgray/50 hover:border-foreground hover:text-foreground"
        }`}
      >
        {chip}
      </button>
    ))}
  </div>
);

export default EventFilterChips;
