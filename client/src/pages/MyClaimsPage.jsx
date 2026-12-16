import { Check, Lock, X } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";
import StatusBadge from "../components/ui/StatusBadge";
import EmptyState from "../components/ui/EmptyState";
import { formatRelativeTime } from "../utils/formatters";

export default function MyClaimsPage() {
  const { user, claims, updateClaimStatus } = useAuth();
  const { showToast } = useToast();

  const handleDecision = (claimId, decision) => {
    const note =
      decision === "approved"
        ? "Ownership verified. Contact Campus Helpdesk for pickup."
        : "Submitted proof did not match item records.";
    updateClaimStatus(claimId, decision, note);
    showToast(`Claim ${decision}.`, decision === "approved" ? "success" : "info");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          My Claims &amp; Verification History
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Track submitted claims and review ownership proofs safely.
        </p>
      </div>

      {claims.length === 0 ? (
        <EmptyState
          title="No claims yet"
          description="Submit a claim from any matching item details page."
        />
      ) : (
        <div className="space-y-4">
          {claims.map((claim) => (
            <div
              key={claim.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={claim.status} />
                    <span className="text-xs text-slate-400">
                      {formatRelativeTime(claim.submittedAt)}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                    {claim.itemTitle}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Claimant: {claim.claimantName} ({claim.claimantEmail})
                  </p>
                </div>

                {claim.status === "pending" && user?.role === "admin" && (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleDecision(claim.id, "approved")}
                      className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDecision(claim.id, "rejected")}
                      className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
                    >
                      <X className="h-3.5 w-3.5" />
                      Reject
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-200">
                  <Lock className="h-3.5 w-3.5 text-blue-600" />
                  <span>Private Ownership Proof (Authorized View Only)</span>
                </div>
                <p className="mt-1 text-slate-600 dark:text-slate-300">
                  {claim.privateProof}
                </p>
                {claim.reviewerNote && (
                  <p className="mt-2 border-t border-slate-200 pt-2 font-medium text-blue-700 dark:border-slate-800 dark:text-blue-300">
                    Reviewer Note: {claim.reviewerNote}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
