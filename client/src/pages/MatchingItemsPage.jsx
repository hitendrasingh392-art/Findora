import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import EmptyState from "../components/ui/EmptyState";

export default function MatchingItemsPage() {
  const { matches } = useAuth();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
            <Sparkles className="h-3.5 w-3.5" />
            Rule-Based Smart Matching Engine
          </div>
          <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            Possible Matching Items
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Compares item name, category, description, campus location, and
            report dates.
          </p>
        </div>
      </div>

      {matches.length === 0 ? (
        <EmptyState
          icon={Sparkles}
          title="No smart matches detected yet"
          description="We automatically notify you whenever a new lost or found report matches yours."
        />
      ) : (
        <div className="space-y-5">
          {matches.map((match) => (
            <div
              key={match.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-sm font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    {match.score}% Match
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {match.lostItem.category}
                  </span>
                </div>

                <Link
                  to={`/claims/new/${match.foundItem.id}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  Claim Found Item
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-rose-200/70 bg-rose-50/40 p-4 dark:border-rose-900/40 dark:bg-rose-950/20">
                  <span className="text-[11px] font-bold text-rose-600 uppercase">
                    Lost Report
                  </span>
                  <h3 className="mt-1 font-bold text-slate-900 dark:text-white">
                    {match.lostItem.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    {match.lostItem.location} • {match.lostItem.date}
                  </p>
                  <Link
                    to={`/items/${match.lostItem.id}`}
                    className="mt-3 inline-block text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
                  >
                    Inspect Lost Listing →
                  </Link>
                </div>

                <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/40 p-4 dark:border-emerald-900/40 dark:bg-emerald-950/20">
                  <span className="text-[11px] font-bold text-emerald-600 uppercase">
                    Found Report
                  </span>
                  <h3 className="mt-1 font-bold text-slate-900 dark:text-white">
                    {match.foundItem.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    {match.foundItem.location} • {match.foundItem.date}
                  </p>
                  <Link
                    to={`/items/${match.foundItem.id}`}
                    className="mt-3 inline-block text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
                  >
                    Inspect Found Listing →
                  </Link>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {match.reasons.map((reason) => (
                  <span
                    key={reason.label}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
                  >
                    <strong>{reason.label}:</strong> {reason.points}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
