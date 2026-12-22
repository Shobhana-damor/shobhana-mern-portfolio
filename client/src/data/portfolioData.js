import profilePic from "../assets/profilePic.png";
import Resume from "../assets/resume.pdf";

export const personalInfo = {
    name: "Shobhana Damor",
    role: "MERN Stack Developer",
    tagline: " I Build morden, scalable and responsive full-stack web applications using MERN stack, with a focus on clean code and great user experience.",
    email: "shobhanadamor1998@gmail.com",
    location: "Ahmedabad, Gujarat, India",
    github: "https://github.com/Shobhana-damor",
    linkedin: "https://linkedin.com",
    resumeLink: Resume,
    profileImg: profilePic,

};

export const skillsData = [
    {
        category: "Frontend",
        color: "text-purple-400",
        skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Redux Toolkit", "Tailwind CSS"],
    },
    {
        category: "Backend",
        color: "text-indigo-400",
        skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "Middleware"],
    },
    {
        category: "Database & Tools",
        color: "text-cyan-400",
        skills: ["MongoDB", "Mongoose", "Git", "GitHub", "Postman", "Vercel"],
    },
];

export const aboutData = {
    heading: "About Me",
    subtitle: "Passionate fresher building clean, full-stack web apps",
    bio: ["I am Shobhana, a dedicated fresher MERN Stack Developer based in Ahmedabad, Gujarat, focused on building responsive web interfaces and reliable full-stack applications using MongoDB, Express.js, React.js, and Node.jsDuring my internship at Maxgen Technologies Pvt. Ltd., I gained hands-on experience working on real-world web development workflows—building reusable React components, integrating REST APIs with Node.js and Express.js, and handling structured data in MongoDB.I enjoy solving practical business problems through clean code, clear API design, and mobile-friendly layouts, such as booking workflows and admin dashboards. I am currently looking for an entry-level MERN Stack or Full-Stack Developer role where I can contribute to production projects and keep growing with an engineering team."],
    highlights: [
        { label: "Role", value: "MERN Stack Fresher" },
        { label: "Location", value: "Ahmedabad, Gujarat" },
        { label: "Focus", value: "React, Node & MongoDB" },
        { label: "Availability", value: "Open to Work" },
    ],
};


export const projectsData = [
    {
        id: 1,
        title: " Job-Applicatioon API",
        description: "Full-stack booking platform with admin dashboard, live status tracking (Pending, Confirmed, Delivered), and customer records.",
        tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
        liveUrl: "#",
        githubUrl: "https://github.com/Shobhana-damor",
        gradient: "from-purple-600/30 to-indigo-600/30",
    },
    {
        id: 2,
        title: "MERN E-Commerce Platform",
        description: "Complete shopping app with product search, category filters, dynamic cart, JWT login/signup, and checkout flow.",
        tech: ["MongoDB", "Express", "React", "Node.js", "Redux"],
        liveUrl: "#",
        githubUrl: "https://github.com/Shobhana-damor",
        gradient: "from-blue-600/30 to-cyan-600/30",
    },
    {
        id: 3,
        title: "Task & Project Manager",
        description: "Role-based task tracker with priority tags, status boards, and clean productivity overview.",
        tech: ["MERN Stack", "Tailwind CSS", "JWT", "REST API"],
        liveUrl: "#",
        githubUrl: "https://github.com/Shobhana-damor",
        gradient: "from-fuchsia-600/30 to-purple-600/30",
    },
];

export const experienceData = [
    {
        id: 1,
        role: "MERN Stack Web Developer Intern",
        organization: "Tech Solutions • 2026 - Present",
        description: "Developing responsive React components, building REST APIs with Node/Express, and designing MongoDB schemas.",
        type: "work",
    },
    {
        id: 2,
        role: "Full-Stack Web Development Trainee",
        organization: "Coding Academy • 2025 - 2026",
        description: "Built end-to-end MERN applications, tested APIs with Postman, and managed version control with Git/GitHub.",
        type: "work",
    },
    {
        id: 3,
        role: "Bachelor of Engineering (BE)",
        organization: "University Name • Graduated",
        description: "Studied core computer science, data structures, web development, and database management systems.",
        type: "edu",
    },
];
