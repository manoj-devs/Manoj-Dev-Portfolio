/* ==========================================================================
   projects.js — the single place to edit portfolio content.

   PROJECTS     Every card on the Projects page and the featured cards on Home
                are rendered from this array. To add a project, copy one object.
                - category:  "web" | "backend" | "automation" | "data"
                - featured:  true shows it on the Home page
                - github:    repository URL (leave "" to hide the button)
                - live:      live site URL (leave "" to hide the button)
                - screenshot: path such as "assets/screenshots/kg-print.png";
                              leave "" to show the placeholder box

   SKILL_GROUPS Grouped skills for the Toolbox page and the Home marquee.
   ========================================================================== */

const CATEGORY_LABELS = {
  all: "All",
  web: "Web",
  backend: "Backend",
  automation: "Automation",
  data: "Data",
};

const PROJECTS = [
  {
    id: "kg-print",
    title: "KG Print — Online Print Ordering & Queue Management",
    category: "web",
    description:
      "Zero-cost print-ordering system for Anil Student Xerox, KG Apartments. In its first 11 days, 263 students placed 548 orders, with 99.6% passing processing and 97.1% completed and collected. Includes Google sign-in, token-based weekly pickup, UPI payment verification, and an owner dashboard with alerts, editable pricing and automatic PDF page counting.",
    tech: ["HTML", "CSS", "JavaScript", "Supabase", "PostgreSQL", "Google OAuth", "Paytm UPI"],
    github: "https://github.com/manoj-devs/kg-print",
    live: "",
    screenshot: "",
    featured: true,
  },
  {
    id: "offline-file-share",
    title: "Cross-Platform Offline Network Storage & File Management",
    category: "backend",
    description:
      "In progress. A browser-based file-sharing system for moving files between laptops, smartphones and other devices over a local Wi-Fi network, with no internet connection. Files are stored on the host laptop's local drive, with upload, download and management.",
    tech: ["Java", "Spring Boot", "HTML", "CSS", "JavaScript", "MySQL", "Local Wi-Fi"],
    github: "https://github.com/manoj-devs/Offline_File_Share/tree/main/esp32-offline-file-server",
    live: "",
    screenshot: "",
    featured: true,
  },
];

const SKILL_GROUPS = {
  Languages: ["Java", "Python", "C", "C++", "JavaScript"],
  Web: ["HTML", "CSS", "JavaScript"],
  Backend: ["Spring Boot (learning)", "REST APIs (learning)"],
  Databases: ["MySQL", "SQLite", "PostgreSQL (Supabase)"],
  Tools: ["Git", "GitHub", "VS Code", "Selenium", "Supabase"],
};
