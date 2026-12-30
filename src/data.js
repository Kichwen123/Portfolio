// EDIT YOUR DETAILS HERE
const GITHUB = "https://github.com/Kichwen123"; // <-- change this

export const profile = {
  name: "Victor Kichwen",
  roles: ["Software Developer", "Problem Solver", "Full-Stack Engineer", "Data Scientist"],
  email: "vkipchirchir582@gmail.com",
  phone: "+254 798 691 626",
  location: "Nairobi, Kenya",
  github: GITHUB,
  socials: [
    ["GitHub", GITHUB],
    ["X", "https://x.com/@VictorKichwen"],
    ["Instagram", "https://instagram.com/victorkichwen2"],
  ],
};

export const skills = ["React", "Tailwind CSS", "JavaScript", "Node.js", "MongoDB", "HTML", "CSS", "Git", "GitHub", "Docker"];

export const education = [
  { title: " Diploma in Software Engineering", school: "Institute of Software Technlogies ", date: "2026 – Present" },
  { title: "Certificate in Data Scientist", school: "Moringa School", date: "2024 – 2025" },
];

export const experience = [
  {
    title: "Software Developer (Intern)", company: "TechSolutions Ltd", date: "Jan 2025 – Jun 2025",
    points: [
      "Built and maintained responsive web apps with React and Tailwind CSS.",
      "Developed REST APIs with Node.js and Express.",
      "Collaborated with a team to deliver user-focused features.",
    ],
  },
];

// Check that each repo name matches GitHub exactly. Add demo: "https://..." once deployed.
export const projects = [
  { name: "Coffee Management System", repo: `${GITHUB}/Coffee-Management`, text: "Manages a coffee seedlings organisation.", tags: ["React", "Tailwind"], demo: "" },
  { name: "Student Management System", repo: `${GITHUB}/Student-Management`, text: "Manage students, teachers and classes.", tags: ["React"], demo: "" },
  { name: "SkillBridge", repo: `${GITHUB}/Skill-1`, text: "A job platform for job seekers and employers.", tags: ["React", "Bootstrap, Node"], demo: "" },
];
