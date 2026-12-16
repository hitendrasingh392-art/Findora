import ItemForm from "../components/items/ItemForm";

export default function ReportLostPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Report a Lost Item
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Provide accurate details so Findora can match your lost belonging with
          found reports on campus.
        </p>
      </div>
      <ItemForm mode="lost" />
    </div>
  );
}
