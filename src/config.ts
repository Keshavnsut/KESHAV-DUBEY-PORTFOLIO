export const siteConfig = {
  name: "Keshav Dubey",
  title: "Software Engineering Student",
  description: "Keshav Dubey's software engineering portfolio, competitive programming, projects, and research.",
  accentColor: "#1d4ed8",
  social: {
    github: "https://github.com/Keshavnsut",
    linkedin: "https://www.linkedin.com/in/keshav-dubey-24786828a/",
    codeforces: "https://codeforces.com/profile/keshav_dubey",
    leetcode: "https://leetcode.com/u/Keshav_dubey/",
  },
  aboutMe:
    "I’m a computer science student at Netaji Subhas University of Technology, Delhi. I build backend services and full-stack applications, and I enjoy solving algorithmic problems and working on computational systems.",
  skills: [
    "C++17", "Python", "JavaScript", "TypeScript", "React", "Node.js", "Express",
    "FastAPI", "PostgreSQL", "pgvector", "MongoDB", "SQLite", "SQLAlchemy",
    "Git", "CMake", "OpenMP", "Eigen", "Data Structures & Algorithms",
  ],
  competitive: {
    snapshot: "28 Dec 2026",
    codeforces: { solved: 268, peakRating: 1423, peakRank: "Specialist" },
    leetcode: { solved: 300, easy: 106, medium: 181, hard: 13 },
  },
  projects: [
    {
      name: "DOCURAG",
      description: "A document Q&A service with source-grounded answers and hybrid retrieval.",
      link: "https://github.com/Keshavnsut/DOCURAG",
      skills: ["Python", "FastAPI", "PostgreSQL", "pgvector"],
      highlights: [
        "Processes PDF, DOCX, TXT, and Markdown files with local embeddings.",
        "Combines vector similarity and PostgreSQL full-text search using reciprocal-rank fusion.",
        "Provides endpoints for document management, reindexing, and chat.",
      ],
    },
    {
      name: "Survey Hub",
      description: "A survey application with a publishing lifecycle, public response collection, and analytics.",
      link: "https://github.com/kunal5556/Survey-Hub",
      skills: ["Node.js", "Express", "MongoDB", "EJS", "Chart.js"],
      highlights: [
        "Supports four question types and draft, published, and closed states.",
        "Locks questions after publishing and collects public responses.",
        "Calculates response statistics on the server for the dashboard.",
      ],
    },
    {
      name: "Urban Nest",
      description: "A property portal for listing management, search, and saved properties.",
      link: "https://github.com/kunal5556/Urban-Nest",
      skills: ["React", "Node.js", "Express", "MongoDB", "Cloudinary"],
      highlights: [
        "Implements listing search, sorting, and server-side pagination.",
        "Includes an owner dashboard and saved listings for buyers.",
        "Uses Cloudinary and Multer for property images.",
      ],
    },
    {
      name: "Algorithm Visualizer",
      description: "An interactive learning application for sorting, pathfinding, and dynamic programming.",
      link: "https://github.com/Keshavnsut/algorithm-visualizer",
      skills: ["TypeScript", "React", "Express", "SQLite"],
      highlights: [
        "Animates sorting with speed, input size, and comparison controls.",
        "Provides an editable weighted graph workspace for pathfinding.",
        "Includes dynamic programming state views and C++ reference implementations.",
      ],
    },
  ],
  experience: [
    {
      company: "DRDO (SAG)",
      title: "Research Intern · Quantum & AI Simulation",
      dateRange: "Dec 2025 – Jan 2026",
      bullets: [
        "Contributed mathematical formulations and computational cost models for a team’s C++17 low-rank quantum circuit simulator.",
        "Helped benchmark against Cirq’s density-matrix simulator, reporting a 59× speedup at 14 qubits with fidelity of at least 0.986.",
      ],
    },
  ],
  education: [
    {
      school: "Netaji Subhas University of Technology, Delhi",
      degree: "B.Tech in Computer Science (Big Data Analytics)",
      dateRange: "Graduation 2027",
      achievements: ["CGPA 8.37 / 10"],
    },
  ],
};
