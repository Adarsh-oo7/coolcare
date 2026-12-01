import {
  Wrench,
  Sparkles,
  Gauge,
  PlusSquare,
  Truck,
  Building2,
  Waypoints,
  CalendarCheck2,
} from "lucide-react";
import type { ServiceItem } from "@/data/seo-data";

export function ServiceIcon({
  name,
  className = "h-6 w-6",
}: {
  name: ServiceItem["iconName"];
  className?: string;
}) {
  switch (name) {
    case "wrench":
      return <Wrench className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "gauge":
      return <Gauge className={className} aria-hidden="true" />;
    case "plus-square":
      return <PlusSquare className={className} aria-hidden="true" />;
    case "truck":
      return <Truck className={className} aria-hidden="true" />;
    case "piping":
      return <Waypoints className={className} aria-hidden="true" />;
    case "amc":
      return <CalendarCheck2 className={className} aria-hidden="true" />;
    case "building":
      return <Building2 className={className} aria-hidden="true" />;
  }
}
