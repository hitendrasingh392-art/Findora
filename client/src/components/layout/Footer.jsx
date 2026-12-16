import { Link } from "react-router-dom";
import { Compass } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:px-6 dark:text-slate-400">
        <div className="flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-200">
          <Compass className="h-4 w-4 text-blue-600" />
          <span>Findora</span>
          <span className="font-normal text-slate-400">
            – Smart Campus Lost &amp; Found
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
          <Link to="/browse" className="hover:text-blue-600 dark:hover:text-blue-400">
            Browse Items
          </Link>
          <Link to="/about" className="hover:text-blue-600 dark:hover:text-blue-400">
            About Us
          </Link>
          <Link to="/contact" className="hover:text-blue-600 dark:hover:text-blue-400">
            Contact Us
          </Link>
        </div>
      </div>
    </footer>
  );
}
