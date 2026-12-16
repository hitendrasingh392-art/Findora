import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BellRing,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import ItemCard from "../components/items/ItemCard";
import HeroInteractiveGraphic from "../components/common/HeroInteractiveGraphic";

const FEATURES = [
  {
    icon: Sparkles,
    title: "Smart Item Matching",
    description:
      "Automatically compares lost and found listings by name, category, location, and date to surface high-confidence matches.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy-First Claims",
    description:
      "Private ownership proofs are encrypted and only visible to verified item holders and campus admins — never exposed publicly.",
  },
  {
    icon: MapPin,
    title: "Campus Location Mapping",
    description:
      "Pinpoint where an item was lost or found using interactive OpenStreetMap views across campus buildings.",
  },
  {
    icon: BellRing,
    title: "Instant Alerts",
    description:
      "Receive real-time email and in-app notifications when a potential match or claim update arrives.",
  },
];

export default function LandingPage() {
  const { items } = useAuth();
  const recentItems = items.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Trusted Campus Lost &amp; Found Platform
              </span>

              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
                Recover Lost Campus Belongings{" "}
                <span className="text-blue-600 dark:text-blue-400">
                  Smarter &amp; Faster
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Findora connects students, faculty, and campus staff to report
                lost or found items, discover automatic smart matches, and
                verify ownership claims safely.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  to="/report-lost"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  Report Lost Item
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/report-found"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                >
                  Report Found Item
                </Link>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950/50"
                >
                  Open Dashboard
                </Link>
              </div>
            </motion.div>

            {/* Interactive Campus Radar & Smart Match Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <HeroInteractiveGraphic />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Built for Safe Campus Recovery
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Every workflow is designed for speed, privacy, and accountability.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-bold text-slate-300 dark:text-slate-700">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {feat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Recent Reports */}
      <section className="border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Recent Lost &amp; Found Reports
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Latest items reported by the college community.
              </p>
            </div>
            <Link
              to="/browse"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              Browse all
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recentItems.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
