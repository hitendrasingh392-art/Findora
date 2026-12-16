import { useState } from "react";
import { Package } from "lucide-react";

/**
 * Renders an item photograph with an offline-safe Findora fallback card
 * when an external image URL cannot be reached.
 */
export default function ItemImage({ src, alt, category, className = "" }) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-slate-100 to-blue-100 text-blue-600 dark:from-slate-800 dark:via-slate-900 dark:to-blue-950 dark:text-blue-400 ${className}`}
      >
        <Package className="h-10 w-10 opacity-80" />
        <span className="mt-2 px-3 text-center text-[11px] font-semibold tracking-wide text-slate-600 dark:text-slate-300">
          {category || "Findora Item"}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
