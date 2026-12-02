import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { QUICK_REPAIR_CHECKLIST } from "@/data/seo-data";

interface QuickRepairChecklistProps {
  /** Use in-page hash anchors on /ac-services-trivandrum/ or cross-page links on / */
  inPage?: boolean;
  className?: string;
}

export function QuickRepairChecklist({
  inPage = false,
  className = "",
}: QuickRepairChecklistProps) {
  return (
    <div
      className={`rounded-xl border border-slate-200 bg-white p-5 sm:p-6 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <h3 className="text-base font-bold text-[#0A274D] sm:text-lg">
          AC Repair &amp; Services
        </h3>
        <span className="text-xs font-medium text-slate-500">
          Select an issue to view service details
        </span>
      </div>

      <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
        {QUICK_REPAIR_CHECKLIST.map((item) => {
          const href = inPage
            ? `#${item.anchor}`
            : `/ac-services-trivandrum/#${item.anchor}`;

          return (
            <li key={item.anchor}>
              <Link
                href={href}
                prefetch
                className="group inline-flex items-start gap-2.5 text-sm font-medium text-slate-800 transition-colors duration-75 hover:text-[#0A4DA3] sm:text-[15px]"
              >
                <CheckCircle2
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#1FA855]"
                  aria-hidden="true"
                />
                <span className="underline decoration-slate-300 decoration-1 underline-offset-4 group-hover:decoration-[#0A4DA3]">
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

