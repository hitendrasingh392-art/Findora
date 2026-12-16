import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, TrendingUp } from "lucide-react";

const WEEKLY_DATA = [
  { label: "Mon", lost: 4, found: 3, recovered: 2 },
  { label: "Tue", lost: 6, found: 5, recovered: 4 },
  { label: "Wed", lost: 5, found: 6, recovered: 5 },
  { label: "Thu", lost: 8, found: 7, recovered: 6 },
  { label: "Fri", lost: 7, found: 8, recovered: 7 },
  { label: "Sat", lost: 3, found: 4, recovered: 3 },
];

const CATEGORY_DATA = [
  { label: "Electronics", lost: 9, found: 8, recovered: 7 },
  { label: "Wallets", lost: 6, found: 5, recovered: 4 },
  { label: "ID Cards", lost: 7, found: 7, recovered: 6 },
  { label: "Keys", lost: 5, found: 4, recovered: 4 },
  { label: "Books", lost: 4, found: 5, recovered: 3 },
  { label: "Gear", lost: 3, found: 4, recovered: 3 },
];

export default function RecoveryChart() {
  const [view, setView] = useState("weekly");
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const dataset = view === "weekly" ? WEEKLY_DATA : CATEGORY_DATA;
  const maxVal = Math.max(
    ...dataset.flatMap((d) => [d.lost, d.found, d.recovered]),
    10
  );

  const totalLost = dataset.reduce((sum, d) => sum + d.lost, 0);
  const totalRecovered = dataset.reduce((sum, d) => sum + d.recovered, 0);
  const recoveryRate = Math.round((totalRecovered / Math.max(totalLost, 1)) * 100);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
            <BarChart3 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Campus Recovery Analytics
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Interactive comparison of Lost, Found &amp; Recovered items
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 sm:inline-flex dark:bg-emerald-950/60 dark:text-emerald-300">
            <TrendingUp className="h-3.5 w-3.5" />
            {recoveryRate}% Recovery Rate
          </span>

          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-950">
            {[
              { key: "weekly", label: "Weekly" },
              { key: "category", label: "By Category" },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setView(tab.key)}
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                  view === tab.key
                    ? "bg-blue-600 text-white shadow-2xs"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-5 text-xs font-medium text-slate-600 dark:text-slate-300">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
          Lost Reports
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
          Found Reports
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          Recovered
        </span>
      </div>

      {/* Animated Bar Chart */}
      <div className="mt-6 grid grid-cols-6 items-end gap-3 sm:gap-5">
        {dataset.map((entry, idx) => {
          const isHovered = hoveredIndex === idx;
          return (
            <div
              key={`${view}-${entry.label}`}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative flex flex-col items-center"
            >
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute -top-12 z-10 rounded-lg border border-slate-200 bg-slate-900 px-2.5 py-1 text-[10px] whitespace-nowrap text-white shadow-md dark:border-slate-700 dark:bg-slate-800"
                >
                  L:{entry.lost} • F:{entry.found} • R:{entry.recovered}
                </motion.div>
              )}

              <div className="flex h-40 w-full items-end justify-center gap-1 rounded-xl bg-slate-50/70 px-1.5 pt-3 pb-1 transition hover:bg-blue-50/60 dark:bg-slate-950/60 dark:hover:bg-slate-800/60">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(entry.lost / maxVal) * 100}%` }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  className="w-2.5 rounded-t-md bg-rose-500 sm:w-3"
                />
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(entry.found / maxVal) * 100}%` }}
                  transition={{ duration: 0.45, delay: idx * 0.04 + 0.05 }}
                  className="w-2.5 rounded-t-md bg-blue-600 sm:w-3"
                />
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(entry.recovered / maxVal) * 100}%` }}
                  transition={{ duration: 0.45, delay: idx * 0.04 + 0.1 }}
                  className="w-2.5 rounded-t-md bg-emerald-500 sm:w-3"
                />
              </div>

              <span className="mt-2 truncate text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                {entry.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
