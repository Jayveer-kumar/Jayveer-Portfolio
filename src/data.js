export const profile = {
  name: "Jayveer Kumar",
  email: "jayveerk394@gmail.com",
  phone: "+91 7248060696",
  whatsapp: "917248060696",
  location: "Badaun, Uttar Pradesh, India",
  github: "https://github.com/Jayveer-kumar",
  linkedin: "https://www.linkedin.com/in/jayveer-kumar-766a83252/",
  resume: "/Jayveer_Kumar_Resume.pdf",
  webformsKey: import.meta.env.VITE_WEB3FORMS_KEY || "",
};

export const skills = [
  "Java", "Spring Boot", "React.js", "Node.js", "Express.js", "MongoDB",
  "MySQL", "Hibernate", "Tailwind CSS", "JavaScript", "Docker", "GitHub Actions",
];

export const services = [
  { icon: "◧", title: "Frontend Development", text: "Fast, responsive React interfaces with clean design and smooth interactions on every screen.", tags: ["React", "Redux", "Zustand", "Tailwind"] },
  { icon: "⌘", title: "Backend & REST APIs", text: "Well-structured, layered backends with Spring Boot or Node.js, built to stay maintainable.", tags: ["Spring Boot", "Express", "DTO", "Validation"] },
  { icon: "✦", title: "Full Stack Web Apps", text: "From idea to deployment: UI, API, database and hosting handled end to end.", tags: ["MERN", "Java + React", "Deploy"] },
  { icon: "⛨", title: "Auth & Security", text: "Secure sign-in flows with JWT, refresh-token rotation and role-based access control.", tags: ["JWT", "RBAC", "Email verify"] },
  { icon: "▤", title: "Database Design", text: "Thoughtful schemas and efficient queries for both relational and document databases.", tags: ["MySQL", "MongoDB", "JPA"] },
  { icon: "⟳", title: "Deployment & CI/CD", text: "Automated pipelines and reliable hosting so updates reach users without friction.", tags: ["GitHub Actions", "Vercel", "Render"] },
];

export const projects = [
  {
    title: "Holo", accent: "Sound", theme: "violet",
    image: "/projects/holosound.png",
    heading: "Turn any song into 3D / 8D / 16D spatial audio",
    text: "Upload a track and get immersive rotating audio in about 30–40 seconds. I rebuilt an earlier Node/Python prototype in Spring Boot, cutting processing time from 3–4 minutes to under a minute.",
    tags: ["Java 17", "Spring Boot", "MySQL", "FFmpeg", "React", "Tailwind"],
    live: "https://holo-sound.vercel.app/",
    github: "https://github.com/Jayveer-kumar/HoloSound",
  },
  {
    title: "Writ", accent: "ora", theme: "blue",
    image: "/projects/writora.png",
    heading: "A Medium-inspired home for stories and blogs",
    text: "Write with a rich Lexical editor, then like, comment, save and follow authors. Includes guest and logged-in layouts, skeleton loading and automated deployment.",
    tags: ["React", "Zustand", "Node.js", "Express", "MongoDB", "Lexical"],
    live: "https://writora-coral.vercel.app/",
    github: "https://github.com/Jayveer-kumar/Writora",
  },
  {
    title: "Employee ", accent: "Manager", theme: "sunset",
    image: "/projects/employee.png",
    heading: "Clean, layered full stack employee management",
    text: "Complete CRUD with Spring Boot REST APIs and a React frontend, with server-side pagination, DTO mapping and consistent global exception handling.",
    tags: ["Java", "Spring Boot", "Hibernate", "MySQL", "React", "Maven"],
    live: "https://employee-management-neon-seven.vercel.app/",
    github: "https://github.com/Jayveer-kumar/Employee-Management",
  },
  {
    title: "Beli", accent: "Beli", theme: "rose", status: "In progress",
    image: "/projects/belibeli.png",
    heading: "A multi-vendor e-commerce marketplace",
    text: "Buyer and seller ecosystems with a flexible per-variant product catalog, JWT refresh-token rotation, seller analytics and a multi-step Add Product flow.",
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    live: "",
    github: "",
  },
];

export const faqs = [
  { q: "What do you build?", a: "Full stack web applications: responsive React frontends, REST APIs in Spring Boot or Node.js, and MySQL or MongoDB databases." },
  { q: "Are you open to full-time roles?", a: "Yes. I completed my BCA in 2026 and I am looking for developer opportunities where I can learn fast and take ownership." },
  { q: "Do you take freelance projects?", a: "Yes. Share your idea and requirements through the contact form and we can discuss scope and timeline." },
  { q: "Which stack do you prefer?", a: "Java with Spring Boot and React, or the MERN stack. The choice depends on what the product needs." },
];
