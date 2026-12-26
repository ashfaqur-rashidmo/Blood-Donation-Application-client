"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { motion, useReducedMotion } from "framer-motion";

type Range = "daily" | "weekly" | "monthly";
type Point = { label: string; count: number };

const RANGES: { label: string; value: Range }[] = [
  { label: "Daily", value: "daily" },
  { label: "Weekly", value: "weekly" },
  { label: "Monthly", value: "monthly" },
];

const PLOT_HEIGHT = 180;
const MAX_BAR = 156;

export default function DonationRequestsChart() {
  const reduceMotion = useReducedMotion();
  const [range, setRange] = useState<Range>("daily");
  const [data, setData] = useState<Point[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await apiFetch(`/stats/donation-requests?range=${range}`, {
          signal: controller.signal,
        });
        const body = await res.json();
        if (!res.ok) throw new Error(body.message || "Failed to load the chart");

        setData(body.data);
        setTotal(body.total);
        setError("");
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [range]);

  const max = Math.max(1, ...data.map((point) => point.count));
  const ticks = [max, Math.round(max / 2), 0];

  return (
    <div className="rounded-[10px] border border-line bg-card p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-sm leading-5 font-semibold text-ink">
            Donation Requests
          </h2>
          <p className="mt-0.5 text-xs leading-4 text-subtle">
            {total} request{total === 1 ? "" : "s"} in this period
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Chart range"
          className="flex items-center gap-0.5 rounded-lg border border-line bg-paper p-0.5"
        >
          {RANGES.map((item) => (
            <button
              key={item.value}
              type="button"
              role="tab"
              aria-selected={range === item.value}
              onClick={() => {
                if (range === item.value) return;
                setLoading(true);
                setRange(item.value);
              }}
              className={`h-7 rounded-md px-3 text-xs transition-colors ${
                range === item.value
                  ? "bg-card font-semibold text-ink shadow-sm"
                  : "text-subtle hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {error ? (
        <p role="alert" className="mt-6 text-sm text-brand">
          {error}
        </p>
      ) : (
        <div className={`mt-6 transition-opacity motion-reduce:transition-none ${loading ? "opacity-50" : "opacity-100"}`}>
          {/* Grid + y-axis ticks */}
          <div
            className="pointer-events-none relative"
            style={{ height: PLOT_HEIGHT }}
          >
            <div className="absolute inset-0 flex flex-col justify-between">
              {ticks.map((tick, index) => (
                <div key={index} className="flex items-center gap-2">
                  <span className="w-5 shrink-0 text-right text-[10px] leading-none text-subtle">
                    {tick}
                  </span>
                  <span className="h-px flex-1 bg-line" />
                </div>
              ))}
            </div>

            {/* Bars */}
            <motion.div
              data-motion-chart-plot=""
              className="relative flex h-full items-end gap-2 pl-7"
              whileHover={reduceMotion ? undefined : { scale: 1.01 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              {data.map((point) => (
                <div
                  key={point.label}
                  className="group flex h-full flex-1 flex-col items-center justify-end"
                >
                  <span
                    className={`mb-1 text-[10px] leading-none font-medium transition-opacity ${
                      point.count > 0 ? "text-ink" : "text-subtle opacity-0"
                    }`}
                  >
                    {point.count}
                  </span>
                  <div
                    className="w-full max-w-[42px] rounded-t-md bg-brand transition-[height,background-color] duration-500 ease-out group-hover:bg-brand-dark motion-reduce:transition-none"
                    style={{
                      height:
                        point.count === 0
                          ? 2
                          : Math.max(6, (point.count / max) * MAX_BAR),
                    }}
                  />
                </div>
              ))}
            </motion.div>
          </div>

          {/* X labels */}
          <div className="mt-2 flex gap-2 pl-7">
            {data.map((point) => (
              <span
                key={point.label}
                className="flex-1 truncate text-center text-[11px] leading-4 text-subtle"
              >
                {point.label}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
