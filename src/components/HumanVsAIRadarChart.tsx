"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useTranslations } from "next-intl";

export default function HumanVsAIRadarChart() {
  const t = useTranslations();

  const data = [
    {
      dimension: t("chart.knowledge"),
      averageHuman: 0.5,
      expert: 0.95,
      ai: 0.85,
    },
    {
      dimension: t("chart.context"),
      averageHuman: 0.7,
      expert: 0.98,
      ai: 0.4,
    },
    {
      dimension: t("chart.tools"),
      averageHuman: 0.75,
      expert: 0.92,
      ai: 0.6,
    },
  ];
  return (
    <div className="mx-auto w-full max-w-2xl py-6 sm:px-6">
      <div className="h-96">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data} outerRadius="65%">
            <PolarGrid className="stroke-ink-300 dark:stroke-ink-700" />
            <PolarAngleAxis
              dataKey="dimension"
              tickSize={14}
              // No fill-* class here: it would fill the axis polygon, which
              // Recharts 3 draws above the radars, hiding the data.
              className="text-sm"
              tick={{ fontSize: 12, fill: "currentColor" }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 1]}
              className="text-xs"
              tick={{ fontSize: 10, fill: "currentColor" }}
            />
            <Radar
              name={t("chart.humanExpert")}
              dataKey="expert"
              stroke="var(--radar-expert)"
              fill="var(--radar-expert)"
              fillOpacity={0.08}
              strokeWidth={2}
            />
            <Radar
              name={t("chart.averageHuman")}
              dataKey="averageHuman"
              stroke="var(--radar-average)"
              fill="var(--radar-average)"
              fillOpacity={0.3}
              strokeWidth={2}
              strokeDasharray="5 4"
            />
            <Radar
              name={t("chart.ai")}
              dataKey="ai"
              stroke="var(--radar-ai)"
              fill="var(--radar-ai)"
              fillOpacity={0.3}
              strokeWidth={2}
            />
            <Legend
              wrapperStyle={{ paddingTop: "20px" }}
              formatter={(value) => (
                <span className="text-ink-800 dark:text-ink-100 text-sm">
                  {value}
                </span>
              )}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
