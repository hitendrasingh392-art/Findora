import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Compass,
  Moon,
  RefreshCw,
  Server,
  ShieldCheck,
  Sun,
  XCircle,
} from "lucide-react";
import api from "./services/api";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [status, setStatus] = useState("loading");
  const [healthData, setHealthData] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const checkBackendHealth = async () => {
    setStatus("loading");
    setErrorMessage("");
    try {
      const response = await api.get("/health");
      setHealthData(response.data);
      setStatus("connected");
    } catch (error) {
      setHealthData(null);
      setStatus("error");
      setErrorMessage(
        error.response?.data?.message ||
          "Could not reach the Findora Express backend on port 5000. Start the server and click Retry."
      );
    }
  };

  useEffect(() => {
    checkBackendHealth();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      {/* Top Navbar */}
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                Findora
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Smart Lost &amp; Found Management System
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            aria-label="Toggle color theme"
          >
            {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-blue-600" />}
            <span>{darkMode ? "Light" : "Dark"}</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            Phase 1: Environment &amp; Stack Verification
          </div>

          <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
            Welcome to Findora
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            React, Vite, Tailwind CSS, Axios, Framer Motion, and Lucide Icons are active on the frontend.
            Below is the live connection test to your Node.js + Express backend.
          </p>

          {/* Backend Health Status Card */}
          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                  <Server className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">Express API Connection</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Endpoint: <code>GET /api/health</code>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {status === "loading" && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    Checking...
                  </span>
                )}
                {status === "connected" && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Connected
                  </span>
                )}
                {status === "error" && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-xs font-medium text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                    <XCircle className="h-3.5 w-3.5" />
                    Disconnected
                  </span>
                )}

                <button
                  type="button"
                  onClick={checkBackendHealth}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Retry Check
                </button>
              </div>
            </div>

            {status === "connected" && healthData && (
              <pre className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-white p-4 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                {JSON.stringify(healthData, null, 2)}
              </pre>
            )}

            {status === "error" && (
              <p className="mt-4 rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300">
                {errorMessage}
              </p>
            )}
          </div>
        </motion.div>
      </main>
    </div>
  );
}

export default App;
