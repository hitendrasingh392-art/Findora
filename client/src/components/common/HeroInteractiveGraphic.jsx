import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, MapPin, Sparkles, Radar, ShieldCheck } from "lucide-react";

const CAMPUS_NODES = [
  {
    id: "library",
    label: "Central Library",
    x: 24,
    y: 30,
    item: "AirPods Pro (Navy Case)",
    type: "Matched",
    score: 94,
    time: "12 mins ago",
  },
  {
    id: "cafeteria",
    label: "Main Cafeteria",
    x: 68,
    y: 26,
    item: "Blue Leather Wallet",
    type: "Lost",
    score: 86,
    time: "1 hr ago",
  },
  {
    id: "eng",
    label: "Engineering Block B",
    x: 34,
    y: 72,
    item: "Silver Keychain (3 Keys)",
    type: "Found",
    score: 91,
    time: "2 hrs ago",
  },
  {
    id: "sports",
    label: "Sports Complex",
    x: 76,
    y: 68,
    item: "Matte Black Hydro Bottle",
    type: "Found",
    score: 88,
    time: "3 hrs ago",
  },
];

export default function HeroInteractiveGraphic() {
  const [activeId, setActiveId] = useState("library");
  const activeNode =
    CAMPUS_NODES.find((node) => node.id === activeId) || CAMPUS_NODES[0];

  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (activeNode.score / 100) * circumference;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-blue-50/50 to-slate-100 p-5 shadow-md sm:p-6 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950">
      {/* Header badge */}
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-semibold text-blue-700 shadow-2xs dark:border-blue-800 dark:bg-slate-800 dark:text-blue-300">
          <Radar className="h-3.5 w-3.5 animate-pulse text-blue-600 dark:text-blue-400" />
          Interactive Campus Radar
        </div>
        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
          Click a pin to inspect
        </span>
      </div>

      {/* Interactive SVG Campus Map */}
      <div className="relative mt-4 h-56 w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-950">
        {/* Subtle blueprint grid */}
        <svg
          className="absolute inset-0 h-full w-full text-slate-200/70 dark:text-slate-800/70"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="campus-grid"
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#campus-grid)" />
          {/* Campus pathway lines */}
          <path
            d="M 24% 30% Q 46% 20% 68% 26% T 76% 68% Q 54% 78% 34% 72% Z"
            fill="none"
            stroke="#3b82f6"
            strokeOpacity="0.22"
            strokeWidth="2"
            strokeDasharray="5 5"
          />
        </svg>

        {/* Animated Radar Sweep Ring */}
        <motion.div
          animate={{ scale: [0.85, 1.35, 0.85], opacity: [0.35, 0.08, 0.35] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute top-1/2 left-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-400/40 bg-blue-500/5"
        />

        {/* Interactive Pins */}
        {CAMPUS_NODES.map((node) => {
          const isSelected = node.id === activeId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveId(node.id)}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
            >
              {isSelected && (
                <motion.span
                  layoutId="active-pin-ring"
                  className="absolute -inset-2.5 rounded-full bg-blue-500/20"
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                />
              )}
              <div
                className={`relative flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold shadow-sm transition ${
                  isSelected
                    ? "scale-105 border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                }`}
              >
                <MapPin className="h-3 w-3 shrink-0" />
                <span className="hidden sm:inline">{node.label}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Animated Match / Item Preview Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeNode.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
          className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                <Sparkles className="h-3 w-3" />
                {activeNode.type}
              </span>
              <span className="text-[11px] text-slate-400">
                {activeNode.time}
              </span>
            </div>
            <p className="mt-1.5 truncate text-sm font-bold text-slate-900 dark:text-white">
              {activeNode.item}
            </p>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              {activeNode.label}
            </p>
          </div>

          {/* Animated SVG Circular Confidence Gauge */}
          <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
            <svg className="h-14 w-14 -rotate-90" viewBox="0 0 60 60">
              <circle
                cx="30"
                cy="30"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                className="text-slate-100 dark:text-slate-800"
              />
              <motion.circle
                cx="30"
                cy="30"
                r={radius}
                fill="none"
                stroke="#2563eb"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
            </svg>
            <span className="absolute text-xs font-extrabold text-slate-900 dark:text-white">
              {activeNode.score}%
            </span>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-3 flex items-center justify-between px-1 text-[11px] text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
          Live rule-based matching
        </span>
        <span>OpenStreetMap ready</span>
      </div>
    </div>
  );
}
