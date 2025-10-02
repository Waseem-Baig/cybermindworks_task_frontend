import { useState, useEffect, useCallback } from "react";
import { Loader2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import SearchBar from "@/components/SearchBar";
import JobCard from "@/components/JobCard";
import CreateJobModal from "@/components/CreateJobModal";
import { apiService, Job } from "@/services/api";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  // Search/filter state
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");
  const [salaryRange, setSalaryRange] = useState([0, 80]);

  // Fetch jobs from API
  const fetchJobs = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await apiService.getJobs({
        search: search || undefined,
        location: location || undefined,
        jobType: jobType || undefined,
        salaryMin:
          salaryRange[0] > 0 ? (salaryRange[0] * 10000).toString() : undefined, // Convert to actual salary
        salaryMax:
          salaryRange[1] < 80 ? (salaryRange[1] * 10000).toString() : undefined, // Convert to actual salary
        sortBy: "createdAt",
        sortOrder: "desc",
        limit: 50,
      });

      if (response.success && response.data) {
        setJobs(response.data);
      }
    } catch (error) {
      console.error("Error fetching jobs:", error);
      toast({
        title: "Error",
        description:
          "Failed to load jobs. Please check if the backend server is running.",
        variant: "destructive",
      });
      setJobs([]); // Show empty state
    } finally {
      setIsLoading(false);
    }
  }, [search, location, jobType, salaryRange, toast]);

  // Load jobs on component mount and when filters change
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchJobs();
    }, 300); // Debounce API calls

    return () => clearTimeout(timeoutId);
  }, [fetchJobs]);

  // Handle job creation success
  const handleJobCreated = () => {
    fetchJobs(); // Refresh the job list
  };

  // Convert API job data to JobCard props format
  const formatJobForCard = (job: Job) => {
    // Format salary
    const salaryDisplay =
      job.salaryMin && job.salaryMax
        ? `₹${job.salaryMin} - ₹${job.salaryMax}`
        : job.salaryMin
        ? `₹${job.salaryMin}+`
        : job.salaryMax
        ? `Up to ₹${job.salaryMax}`
        : "Salary not specified";

    // Calculate posted time (simple approximation)
    const postedDate = new Date(job.createdAt);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - postedDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const postedTime = diffDays === 1 ? "1 day ago" : `${diffDays} days ago`;

    return {
      id: job._id,
      company: job.company,
      logo: "generic" as const, // Use generic logo for now
      title: job.title,
      experience: "1-3 yr Exp", // Default for now
      location: job.location,
      salary: salaryDisplay,
      postedTime,
      description: [job.description], // Convert string to array for compatibility
    };
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onCreateJobClick={() => setIsModalOpen(true)} />

      <main className="w-full mx-auto py-8 overflow-hidden">
        <div className="mb-8">
          <SearchBar
            search={search}
            setSearch={setSearch}
            location={location}
            setLocation={setLocation}
            jobType={jobType}
            setJobType={setJobType}
            salaryRange={salaryRange}
            setSalaryRange={setSalaryRange}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4 items-stretch">
          {isLoading ? (
            <div className="col-span-full flex items-center justify-center py-12">
              <div className="flex flex-col items-center gap-3">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                <p className="text-muted-foreground">Loading jobs...</p>
              </div>
            </div>
          ) : jobs.length === 0 ? (
            <div className="col-span-full flex items-center justify-center py-12">
              <div className="text-center">
                <p className="text-lg text-muted-foreground mb-2">
                  No jobs found
                </p>
                <p className="text-sm text-muted-foreground">
                  Try adjusting your search filters or create a new job posting.
                </p>
              </div>
            </div>
          ) : (
            jobs.map((job) => {
              const cardData = formatJobForCard(job);
              return (
                <JobCard
                  key={cardData.id}
                  company={cardData.company}
                  logo={cardData.logo}
                  title={cardData.title}
                  experience={cardData.experience}
                  location={cardData.location}
                  salary={cardData.salary}
                  postedTime={cardData.postedTime}
                  description={cardData.description}
                />
              );
            })
          )}
        </div>
      </main>

      <CreateJobModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onJobCreated={handleJobCreated}
      />
    </div>
  );
};

export default Index;
