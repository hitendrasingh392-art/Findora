import { useState } from "react";
import { Link } from "react-router-dom";
import { PlusCircle, Trash2 } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";
import StatusBadge from "../components/ui/StatusBadge";
import EmptyState from "../components/ui/EmptyState";
import { formatDate } from "../utils/formatters";

export default function MyListingsPage() {
  const { user, items, deleteItem } = useAuth();
  const { showToast } = useToast();
  const [tab, setTab] = useState("all");

  const myItems = items.filter((item) => {
    const isMine = item.reportedBy?.id === user?.id;
    if (!isMine) return false;
    if (tab === "all") return true;
    return item.type === tab;
  });

  const handleDelete = (id, title) => {
    deleteItem(id);
    showToast(`Deleted "${title}".`, "info");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            My Listings
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Manage the lost and found items you have reported.
          </p>
        </div>

        <Link
          to="/report-lost"
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
        >
          <PlusCircle className="h-4 w-4" />
          New Report
        </Link>
      </div>

      {/* Tabs */}
      <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
        {[
          { key: "all", label: "All My Reports" },
          { key: "lost", label: "My Lost Items" },
          { key: "found", label: "My Found Items" },
        ].map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setTab(item.key)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
              tab === item.key
                ? "bg-blue-600 text-white"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {myItems.length === 0 ? (
        <EmptyState
          title="No listings in this tab"
          description="You haven't reported any items in this category yet."
          action={
            <Link
              to="/report-lost"
              className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white"
            >
              Report an Item
            </Link>
          }
        />
      ) : (
        <div className="space-y-3">
          {myItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-16 w-20 rounded-xl object-cover"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                        item.type === "lost"
                          ? "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
                          : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                      }`}
                    >
                      {item.type}
                    </span>
                    <StatusBadge status={item.status} />
                  </div>
                  <Link
                    to={`/items/${item.id}`}
                    className="mt-1 block font-bold text-slate-900 hover:text-blue-600 dark:text-white"
                  >
                    {item.title}
                  </Link>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {item.location} • {formatDate(item.date)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  to={`/items/${item.id}`}
                  className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                >
                  View
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id, item.title)}
                  className="inline-flex items-center gap-1 rounded-xl border border-rose-200 px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:border-rose-900/50 dark:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
