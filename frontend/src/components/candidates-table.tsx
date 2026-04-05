import { Candidate } from "@/types/domain";

interface CandidatesTableProps {
  candidates: Candidate[];
}

export function CandidatesTable({ candidates }: CandidatesTableProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Candidates</h2>
        <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Centralized Candidate Management
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-slate-500">
              <th className="py-2 pr-4">Name</th>
              <th className="py-2 pr-4">Email</th>
              <th className="py-2 pr-4">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {candidates.map((candidate) => (
              <tr key={candidate.id}>
                <td className="py-3 pr-4 font-medium text-slate-900">
                  {candidate.firstName} {candidate.lastName}
                </td>
                <td className="py-3 pr-4">{candidate.email}</td>
                <td className="py-3 pr-4">
                  {new Date(candidate.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
