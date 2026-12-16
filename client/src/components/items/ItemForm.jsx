import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ImagePlus, MapPin, ShieldAlert, CheckCircle2 } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../hooks/useToast";
import ItemImage from "../common/ItemImage";
import { CAMPUS_LOCATIONS } from "../../utils/constants";

/**
 * Shared reporting form for both Lost and Found items to avoid duplicating markup.
 * @param {{ mode: "lost" | "found" }} props
 */
export default function ItemForm({ mode = "lost" }) {
  const isLost = mode === "lost";
  const navigate = useNavigate();
  const { addItem, categories } = useAuth();
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    title: "",
    category: categories[0] || "Electronics",
    description: "",
    date: new Date().toISOString().slice(0, 10),
    location: CAMPUS_LOCATIONS[0].name,
    identifyingDetails: "",
    contactPreference: "In-app messaging & College Email",
    imageUrl:
      "https://images.unsplash.com/photo-1586880244406-556ebe35f282?auto=format&fit=crop&w=800&q=80",
  });
  const [previewName, setPreviewName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      showToast("Please upload a JPG, PNG, or WEBP image.", "error");
      return;
    }
    setPreviewName(file.name);
    const localUrl = URL.createObjectURL(file);
    setFormData((prev) => ({ ...prev, imageUrl: localUrl }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) {
      showToast("Please fill in item name and description.", "error");
      return;
    }

    setSubmitting(true);
    const selectedLoc =
      CAMPUS_LOCATIONS.find((l) => l.name === formData.location) ||
      CAMPUS_LOCATIONS[0];

    const created = addItem({
      type: mode,
      title: formData.title.trim(),
      category: formData.category,
      description: formData.description.trim(),
      date: formData.date,
      location: formData.location,
      coordinates: { lat: selectedLoc.lat, lng: selectedLoc.lng },
      identifyingDetails: formData.identifyingDetails.trim(),
      contactPreference: formData.contactPreference,
      imageUrl: formData.imageUrl,
    });

    showToast(
      `${isLost ? "Lost" : "Found"} item "${created.title}" reported successfully!`,
      "success"
    );
    setSubmitting(false);
    navigate(`/items/${created.id}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
            Item Name *
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder={
              isLost
                ? "e.g. Blue Dell Laptop Charger 65W"
                : "e.g. Black Casio Scientific Calculator"
            }
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
            Category *
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
            {isLost ? "Lost Date *" : "Found Date *"}
          </label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
            {isLost ? "Last Seen Location *" : "Found Location *"}
          </label>
          <div className="relative">
            <MapPin className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-slate-400" />
            <select
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-4 pl-10 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              {CAMPUS_LOCATIONS.map((loc) => (
                <option key={loc.name} value={loc.name}>
                  {loc.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
          Description *
        </label>
        <textarea
          name="description"
          rows={3}
          value={formData.description}
          onChange={handleChange}
          required
          placeholder="Describe color, brand, size, stickers, or where exactly you lost/found it..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
            {isLost
              ? "Additional Identification Details (Private Hint)"
              : "Verification Hint / Hand-over Details"}
          </label>
          <input
            type="text"
            name="identifyingDetails"
            value={formData.identifyingDetails}
            onChange={handleChange}
            placeholder={
              isLost
                ? "e.g. Initials engraved or lock-screen wallpaper"
                : "e.g. Owner must confirm sticker or serial code"
            }
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
          <p className="mt-1 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
            <ShieldAlert className="h-3.5 w-3.5 text-blue-500" />
            Used to verify genuine ownership claims.
          </p>
        </div>

        {isLost && (
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
              Contact Preference
            </label>
            <select
              name="contactPreference"
              value={formData.contactPreference}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              <option>In-app messaging & College Email</option>
              <option>College Email Only</option>
              <option>Campus Security Desk</option>
            </select>
          </div>
        )}
      </div>

      {/* Image Upload Preview */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
          Item Photograph
        </label>
        <div className="flex flex-col items-start gap-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 sm:flex-row sm:items-center dark:border-slate-700 dark:bg-slate-950">
          <ItemImage
            src={formData.imageUrl}
            alt="Item preview"
            category={formData.category}
            className="h-24 w-32 rounded-lg object-cover shadow-xs"
          />
          <div className="flex-1">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700">
              <ImagePlus className="h-4 w-4" />
              <span>Upload Photo</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              {previewName
                ? `Selected: ${previewName}`
                : "JPG, PNG, or WEBP up to 5MB. (Cloudinary upload connects in Phase 5.)"}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
        >
          <CheckCircle2 className="h-4 w-4" />
          {isLost ? "Submit Lost Report" : "Submit Found Report"}
        </button>
      </div>
    </form>
  );
}
