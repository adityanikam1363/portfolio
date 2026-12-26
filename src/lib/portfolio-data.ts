import p1 from "@/assets/p1.jpg";
import p2 from "@/assets/p2.png";
import p3 from "@/assets/p3.jpg";
import p4 from "@/assets/p4.png";
import smartBharat1 from "@/assets/p1.png";
import smartBharat2 from "@/assets/p11.png";
import smartBharat3 from "@/assets/p111.png";
import smartBharat4 from "@/assets/p1111.png";

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const ROLES = [
  "Frontend Developer",
  "React Developer",
  "Java Programmer",
  "Problem Solver",
  "UI Designer",
];

export const COUNTERS = [
  { label: "Projects Completed", value: 5, suffix: "+" },
  { label: "Hackathons", value: 5, suffix: "+" },
  { label: "Technologies", value: 15, suffix: "+" },
  { label: "Experience", value: "1 year", suffix: "" },
];

export const ABOUT_CARDS = [
  {
    title: "Education",
    icon: "GraduationCap",
    text: "Diploma in Computer Science and B.Tech in Computer Science and Engineering — strong foundation in DSA, OOP and system design.",
  },
  {
    title: "Experience",
    icon: "Briefcase",
    text: "2+ years building production-grade React interfaces and full-stack products.",
  },
  {
    title: "Skills",
    icon: "Code2",
    text: "React, TypeScript, Tailwind, Node.js, Java, Python and modern tooling.",
  },
  {
    title: "Interests",
    icon: "Sparkles",
    text: "AI products, motion design, IoT tinkering and open-source contribution.",
  },
];

export const SKILL_GROUPS = [
  {
    group: "Frontend",
    icon: "MonitorSmartphone",
    skills: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 92 },
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "React", level: 92 },
      { name: "Next.js", level: 80 },
      { name: "Tailwind CSS", level: 93 },
      { name: "Bootstrap", level: 82 },
    ],
  },
  {
    group: "Backend",
    icon: "Server",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 82 },
      { name: "FastAPI", level: 76 },
    ],
  },
  {
    group: "Programming",
    icon: "Terminal",
    skills: [
      { name: "Java", level: 95 },
      { name: "Python", level: 84 },
      { name: "C", level: 78 },
      { name: "SQL", level: 82 },
    ],
  },
  {
    group: "Database",
    icon: "Database",
    skills: [
      { name: "MySQL", level: 84 },
      { name: "MongoDB", level: 70 },
      { name: "Supabase", level: 78 },
    ],
  },
  {
    group: "Tools",
    icon: "Wrench",
    skills: [
      { name: "Git", level: 90 },
      { name: "GitHub", level: 90 },
      { name: "VS Code", level: 94 },
      { name: "Docker", level: 72 },
      { name: "Figma", level: 80 },
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  detail: string;
  tech: string[];
  image: string;
  images?: string[];
  category: "Web" | "AI" | "IoT";
  github?: string;
  github2?: string;
  demo?: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Smart Bharat",
    description: "AI-powered citizen service platform",
    detail:
      "Developed an AI-powered smart village platform offering real-time weather updates, news, AI assistance, and location-based information using Next.js, TypeScript, Tailwind CSS, and Google Gemini API.",
    tech: ["React", "TypeScript", "Tailwind", "Gemini API"],
    image: smartBharat1,
    images: [smartBharat1, smartBharat2, smartBharat3, smartBharat4],
    github: "https://github.com/adityanikam1363/smart-bharat-ai",
    category: "AI",
  },
  {
    title: "Blood & Plasma Donor System",
    description: "Donor matching and request management platform",
    detail:
      "Developed a web-based dashboard to manage blood donors, blood groups, donation records, and blood availability. The system provides a centralized interface for monitoring and managing blood-bank data efficiently, enhanced with N8N automation for workflow orchestration.",
    tech: ["React", "Node.js", "MongoDB", "N8N"],
    image: p2,
    github: "https://github.com/adityanikam1363/call-for-life",
    github2: "https://github.com/adityanikam1363/blood-bank-dashboard1",
    demo: "https://blood-bank-dashboard1.onrender.com/",
    category: "Web",
  },
  {
    title: "E-Tongue Based Dravya Identification System",
    description: "Software + Hardware Project | Winner - SIH Internal Hackathon",
    detail:
      "Developed an e-tongue system to identify Ayurvedic extracts such as neem, haldi, and rock salt using Random Forest, achieving 94.2% accuracy. Overcame sensor noise through analog filtering and planned improvements using multi-frequency AC impedance analysis.",
    tech: ["React", "FastAPI", "Gemini API", "Sensors"],
    image: p3,
    category: "IoT",
  },
  {
    title: "Kolhapur CityCare — In Progress",
    description: "Smart City Issue Reporting Platform",
    detail:
      "Developing a smart civic-issue reporting platform for Kolhapur that allows citizens to report and track issues such as potholes, garbage, street lights, water supply, and drainage. The platform aims to improve communication between citizens and local authorities through a centralized digital system.",
    tech: ["React.js", "Node.js", "MongoDB", "Google Maps API"],
    image: p4,
    category: "Web",
  },
];

export const TIMELINE = [
  {
    year: "2021",
    tag: "Education",
    title: "Started Education",
    text: "Began my academic journey with a focus on building strong technical fundamentals.",
  },
  {
    year: "2022",
    tag: "Internship",
    title: "Java Development Internship",
    text: "Completed a 6-week internship focused on Java programming and core software development concepts at MSME Technology Centre – Indo German Tool Room, Aurangabad.",
  },
  {
    year: "2023",
    tag: "Education",
    title: "Completed Diploma",
    text: "Completed my diploma and prepared for the next stage of my engineering education.",
  },
  {
    year: "2023",
    tag: "Education",
    title: "Started B.Tech in Computer Science and Engineering",
    text: "Started my B.Tech journey with a focus on computer science, software development and engineering.",
  },
  {
    year: "2023",
    tag: "Web Development",
    title: "Started Building Websites",
    text: "Started creating responsive websites and growing my skills in frontend development and user-focused design.",
  },
  {
    year: "2024",
    tag: "Projects",
    title: "Smart Bharat and E-Tongue Based Dravya Identification System",
    text: "Designed and built two AI-first products end to end, from UX to API integration.",
  },
  {
    year: "2025",
    tag: "Achievements",
    title: "Hackathon Winner & Open Source",
    text: "Won a national-level hackathon and contributed to open-source UI tooling.",
  },
];

export const ACHIEVEMENTS = [
  { emoji: "🏆", title: "Hackathon Winner", text: "1st place, national-level 36-hour hackathon." },
  { emoji: "🥇", title: "Coding Competition", text: "Top 10 finalist in inter-college coding contest." },
  { emoji: "🎖️", title: "Open Source Contributor", text: "Merged PRs in UI and developer-tooling repos." },
  { emoji: "⭐", title: "Top Performer", text: "Recognised for delivery quality during internship." },
  { emoji: "⭐", title: "Hackathon Organizer", text: "Organized and managed hackathon events, coordinating participants, teams, mentors, and event activities to ensure a smooth and successful experience." },
];

export const CERTIFICATES = [
  {
    issuer: "SIH Internal Hackathon",
    title: "SIH Internal Hackathon Winner",
    year: "2025",
    detail:
      "Won the Internal Smart India Hackathon (SIH) by developing an E-Tongue Based Dravya Identification System, an AI and IoT solution that identifies Ayurvedic liquids using pH and TDS sensor data. Demonstrated innovation, teamwork, and real-world problem-solving.",
  },
  {
    issuer: "TrackShift Hackathon",
    title: "TrackShift Hackathon - Top 10 Finalist",
    year: "2025",
    detail:
      "Sponsored by the Haas F1 Team and hosted at Plaksha University, Punjab. Recognized as one of the Top 10 shortlisted teams in the TrackShift Hackathon. Collaborated with a multidisciplinary team to develop an innovative technology solution, demonstrating technical expertise, creativity, and effective teamwork in a highly competitive environment.",
  },
  {
    issuer: "Sanjay Ghodawat University",
    title: "Prabhal Hackathon - Participant",
    year: "2024",
    detail:
      "Participated in the Prabhal Hackathon hosted by Sanjay Ghodawat University, presenting Smart Bharat AI, an AI-powered citizen services platform that simplifies access to government services through AI assistance, government scheme information, weather updates, emergency services, and real-time public information.",
  },
  {
    issuer: "DKTE Society's Textile & Engineering Institute",
    title: "Prarambh Hackathon - Participant",
    year: "2025",
    detail:
      "Participated in the Prarambh Hackathon hosted by DKTE Society's Textile & Engineering Institute, presenting the Blood & Plasma Donation System. The project connects blood and plasma donors with patients through donor registration, emergency blood requests, blood availability search, and AI-powered assistance to improve response time during medical emergencies.",
  },
  {
    issuer: "YASHWANTRAO BHOSALE INSTITUTE OF TECHNOLOGY, SAWANTWADI",
    title: "State-Level Project Competition – Participant",
    year: "2022",
    detail:
      "Participated with a Smart Automated Plant Watering System project.",
  },
  {
    issuer: "WORDCAMP KOLHAPUR",
    title: "E-Commerce Website Workshop – Participant",
    year: "2026",
    detail:
      "Participated in a hands-on workshop on building an E-commerce website using WordPress.",
  },
];

export const SERVICES = [
  { title: "Frontend Development", icon: "Code2", text: "Pixel-accurate, accessible interfaces built with React and TypeScript." },
  { title: "UI Design", icon: "PenTool", text: "Design systems, typography and motion that feel premium by default." },
  { title: "Website Development", icon: "Globe", text: "Marketing sites and web apps that load fast and convert." },
  { title: "Responsive Design", icon: "Smartphone", text: "Layouts that stay perfect from 320px to ultrawide displays." },
  { title: "API Integration", icon: "Plug", text: "REST, AI and third-party APIs wired up with resilient state handling." },
  { title: "React Development", icon: "Atom", text: "Scalable component architecture, hooks and performance tuning." },
];

export const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    role: "Product Manager, Fintech Startup",
    quote:
      "Aditya turned a rough brief into an interface our users genuinely enjoy. The attention to motion and detail is rare.",
  },
  {
    name: "Rahul Verma",
    role: "Engineering Lead",
    quote:
      "Clean, well-structured React code and thoughtful component APIs. Onboarding the rest of the team was effortless.",
  },
  {
    name: "Sneha Patil",
    role: "Founder, D2C Brand",
    quote:
      "Our new site is fast, beautiful and fully responsive. Conversions went up within the first month.",
  },
];

export const SOCIALS = [
  { label: "GitHub", icon: "Github", href: "https://github.com/adityanikam1363" },
  { label: "LinkedIn", icon: "Linkedin", href: "https://www.linkedin.com/in/adityanikam24?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
  { label: "Email", icon: "Mail", href: "mailto:nikama235@gmail.com" },
];
