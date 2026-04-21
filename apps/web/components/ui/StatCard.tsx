import type { StatCard } from "@portfolio/types";

export default function StatCardItem({ label, value }: Omit<StatCard, "_key">) {
  return (
    <div className="bg-card-bg p-8 border border-brand-border/40">
      <span className="block text-[9px] uppercase tracking-widest text-brand-muted mb-4">
        {label}
      </span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
}
