export const profile = {
  name: "Sai Kumar Reddy Kasarla",
  location: "New York City metro area",
  email: "saikumarreddy1767@gmail.com",
  github: "https://github.com/saikumar1767",
  linkedin: "https://www.linkedin.com/in/saikumarkasarla",
  resumeHref: "/Sai-Kumar-Reddy-Kasarla-Resume.pdf",
};

export const outcomes = [
  { value: "4", label: "engineers mentored", role: "turbohire" },
  { value: "65%", label: "lower average API latency", role: "opentext" },
  { value: "40%", label: "less manual alert triage", role: "exoduspoint" },
];

export const experience = [
  {
    id: "exoduspoint",
    company: "ExodusPoint Capital Management",
    role: "Full Stack Engineer",
    duration: "Aug 2024 – Present",
    location: "New York, NY",
    description:
      "I build the tools risk managers use to see how portfolio exposures change throughout the day. I work with quantitative researchers to turn financial models into streaming data pipelines, low-latency APIs and interactive reports.",
    highlights: [
      "Tuned SQL queries and stored procedures across millions of rows, cutting processing time for key risk calculations by 50%.",
      "Automated alert routing so the right team could investigate each issue, reducing manual triage by 40%.",
      "Shortened reporting turnaround by 35% with Python workflows that validate data before reports go out.",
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
      "I led the development of candidate profiles and offer letters across web, mobile and backend services. I worked with product managers to map out the recruiter’s workflow and split each feature into smaller releases.",
    highlights: [
      "Built recruiter interfaces in React and TypeScript, mobile features in React Native and the APIs they shared.",
      "Mentored four engineers through design and code reviews, coordinated releases and ran automated checks in Azure DevOps pipelines.",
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
