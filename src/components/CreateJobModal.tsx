import { useState } from "react";
import { X, Calendar, ChevronDown, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { apiService } from "@/services/api";
import { useToast } from "@/hooks/use-toast";

interface CreateJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  onJobCreated?: () => void; // Callback to refresh job list
}

const CreateJobModal = ({
  isOpen,
  onClose,
  onJobCreated,
}: CreateJobModalProps) => {
  const [formData, setFormData] = useState({
    jobTitle: "",
    companyName: "",
    location: "",
    jobType: "",
    salaryMin: "",
    salaryMax: "",
    deadline: "",
    description: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  if (!isOpen) return null;

  const handleSubmit = async (isDraft: boolean) => {
    if (!formData.jobTitle || !formData.companyName || !formData.location) {
      toast({
        title: "Missing Required Fields",
        description: "Please fill in Job Title, Company Name, and Location.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const jobPayload = {
        title: formData.jobTitle,
        company: formData.companyName,
        location: formData.location,
        jobType: formData.jobType || "full-time",
        salaryMin: formData.salaryMin,
        salaryMax: formData.salaryMax,
        description: formData.description,
        applicationDeadline: formData.deadline,
        status: isDraft ? ("draft" as const) : ("published" as const),
        requirements: [],
        benefits: [],
      };

      const response = await apiService.createJob(jobPayload);

      if (response.success) {
        toast({
          title: "Success!",
          description: `Job ${
            isDraft ? "saved as draft" : "published"
          } successfully.`,
        });

        // Reset form
        setFormData({
          jobTitle: "",
          companyName: "",
          location: "",
          jobType: "",
          salaryMin: "",
          salaryMax: "",
          deadline: "",
          description: "",
        });

        // Notify parent to refresh job list
        if (onJobCreated) {
          onJobCreated();
        }

        onClose();
      }
    } catch (error) {
      console.error("Error creating job:", error);
      toast({
        title: "Error",
        description:
          error instanceof Error
            ? error.message
            : "Failed to create job. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-[0_0_24px_0px_#A9A9A940] sm:w-full lg:max-w-[60vw] max-h-[90vh] overflow-y-auto animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative border-b border-border p-6">
          <h2 className="text-2xl font-semibold text-center text-foreground">
            Create Job Opening
          </h2>
          <button
            onClick={onClose}
            className="absolute right-6 top-6 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form className="p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Job Title */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Job Title
              </label>
              <Input
                type="text"
                placeholder="Full Stack Developer"
                value={formData.jobTitle}
                onChange={(e) =>
                  setFormData({ ...formData, jobTitle: e.target.value })
                }
                className="h-11"
              />
            </div>

            {/* Company Name */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Company Name
              </label>
              <Input
                type="text"
                placeholder="Amazon, Microsoft, Swiggy"
                value={formData.companyName}
                onChange={(e) =>
                  setFormData({ ...formData, companyName: e.target.value })
                }
                className="h-11"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Location
              </label>
              <Select
                value={formData.location}
                onValueChange={(value) =>
                  setFormData({ ...formData, location: value })
                }
              >
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Choose Preferred Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bangalore">Bangalore</SelectItem>
                  <SelectItem value="chennai">Chennai</SelectItem>
                  <SelectItem value="delhi">Delhi</SelectItem>
                  <SelectItem value="mumbai">Mumbai</SelectItem>
                  <SelectItem value="hyderabad">Hyderabad</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Job Type */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Job Type
              </label>
              <Select
                value={formData.jobType}
                onValueChange={(value) =>
                  setFormData({ ...formData, jobType: value })
                }
              >
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="FullTime" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fulltime">Full Time</SelectItem>
                  <SelectItem value="parttime">Partime</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="internship">Internship</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Salary Range */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Salary Range
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground text-sm">
                    ₹
                  </span>
                  <Input
                    type="text"
                    placeholder="0"
                    value={formData.salaryMin}
                    onChange={(e) =>
                      setFormData({ ...formData, salaryMin: e.target.value })
                    }
                    className="h-11 pl-7"
                  />
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground text-sm">
                    ₹
                  </span>
                  <Input
                    type="text"
                    placeholder="12,00,000"
                    value={formData.salaryMax}
                    onChange={(e) =>
                      setFormData({ ...formData, salaryMax: e.target.value })
                    }
                    className="h-11 pl-7"
                  />
                </div>
              </div>
            </div>

            {/* Application Deadline */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Application Deadline
              </label>
              <div className="relative">
                <Input
                  type="date"
                  value={formData.deadline}
                  onChange={(e) =>
                    setFormData({ ...formData, deadline: e.target.value })
                  }
                  className="h-11"
                />
                <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Job Description */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Job Description
            </label>
            <Textarea
              placeholder="Please share a description to let the candidate know more about the job role"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="min-h-[120px] resize-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1 h-12 text-base font-medium"
              onClick={() => handleSubmit(true)}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  Save Draft
                  <ChevronDown className="ml-2 w-4 h-4" />
                </>
              )}
            </Button>
            <Button
              type="button"
              className="flex-1 h-12 text-base font-medium"
              onClick={() => handleSubmit(false)}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                  Publishing...
                </>
              ) : (
                <>
                  Publish
                  <span className="ml-2">»</span>
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateJobModal;
