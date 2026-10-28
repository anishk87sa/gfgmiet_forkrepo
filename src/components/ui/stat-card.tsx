import type { ReactNode } from "react";
export function StatCard({
  label,
  value,
  note,
  status,
  icon,
}: {
  label: string;
  value: string | number | null;
  note: string;
  status?: string;
  icon?: ReactNode;
}) {
  return (
    <section className={`workspace-stat ${status || ""}`}>
      <div className="stat-top">
        <span>
          {icon}
          {label}
        </span>
      </div>
      <div className="stat-number">
        {value === null
          ? "—"
          : typeof value === "number"
            ? value.toLocaleString("en-IN")
            : value}
      </div>
      <p>{note}</p>
    </section>
  );
}
