import { Link } from "react-router-dom";
import {
  AlertCircle,
  Bell,
  FileCheck2,
  FolderKanban,
  PlusCircle,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import ItemCard from "../components/items/ItemCard";
import RecoveryChart from "../components/common/RecoveryChart";

export default function HomeDashboardPage() {
  const { user, items, claims, matches, notifications } = useAuth();

  const myLostCount = items.filter(
    (i) => i.type === "lost" && i.reportedBy?.id === user?.id
  ).length;
  const myFoundCount = items.filter(
    (i) => i.type === "found" && i.reportedBy?.id === user?.id
  ).length;
  const unreadNotifications = notifications.filter((n) => !n.read).length;

  const stats = [
    {
      label: "My Lost Reports",
      value: myLostCount,
      icon: AlertCircle,
      to: "/my-listings",
      accent: "text-rose-600 bg-rose-50 dark:bg-rose-950/50 dark:text-rose-400",
    },
    {
      label: "My Found Reports",
      value: myFoundCount,
      icon: FolderKanban,
      to: "/my-listings",
      accent: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 dark:text-emerald-400",
    },
    {
      label: "Active Claims",
      value: claims.length,
      icon: FileCheck2,
      to: "/my-claims",
      accent: "text-blue-600 bg-blue-50 dark:bg-blue-950/50 dark:text-blue-400",
    },
    {
      label: "Smart Matches",
      value: matches.length,
      icon: Sparkles,
      to: "/matches",
      accent: "text-amber-600 bg-amber-50 dark:bg-amber-950/50 dark:text-amber-400",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white shadow-sm">
        <div>
          <h1 className="text-2xl font-bold">
            Welcome back, {user?.name || "Findora Member"}
          </h1>
          <p className="mt-1 text-sm text-blue-100">
            You have {unreadNotifications} unread notifications and{" "}
            {matches.length} potential item matches.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/report-lost"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-blue-700 transition hover:bg-blue-50"
          >
            <PlusCircle className="h-4 w-4" />
            Report Lost
          </Link>
          <Link
            to="/report-found"
            className="inline-flex items-center gap-1.5 rounded-xl border border-blue-400 bg-blue-500/40 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-500/60"
          >
            Report Found
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              to={stat.to}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.accent}`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-2xl font-bold text-slate-900 dark:text-white">
                  {stat.value}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Interactive Recovery Chart */}
      <RecoveryChart />

      {/* Recent Activity & Listings */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Latest Campus Listings
          </h2>
          <Link
            to="/notifications"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            <Bell className="h-3.5 w-3.5" />
            View Alerts ({unreadNotifications})
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.slice(0, 3).map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
