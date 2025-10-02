import { Search, MapPin, Briefcase, Filter, X } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";

interface SearchBarProps {
  search: string;
  setSearch: (v: string) => void;
  location: string;
  setLocation: (v: string) => void;
  jobType: string;
  setJobType: (v: string) => void;
  salaryRange: number[];
  setSalaryRange: (v: number[]) => void;
}

const SearchBar = ({
  search,
  setSearch,
  location,
  setLocation,
  jobType,
  setJobType,
  salaryRange,
  setSalaryRange,
}: SearchBarProps) => {
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  return (
    <div className="bg-white shadow-[0_0_14px_0px_#C6BFBF40] w-full">
      {/* Desktop Design (unchanged) - Hidden on mobile */}
      <div className="hidden md:flex items-center gap-2 p-8 w-screen justify-between">
        {/* Search Input */}
        <div className="relative flex items-center w-[260px]">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#C6BFBF] w-5 h-5" />
          <Input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search By Job Title, Role"
            className="pl-10 h-10 border-none bg-transparent text-[#7F7F7F] text-sm font-medium focus:outline-none focus:ring-0"
          />
        </div>
        <div className="h-8 w-px bg-[#E5E5E5] mx-2" />
        {/* Location Select */}
        <div className="relative flex items-center w-[180px]">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#C6BFBF] w-5 h-5 z-10" />
          <Select value={location} onValueChange={setLocation}>
            <SelectTrigger className="pl-10 h-10 border-none bg-transparent text-[#7F7F7F] text-sm font-medium">
              <SelectValue placeholder="Preferred Location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="bangalore">Bangalore</SelectItem>
              <SelectItem value="chennai">Chennai</SelectItem>
              <SelectItem value="delhi">Delhi</SelectItem>
              <SelectItem value="mumbai">Mumbai</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="h-8 w-px bg-[#E5E5E5] mx-2" />
        {/* Job Type Select */}
        <div className="relative flex items-center w-[140px]">
          <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#C6BFBF] w-5 h-5 z-10" />
          <Select value={jobType} onValueChange={setJobType}>
            <SelectTrigger className="pl-10 h-10 border-none bg-transparent text-[#7F7F7F] text-sm font-medium">
              <SelectValue placeholder="Job type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fulltime">Full Time</SelectItem>
              <SelectItem value="parttime">Part Time</SelectItem>
              <SelectItem value="contract">Contract</SelectItem>
              <SelectItem value="internship">Internship</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="h-8 w-px bg-[#E5E5E5] mx-2" />
        {/* Salary Range Slider - Screenshot Style */}
        <div className="flex flex-col w-[320px]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-base font-semibold text-black">
              Salary Per Month
            </span>
            <span className="text-base font-semibold text-black">
              ₹{salaryRange[0]}k - ₹{salaryRange[1]}k
            </span>
          </div>
          <Slider
            value={salaryRange}
            min={0}
            max={150}
            step={10}
            onValueChange={setSalaryRange}
            className="w-full h-2 [&_.slider-track]:bg-[#E5E5E5] [&_.slider-range]:bg-black [&_.slider-thumb]:border-2 [&_.slider-thumb]:border-black [&_.slider-thumb]:bg-white"
          />
        </div>
      </div>

      {/* Mobile Design - Only visible on mobile */}
      <div className="md:hidden">
        {/* Mobile Search Row */}
        <div className="flex items-center gap-2 p-4">
          <div className="relative flex items-center flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#C6BFBF] w-5 h-5" />
            <Input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search By Job Title, Role"
              className="pl-10 h-10 border border-gray-200 bg-white text-[#7F7F7F] text-sm font-medium"
            />
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="flex items-center gap-2 h-10 px-3 border-gray-300"
          >
            {showMobileFilters ? (
              <X className="w-4 h-4" />
            ) : (
              <Filter className="w-4 h-4" />
            )}
            <span className="text-sm">Filters</span>
          </Button>
        </div>

        {/* Mobile Collapsible Filters */}
        {showMobileFilters && (
          <div className="px-4 pb-4 space-y-4 border-t border-gray-100 animate-fade-in">
            {/* Location Select */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Location
              </label>
              <div className="relative flex items-center">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#C6BFBF] w-5 h-5 z-10" />
                <Select value={location} onValueChange={setLocation}>
                  <SelectTrigger className="pl-10 h-10 border border-gray-200 bg-white text-[#7F7F7F] text-sm font-medium">
                    <SelectValue placeholder="Preferred Location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bangalore">Bangalore</SelectItem>
                    <SelectItem value="chennai">Chennai</SelectItem>
                    <SelectItem value="delhi">Delhi</SelectItem>
                    <SelectItem value="mumbai">Mumbai</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Job Type Select */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Job Type
              </label>
              <div className="relative flex items-center">
                <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#C6BFBF] w-5 h-5 z-10" />
                <Select value={jobType} onValueChange={setJobType}>
                  <SelectTrigger className="pl-10 h-10 border border-gray-200 bg-white text-[#7F7F7F] text-sm font-medium">
                    <SelectValue placeholder="Job type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fulltime">Full Time</SelectItem>
                    <SelectItem value="parttime">Part Time</SelectItem>
                    <SelectItem value="contract">Contract</SelectItem>
                    <SelectItem value="internship">Internship</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Salary Range Slider */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700">
                  Salary Per Month
                </label>
                <span className="text-sm font-semibold text-black">
                  ₹{salaryRange[0]}k - ₹{salaryRange[1]}k
                </span>
              </div>
              <Slider
                value={salaryRange}
                min={0}
                max={150}
                step={10}
                onValueChange={setSalaryRange}
                className="w-full h-2 [&_.slider-track]:bg-[#E5E5E5] [&_.slider-range]:bg-black [&_.slider-thumb]:border-2 [&_.slider-thumb]:border-black [&_.slider-thumb]:bg-white"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
