import { NavLink } from "react-router-dom";
import {
  Bell,
  Compass,
  FileCheck2,
  FolderKanban,
  Home,
  Info,
  Mail,
  PlusCircle,
  Search,
  Shield,
  Sparkles,
  User,
  X,
  AlertCircle,
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

const NAV_SECTIONS = [
  {
    title: "Overview",
    items: [
      { to: "/dashboard", label: "Home Dashboard", icon: Home },
      { to: "/browse", label: "Browse Items", icon: Search },
      { to: "/matches", label: "Matching Items", icon: Sparkles },
    ],
  },
  {
    title: "Report & Track",
    items: [
      { to: "/report-lost", label: "Report Lost Item", icon: AlertCircle },
      { to: "/report-found", label: "Report Found Item", icon: PlusCircle },
      { to: "/my-listings", label: "My Listings", icon: FolderKanban },
      { to: "/my-claims", label: "My Claims", icon: FileCheck2 },
      { to: "/notifications", label: "Notifications", icon: Bell },
    ],
  },
  {
    title: "Account & Info",
    items: [
      { to: "/profile", label: "Profile Settings", icon: User },
      { to: "/about", label: "About Us", icon: Info },
      { to: "/contact", label: "Contact Us", icon: Mail },
    ],
  },
];

export default function Sidebar({ isOpen, onClose }) {
  const { user, notifications } = useAuth();
  const unreadCount = notifications.filter((n) => !n.read).length;

  const linkClass = ({ isActive }) =>
    `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
      isActive
        ? "bg-blue-600 text-white shadow-xs"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
    }`;

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:static lg:translate-x-0 dark:border-slate-800 dark:bg-slate-900 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5 lg:hidden dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Compass className="h-4 w-4" />
            </div>
            <span className="font-bold text-slate-900 dark:text-white">
              Findora
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
          {NAV_SECTIONS.map((section) => (
            <div key={section.title}>
              <p className="mb-2 px-3 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                {section.title}
              </p>
              <nav className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={onClose}
                      className={linkClass}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{item.label}</span>
                      </span>
                      {item.to === "/notifications" && unreadCount > 0 && (
                        <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[11px] font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                          {unreadCount}
                        </span>
                      )}
                    </NavLink>
                  );
                })}
              </nav>
            </div>
          ))}

          {user?.role === "admin" && (
            <div>
              <p className="mb-2 px-3 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                Administration
              </p>
              <NavLink to="/admin" onClick={onClose} className={linkClass}>
                <span className="flex items-center gap-2.5">
                  <Shield className="h-4 w-4 shrink-0" />
                  <span>Admin Dashboard</span>
                </span>
              </NavLink>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
