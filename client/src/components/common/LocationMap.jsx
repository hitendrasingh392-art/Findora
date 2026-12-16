import { ExternalLink, MapPin } from "lucide-react";

/**
 * Displays an embedded OpenStreetMap pin for the given campus coordinates
 * without requiring paid map API keys.
 */
export default function LocationMap({ locationName, coordinates }) {
  const lat = coordinates?.lat ?? 28.6139;
  const lng = coordinates?.lng ?? 77.209;
  const delta = 0.0035;
  const bbox = `${lng - delta}%2C${lat - delta}%2C${lng + delta}%2C${lat + delta}`;
  const embedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;
  const externalUrl = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=17/${lat}/${lng}`;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
          <MapPin className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <span>{locationName || "Campus Location"}</span>
        </div>
        <a
          href={externalUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
        >
          Open Map
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
      <iframe
        title={`Map for ${locationName || "Findora item"}`}
        src={embedUrl}
        className="h-56 w-full border-0"
        loading="lazy"
      />
    </div>
  );
}
