import { ApplicationsTable } from "@/components/applications-table";
import { CandidatesTable } from "@/components/candidates-table";
import { DashboardStats } from "@/components/dashboard-stats";
import { JobsList } from "@/components/jobs-list";
import { getDashboardData } from "@/lib/api";

export default async function Home() {
  const data = await getDashboardData();

  return (
    <main className="min-h-screen bg-app-gradient px-4 py-10 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/85 p-8 shadow-lg backdrop-blur">
          <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-cyan-200/40 blur-3xl" />
          <div className="absolute -bottom-20 -left-12 h-56 w-56 rounded-full bg-amber-200/50 blur-3xl" />

          <p className="relative text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700">
            LTI ATS Platform
          </p>
          <h1 className="relative mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Recruitment Operations Dashboard
          </h1>
          <p className="relative mt-4 max-w-3xl text-base text-slate-600 sm:text-lg">
            A modern starting point for candidate management, job tracking, and
            application lifecycle visibility. This frontend aligns with the
            documented layered architecture and is ready to integrate with the
            backend API as endpoints are expanded.
          </p>
        </header>

        <DashboardStats
          candidateCount={data.candidates.length}
          jobCount={data.jobs.length}
          applicationCount={data.applications.length}
          healthy={data.backendHealthy}
        />

        <section className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
          <CandidatesTable candidates={data.candidates} />
          <JobsList jobs={data.jobs} />
        </section>

        <ApplicationsTable
          applications={data.applications}
          candidates={data.candidates}
          jobs={data.jobs}
        />
      </div>
    </main>
  );
}
