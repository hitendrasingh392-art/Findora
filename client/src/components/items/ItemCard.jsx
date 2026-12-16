import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, MapPin, Tag, ArrowRight } from "lucide-react";
import StatusBadge from "../ui/StatusBadge";
import ItemImage from "../common/ItemImage";
import { formatDate } from "../../utils/formatters";

export default function ItemCard({ item }) {
  const isLost = item.type === "lost";

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
    >
      <div className="relative h-44 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        <ItemImage
          src={item.imageUrl}
          alt={item.title}
          category={item.category}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <span
          className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-xs font-bold tracking-wide uppercase shadow-sm ${
            isLost
              ? "bg-rose-600 text-white"
              : "bg-emerald-600 text-white"
          }`}
        >
          {isLost ? "Lost" : "Found"}
        </span>
        <div className="absolute top-3 right-3">
          <StatusBadge status={item.status} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400">
          <Tag className="h-3.5 w-3.5" />
          <span>{item.category}</span>
        </div>

        <h3 className="mt-2 line-clamp-1 text-base font-bold text-slate-900 dark:text-white">
          {item.title}
        </h3>

        <p className="mt-1.5 line-clamp-2 flex-1 text-sm text-slate-600 dark:text-slate-300">
          {item.description}
        </p>

        <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-blue-500" />
            <span className="truncate">{item.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-blue-500" />
            <span>{formatDate(item.date)}</span>
          </div>
        </div>

        <Link
          to={`/items/${item.id}`}
          className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-800 transition hover:bg-blue-600 hover:text-white dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-blue-600"
        >
          View Details
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </motion.article>
  );
}
