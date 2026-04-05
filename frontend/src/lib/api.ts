import {
  Application,
  Candidate,
  DashboardData,
  Job,
} from "@/types/domain";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

const fallbackCandidates: Candidate[] = [
  {
    id: "cand_1",
    firstName: "Alicia",
    lastName: "Parker",
    email: "alicia.parker@example.com",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "cand_2",
    firstName: "Lucas",
    lastName: "Mendez",
    email: "lucas.mendez@example.com",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const fallbackJobs: Job[] = [
  {
    id: "job_1",
    title: "Frontend Engineer",
    description: "Build and scale the ATS user interface.",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "job_2",
    title: "Backend Engineer",
    description: "Design APIs and domain services for recruitment flows.",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const fallbackApplications: Application[] = [
  {
    id: "app_1",
    candidateId: "cand_1",
    jobId: "job_1",
    status: "screening",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "app_2",
    candidateId: "cand_2",
    jobId: "job_2",
    status: "interview",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

async function safeFetch<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(`${API_URL}${path}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as T;
  } catch {
    return null;
  }
}

export async function getDashboardData(): Promise<DashboardData> {
  const health = await safeFetch<{ status: string }>("/api/health");

  const candidates =
    (await safeFetch<Candidate[]>("/api/candidates")) ?? fallbackCandidates;
  const jobs = (await safeFetch<Job[]>("/api/jobs")) ?? fallbackJobs;
  const applications =
    (await safeFetch<Application[]>("/api/applications")) ??
    fallbackApplications;

  return {
    backendHealthy: health?.status === "ok",
    candidates,
    jobs,
    applications,
  };
}
