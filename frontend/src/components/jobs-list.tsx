import { Job } from "@/types/domain";

interface JobsListProps {
  jobs: Job[];
}

export function JobsList({ jobs }: JobsListProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Open Jobs</h2>
        <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Job Management
        </span>
      </div>

      <ul className="space-y-3">
        {jobs.map((job) => (
          <li
            key={job.id}
            className="rounded-xl border border-slate-100 bg-slate-50/80 p-4"
          >
            <h3 className="font-medium text-slate-900">{job.title}</h3>
            <p className="mt-1 text-sm text-slate-600">{job.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
