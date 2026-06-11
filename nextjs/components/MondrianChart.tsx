// components/MondrianChart.tsx
"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
const ReactECharts = dynamic(() => import("echarts-for-react"), { ssr: false });

export default function MondrianChart() {
  const [option, setOption] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const mdx = `
          SELECT
            {[Measures].[Unit Sales]} ON COLUMNS,
            {[Time].[Year].Members} ON ROWS
          FROM [Sales]
        `;

        const res = await fetch("/api/xmla", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mdx }),
        });
        const json = await res.json();

        if (!res.ok) {
          setError(json?.error || "XMLA error");
          return;
        }

        const rows: any[] = json.data || [];
        if (rows.length === 0) {
          setError("No data returned");
          return;
        }

        // Tebak kolom: cari measure (angka) dan dimensi (string)
        const keys = Object.keys(rows[0]);
        const measureKey =
          keys.find((k) => /sales|amount|value|measure/i.test(k)) ||
          keys.find((k) => typeof rows[0][k] === "number") ||
          keys[keys.length - 1]; // fallback
        const dimKey =
          keys.find((k) => k !== measureKey) ||
          keys[0];

        const categories = rows.map((r) => String(r[dimKey]));
        const values = rows.map((r) => Number(r[measureKey]));

        setOption({
          tooltip: { trigger: "axis" },
          xAxis: { type: "category", data: categories },
          yAxis: { type: "value" },
          series: [{ type: "bar", data: values, name: measureKey }],
        });
      } catch (e: any) {
        setError(e?.message || "Failed to fetch XMLA");
      }
    })();
  }, []);

  if (error) return <div className="h-[320px] flex items-center justify-center text-red-500">{error}</div>;
  if (!option) return <div className="h-[320px] flex items-center justify-center text-slate-400">Loading…</div>;

  return <ReactECharts option={option} style={{ height: 320, width: "100%" }} />;
}
