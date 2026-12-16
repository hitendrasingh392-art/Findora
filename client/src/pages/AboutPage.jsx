import { Compass, ShieldCheck, Sparkles, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
          <Compass className="h-3.5 w-3.5" />
          About Findora
        </div>
        <h1 className="mt-4 text-3xl font-bold text-slate-900 dark:text-white">
          Reuniting Campus Communities With Lost Belongings
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Findora is a centralized Smart Lost &amp; Found Management System built
          for colleges and universities. Instead of fragmented notice boards or
          chat groups, students, teachers, and security staff get one verified
          place to report, match, and safely claim lost items.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {[
            {
              icon: Sparkles,
              title: "Smart Matching",
              text: "Rule-based matching ranks lost and found pairs by title, category, location, and date.",
            },
            {
              icon: ShieldCheck,
              title: "Verified Claims",
              text: "Private proof prompts keep ownership verification secure from false claims.",
            },
            {
              icon: Users,
              title: "Campus Roles",
              text: "Built for students, faculty, campus staff, and security administrators.",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950"
              >
                <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                <h2 className="mt-3 font-bold text-slate-900 dark:text-white">
                  {card.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {card.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
