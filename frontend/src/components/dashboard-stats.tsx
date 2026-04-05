interface DashboardStatsProps {
  candidateCount: number;
  jobCount: number;
  applicationCount: number;
  healthy: boolean;
}

export function DashboardStats({
  candidateCount,
  jobCount,
  applicationCount,
  healthy,
}: DashboardStatsProps) {
  const cards = [
    {
      title: "Candidates",
      value: candidateCount,
      hint: "Profiles in pipeline",
    },
    {
      title: "Open Jobs",
      value: jobCount,
      hint: "Active hiring positions",
    },
    {
      title: "Applications",
      value: applicationCount,
      hint: "Tracked across stages",
    },
    {
      title: "Backend Health",
      value: healthy ? "Healthy" : "Offline",
      hint: "API availability",
    },
  ];

  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <article
          key={card.title}
          className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm backdrop-blur"
        >
          <p className="text-sm font-medium text-slate-500">{card.title}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
            {card.value}
          </p>
          <p className="mt-2 text-xs text-slate-500">{card.hint}</p>
        </article>
      ))}
    </section>
  );
}
