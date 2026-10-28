"use client";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { useReducedMotion } from "motion/react";
const colors = ["#375b43", "#5f8b6c", "#4ade80", "#b8edc8", "#779e83"];
export function Difficulty({
  values,
  total,
}: {
  values: Record<string, number>;
  total: number | null;
}) {
  const reduced = useReducedMotion(),
    data = ["School", "Basic", "Easy", "Medium", "Hard"].map((name, i) => ({
      name,
      value: values[name] || 0,
      color: colors[i],
    }));
  return (
    <section className="workspace-panel difficulty-panel">
      <div className="panel-heading">
        <div>
          <span className="micro-label">PROBLEM MIX</span>
          <h2>Every level counts.</h2>
        </div>
        <span className="pill neutral">All time</span>
      </div>
      <div className="difficulty-visual">
        <div className="donut-wrap">
          <ResponsiveContainer width="100%" height={185} minWidth={0}>
            <PieChart>
              <Pie
                data={
                  total
                    ? data
                    : [
                        {
                          name: "No synced problems",
                          value: 1,
                          color: "#2b3027",
                        },
                      ]
                }
                dataKey="value"
                innerRadius={58}
                outerRadius={78}
                paddingAngle={5}
                stroke="none"
                isAnimationActive={!reduced}
                animationDuration={700}
              >
                {(total ? data : [{ color: "#2b3027" }]).map((d, i) => (
                  <Cell key={i} fill={d.color} />
                ))}
              </Pie>
              {!!total && (
                <Tooltip
                  contentStyle={{
                    background: "#1a241e",
                    border: "1px solid #56705d",
                    borderRadius: 8,
                    fontSize: 12,
                    color: "#f3f4ef",
                  }}
                />
              )}
            </PieChart>
          </ResponsiveContainer>
          <div className="donut-label">
            <strong>{total?.toLocaleString("en-IN") ?? "—"}</strong>
            <span>solved</span>
          </div>
        </div>
        <div className="difficulty-legend">
          {data.map((d) => (
            <div key={d.name}>
              <span>
                <i style={{ background: d.color }} />
                {d.name}
              </span>
              <strong>{total === null ? "—" : d.value}</strong>
            </div>
          ))}
        </div>
      </div>
      <div className="panel-bottom-note">
        A snapshot of the problems you&apos;ve solved on GFG.
      </div>
    </section>
  );
}
