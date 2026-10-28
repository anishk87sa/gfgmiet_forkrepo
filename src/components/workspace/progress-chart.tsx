"use client";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from "recharts";
import { progressSummary, type DailyMetric } from "@/lib/progress";
import { useState } from "react";
import { useReducedMotion } from "motion/react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { TrendingUp, TrendingDown, BarChart3 } from "lucide-react";
export function ProgressChart({
  history,
  unavailable = false,
  todayUtc,
}: {
  history: DailyMetric[];
  unavailable?: boolean;
  todayUtc: string;
}) {
  const [range, setRange] = useState<7 | 30>(30),
    [metric, setMetric] = useState<"score" | "solved">("score"),
    reduced = useReducedMotion(),
    summary = progressSummary(history, range, todayUtc),
    latest = summary.points.filter((x) => x[metric] !== null).at(-1);
  return (
    <section className="workspace-panel progress-panel">
      <div className="panel-heading">
        <div>
          <span className="micro-label">YOUR CONSISTENCY, MADE VISIBLE</span>
          <h2>Practice progress</h2>
        </div>
        <SegmentedControl
          label="Progress range"
          value={String(range)}
          onChange={(v) => setRange(v === "7" ? 7 : 30)}
          options={[
            { value: "7", label: "Last 7 days" },
            { value: "30", label: "Last 30 days" },
          ]}
        />
      </div>
      <div className="chart-toolbar">
        <div className="chart-total">
          <strong>
            {latest ? latest[metric]?.toLocaleString("en-IN") : "—"}
          </strong>
          <span>{metric === "score" ? "coding score" : "problems solved"}</span>
          {summary.scoreGain !== null && (
            <span className="trend-badge">
              {(metric === "score" ? summary.scoreGain! : summary.solvedGain!) <
              0 ? (
                <TrendingDown size={12} />
              ) : (
                <TrendingUp size={12} />
              )}
              {metric === "score" ? summary.scoreGain : summary.solvedGain} in
              this period
            </span>
          )}
        </div>
        <div className="chart-tabs">
          <button
            aria-pressed={metric === "score"}
            onClick={() => setMetric("score")}
          >
            Coding score
          </button>
          <button
            aria-pressed={metric === "solved"}
            onClick={() => setMetric("solved")}
          >
            Solved
          </button>
        </div>
      </div>
      {unavailable ? (
        <div className="chart-empty">
          <BarChart3 />
          <strong>History is temporarily unavailable.</strong>
          <p>Your current saved statistics are still shown.</p>
        </div>
      ) : summary.trackedDays < 2 ? (
        <div className="chart-empty">
          <BarChart3 size={30} />
          <strong>Your next sync starts the story.</strong>
          <p>Your chart appears after two saved days.</p>
        </div>
      ) : (
        <div
          className="progress-chart"
          role="img"
          aria-label={`${metric === "score" ? "Coding score" : "Solved problems"} from ${summary.trackedDays} saved days in the last ${range} days`}
        >
          <ResponsiveContainer width="100%" height={240} minWidth={0}>
            <BarChart
              data={summary.points}
              margin={{ top: 16, right: 6, left: -25, bottom: 0 }}
            >
              <CartesianGrid
                vertical={false}
                stroke="#292c28"
                strokeDasharray="3 6"
              />
              <XAxis
                dataKey="day"
                tickFormatter={(s) =>
                  new Date(`${s}T00:00:00Z`).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    timeZone: "UTC",
                  })
                }
                tick={{ fill: "#a4b8a9", fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                minTickGap={38}
              />
              <YAxis
                tick={{ fill: "#a4b8a9", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: "#ffffff05" }}
                contentStyle={{
                  background: "#1a241e",
                  border: "1px solid #56705d",
                  borderRadius: 9,
                  color: "#f7f7f3",
                  fontSize: 12,
                }}
                labelFormatter={(s) => String(s)}
                formatter={(v) => [
                  v,
                  metric === "score" ? "Coding score" : "Problems solved",
                ]}
              />
              <Bar
                dataKey={metric}
                radius={[5, 5, 1, 1]}
                maxBarSize={26}
                isAnimationActive={!reduced}
                animationDuration={650}
              >
                {summary.points.map((p, i) => (
                  <Cell
                    key={p.day}
                    fill={
                      i === summary.points.length - 1 ? "#4ade80" : "#42664c"
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
      {summary.trackedDays > 0 && (
        <details className="chart-data">
          <summary>View saved values</summary>
          <div className="table-wrap">
            <table>
              <caption className="sr-only">
                Daily saved snapshots in UTC
              </caption>
              <thead>
                <tr>
                  <th>Date (UTC)</th>
                  <th>GFG score</th>
                  <th>Solved</th>
                </tr>
              </thead>
              <tbody>
                {summary.points
                  .filter((p) => p.score !== null)
                  .map((p) => (
                    <tr key={p.day}>
                      <td>{p.day}</td>
                      <td>{p.score}</td>
                      <td>{p.solved}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </details>
      )}
      <div className="chart-footnote">
        <span>
          <i /> {summary.trackedDays} saved days
        </span>
        <span>Daily snapshots · blank dates mean no sync</span>
      </div>
    </section>
  );
}
