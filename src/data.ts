export const profile = {
  name: "Yogendra Antharvedi",
  first: "Yogendra",
  last: "Antharvedi",
  role: "Full-stack developer",
  location: "Hyderabad, India",
  email: "yogendraantharvedi6@gmail.com",
  github: "https://github.com/A-yogendra",
  linkedin: "https://www.linkedin.com/in/antharvediyogendra/",
  summary:
    "I build complete web products, from database schema to the last pixel, and I test them like I mean it. CSE graduate from BVRIT, GATE qualified, with published computer-vision research.",
};

export type Project = {
  id: string;
  name: string;
  label: string;
  confidence: string;
  tagline: string;
  description: string;
  proof: { value: string; text: string }[];
  stack: string[];
  repo: string;
  /** another version of the same project */
  variant?: { label: string; repo: string; demo?: { src: string; poster: string; seconds: number } };
  visual: "insuresure" | "tripillar" | "emotion" | "orchestrator";
  /** screen recording of the app running locally */
  demo: { src: string; poster: string; seconds: number };
};

export const projects: Project[] = [
  {
    id: "insuresure",
    name: "InsureSure",
    label: "flagship",
    confidence: "0.99",
    tagline: "Health insurance, from policy purchase to a claim that is ready to approve.",
    description:
      "Customers buy and renew policies, file claims with bills and documents, and get a readiness score before they submit. A rules engine checks eligibility, waiting periods, exclusions and payouts; OpenCV flags blurry or dark scans; officers review a queue and approve with a PDF report.",
    proof: [
      { value: "91", text: "automated tests passing" },
      { value: "43/43", text: "problem scenarios detected" },
      { value: "22", text: "domain entities, 3 user roles" },
    ],
    stack: ["ASP.NET Core 8 MVC", "C#", "EF Core", "SQL Server", "OpenCvSharp", "QuestPDF", "xUnit"],
    repo: "https://github.com/A-yogendra/InsureSure",
    variant: {
      label: "React + Web API version",
      repo: "https://github.com/A-yogendra/insuresure-react",
      demo: { src: "/videos/insuresure-react.mp4", poster: "/videos/insuresure-react-poster.jpg", seconds: 62 },
    },
    visual: "insuresure",
    demo: { src: "/videos/insuresure.mp4", poster: "/videos/insuresure-poster.jpg", seconds: 46 },
  },
  {
    id: "tripillar",
    name: "Tri-Pillar Platform",
    label: "full-stack",
    confidence: "0.98",
    tagline: "One place for a student's academics, wellness and money.",
    description:
      "A MERN platform with three modules behind a single login: study hours, active minutes and spending against a monthly budget, each with charts and file attachments. JWT auth, role-based access, hardened uploads, and an admin console with user management and an activity log.",
    proof: [
      { value: "3", text: "modules behind one login" },
      { value: "10", text: "API tests on in-memory MongoDB" },
      { value: "JWT", text: "auth + bcrypt password hashing" },
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Jest"],
    repo: "https://github.com/A-yogendra/tri-pillar-platform",
    visual: "tripillar",
    demo: { src: "/videos/tripillar.mp4", poster: "/videos/tripillar-poster.jpg", seconds: 45 },
  },
  {
    id: "emotion",
    name: "Emotion-Based Recommendations",
    label: "computer-vision",
    confidence: "0.96",
    tagline: "Reads your expression from the webcam, then picks music and content to match.",
    description:
      "The browser captures one frame from the webcam; DeepFace finds the face and scores seven emotions. The app turns the strongest one into music, video and activity suggestions, keeps a private mood history per user, and gives admins a page to manage recommendations.",
    proof: [
      { value: "7", text: "emotions classified" },
      { value: "bcrypt", text: "hashed passwords + JWT auth" },
      { value: "8", text: "API tests" },
    ],
    stack: ["React", "TypeScript", "FastAPI", "DeepFace", "TensorFlow", "SQLite", "Docker"],
    repo: "https://github.com/A-yogendra/EmotionBasedRecommendationSystem",
    visual: "emotion",
    demo: { src: "/videos/moodmatch.mp4", poster: "/videos/moodmatch-poster.jpg", seconds: 35 },
  },
  {
    id: "orchestrator",
    name: "Microservices Health Orchestrator",
    label: "devops",
    confidence: "0.94",
    tagline: "Watches a fleet of services, predicts trouble, and heals it automatically.",
    description:
      "Collects CPU, memory, error-rate and latency per service, classifies health as healthy, degraded or critical, spots worsening trends before they fail, and decides on a healing action such as restarting or scaling a container, with a live dashboard.",
    proof: [
      { value: "17", text: "pytest tests" },
      { value: "Live", text: "WebSocket dashboard" },
      { value: "ML", text: "IsolationForest anomaly detection" },
    ],
    stack: ["Python", "FastAPI", "scikit-learn", "React", "TypeScript", "Chart.js", "Docker"],
    repo: "https://github.com/A-yogendra/Container-and-Microservices-Health-Orchestrator",
    visual: "orchestrator",
    demo: { src: "/videos/orchestrator.mp4", poster: "/videos/orchestrator-poster.jpg", seconds: 33 },
  },
];

export const research = {
  title: "Face Detection and Counting in Crowded Environments",
  venue: "ICCPCT 2024",
  venueLong: "International Conference on Circuits, Power, and Computing Technologies",
  text: "Real-time detection and counting of faces in dense crowds, where faces are small, partly hidden and badly lit. Built with OpenCV, TensorFlow and MTCNN.",
  stack: ["OpenCV", "TensorFlow", "MTCNN", "Python"],
};

export const toolkit: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Java", "JavaScript", "TypeScript", "Python", "C#", "C++"] },
  { group: "Frontend", items: ["React", "Tailwind CSS", "HTML", "CSS", "Bootstrap"] },
  { group: "Backend", items: ["Node.js", "Express", "ASP.NET Core", "Flask", "FastAPI", "REST APIs", "JWT"] },
  { group: "Data", items: ["MongoDB", "SQL Server", "MySQL", "SQLite", "EF Core", "SQLAlchemy"] },
  { group: "AI / CV", items: ["OpenCV", "TensorFlow", "DeepFace", "MTCNN", "scikit-learn"] },
  { group: "Tools", items: ["Git", "GitHub Actions", "Docker", "Postman", "Power BI"] },
];

export const education = [
  {
    years: "2022 – 2026",
    title: "B.Tech, Computer Science & Engineering",
    place: "BV Raju Institute of Technology (BVRIT), Narsapur",
    note: "CGPA 8.78",
  },
  {
    years: "2023 – now",
    title: "Industry Ready Certification, Full-stack Development",
    place: "NxtWave Disruptive Technologies",
    note: "",
  },
  {
    years: "GATE",
    title: "GATE qualified",
    place: "Graduate Aptitude Test in Engineering, Computer Science",
    note: "",
  },
  {
    years: "2020 – 2022",
    title: "Intermediate, MPC",
    place: "Sri Chaitanya Junior College, Hyderabad",
    note: "94.9%",
  },
];
