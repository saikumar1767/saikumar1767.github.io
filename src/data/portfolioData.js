export const profile = {
  name: "Sai Kumar Reddy Kasarla",
  location: "New York City metro area",
  email: "saikumarreddy1767@gmail.com",
  github: "https://github.com/saikumar1767",
  linkedin: "https://www.linkedin.com/in/saikumarkasarla",
  resumeHref: "/Sai-Kumar-Reddy-Kasarla-Resume.pdf",
};

export const experience = [
  {
    id: "exoduspoint",
    company: "ExodusPoint Capital Management",
    role: "Full Stack Engineer",
    duration: "Aug 2024 – Present",
    location: "New York, NY",
    description:
      "When a portfolio moves, risk managers need to know which positions and market factors drove the change. I work with them and quantitative researchers to build the streaming data pipelines and low-latency Java APIs behind that analysis.",
    highlights: [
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
      "I worked with product managers to map how recruiters review candidates and send offers. I led development of both features, from the first design review through release.",
    highlights: [
      "Built the web interface in React and TypeScript and mobile features in React Native. I designed shared APIs so recruiters could see the same candidate information on both devices.",
      "Mentored four engineers through design and code reviews, coordinated releases and ran automated checks in Azure DevOps CI/CD pipelines.",
    ],
  },
  {
    id: "opentext",
    company: "OpenText",
    role: "Software Engineer",
    duration: "Oct 2019 – Apr 2021",
    location: "Hyderabad, India",
    description:
      "I built Java and Scala services for enterprise analytics. Tuning the Spark jobs and SQL queries behind our reporting APIs cut average response time by 65%.",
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
