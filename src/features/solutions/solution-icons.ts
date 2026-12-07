import {
  AlertTriangle,
  BarChart3,
  Bell,
  FileText,
  Filter,
  Globe2,
  GraduationCap,
  Megaphone,
  Newspaper,
  Search,
  ShieldCheck,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";

/** Maps the icon keys used in `data/solutions` to Lucide components. */
export const solutionIcons: Record<string, LucideIcon> = {
  newspaper: Newspaper,
  globe: Globe2,
  chart: BarChart3,
  bell: Bell,
  file: FileText,
  search: Search,
  shield: ShieldCheck,
  users: Users,
  filter: Filter,
  megaphone: Megaphone,
  alert: AlertTriangle,
  "trending-up": TrendingUp,
  "graduation-cap": GraduationCap,
};
