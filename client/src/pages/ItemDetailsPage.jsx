import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  FileCheck2,
  MapPin,
  ShieldCheck,
  Tag,
  Trash2,
  UserCheck,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";
import StatusBadge from "../components/ui/StatusBadge";
import LocationMap from "../components/common/LocationMap";
import ItemImage from "../components/common/ItemImage";
import EmptyState from "../components/ui/EmptyState";
import { formatDate } from "../utils/formatters";

export default function ItemDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { items, user, deleteItem } = useAuth();
  const { showToast } = useToast();

  const item = items.find((entry) => entry.id === id);

  if (!item) {
    return (
      <EmptyState
        title="Item not found"
        description="This listing may have been removed or resolved."
        action={
          <Link
            to="/browse"
            className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white"
          >
            Back to Browse
          </Link>
        }
      />
    );
  }

  const isOwnerOrAdmin =
    user?.id === item.reportedBy?.id || user?.role === "admin";

  const handleDelete = () => {
    deleteItem(item.id);
    showToast("Listing deleted successfully.", "info");
    navigate("/browse");
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="relative h-72 w-full bg-slate-100 sm:h-80 dark:bg-slate-800">
              <ItemImage
                src={item.imageUrl}
                alt={item.title}
                category={item.category}
                className="h-full w-full object-cover"
              />
              <span
                className={`absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-bold uppercase shadow-sm ${
                  item.type === "lost"
                    ? "bg-rose-600 text-white"
                    : "bg-emerald-600 text-white"
                }`}
              >
                {item.type}
              </span>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
                  <Tag className="h-3.5 w-3.5" />
                  {item.category}
                </span>
                <StatusBadge status={item.status} />
              </div>

              <h1 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
                {item.title}
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.description}
              </p>

              <div className="mt-6 grid gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <MapPin className="h-4 w-4 text-blue-600" />
                  <span>{item.location}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <Calendar className="h-4 w-4 text-blue-600" />
                  <span>{formatDate(item.date)}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <UserCheck className="h-4 w-4 text-blue-600" />
                  <span>
                    Reported by <strong>{item.reportedBy?.name}</strong> (
                    {item.reportedBy?.role})
                  </span>
                </div>
                {item.contactPreference && (
                  <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <ShieldCheck className="h-4 w-4 text-blue-600" />
                    <span>{item.contactPreference}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <LocationMap
            locationName={item.location}
            coordinates={item.coordinates}
          />
        </div>

        {/* Action Panel */}
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Ownership &amp; Claim Actions
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Think this is your item (or you found it)? Submit a secure claim
              with private identifying proof. Proof details are never shown
              publicly.
            </p>

            <div className="mt-5 space-y-3">
              <Link
                to={`/claims/new/${item.id}`}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700"
              >
                <FileCheck2 className="h-4 w-4" />
                Submit Ownership Claim
              </Link>

              <Link
                to="/matches"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                View Smart Matches
              </Link>

              {isOwnerOrAdmin && (
                <button
                  type="button"
                  onClick={handleDelete}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-100 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete Listing
                </button>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-5 text-xs leading-relaxed text-blue-900 dark:border-blue-900/50 dark:bg-blue-950/30 dark:text-blue-200">
            <p className="font-bold">Privacy Protection Notice</p>
            <p className="mt-1">
              Sensitive verification clues (serial numbers, hidden marks, and
              private proofs) are hidden from public listings and reviewed only
              by authorized owners or campus admins.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
