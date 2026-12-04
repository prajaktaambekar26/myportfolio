export const profile = {
  name: "Prajakta Ambekar",
  fullName: "Prajakta Dhananjay Ambekar",
  role: "Software Developer",
  location: "Nagpur, Maharashtra, India",
  email: "prajaktaambekar45@gmail.com",
  phone: "+91 9730613142",
  linkedin: "https://www.linkedin.com/in/prajakta-ambekar-php-laravel-4years",
  github: "https://github.com/prajaktaambekar26",
  // Free key from https://web3forms.com (enter your email, the key arrives in your inbox).
  // Messages from the contact form are emailed to that address.
  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
  summary:
    "Software developer with 6+ years of experience building scalable web applications with PHP, Laravel and CodeIgniter. I work across backend development, MVC architecture, database design, API integration and performance tuning. Right now I'm building ECP (Effectus Content Platform), a product content management platform.",
};

export const stats = [
  { value: "6+", label: "Years building web apps" },
  { value: "16,000+", label: "Products managed on ECP" },
  { value: "~25%", label: "Faster listing page loads" },
  { value: "8+", label: "Releases shipped & tested" },
];

export const skills = [
  { group: "Languages", items: ["PHP", "JavaScript", "SQL", "HTML5", "CSS3", "Node.js", "Python"] },
  { group: "Frameworks", items: ["Laravel", "CodeIgniter", "Django"] },
  { group: "Database", items: ["MySQL", "Joins", "Views", "Indexes"] },
  { group: "Frontend", items: ["React.js", "jQuery", "AJAX", "Bootstrap"] },
  { group: "Backend & APIs", items: ["REST APIs", "MVC Architecture", "CRUD", "Request Validation"] },
  { group: "Tools", items: ["Git", "GitHub", "Composer", "Postman", "SourceTree"] },
  {
    group: "Also",
    items: ["Yajra DataTables", "Excel Export", "Debugging", "Performance Optimization", "Testing & Deployment"],
  },
];

export const experience = [
  {
    role: "Software Developer",
    company: "Valethi Technologies LLP",
    period: "Oct 2022 – Present",
    place: "Nagpur, Maharashtra",
    current: true,
    points: [
      "Engineered 6 product-content modules (details, categories, attributes, images, videos, documents) for ECP, now managing 16,000+ products on one platform.",
      "Planned and built 3 product-relationship workflows: shipping data, related products and grouped products, with validation and database operations.",
      "Designed search, sort and filter listings with Yajra DataTables, jQuery and AJAX, plus an Excel export that keeps all three criteria.",
      "Delivered third-party and REST API integrations and query optimizations that cut listing page load time by about 25%.",
      "Managed testing and deployment of 8+ releases across the full SDLC, resolving 40+ defects.",
      "Lead peer code reviews to keep the codebase clean and maintainable.",
    ],
  },
  {
    role: "Software Developer",
    company: "Tantransh Solution",
    period: "Sept 2020 – Sept 2022",
    place: "Nagpur, Maharashtra",
    points: [
      "Delivered CRM, management and admin applications with PHP, Laravel, CodeIgniter and MySQL.",
      "Built CRUD modules and business logic for each feature.",
      "Shipped 50+ bug fixes, module enhancements and responsive interface designs.",
      "Optimized database queries for about a 20% improvement in application performance.",
      "Planned, tested and maintained features together with teammates.",
    ],
  },
];

export const projects = [
  {
    title: "ECP – Effectus Content Platform",
    featured: true,
    stack: ["PHP 8.2", "Laravel 11", "MySQL", "jQuery", "AJAX", "Bootstrap", "REST APIs", "Yajra DataTables"],
    text:
      "Product information and digital-asset management powering the P.C. Richard & Son e-commerce website. Products, categories, attributes, media and documents are managed in one place, with fast filtered listings and exports.",
    link: "https://www.pcrichard.com/basan-cord-6ft-fishnet-usb-type-c-to-apple-lightning-black/00442USBCABK.html",
    linkLabel: "See a live product page",
  },
  {
    title: "Client & Vendor Portal",
    tag: "CRM",
    stack: ["Laravel", "MySQL", "JavaScript"],
    text: "Four modules: lead tracking, dashboards, authentication and communication logs.",
  },
  {
    title: "LISP",
    tag: "CRM",
    stack: ["CodeIgniter", "MySQL", "JavaScript"],
    text: "Sales tracking, reporting and contact management, built with AJAX and dynamic forms.",
  },
  {
    title: "Eswift, Amuse & JIT",
    tag: "3 apps",
    stack: ["PHP", "Laravel", "MySQL", "JavaScript"],
    text: "Extended core workflows, backend modules and UI across a management system, an admin panel and a web application.",
  },
];

export const education = [
  {
    title: "Bachelor of Information Technology",
    place: "Sipna College of Engineering & Technology, Amravati",
    period: "2015 – 2019",
    score: "CGPA 6.45",
  },
  { title: "12th (Science)", place: "Model Junior College, Arvi", period: "2014 – 2015", score: "57.85%" },
  { title: "10th", place: "Krishak Kanya Vidyalaya, Arvi", period: "2012 – 2013", score: "68.80%" },
];

export const certifications = [
  { title: "Advanced Python & Django Training", by: "TechSim+, Nagpur", year: "2019" },
  { title: "JavaScript, C, MySQL", by: "Great Learning", year: "2022" },
  { title: "Azure DevOps Fundamentals", by: "", year: "2023" },
];

export const softSkills = ["Team Collaboration", "Communication", "Problem-Solving", "Time Management", "Fast Learning"];

export const languages = [
  { name: "English", level: "Professional" },
  { name: "Hindi", level: "Professional" },
  { name: "Marathi", level: "Native" },
];
