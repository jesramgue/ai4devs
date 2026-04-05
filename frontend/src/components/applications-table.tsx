import { Application, Candidate, Job } from "@/types/domain";
import { StatusBadge } from "@/components/status-badge";

interface ApplicationsTableProps {
  applications: Application[];
  candidates: Candidate[];
  jobs: Job[];
}

export function ApplicationsTable({
  applications,
  candidates,
  jobs,
}: ApplicationsTableProps) {
  const candidateNameById = new Map(
    candidates.map((candidate) => [
      candidate.id,
      `${candidate.firstName} ${candidate.lastName}`,
    ]),
  );

  const jobTitleById = new Map(jobs.map((job) => [job.id, job.title]));

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Applications</h2>
        <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Status Tracking
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-slate-500">
              <th className="py-2 pr-4">Candidate</th>
              <th className="py-2 pr-4">Job</th>
              <th className="py-2 pr-4">Status</th>
              <th className="py-2 pr-4">Last Update</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {applications.map((application) => (
              <tr key={application.id}>
                <td className="py-3 pr-4">
                  {candidateNameById.get(application.candidateId) ?? "Unknown"}
                </td>
                <td className="py-3 pr-4">
                  {jobTitleById.get(application.jobId) ?? "Unknown"}
                </td>
                <td className="py-3 pr-4">
                  <StatusBadge status={application.status} />
                </td>
                <td className="py-3 pr-4">
                  {new Date(application.updatedAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
