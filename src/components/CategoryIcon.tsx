import {
  BookOpen,
  Ear,
  Feather,
  Flame,
  GitMerge,
  Mic2,
  Sparkles,
  TrendingUp,
  Volume2,
  Waves,
  Wind,
} from 'lucide-react';
import type { CategoryDefinition } from '../types/vocal';

const ICON_MAP = {
  Flame,
  Wind,
  Waves,
  Volume2,
  Feather,
  GitMerge,
  TrendingUp,
  Sparkles,
  Mic2,
  Ear,
  BookOpen,
};

interface CategoryIconProps {
  name: CategoryDefinition['iconName'];
  size?: number;
  color?: string;
}

export function CategoryIcon({ name, size = 16, color }: CategoryIconProps) {
  const Icon = ICON_MAP[name] ?? Mic2;
  return <Icon size={size} color={color} />;
}
