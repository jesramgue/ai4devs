export type ApplicationStatus =
  | "pending"
  | "applied"
  | "screening"
  | "interview"
  | "offer"
  | "rejected";

export interface Candidate {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface Application {
  id: string;
  candidateId: string;
  jobId: string;
  status: ApplicationStatus;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardData {
  backendHealthy: boolean;
  candidates: Candidate[];
  jobs: Job[];
  applications: Application[];
}
