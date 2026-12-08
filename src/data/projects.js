// Content ported from the original site. Replace the `images` arrays with
// real screenshots — see /public/images/README.md for exact filenames.

// Builds ["/images/PREFIX-img1.png", ... "/images/PREFIX-imgN.png"]
// File names are case-sensitive on Vercel, so they must match exactly.
const imgs = (prefix, count) =>
  Array.from({ length: count }, (_, i) => `/images/${prefix}-img${i + 1}.png`);

export const uiuxProjects = [
  {
    id: "uiux-1",
    title: "Volex Furniture",
    category: "UI/UX Design",
    description:
      "A visually appealing UI/UX design for a furniture app built in Figma. The app lets users explore various furniture products through an intuitive interface — product categories, item details, and a clean, modern layout. My first UI/UX project, and an early step into design thinking.",
    tools: ["Figma", "Wireframing"],
    images: imgs("UIUX-Project1", 10),
  },
  {
    id: "uiux-2",
    title: "Cloud E-Books Library",
    category: "UI/UX Design",
    description:
      "An online library app designed with wireframing, offering a seamless sign-in flow, a home page with trending/continue-reading/browse categories across genres like romance, fiction, and paranormal, plus book details, cart, reviews and star ratings, and a user profile section.",
    tools: ["Figma", "Wireframing"],
    images: imgs("UIUX-Project2", 12),
  },
  {
    id: "uiux-3",
    title: "164th Backroad Sandwich Store",
    category: "UI/UX Design",
    description:
      "A food ordering app for 164th Backroad Sandwich Store, letting users browse and order subs, sides, sauces, mustards, ketchups and drinks. The interface focuses on exploring menu items, saving favorites, managing accounts and placing orders simply and visually.",
    tools: ["Figma", "Wireframing"],
    images: imgs("UIUX-Project3", 19),
  },
];

export const webAppProjects = [
  {
    id: "webapp-1",
    title: "Apple Website Recreation",
    category: "Web Application",
    description:
      "A front-end recreation of the Apple website, built while learning HTML, CSS and JavaScript. The project was practice for page layout, component styling, navigation, and basic JS interactions — an early step in building foundational front-end skills.",
    tools: ["Spring Boot"],
    images: imgs("Web-App-Project1", 10),
  },
  {
    id: "webapp-2",
    title: "YConnect — Church Community & Management Platform",
    category: "Web Application",
    description:
      "A web platform connecting church members, vendors and administrators in one centralized system: registration and login, role-based access, vendor services, member management, and an interface designed to improve communication within the community.",
    tools: ["React", "Node.js", "MySQL"],
    images: imgs("Web-App-Project2", 70),
  },
  {
    id: "webapp-3",
    title: "AlertZone — Emergency Alert & Reporting Platform",
    category: "Web Application",
    description:
      "A platform to help users report and receive alerts about emergencies and safety incidents, with a simple interface for submitting reports, viewing live alerts and accessing important information quickly during emergency situations.",
    tools: ["React", "Spring Boot", "PostgreSQL"],
    images: imgs("Web-App-Project3", 9),
  },
  {
    id: "webapp-4",
    title: "CareerForge AI — AI Resume & Interview Coach",
    category: "Web Application",
    description:
      "An AI-powered platform that helps users improve their resumes and prepare for interviews — AI-generated resume feedback, interview-question practice, and personalized suggestions to improve answers and overall performance.",
    tools: ["React"],
    images: imgs("Web-App-Project4", 17),
  },
];

export const skills = [
  "C",
  "HTML",
  "CSS",
  "Bootstrap",
  "Responsive Design",
  "JavaScript",
  "UI/UX Design",
  "MySQL",
  "React",
  "R",
  "Java",
  "Flutter",
  "Dart",
  "C#",
  "OOP",
  "UX Research",
  "Usability",
  "Interaction Design",
  "Agile Methodologies",
  "Python",
  "Django",
  "TypeScript",
];

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/Semiloree", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jesusemilore-o-8b3a892b9",
    icon: "linkedin",
  },
  { label: "Dev.to", href: "https://dev.to/semilore", icon: "devto" },
  { label: "Medium", href: "https://medium.com/@Semiloree", icon: "medium" },
];
