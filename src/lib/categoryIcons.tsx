import {
  Music, Trophy, Laptop, Utensils, Palette, Briefcase,
  HeartPulse, Clapperboard, GraduationCap, Plane,
  Gamepad2, Shirt, Calendar, type LucideIcon
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  music: Music,
  trophy: Trophy,
  laptop: Laptop,
  utensils: Utensils,
  palette: Palette,
  briefcase: Briefcase,
  "heart-pulse": HeartPulse,
  clapperboard: Clapperboard,
  "graduation-cap": GraduationCap,
  plane: Plane,
  "gamepad-2": Gamepad2,
  shirt: Shirt,
};

interface CategoryIconProps {
  iconName: string | null;
  className?: string;
}

export const CategoryIcon = ({ iconName, className = "w-5 h-5" }: CategoryIconProps) => {
  const Icon = iconName ? iconMap[iconName] : null;
  if (Icon) return <Icon className={className} />;
  return <Calendar className={className} />;
};

export default iconMap;
