"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#6E5BFF", "#35E6C8", "#FF5CA8", "#FFB86B", "#9096AA"];

export default function GithubLanguageChart({ data }: { data: { name: string; value: number }[] }) {
  if (data.length === 0) {
    return <p className="text-sm text-text-muted">Language data will appear once repositories are public.</p>;
  }

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row">
      <ResponsiveContainer width={160} height={160}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={45} outerRadius={70} paddingAngle={2}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="none" />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: "#0F1220",
              border: "1px solid rgba(245,246,250,0.1)",
              borderRadius: 8,
              fontSize: 12,
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      <ul className="space-y-1.5">
        {data.slice(0, 5).map((d, i) => (
          <li key={d.name} className="flex items-center gap-2 text-sm text-text-muted">
            <span className="h-2 w-2 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
            {d.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
