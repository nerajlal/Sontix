import {
  Code2,
  Share2,
  Search,
  Target,
  TrendingUp,
  Palette,
  Sparkles,
  PenTool,
  Video,
  Cpu,
} from 'lucide-react';

const ICON_MAP = {
  Code2,
  Share2,
  Search,
  Target,
  TrendingUp,
  Palette,
  Sparkles,
  PenTool,
  Video,
  Cpu,
};

/**
 * Renders a Lucide icon by string name with consistent sizing.
 */
export function ServiceIcon({ name, size = 22 }) {
  const IconComponent = ICON_MAP[name] || Sparkles;
  return <IconComponent size={size} strokeWidth={1.8} />;
}
