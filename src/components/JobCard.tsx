import { Clock, Users, MapPin, IndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";

interface JobCardProps {
  company: string;
  logo: string;
  title: string;
  experience: string;
  location: string;
  salary: string;
  postedTime: string;
  description: string[];
}
  
const JobCard = ({
  company,
  logo,
  title,
  experience,
  location,
  salary,
  postedTime,
  description,
}: JobCardProps) => {
  return (
    <div className="bg-white rounded-2xl shadow-[0_0_14px_0px_#D3D3D326] p-6 hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-shadow h-full flex flex-col">
      <div className="flex items-start justify-between mb-4">
        {/* Logo */}
        <div className="w-16 h-16 rounded-lg flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#FEFEFD] to-[#F1F1F1] shadow-[0_0_10.25px_0px_#94949440]">
          {logo === "amazon" && (
            <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-white font-bold text-xl">
              a
            </div>
          )}
          {logo === "tesla" && (
            <div className="w-12 h-12 bg-white flex items-center justify-center">
              <svg
                className="w-10 h-10"
                viewBox="0 0 342 35"
                fill="currentColor"
              >
                <path d="M0 .1a9.7 9.7 0 007 7h11l.5.1v27.6h6.8V7.3L26 7h11a9.8 9.8 0 007-7H0zm238.6 0h-6.8v34.8H263a9.7 9.7 0 006-6.8h-30.3V0zm-52.3 6.8c3.6-1 6.6-3.8 7.4-6.9l-38.1.1v20.6h31.1v7.2h-24.4a13.6 13.6 0 00-8.7 7h39.9v-21h-31.2v-7h24zm116.2 28h6.7v-14h24.6v14h6.7v-21h-38zM85.3 7h26a9.6 9.6 0 007.1-7H78.3a9.6 9.6 0 007 7zm0 13.8h26a9.6 9.6 0 007.1-7H78.3a9.6 9.6 0 007 7zm0 14.1h26a9.6 9.6 0 007.1-7H78.3a9.6 9.6 0 007 7zM308.5 7h26a9.6 9.6 0 007-7h-40a9.6 9.6 0 007 7z" />
              </svg>
            </div>
          )}
          {logo === "generic" && (
            <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
              <div className="w-6 h-8 bg-yellow-300 rounded-full"></div>
            </div>
          )}
        </div>

        {/* Posted Time Badge */}
        <span className="bg-[#B0D9FF] text-accent-foreground text-xs font-semibold py-2 px-3 font-satoshi text-black rounded-sm">
          {postedTime}
        </span>
      </div>

      {/* Job Title */}
      <h3 className="text-lg font-bold font-satoshi text-black mb-3">
        {title}
      </h3>

      {/* Job Details */}
      <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-muted-foreground font-satoshi font-medium">
        <div className="flex items-center gap-1.5">
          <Users className="w-4 h-4" />
          <span className="text-[#5A5A5A]">{experience}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <MapPin className="w-4 h-4" />
          <span className="text-[#5A5A5A]">{location}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <IndianRupee className="w-4 h-4" />
          <span className="text-[#5A5A5A]">{salary}</span>
        </div>
      </div>

      {/* Description */}
      <ul className="space-y-2 mb-6 flex-grow">
        {description.map((item, index) => (
          <li
            key={index}
            className="text-sm text-[#555555] font-satoshi font-medium flex items-start gap-2"
          >
            <span className="text-foreground mt-1">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* Apply Button */}
      <div className="mt-auto">
        <Button
          className="w-full h-11 bg-[#00AAFF] text-white font-satoshi font-medium"
          size="lg"
        >
          Apply Now
        </Button>
      </div>
    </div>
  );
};

export default JobCard;
