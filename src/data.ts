import project1 from "./assets/images/project1.png";

// Single source of truth synced with Ningangari Krupakar's resume.
export const profile = {
  name: "Krupakar",
  fullName: "Ningangari Krupakar",
  role: "Software Developer",
  location: "Hyderabad, Telangana, India",
  phone: "+91 6301858106",
  email: "krupakar2411@gmail.com",
  github: "https://github.com/krupakar-dev",
  linkedin: "https://www.linkedin.com/in/krupakar-ningangari",
  resume: "/resume.pdf", // put resume.pdf in /public
  photo: "/profile.png", // put profile.png in /public
  summary:
    "Entry-level software developer with 1.5 years of experience building responsive web applications using React.js and JavaScript in Agile teams. Hands-on project experience developing REST APIs and microservices with Java, Spring Boot, and MySQL. Eager to contribute to a software engineering team while continuing to grow technical skills.",
};

export const coreIdentity = [
  "Java & Spring Boot",
  "React.js Developer",
  "REST APIs & Microservices",
  "Problem Solver",
];

export const pages = [
  { path: "/about", label: "About" },
  { path: "/education", label: "Education" },
  { path: "/skills", label: "Skills" },
  { path: "/experience", label: "Experience" },
  { path: "/projects", label: "Projects" },
  { path: "/certifications", label: "Certifications" },
  { path: "/contact", label: "Contact" },
];

export const education = [
  {
    degree: "Bachelor of Technology (B.Tech) in Computer Science and Engineering",
    college: "CMR Engineering College, Hyderabad, Telangana, India",
    year: "2021 – 2025",
    cgpa: "8.2/10",
  },
];

export const skills = [
  { title: "Languages", items: ["Java", "JavaScript", "TypeScript"] },
  {
    title: "Backend",
    items: ["Spring Boot", "Spring MVC", "Spring Security", "Hibernate", "REST APIs", "JWT", "Microservices"],
  },
  { title: "Frontend", items: ["React.js", "HTML5", "CSS3", "Tailwind CSS"] },
  { title: "Databases", items: ["MySQL", "MongoDB"] },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Maven", "Postman", "IntelliJ IDEA", "VS Code", "Docker (Basics)", "AWS (Basics)"],
  },
];

export const job = {
  role: "Trainee Programmer",
  company: "Olive Technology Pvt. Ltd.",
  location: "Hyderabad, India",
  period: "June 2025 – Present",
  points: [
    "Build and maintain responsive React.js and JavaScript web applications in an Agile Scrum team.",
    "Integrate frontend components with REST APIs and verify responses using Postman.",
    "Create reusable UI components that improve maintainability and reduce development effort.",
    "Find and fix application defects to improve stability and user experience.",
    "Collaborate with backend, QA, and cross-functional teams; use Git for code reviews and pull requests.",
  ],
};

export interface ProjectItem {
  title: string;
  period?: string;
  image?: string;
  summary: string;
  points: string[];
  tech: string[];
  github: string;
}

export const projects: ProjectItem[] = [
  {
    title: "Evachan Learning Management System (LMS)",
    period: "June 2025 – Present",
    image: project1,
    summary:
      "Full-stack LMS with REST APIs, role-based access, media streaming, payments, certificates, and real-time discussions.",
    points: [
      "Developed REST APIs for courses, users, assignments, and quizzes.",
      "Implemented role-based authentication for Admin, Teacher, and Student.",
      "Built CRUD features and progress tracking using Hibernate (JPA) and MySQL.",
      "Integrated video streaming, PDF upload, payment gateway, certificate generation, and a real-time discussion forum.",
      "Tested APIs with Postman and containerized the application with Docker.",
    ],
    tech: ["Java", "Spring Boot", "Hibernate (JPA)", "MySQL", "Postman", "Docker"],
    github: "",
  },
  {
    title: "CivicOps – Civic Complaint Routing and Escalation Platform for Indian Cities",
    summary:
      "Modular, event-driven microservices platform for civic complaint triage, SLA escalations, and ward-level analytics.",
    points: [
      "Built a modular complaint platform with gateway, authentication, reporting, triage, escalation, notification, and analytics services.",
      "Implemented event-driven communication with RabbitMQ, shared JWT handling, and standardized API errors.",
      "Modeled complaint status transitions with optimistic locking and the transactional outbox pattern.",
      "Designed SLA-based escalation workflows with dead-letter handling for failing messages.",
      "Added LLM-assisted complaint classification with keyword fallback, duplicate detection, role-based access, Redis rate limiting, and ward-level analytics.",
    ],
    tech: ["Java 21", "Spring Boot", "Spring Security", "JWT", "MySQL", "MongoDB", "React.js", "Docker (Basics)"],
    github: "",
  },
];

export const certifications = [
  { title: "Java Full Stack Development", issuer: "Student Tribe" },
  { title: "AWS Cloud Computing Virtual Internship", issuer: "Eduskills" },
  { title: "Java Complete Course", issuer: "Udemy" },
  { title: "Java, HTML, PHP and SQL Training", issuer: "IIT Bombay (Spoken Tutorial)" },
];
