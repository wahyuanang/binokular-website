import {
  Bell,
  ChartNoAxesColumn,
  Clock3,
  FileText,
  Infinity,
  LayoutGrid,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { ProductFeatureIcon, ProductMetricIcon } from "@/types/product";

/** Maps the icon keys used in `data/products` to Lucide components. */
export const productFeatureIcons: Record<ProductFeatureIcon, LucideIcon> = {
  trend: TrendingUp,
  chart: ChartNoAxesColumn,
  live: Clock3,
  users: Users,
  bell: Bell,
  file: FileText,
};

export const productMetricIcons: Record<ProductMetricIcon, LucideIcon> = {
  infinity: Infinity,
  grid: LayoutGrid,
  clock: Clock3,
};
