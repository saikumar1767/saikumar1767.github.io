export const profile = {
  name: "Sai Kumar Reddy Kasarla",
  location: "New York City metro area",
  email: "saikumarreddy1767@gmail.com",
  github: "https://github.com/saikumar1767",
  linkedin: "https://www.linkedin.com/in/saikumarkasarla",
  resumeHref: "/Sai-Kumar-Reddy-Kasarla-Resume.pdf",
};

export const outcomes = [
  { value: "50%", label: "less processing time for risk calculations", role: "exoduspoint" },
  { value: "40%", label: "less manual alert triage", role: "exoduspoint" },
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
      "I work with quantitative researchers and risk managers to turn factor models into production services. I build streaming pipelines, low-latency APIs and checks that keep intraday and end-of-day risk calculations consistent.",
    highlights: [
      "Cut processing time for key risk calculations by 50% by tuning SQL queries and stored procedures over millions of rows.",
      "Reduced manual triage by 40% by automating how risk alerts reach the right team.",
      "Shortened reporting turnaround by 35% with Python workflows that validate the data before reports go out.",
    ],
  },
  {
    id: "nomura",
    company: "Nomura",
    role: "Full Stack Engineer · Summer Analyst",
    duration: "May 2023 – Aug 2023",
    location: "New York, NY",
    description:
      "I built features for a financial ledger platform and used Splunk to help engineers trace transaction failures across services.",
  },
  {
    id: "turbohire",
    company: "TurboHire",
    role: "Founding Full Stack Developer",
    duration: "Apr 2021 – Jun 2022",
    location: "Hyderabad, India",
    description:
      "I mentored four engineers through design reviews, implementation and production releases. I broke down features into tasks, reviewed code and coordinated handoffs across web, mobile and backend teams.",
    highlights: [
      "Owned delivery of candidate profiles and the offer letter workflow, from the backend services to the recruiter interface.",
    ],
  },
  {
    id: "opentext",
    company: "OpenText",
    role: "Software Engineer",
    duration: "Oct 2019 – Apr 2021",
    location: "Hyderabad, India",
    description:
      "I built Java and Scala services for enterprise reporting. Tuning Spark jobs and database queries reduced average API response time by 65% for analytics workloads.",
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

export const projects = [
  { title: "SentinelOps", repo: "Sentinel-Ops" },
  { title: "Market Sentiment Risk Overlay", repo: "Market-Sentiment-Risk-Overlay-Agent" },
  { title: "Renewable Energy Analytics", repo: "RenewableEnergyAnalytics" },
  { title: "NHL Leaderboard Stats", repo: "NHL-Leaderboard-Stats" },
  { title: "Slot Booking Application", repo: "Slot-Booking" },
];
