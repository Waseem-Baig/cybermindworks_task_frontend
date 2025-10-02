const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
  count?: number;
  totalJobs?: number;
  totalPages?: number;
  currentPage?: number;
}

// Health check response
export interface HealthResponse {
  timestamp: string;
  environment: string;
  version: string;
}

// Job statistics response
export interface JobStatsResponse {
  totalJobs: number;
  publishedJobs: number;
  draftJobs: number;
  closedJobs: number;
}

// Delete response
export interface DeleteResponse {
  message: string;
}

// Job types matching backend
export interface Job {
  _id: string;
  title: string;
  company: string;
  logo?: string;
  location: string;
  jobType: "full-time" | "part-time" | "contract" | "remote";
  salaryMin: string;
  salaryMax: string;
  description: string;
  requirements: string[];
  benefits: string[];
  applicationDeadline: string;
  status: "published" | "draft" | "closed";
  createdAt: string;
  updatedAt: string;
}

// Job creation payload
export interface CreateJobPayload {
  title: string;
  company: string;
  location: string;
  jobType: string;
  salaryMin: string;
  salaryMax: string;
  description: string;
  requirements?: string[];
  benefits?: string[];
  applicationDeadline?: string;
  status?: "published" | "draft";
}

// Job query parameters
export interface JobQueryParams {
  search?: string;
  location?: string;
  jobType?: string;
  salaryMin?: string;
  salaryMax?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

class ApiService {
  private async fetchApi<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          "Content-Type": "application/json",
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || `HTTP error! status: ${response.status}`
        );
      }

      return data;
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  }

  // Health check
  async checkHealth(): Promise<ApiResponse<HealthResponse>> {
    return this.fetchApi("/health");
  }

  // Get all jobs with filters
  async getJobs(params: JobQueryParams = {}): Promise<ApiResponse<Job[]>> {
    const searchParams = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        searchParams.append(key, value.toString());
      }
    });

    const queryString = searchParams.toString();
    const endpoint = queryString ? `/jobs?${queryString}` : "/jobs";

    return this.fetchApi<Job[]>(endpoint);
  }

  // Get single job by ID
  async getJob(id: string): Promise<ApiResponse<Job>> {
    return this.fetchApi<Job>(`/jobs/${id}`);
  }

  // Create new job
  async createJob(jobData: CreateJobPayload): Promise<ApiResponse<Job>> {
    return this.fetchApi<Job>("/jobs", {
      method: "POST",
      body: JSON.stringify(jobData),
    });
  }

  // Update job
  async updateJob(
    id: string,
    jobData: Partial<CreateJobPayload>
  ): Promise<ApiResponse<Job>> {
    return this.fetchApi<Job>(`/jobs/${id}`, {
      method: "PUT",
      body: JSON.stringify(jobData),
    });
  }

  // Delete job
  async deleteJob(id: string): Promise<ApiResponse<DeleteResponse>> {
    return this.fetchApi(`/jobs/${id}`, {
      method: "DELETE",
    });
  }

  // Get job statistics
  async getJobStats(): Promise<ApiResponse<JobStatsResponse>> {
    return this.fetchApi("/jobs/stats");
  }
}

// Export singleton instance
export const apiService = new ApiService();
export default apiService;
