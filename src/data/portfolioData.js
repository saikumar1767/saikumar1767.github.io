export const profile = {
  name: "Sai Kumar Reddy Kasarla",
  location: "New York City metro area",
  email: "saikumarreddy1767@gmail.com",
  github: "https://github.com/saikumar1767",
  linkedin: "https://www.linkedin.com/in/saikumarkasarla",
  resumeHref: "/Sai-Kumar-Reddy-Kasarla-Resume.pdf",
};

export const outcomes = [
  { value: "40%", label: "less manual alert triage", role: "exoduspoint" },
  { value: "65%", label: "lower average API latency", role: "opentext" },
  { value: "4", label: "engineers mentored", role: "turbohire" },
];

export const experience = [
  {
    id: "exoduspoint",
    company: "ExodusPoint Capital Management",
    role: "Full Stack Engineer",
    duration: "Aug 2024 – Present",
    location: "New York, NY",
    description:
      "I work with risk managers and quantitative researchers to understand how they investigate changes in a portfolio. I build the distributed systems behind those investigations, from streaming data pipelines to low-latency Java APIs.",
    highlights: [
      "Routed alerts automatically to the teams responsible for investigating them, cutting manual triage by 40%.",
      "Built Python checks that catch data issues before reports go out, cutting reporting turnaround time by 35%.",
      "Halved the time it takes to run key calculations by tuning SQL queries and stored procedures that process millions of rows.",
    ],
  },
  {
    id: "nomura",
    company: "Nomura",
    role: "Full Stack Engineer · Summer Analyst",
    duration: "May 2023 – Aug 2023",
    location: "New York, NY",
    description:
      "I built React features for a ledger application and used Splunk to trace failed transactions across backend services. I also supported application deployments with Kubernetes and AWS.",
  },
  {
    id: "turbohire",
    company: "TurboHire",
    role: "Founding Full Stack Developer",
    duration: "Apr 2021 – Jun 2022",
    location: "Hyderabad, India",
    description:
      "I led development of candidate profiles and offer letters. I mapped the hiring process with product managers, planned releases and mentored four engineers through design and code reviews.",
    highlights: [
      "Built the React and TypeScript web interface, React Native mobile features and shared APIs so recruiters could use the same candidate data on either device.",
      "Coordinated web, mobile and backend releases and ran automated checks in Azure DevOps CI/CD pipelines.",
    ],
  },
  {
    id: "opentext",
    company: "OpenText",
    role: "Software Engineer",
    duration: "Oct 2019 – Apr 2021",
    location: "Hyderabad, India",
    description:
      "I built Java and Scala services for enterprise reporting. Tuning the Spark jobs and SQL queries behind the reporting APIs reduced average response time by 65%.",
  },
];

export const education = [
  {
    institution: "University of Southern California",
    degree: "M.S. in Computer Science",
    year: "May 2024",
    gpa: "3.9 / 4.0",
  },
  {
    institution: "CVR College of Engineering",
    degree: "B.Tech. in Information Technology",
    year: "Aug 2020",
    gpa: "9.58 / 10",
  },
];

export const archive = [
  { title: "Renewable Energy Analytics", repo: "RenewableEnergyAnalytics" },
  { title: "NHL Leaderboard Stats", repo: "NHL-Leaderboard-Stats" },
  { title: "Slot Booking Application", repo: "Slot-Booking" },
];
