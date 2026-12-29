/**
 * Central Portfolio Data Configuration for Rupam Ghosh
 * Strictly aligned with Rupam_Ghosh_MERN_Stack_Developer_Professional.pdf,
 * verified GitHub repositories, and inspected local practice modules.
 */

export const personalInfo = {
  name: "Rupam Ghosh",
  role: "MERN Stack Web Developer | Entry-Level",
  shortRole: "MERN Stack Developer",
  status: "Open to Entry-Level MERN Stack Roles",
  location: "Kolkata, West Bengal, India",
  phone: "+91 94758 87833",
  phoneHref: "tel:+919475887833",
  email: "rupamghosh175@gmail.com",
  github: "https://github.com/codebyrupam",
  linkedin: "https://linkedin.com/in/rupam-ghosh-7293a5279",
  portfolioUrl: "https://my-portfolio-sigma-one-k8ehr1xzlo.vercel.app/",
  portfolioRepo: "https://github.com/codebyrupam/my-portfolio",
  resumePath: "/resume.pdf",
  resumeDownloadName: "Rupam_Ghosh_MERN_Stack_Developer.pdf",
  summary:
    "Computer Science & Technology diploma graduate with hands-on experience building full-stack and frontend web applications. Worked with React, Node.js, Express and MongoDB on projects involving REST APIs, authentication, product management and e-commerce workflows. Seeking an entry-level MERN Stack Developer role to contribute to practical web application development.",
  aboutParagraphs: [
    "Computer Science & Technology diploma graduate with hands-on experience building full-stack and frontend web applications. Worked with React, Node.js, Express and MongoDB on projects involving REST APIs, authentication, product management and e-commerce workflows.",
    "My primary focus is full-stack web development using the MERN ecosystem—building practical interfaces in React, designing structured Express REST APIs, integrating MongoDB Atlas with Mongoose, and handling authentication, uploads, and email workflows.",
    "I completed my Diploma in Computer Science & Technology in 2026 (85%) from Abacus Institute of Engineering and Management and gained practical frontend exposure during my internship at NexCent Ecommerce. I am seeking an entry-level MERN Stack Developer role to contribute to practical web application development."
  ],
  languages: ["Bengali", "Hindi", "English"],
  highlights: [
    { label: "Diploma CST", value: "2026 (85%)" },
    { label: "Primary Stack", value: "MERN" },
    { label: "Experience", value: "NexCent Intern" },
    { label: "Location", value: "Kolkata, India" }
  ]
};

/**
 * Technical skills clearly distinguishing technologies used in completed projects
 * from additional topics being practiced/learned. No fake percentages or ratings.
 */
export const skillGroups = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Used in React storefronts, full-stack UI, and responsive layouts",
    status: "Used in Projects",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js",
      "Tailwind CSS",
      "React Router",
      "React Hooks",
      "Context API",
      "Responsive Web Design"
    ]
  },
  {
    id: "backend",
    title: "Backend",
    description: "REST API design, authentication, and server-side validation",
    status: "Used in Projects",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "CRUD Operations",
      "JWT Authentication",
      "bcryptjs",
      "Role-Based Access Control"
    ]
  },
  {
    id: "database",
    title: "Database & Integrations",
    description: "Persistence, API clients, media storage, and transactional email",
    status: "Used in Projects",
    items: [
      "MongoDB Atlas",
      "Mongoose",
      "Axios",
      "Cloudinary",
      "Multer",
      "Nodemailer",
      "LocalStorage"
    ]
  },
  {
    id: "tools",
    title: "Development Tools",
    description: "Version control, build tooling, deployment, and basic UI hand-off",
    status: "Used in Projects",
    items: [
      "Git",
      "GitHub",
      "Visual Studio Code",
      "Vite",
      "Vercel",
      "Render",
      "Figma (basic)"
    ]
  },
  {
    id: "other",
    title: "Other Programming",
    description: "Core programming languages and CS fundamentals from coursework and projects",
    status: "Coursework & Projects",
    items: [
      "Java",
      "Python (basic)",
      "Object-Oriented Programming",
      "Data Structures"
    ]
  },
  {
    id: "learning",
    title: "Additional Practice / Currently Learning",
    description: "Standalone practice modules and ongoing full-stack exploration",
    status: "Currently Practicing",
    isLearning: true,
    items: [
      "Next.js",
      "TypeScript",
      "Docker",
      "Redis",
      "Socket.IO",
      "OTP & Email Verification",
      "Payment Gateway Integration",
      "Redux Toolkit"
    ]
  }
];

/**
 * Additional Development Practice modules inspected from local workspace folders.
 * Presented honestly as focused practice exercises, not production applications.
 */
export const practiceModules = [
  {
    title: "Authentication & Authorization",
    modules: ["Authentication", "GoogleAuth"],
    summary:
      "JWT signup and login APIs with bcrypt password hashing, Joi validation, Mongoose user models, and a React Google OAuth practice app.",
    tags: ["JWT", "bcrypt", "Joi", "OAuth"],
    icon: "ShieldCheck"
  },
  {
    title: "Express Routing & REST APIs",
    modules: ["createServer", "firstcls", "Express.js", "DataSend"],
    summary:
      "Node.js HTTP server basics, ES module practice, Express 5 routing, EJS server-rendered views, and form submission handling with Mongoose.",
    tags: ["Node.js", "Express 5", "EJS"],
    icon: "Server"
  },
  {
    title: "CRUD Operations",
    modules: ["CRUD (Backend + Frontend)"],
    summary:
      "Standalone React + Axios frontend connected to an Express and Mongoose REST backend implementing full create, read, update, and delete flows.",
    tags: ["React", "Axios", "Mongoose"],
    icon: "Database"
  },
  {
    title: "Email & OTP Workflows",
    modules: ["EmailSend", "Otp-Send"],
    summary:
      "Transactional email sending with SendGrid and SMS OTP generation routes built with Express and Twilio.",
    tags: ["SendGrid", "Twilio", "Express"],
    icon: "Mail"
  },
  {
    title: "File Uploads",
    modules: ["FileUpload"],
    summary:
      "Multipart image upload workflow using Multer middleware, Cloudinary cloud storage, EJS forms, and MongoDB metadata records.",
    tags: ["Multer", "Cloudinary", "MongoDB"],
    icon: "UploadCloud"
  },
  {
    title: "Payment Gateway Integration",
    modules: ["Paymentgateway"],
    summary:
      "Express backend and React frontend practicing Razorpay order creation, payment flow structure, and MongoDB storage.",
    tags: ["Razorpay", "Express", "React"],
    icon: "CreditCard"
  },
  {
    title: "Socket.IO",
    modules: ["Socketlo"],
    summary:
      "Real-time bidirectional messaging experiment combining Express 5, EJS templates, and Socket.IO event listeners.",
    tags: ["Socket.IO", "WebSockets", "EJS"],
    icon: "Zap"
  },
  {
    title: "Next.js",
    modules: ["NextJs/firstcls", "NextJs/todo-app"],
    summary:
      "App Router fundamentals and a Next.js 16 todo practice app integrating Axios and Mongoose.",
    tags: ["Next.js", "App Router", "React 19"],
    icon: "Layers"
  },
  {
    title: "TypeScript",
    modules: ["Typescript/firstcls"],
    summary:
      "Introductory TypeScript setup with tsconfig.json, type definitions, and tsx watch scripts for running typed Node code.",
    tags: ["TypeScript", "tsx"],
    icon: "FileCode2"
  },
  {
    title: "Docker",
    modules: ["DockerTute/Node-Docker"],
    summary:
      "Containerizing a Node.js Express service with a custom Dockerfile, dependency layer copying, and exposed port configuration.",
    tags: ["Docker", "Dockerfile", "Node.js"],
    icon: "Container"
  },
  {
    title: "Redis",
    modules: ["redis-docker/otp-send"],
    summary:
      "Running Redis 7 Alpine via Docker Compose with AOF persistence and persistent volumes, connected from Express using ioredis.",
    tags: ["Redis", "ioredis", "Docker Compose"],
    icon: "Cpu"
  }
];

export const experienceData = [
  {
    role: "Web Development Intern",
    company: "NexCent Ecommerce",
    type: "Internship",
    responsibilities: [
      "Assisted with responsive e-commerce page layouts and frontend UI using HTML, CSS and JavaScript.",
      "Supported page styling and used Git/GitHub for source-code management."
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Git", "GitHub"]
  }
];

export const projectsData = [
  {
    id: "debi-paints",
    title: "Debi Paints",
    subtitle: "MERN E-Commerce Application",
    category: "Full Stack",
    projectType: "Full-Stack MERN",
    featured: true,
    image: "/projects/debi-paints.png",
    imageAlt: "Debi Paints e-commerce storefront showing paint products with prices, color options, and search bar",
    summary:
      "Full-stack paint e-commerce web application built for a local paint shop. Handles color and size variants with independent prices and stock, bulk quantity selection on one screen, Cash-on-Delivery checkout, customer order tracking, and role-based admin management.",
    highlights: [
      "Product catalog with color + size variants, search, category filter, and bulk quantity picker",
      "JWT authentication, bcryptjs password hashing, and forgot/reset password flow via expiring email links",
      "Cash-on-Delivery checkout, customer order management, and live order status tracking",
      "Admin-only product and order management with up to 6 Cloudinary image uploads per product",
      "Server-side price & stock validation with atomic stock reservation and automatic restock on cancellation",
      "Automated email notifications via Nodemailer for order confirmation, delivery, and cancellation"
    ],
    deploymentNote:
      "Frontend is hosted on Vercel and the Express API runs on Render's free tier, so the first request after inactivity may take up to a minute to wake up.",
    architecture: {
      layers: [
        { label: "Frontend", value: "React 19, Vite, Tailwind CSS 4, React Router 7, Axios" },
        { label: "Backend", value: "Node.js, Express 5, JWT, bcryptjs, Multer, Nodemailer" },
        { label: "Database & Media", value: "MongoDB Atlas (Mongoose) & Cloudinary image storage" },
        { label: "Hosting", value: "Vercel (frontend) & Render (backend API)" }
      ],
      endpoints: [
        "POST /api/auth/register · POST /api/auth/login · GET /api/auth/profile",
        "POST /api/auth/forgot-password · PUT /api/auth/reset-password/:token",
        "GET /api/products?search= · GET /api/products/:id · POST/PUT/DELETE /api/products (Admin)",
        "POST /api/upload (Admin, up to 6 images to Cloudinary)",
        "POST /api/orders · GET /api/orders/my · GET /api/orders (Admin) · PUT /api/orders/:id/status"
      ]
    },
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Cloudinary",
      "Nodemailer"
    ],
    githubUrl: "https://github.com/codebyrupam/mern-paint-shop",
    demoUrl: "https://mern-paint-shop.vercel.app/"
  },
  {
    id: "technova-store",
    title: "TechNova Store",
    subtitle: "Electronics E-Commerce Storefront",
    category: "Frontend",
    projectType: "Frontend Only",
    featured: false,
    summary:
      "Responsive dark-themed electronics storefront built purely on the frontend with React 19, React Router, and Context API. Uses local product data and browser LocalStorage for cart persistence, with simulated checkout confirmation.",
    highlights: [
      "Product listing, live search by name or description, category filtering, and detail pages",
      "Persistent shopping cart managed via Context API and saved to LocalStorage",
      "Quantity controls, validated checkout form, and payment option UI (COD, UPI, Card)",
      "Client-side simulated order confirmation — no backend API or database connected"
    ],
    architecture: {
      layers: [
        { label: "Frontend", value: "React 19, Vite 8, Tailwind CSS 4, React Router 7, Lucide React" },
        { label: "State & Storage", value: "React Context API (`CartContext`) persisted in LocalStorage" },
        { label: "Scope Note", value: "Frontend demo only — local product catalog and simulated order flow" }
      ],
      endpoints: [
        "/  — Product Listing with search & category filters",
        "/product/:id  — Product detail view",
        "/cart  — Shopping cart with quantity controls",
        "/checkout  — Validated checkout form",
        "/order-confirmation  — Simulated confirmation summary"
      ]
    },
    techStack: ["React 19", "Vite", "Tailwind CSS", "React Router", "Context API"],
    githubUrl: "https://github.com/codebyrupam/TechNova-Store",
    demoUrl: null
  },
  {
    id: "student-information-system",
    title: "Student Information System",
    subtitle: "Menu-Driven Student Record Manager",
    category: "Java",
    projectType: "Console Application",
    featured: false,
    summary:
      "Java console application demonstrating Object-Oriented Programming and custom Data Structures. Stores student records in a Linked List and supports fast ID-based lookup using a Binary Search Tree alongside sequential Linked List search.",
    highlights: [
      "Add and view student records (ID, name, department, grade) via an interactive menu",
      "Encapsulated Student model with private fields, constructor, getters, and setters",
      "Student ID lookup implemented with both Linked List traversal and Binary Search Tree",
      "Built in core Java without external libraries or database persistence"
    ],
    architecture: {
      layers: [
        { label: "Language", value: "Java (core console application)" },
        { label: "Data Structures", value: "Custom Linked List (`StudentLinkedList`) & Binary Search Tree (`StudentBST`)" },
        { label: "OOP Focus", value: "Classes, objects, encapsulation, modular menu loop" }
      ]
    },
    techStack: ["Java", "OOP", "Linked List", "Binary Search Tree"],
    githubUrl: "https://github.com/codebyrupam/Student_Information_System_Java",
    demoUrl: null
  },
  {
    id: "library-management-system",
    title: "Library Management System",
    subtitle: "CLI Book Inventory with File Persistence",
    category: "Java",
    projectType: "Console Application",
    featured: false,
    summary:
      "Command-line library management application in Java supporting full book lifecycle operations, availability tracking for borrowing and returning, and persistent storage using File I/O (`books.txt`).",
    highlights: [
      "Add, view, edit, and remove books with title, author, ISBN, genre, and availability status",
      "Search catalog by title or author and toggle borrow/return availability",
      "Persistent data storage across runs via `BookFileHandler` reading and writing `books.txt`",
      "Structured across `Book`, `Library`, `BookFileHandler`, and `LibraryApp` classes"
    ],
    architecture: {
      layers: [
        { label: "Language", value: "Java (CLI application)" },
        { label: "Collections & Storage", value: "`ArrayList<Book>` and text-file persistence (`books.txt`)" },
        { label: "Classes", value: "`Book.java`, `Library.java`, `BookFileHandler.java`, `LibraryApp.java`" }
      ]
    },
    techStack: ["Java", "OOP", "ArrayList", "File I/O"],
    githubUrl: "https://github.com/codebyrupam/LIBRARY-MANAGEMENT-SYSTEM",
    demoUrl: null
  },
  {
    id: "employee-management-system",
    title: "Employee Management System",
    subtitle: "Console CRUD Application",
    category: "Java",
    projectType: "Console Application",
    featured: false,
    summary:
      "Menu-driven Java console application implementing CRUD operations on employee records (ID, name, department, salary) using `ArrayList` and `Scanner`.",
    highlights: [
      "Add new employee records with ID, name, department, and salary",
      "View employee details by ID",
      "Update existing employee name, department, and salary",
      "Delete employee records safely through an interactive console menu"
    ],
    architecture: {
      layers: [
        { label: "Language", value: "Java (JDK 8+)" },
        { label: "Collections", value: "`ArrayList<Employee>` with `Scanner` CLI input" },
        { label: "Scope Note", value: "In-memory storage during program execution" }
      ]
    },
    techStack: ["Java", "OOP", "ArrayList", "Scanner"],
    githubUrl: "https://github.com/codebyrupam/Employee_Management_System",
    demoUrl: null
  },
  {
    id: "forecastify-python",
    title: "Forecastify",
    subtitle: "Weather Forecast Application",
    category: "Python",
    projectType: "Desktop GUI & CLI",
    featured: false,
    summary:
      "Python weather application with both a CLI script and a CustomTkinter desktop GUI that fetches current weather conditions from the OpenWeatherMap API and includes 7-day forecast lookup support via the One Call endpoint.",
    highlights: [
      "Displays current temperature, condition description, humidity, and wind speed",
      "Desktop GUI (`weather_gui.py`) built with CustomTkinter, Pillow, and Matplotlib",
      "CLI version (`Weather Forecast App.py`) accepting city names with metric units",
      "7-day forecast query implemented via OpenWeatherMap One Call API (requires compatible API key plan)"
    ],
    architecture: {
      layers: [
        { label: "Language", value: "Python 3.8+" },
        { label: "API", value: "OpenWeatherMap REST API (`requests`)" },
        { label: "GUI Libraries", value: "CustomTkinter, Pillow, Matplotlib" }
      ]
    },
    techStack: ["Python", "OpenWeatherMap API", "CustomTkinter", "Requests", "Matplotlib"],
    githubUrl: "https://github.com/codebyrupam/Forecastify-Python",
    demoUrl: null
  },
  {
    id: "personal-portfolio",
    title: "Personal Developer Portfolio",
    subtitle: "Responsive Recruiter-Ready Portfolio",
    category: "Frontend",
    projectType: "Web Application",
    featured: false,
    summary:
      "Responsive dark-themed portfolio built with React, Vite, and Tailwind CSS to present verified projects, technical skills, internship experience, education, and downloadable CV.",
    highlights: [
      "Data-driven component structure powered by a central `portfolioData.js` module",
      "Project category filtering, detailed architecture modals, and accessible mobile navigation",
      "Keyboard focus indicators, skip-to-content link, reduced-motion support, and direct CV download",
      "Includes automated browser testing script (`tests/browserTest.js`) using `puppeteer-core`"
    ],
    architecture: {
      layers: [
        { label: "Frontend", value: "React 18, Vite 5, Tailwind CSS 3, Lucide React" },
        { label: "Testing", value: "Automated Chromium test script with `puppeteer-core`" },
        { label: "Deployment", value: "Hosted on Vercel" }
      ]
    },
    techStack: ["React.js", "Vite", "Tailwind CSS", "JavaScript"],
    githubUrl: "https://github.com/codebyrupam/my-portfolio",
    demoUrl: "https://my-portfolio-sigma-one-k8ehr1xzlo.vercel.app/"
  }
];

export const educationData = [
  {
    degree: "Diploma in Computer Science & Technology",
    institution: "Abacus Institute of Engineering and Management",
    year: "2026",
    score: "85%",
    status: "Completed",
    primary: true
  },
  {
    degree: "Higher Secondary (Class XII)",
    institution: "Sijna Ujna Pancha Para High School",
    year: "2023",
    score: null,
    status: "Completed",
    primary: false
  },
  {
    degree: "Secondary (Class X)",
    institution: "Sijna Ujna Pancha Para High School",
    year: "2021",
    score: null,
    status: "Completed",
    primary: false
  }
];
