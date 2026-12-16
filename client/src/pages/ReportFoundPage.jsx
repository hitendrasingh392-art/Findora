import ItemForm from "../components/items/ItemForm";

export default function ReportFoundPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Report a Found Item
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Help a fellow student or staff member recover their item safely
          through verified ownership claims.
        </p>
      </div>
      <ItemForm mode="found" />
    </div>
  );
}
