import { useState } from "react";
import {
  Ban,
  CheckCircle2,
  FolderPlus,
  Shield,
  Trash2,
  Users,
  XCircle,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";
import StatusBadge from "../components/ui/StatusBadge";
import RecoveryChart from "../components/common/RecoveryChart";

export default function AdminDashboardPage() {
  const {
    items,
    claims,
    users,
    categories,
    deleteItem,
    updateItemStatus,
    updateClaimStatus,
    toggleBlockUser,
    addCategory,
    removeCategory,
  } = useAuth();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState("reports");
  const [newCategory, setNewCategory] = useState("");

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (addCategory(newCategory)) {
      showToast(`Category "${newCategory.trim()}" added.`, "success");
      setNewCategory("");
    } else {
      showToast("Enter a unique category name.", "error");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
            <Shield className="h-3.5 w-3.5" />
            Admin Control Center
          </div>
          <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            Findora Administration
          </h1>
        </div>
      </div>

      {/* App Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Registered Users", value: users.length },
          { label: "Total Reports", value: items.length },
          {
            label: "Pending Claims",
            value: claims.filter((c) => c.status === "pending").length,
          },
          { label: "Categories", value: categories.length },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {stat.label}
            </p>
            <p className="mt-1 text-2xl font-bold text-blue-600 dark:text-blue-400">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Interactive Analytics Chart */}
      <RecoveryChart />

      {/* Admin Section Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: "reports", label: "All Reports" },
          { key: "claims", label: "Manage Claims" },
          { key: "users", label: "Registered Users" },
          { key: "categories", label: "Manage Categories" },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
              activeTab === tab.key
                ? "bg-blue-600 text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Reports Management */}
      {activeTab === "reports" && (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-blue-600 uppercase">
                    {item.type}
                  </span>
                  <StatusBadge status={item.status} />
                </div>
                <p className="mt-1 font-bold text-slate-900 dark:text-white">
                  {item.title}
                </p>
                <p className="text-xs text-slate-500">
                  {item.location} • Reported by {item.reportedBy?.name}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    updateItemStatus(item.id, "resolved");
                    showToast("Listing marked as resolved.", "success");
                  }}
                  className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Resolve
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateItemStatus(item.id, "rejected");
                    showToast("Suspicious listing rejected.", "warning");
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-amber-200 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:border-amber-800 dark:text-amber-300"
                >
                  <XCircle className="h-3.5 w-3.5" />
                  Reject
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteItem(item.id);
                    showToast("Listing deleted by admin.", "info");
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-600 dark:border-rose-900/50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Claims Management */}
      {activeTab === "claims" && (
        <div className="space-y-3">
          {claims.map((claim) => (
            <div
              key={claim.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <StatusBadge status={claim.status} />
                <p className="mt-1 font-bold text-slate-900 dark:text-white">
                  {claim.itemTitle}
                </p>
                <p className="text-xs text-slate-500">
                  Claimant: {claim.claimantName} • Proof: {claim.privateProof}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    updateClaimStatus(
                      claim.id,
                      "approved",
                      "Verified by Campus Admin."
                    );
                    showToast("Claim approved.", "success");
                  }}
                  className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateClaimStatus(
                      claim.id,
                      "rejected",
                      "Insufficient verification proof."
                    );
                    showToast("Claim rejected.", "info");
                  }}
                  className="rounded-xl border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-600"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Users Management */}
      {activeTab === "users" && (
        <div className="space-y-3">
          {users.map((u) => (
            <div
              key={u.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">
                    {u.name}{" "}
                    <span className="ml-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] uppercase dark:bg-slate-800">
                      {u.role}
                    </span>
                  </p>
                  <p className="text-xs text-slate-500">
                    {u.email} • {u.department}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  toggleBlockUser(u.id);
                  showToast(
                    u.blocked ? `Unblocked ${u.name}.` : `Blocked ${u.name}.`,
                    u.blocked ? "success" : "warning"
                  );
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold ${
                  u.blocked
                    ? "bg-emerald-600 text-white"
                    : "border border-rose-200 text-rose-600 hover:bg-rose-50 dark:border-rose-900/50"
                }`}
              >
                <Ban className="h-3.5 w-3.5" />
                {u.blocked ? "Unblock Account" : "Block Account"}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Categories Management */}
      {activeTab === "categories" && (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <form onSubmit={handleAddCategory} className="flex gap-2">
            <input
              type="text"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              placeholder="New category name..."
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
            >
              <FolderPlus className="h-4 w-4" />
              Add Category
            </button>
          </form>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <span
                key={cat}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
              >
                {cat}
                <button
                  type="button"
                  onClick={() => removeCategory(cat)}
                  className="text-slate-400 hover:text-rose-600"
                  aria-label={`Remove ${cat}`}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
