import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MailCheck, RefreshCw } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";

export default function VerifyEmailPage() {
  const { user, verifyOtp } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (otp.trim().length !== 6) {
      showToast("Please enter the 6-digit verification OTP.", "error");
      return;
    }
    verifyOtp();
    showToast("Email verified successfully!", "success");
    navigate("/dashboard");
  };

  const handleResend = () => {
    showToast(
      `A new 6-digit OTP has been sent to ${user?.email || "your email"}.`,
      "info"
    );
  };

  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
          <MailCheck className="h-7 w-7" />
        </div>

        <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
          Verify Your Email
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Enter the 6-digit OTP sent to{" "}
          <span className="font-semibold text-slate-900 dark:text-white">
            {user?.email || "your college email"}
          </span>
          .
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            type="text"
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            placeholder="000000"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center text-2xl font-bold tracking-[0.5em] outline-none focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Verify &amp; Continue
          </button>
        </form>

        <button
          type="button"
          onClick={handleResend}
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Resend OTP
        </button>
      </div>
    </div>
  );
}
