import { Link } from "react-router-dom";
import { Bell, CheckCheck, Sparkles, FileCheck2 } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";
import EmptyState from "../components/ui/EmptyState";
import { formatRelativeTime } from "../utils/formatters";

export default function NotificationsPage() {
  const { notifications, markNotificationRead, markAllNotificationsRead } =
    useAuth();
  const { showToast } = useToast();

  const handleMarkAll = () => {
    markAllNotificationsRead();
    showToast("All notifications marked as read.", "success");
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Notifications
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Smart match alerts, claim updates, and approval notices.
          </p>
        </div>

        {notifications.some((n) => !n.read) && (
          <button
            type="button"
            onClick={handleMarkAll}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <CheckCheck className="h-4 w-4 text-blue-600" />
            Mark All Read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No notifications"
          description="You are all caught up!"
        />
      ) : (
        <div className="space-y-3">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => markNotificationRead(notif.id)}
              className={`flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition ${
                notif.read
                  ? "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                  : "border-blue-200 bg-blue-50/60 dark:border-blue-800 dark:bg-blue-950/30"
              }`}
            >
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                {notif.type === "match" ? (
                  <Sparkles className="h-5 w-5" />
                ) : (
                  <FileCheck2 className="h-5 w-5" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {notif.title}
                  </h3>
                  <span className="text-xs text-slate-400">
                    {formatRelativeTime(notif.createdAt)}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {notif.message}
                </p>
                {notif.link && (
                  <Link
                    to={notif.link}
                    className="mt-2 inline-block text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
                  >
                    Open details →
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
