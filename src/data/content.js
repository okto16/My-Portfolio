// Sumber: CV revisi (public/cv). Detail project tambahan diambil dari README dan kode di repository terkait.
import midtrans from "../assets/projects/midtrans.webp";
import petShop from "../assets/projects/pet-shop.webp";
import library from "../assets/projects/library.webp";
import fertilizerKiosk from "../assets/projects/fertilizer-kiosk.webp";
import qwords from "../assets/projects/qwords.webp";

export const profile = {
  fullName: "Oktorino Bagas Aji Sudarno",
  location: "Kelapa Dua, Tangerang",
  email: "okto.jobs@gmail.com",
  github: "https://github.com/okto16",
  linkedin: "https://www.linkedin.com/in/oktorino-bagas-aji-sudarno",
  cvEnglish: "/cv/Oktorino-Bagas-Aji-CV-EN.pdf",
  cvIndonesian: "/cv/Oktorino-Bagas-Aji-CV-ID.pdf",
};

export const navigation = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const currentJob = {
  company: "PT Quantum Infra Solusindo",
  role: "R&D Developer, HIS New Model",
  type: "Full-time",
  period: "September 2024 – Present",
  workstreams: [
    {
      title: "QIS Medinfras Version 3",
      summary:
        "A Hospital Information System already running in production. I contribute to its development and enhancement as part of the development team.",
      points: [
        "Develop new features and adapt existing ones to system requirements, user needs and hospital workflows.",
        "Build and customize interface components with DevExpress, JavaScript, HTML and CSS.",
        "Modify SQL queries and data integration in Microsoft SQL Server to support application features.",
        "Investigate and resolve defects, and maintain and improve existing modules.",
      ],
      stack: ["ASP.NET Web Forms", "C#", ".NET Framework", "DevExpress", "Microsoft SQL Server"],
    },
    {
      title: "Web-based HIS and internal dashboards",
      summary: "Contributions to a newer web-based system and the monitoring tools around it.",
      points: [
        "Contributed to a web-based Hospital Information System with a Next.js frontend and Express.js services in a microservice architecture.",
        "Developed real-time monitoring dashboards that visualize operational data for internal decisions.",
      ],
      stack: ["Next.js", "Express.js", "Microservices"],
    },
  ],
};

export const internships = [
  {
    company: "Eduwork",
    role: "Full Stack Developer Intern",
    period: "May 2024 – September 2024",
    points: [
      "Developed a web-based Point of Sale system.",
      "Built a cashier system and an e-commerce application.",
    ],
    stack: ["Laravel", "Vue.js", "YajraTable"],
  },
  {
    company: "Qwords",
    role: "Frontend Developer Intern, project-based",
    period: "November 2023 – December 2023",
    points: [
      "Redesigned the company landing page for better UI/UX and responsiveness; user engagement rose 40% and mobile traffic 20%.",
      "Created reusable interface components for a consistent experience.",
    ],
    stack: ["React", "DaisyUI", "Vue.js"],
  },
];

export const skills = [
  {
    category: "Backend development",
    work: ["C#", "ASP.NET Web Forms", "Express.js"],
    other: ["PHP", "REST API"],
  },
  {
    category: "Frontend development",
    work: ["JavaScript", "HTML", "CSS", "Next.js"],
    other: ["Vue.js", "React.js", "Tailwind CSS", "DaisyUI", "Bootstrap"],
  },
  {
    category: "Database",
    work: ["Microsoft SQL Server"],
    other: ["MySQL", "PostgreSQL"],
  },
  {
    category: "Frameworks and libraries",
    work: [".NET Framework", "DevExpress"],
    other: ["Laravel", "CodeIgniter 3"],
  },
  {
    category: "Tools and architecture",
    work: ["Microservices"],
    other: ["Git"],
  },
];

export const featuredProjects = [
  {
    title: "E-Commerce with Midtrans API",
    period: "October 2024",
    description: "An e-commerce application with online payment through the Midtrans Core API.",
    goal: "Let a shopper pay by bank transfer and have the order update itself once the payment settles.",
    contribution:
      "Built the Laravel API and Vue 3 storefront: virtual account charges for BCA, BNI and Permata, plus a callback that verifies the Midtrans signature before marking an order paid or expired.",
    stack: ["Laravel", "Vue.js", "Tailwind CSS", "MySQL", "Midtrans Core API"],
    image: midtrans,
    size: [1280, 592],
    alt: "Storefront product grid with prices and add to cart buttons",
    github: "https://github.com/okto16/midtrans-api-sales",
  },
  {
    title: "Pet Shop E-Commerce",
    period: "May 2024 – September 2024",
    description: "A pet supplies store with separate areas for customers, staff and administrators.",
    goal: "Run the storefront and the shop's daily administration from one application.",
    contribution:
      "Built a Laravel REST API with token authentication, management screens for products, categories and employees, and the customer cart and order history in Vue 3.",
    stack: ["Laravel", "Vue.js", "Tailwind CSS", "MySQL"],
    image: petShop,
    size: [1280, 589],
    alt: "Admin dashboard showing a searchable employee table filled with sample data",
    github: "https://github.com/okto16/Pet-Shop",
  },
];

export const moreProjects = [
  {
    title: "Library App",
    period: "July 2024",
    description: "A web-based library management system.",
    goal: "Keep books, members, publishers and lending records in one place.",
    contribution:
      "Built the catalog, member, publisher and lending modules with server-side data tables, and a dashboard that charts loans and returns.",
    stack: ["Laravel", "Vue.js", "Bootstrap", "YajraTable"],
    image: library,
    size: [1280, 620],
    alt: "Library dashboard with totals, a publisher chart and a monthly loans and returns chart",
    github: "https://github.com/okto16/Library",
  },
  {
    title: "Qwords Landing Page Redesign",
    period: "November 2023 – December 2023",
    description: "The final project of my project-based internship at Qwords.",
    goal: "Improve the UI/UX and responsiveness of a cloud hosting landing page.",
    contribution: "Redesigned the page in React with reusable DaisyUI components.",
    stack: ["React", "DaisyUI", "Tailwind CSS", "Laravel"],
    image: qwords,
    size: [790, 379],
    alt: "Redesigned Qwords landing page with an orange cloud hosting hero",
    github: "https://github.com/okto16/Rakamin-Qwords",
  },
  {
    title: "Fertilizer Kiosk System",
    period: "July 2023 – September 2023",
    description: "A web-based information system for a local fertilizer kiosk, and my undergraduate thesis.",
    goal: "Move product sales, orders and quota checks for the Bagas Tani kiosk online.",
    contribution:
      "Built the product catalog, cart, Midtrans payment and transaction history, with an admin area for products, orders, quotas and reports.",
    stack: ["CodeIgniter 3", "PHP", "Bootstrap", "MySQL"],
    image: fertilizerKiosk,
    size: [790, 375],
    alt: "Kiosk admin page with counters for products, members and incoming orders",
    github: "https://github.com/okto16/web-project-ecommerce",
  },
];

export const education = {
  school: "Universitas Amikom Yogyakarta",
  degree: "Bachelor of Information Systems (S.Kom.)",
  period: "September 2019 – September 2023",
  gpa: "3.47 / 4.00",
  thesis: "Web-Based Information System for the Bagas Tani Fertilizer Kiosk",
};

export const certifications = [
  {
    title: "Private Class: Fullstack Laravel & VueJS Class Program",
    issuer: "PT Talenta Sinergi Grup",
    date: "September 2024",
  },
  {
    title: "Fullstack Developer Project-Based Internship Program",
    issuer: "Qwords Indonesia",
    date: "December 2023",
  },
  {
    title: "Cloud Practitioner Essentials (AWS Cloud Fundamentals)",
    issuer: "Dicoding Indonesia",
    date: "November 2023",
  },
  {
    title: "JavaScript Programming Fundamentals",
    issuer: "Dicoding Indonesia",
    date: "October 2023 – October 2026",
    url: "https://www.dicoding.com/certificates/1RXYEY171ZVM",
  },
];
