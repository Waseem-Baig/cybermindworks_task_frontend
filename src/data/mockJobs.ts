export interface Job {
  id: string;
  company: string;
  logo: "amazon" | "tesla" | "generic";
  title: string;
  experience: string;
  location: string;
  salary: string;
  postedTime: string;
  description: string[];
}

export const mockJobs: Job[] = [
  {
    id: "1",
    company: "Amazon",
    logo: "amazon",
    title: "Full Stack Developer",
    experience: "1-3 yr Exp",
    location: "Onsite",
    salary: "12LPA",
    postedTime: "24h Ago",
    description: [
      "A user-friendly interface lets you browse stunning photos and videos",
      "Filter destinations based on interests and travel style, and create personalized",
    ],
  },
  {
    id: "2",
    company: "Tesla",
    logo: "tesla",
    title: "Node Js Developer",
    experience: "1-3 yr Exp",
    location: "Onsite",
    salary: "12LPA",
    postedTime: "24h Ago",
    description: [
      "A user-friendly interface lets you browse stunning photos and videos",
      "Filter destinations based on interests and travel style, and create personalized",
    ],
  },
  {
    id: "3",
    company: "Design Co",
    logo: "generic",
    title: "UX/UI Designer",
    experience: "1-3 yr Exp",
    location: "Onsite",
    salary: "12LPA",
    postedTime: "24h Ago",
    description: [
      "A user-friendly interface lets you browse stunning photos and videos",
      "Filter destinations based on interests and travel style, and create personalized",
    ],
  },
  {
    id: "4",
    company: "Amazon",
    logo: "amazon",
    title: "Full Stack Developer",
    experience: "1-3 yr Exp",
    location: "Onsite",
    salary: "12LPA",
    postedTime: "24h Ago",
    description: [
      "A user-friendly interface lets you browse stunning photos and videos",
      "Filter destinations based on interests and travel style, and create personalized",
    ],
  },
  {
    id: "5",
    company: "Tesla",
    logo: "tesla",
    title: "Node Js Developer",
    experience: "1-3 yr Exp",
    location: "Onsite",
    salary: "12LPA",
    postedTime: "24h Ago",
    description: [
      "A user-friendly interface lets you browse stunning photos and videos",
      "Filter destinations based on interests and travel style, and create personalized",
    ],
  },
  {
    id: "6",
    company: "Amazon",
    logo: "amazon",
    title: "Full Stack Developer",
    experience: "1-3 yr Exp",
    location: "Onsite",
    salary: "12LPA",
    postedTime: "24h Ago",
    description: [
      "A user-friendly interface lets you browse stunning photos and videos",
      "Filter destinations based on interests and travel style, and create personalized",
    ],
  },
  {
    id: "7",
    company: "Tesla",
    logo: "tesla",
    title: "Node Js Developer",
    experience: "1-3 yr Exp",
    location: "Onsite",
    salary: "12LPA",
    postedTime: "24h Ago",
    description: [
      "A user-friendly interface lets you browse stunning photos and videos",
      "Filter destinations based on interests and travel style, and create personalized",
    ],
  },
  {
    id: "8",
    company: "Design Co",
    logo: "generic",
    title: "UX/UI Designer",
    experience: "1-3 yr Exp",
    location: "Onsite",
    salary: "12LPA",
    postedTime: "24h Ago",
    description: [
      "A user-friendly interface lets you browse stunning photos and videos",
      "Filter destinations based on interests and travel style, and create personalized",
    ],
  },
];
