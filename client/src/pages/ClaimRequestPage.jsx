import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Lock, ShieldCheck } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";
import EmptyState from "../components/ui/EmptyState";

export default function ClaimRequestPage() {
  const { itemId } = useParams();
  const navigate = useNavigate();
  const { items, submitClaim } = useAuth();
  const { showToast } = useToast();

  const item = items.find((i) => i.id === itemId);
  const [privateProof, setPrivateProof] = useState("");
  const [contactPhone, setContactPhone] = useState("");

  if (!item) {
    return (
      <EmptyState
        title="Item not found"
        description="Cannot submit a claim for an item that does not exist."
        action={
          <Link
            to="/browse"
            className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white"
          >
            Browse Items
          </Link>
        }
      />
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (privateProof.trim().length < 10) {
      showToast(
        "Please provide detailed private proof (at least 10 characters).",
        "error"
      );
      return;
    }

    submitClaim({
      item,
      privateProof: privateProof.trim(),
      contactPhone: contactPhone.trim(),
    });
    showToast("Ownership claim submitted privately for review!", "success");
    navigate("/my-claims");
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Submit Ownership Claim
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Claiming: <strong>{item.title}</strong> ({item.location})
        </p>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900 dark:border-blue-900/50 dark:bg-blue-950/40 dark:text-blue-200">
        <Lock className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />
        <div>
          <p className="font-semibold">Your proof is strictly private</p>
          <p className="mt-0.5 text-xs leading-relaxed">
            Ownership verification details are never displayed publicly. Only
            the authorized item holder or campus administrator can review your
            proof.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
      >
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
            Private Identifying Details (Proof of Ownership) *
          </label>
          <textarea
            rows={4}
            value={privateProof}
            onChange={(e) => setPrivateProof(e.target.value)}
            required
            placeholder="Describe hidden marks, engraved initials, serial numbers, wallpaper, or items inside the bag/wallet..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
            Contact Phone / Campus Extension (Optional)
          </label>
          <input
            type="text"
            value={contactPhone}
            onChange={(e) => setContactPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <ShieldCheck className="h-4 w-4" />
            Submit Claim
          </button>
        </div>
      </form>
    </div>
  );
}
