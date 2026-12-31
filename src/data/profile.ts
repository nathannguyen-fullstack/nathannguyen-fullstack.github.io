// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: "Nathan Nguyen",
  role: "Senior Full-Stack Engineer & Technical Product Manager",
  location: "Hanoi, Vietnam",
  email: "nguyent.nam.97@gmail.com",
  linkedin: "https://www.linkedin.com/in/nathannguyen-fullstack",
  github: "https://github.com/nathannguyen-fullstack",
  cv: "/Nathan-Nguyen-CV.pdf",
  intro:
    "I turn messy business problems into products people use every day — owning the full journey from requirements and architecture to code, deployment and delivery.",
};

export const stats = [
  { value: "10", label: "years building software" },
  { value: "6", label: "companies & client teams" },
  { value: "VN · US", label: "clients served" },
  { value: "Web · Mobile · AI", label: "products shipped" },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["Next.js", "React", "Vue", "Angular", "TypeScript", "Tailwind CSS"] },
  { group: "Backend", items: [".NET / C#", "Node.js", "NestJS", "Java · Spring Boot", "PHP · CodeIgniter", "Python", "C/C++"] },
  { group: "Mobile & Games", items: ["Flutter", "iOS · Swift", "Android", "Unity", "WebRTC"] },
  { group: "Data & Messaging", items: ["SQL Server", "MySQL", "Oracle", "MongoDB", "RabbitMQ", "Kafka"] },
  { group: "DevOps", items: ["Docker", "Kubernetes", "Jenkins CI/CD", "Linux", "Bash"] },
  { group: "AI", items: ["ML integration", "Data analysis", "Object recognition"] },
  { group: "Architecture", items: ["Clean Architecture", "Modular Monolith", "Microservices", "MVC · MVVM · MVP"] },
  { group: "Product", items: ["Technical PM", "Agile / Scrum", "Stakeholder communication"] },
];

export type Project = {
  title: string;
  context: string;
  period: string;
  summary: string;
  points: string[];
  stack: string[];
  icon: "health" | "ai" | "mobile" | "business" | "library";
};

export const projects: Project[] = [
  {
    title: "Healthcare & Hospital Management Platform",
    context: "Govita · PM & Tech Lead",
    period: "2025 – now",
    summary:
      "Software for hospitals and healthcare providers that supports day-to-day operations, data management and reporting.",
    points: [
      "Led requirements, architecture and delivery",
      "Modular backend services with web and mobile clients",
      "Containerized deployment and CI/CD pipelines",
    ],
    stack: [".NET", "NestJS", "Next.js", "Flutter", "Docker", "K8s"],
    icon: "health",
  },
  {
    title: "AI, Data Analysis & Object Recognition Tools",
    context: "Freelance · US clients",
    period: "2019 – 2025",
    summary:
      "Remote projects for US clients delivered as web, mobile and desktop tools with AI/ML features built in.",
    points: [
      "Object recognition features inside client products",
      "Data analysis tools for business data",
      "Worked directly with clients from requirements to delivery",
    ],
    stack: ["Python", "ML", "React", "Node.js", ".NET"],
    icon: "ai",
  },
  {
    title: "Cross-Platform Mobile Apps & Unity Games",
    context: "Unisoft Việt Nam · Product & Engineering Lead",
    period: "2022 – 2025",
    summary:
      "Flutter apps and Unity games built at an early-stage startup with a two-person core team.",
    points: [
      "Owned the full cycle: idea, UX, development, testing, release",
      "Published to the App Store and Google Play",
      "Handled updates and post-launch fixes",
    ],
    stack: ["Flutter", "Dart", "Unity", "C#"],
    icon: "mobile",
  },
  {
    title: "Library Management, E-learning & Data Migration",
    context: "Tinhvan Group · Engineer → Project Manager",
    period: "2019 – 2022",
    summary:
      "Library management software, an e-learning platform and a database conversion tool for enterprise clients.",
    points: [
      "Promoted to PM to lead delivery of these product lines",
      "Migration tool between MySQL, SQL Server, Oracle and MongoDB",
      "Web, desktop (WinForms) and native mobile clients",
    ],
    stack: ["ASP.NET", "C#", "PHP", "Node.js", "SQL Server", "Oracle"],
    icon: "library",
  },
  {
    title: "Business Systems — HRM, CRM & Document Digitization",
    context: "Clients in Vietnam and abroad",
    period: "Various",
    summary:
      "Line-of-business systems for managing people, customers and paper records at scale.",
    points: [
      "HRM and CRM for employees, customers and daily operations",
      "Digitization that turns paper records into searchable archives",
      "Web, desktop and mobile clients on shared backend services",
    ],
    stack: ["Next.js", "NestJS", "RabbitMQ", "Kafka", "Docker"],
    icon: "business",
  },
];

export type Job = {
  role: string;
  company: string;
  period: string;
  detail: string;
};

export const experience: Job[] = [
  {
    role: "Project Manager & Tech Lead",
    company: "Govita Solution JSC",
    period: "Jul 2025 – Present",
    detail: "Delivery and technical direction for healthcare, hospital, education and AI products.",
  },
  {
    role: "Full-Stack Engineer & Technical PM",
    company: "Freelance · US clients",
    period: "Sep 2019 – Jul 2025",
    detail: "End-to-end web, mobile and AI software for clients in the United States, alongside full-time roles.",
  },
  {
    role: "Product & Engineering Lead",
    company: "Unisoft Việt Nam",
    period: "May 2022 – Jun 2025",
    detail: "Owned Flutter apps and Unity games end-to-end at an early-stage startup.",
  },
  {
    role: "Project Manager · Software Engineer",
    company: "Tinhvan Group",
    period: "Jul 2019 – Apr 2022",
    detail: "Built, then led delivery of library management, e-learning and data-migration projects.",
  },
  {
    role: "Software Developer",
    company: "MISA JSC",
    period: "Mar 2019 – Jun 2019",
    detail: "Desktop business application features with C# and WinForms.",
  },
  {
    role: "Web Developer",
    company: "3F Group",
    period: "Oct 2016 – Feb 2019",
    detail: "Joined a web startup in my second year of university; PHP, ASP.NET MVC and Node.js.",
  },
];

export const domains = [
  "Healthcare & hospitals",
  "Education",
  "AI applications",
  "HRM",
  "CRM",
  "Document digitization",
  "Library management",
];

export const recognition = [
  { title: "First Prize — Game Programming Contest", detail: "IT Festival 2016 · first year of university" },
  { title: "Bachelor's Degree, Software Engineering", detail: "Hanoi University of Industry · 2015 – 2019" },
];
