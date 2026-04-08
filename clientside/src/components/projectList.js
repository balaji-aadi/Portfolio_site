export const project = [
  {
    id: 1,
    majorProjectImg: "project1.png",
    majorProjectTitle: "CUSTOMER RELATIONSHIP MANAGEMENT(CRM) ",
    majorProjectDesc:
      "Analyzed and maintained a CRM system with features like adding quotations, a drag-and-drop leads board, and branch user contact management, increasing user efficiency by 25% . Optimized performance using React.js techniques including useMemo, useCallback, and lodash debouncing to ensure a smooth user experience, resulting in a 20% faster load time.",
    githubLinkMajor: "https://github.com/balaji-aadi",
    majorProjectLiveLink1: "https://demo.nablean.com/",
    majorProjectLiveLink2: "https://demo.nablean.com/",
    LoginDetails: "Email : info@nableinvent.com || Password : India@123",

    minorProjectImg1: "project3.png",
    minorProjectTitle1: "HORSE MANAGEMENT (EQI5) ‑ RIDING SCHOOL MODULE",
    githubLinkMinor1: "https://github.com/balaji-aadi",
    minorProjectLiveLink1: "https://eqi5.com/",
    minorProjectLiveLink2: "https://eqi5.com/",
    LoginDetails2: "Email : info@nableinvent.com || Password : India@123",

    minorProjectImg2: "blog1.png",
    minorProjectTitle2: "Blog Website",
    githubLinkMinor2: "https://github.com/balaji-aadi/BlogWebiste.git",
    minorProjectLiveLink3: "https://youtu.be/ETeco6aeAEo",
    minorProjectLiveLink4: "https://youtu.be/ETeco6aeAEo",
  }
];

export const modernProjects = [
  {
    id: "1-crm",
    title: "CRM SYSTEM",
    objective: "Streamline sales workflows, lead tracking, and automated quotations in a unified high-performance interface.",
    tags: "REACT.JS • CRM • PERFORMANCE",
    media: "project1.png",
    summary: "A robust enterprise solution designed to manage complex customer relationships and internal sales pipelines with zero-lag interactions.",
    highlights: [
      {
        title: "Dynamic Leads Board",
        description: "Implemented a high-performance drag-and-drop leads board, allowing sales teams to move opportunities through custom pipelines with instant state synchronization.",
        media: "project1.png"
      },
      {
        title: "Automated Quotation Engine",
        description: "Built a modular quotation engine that generates professional PDFs based on real-time inventory and pricing data, reducing manual entry time by 60%.",
        media: "project1.png"
      }
    ],
    challenges: [
      {
        title: "Data Synchronization Lag",
        description: "The primary challenge was managing thousands of lead updates without blocking the UI thread. I resolved this using Lodash debouncing and strategic useMemo/useCallback optimizations.",
        media: "Blog website finalvideo.mp4" // Demo video behavior
      }
    ],
    security: [
      {
        title: "RBAC & JWT Authorization",
        description: "Implemented a strict Role-Based Access Control (RBAC) system using JWT tokens and secure cookie storage to ensure branch users only access their specific localized data.",
        media: "admin.png"
      }
    ],
    systemDesign: "The architecture follows a micro-services mindset with a clean separation between the Lead Management engine and the Financial/Quotation module. State is centralized yet optimized using context-splitting.",
    devops: "Docker-compose is used for consistent local development and staging environments. Production is managed via PM2 for zero-downtime reloads and Nginx for secure SSL termination.",
    specs: [
      "React.js Interface",
      "Node.js API",
      "MongoDB Database",
      "PDF Kit for Quotes",
      "PM2 for Process Mgmt"
    ],
    links: { live: "https://demo.nablean.com/", github: "https://github.com/balaji-aadi" },
    loginDetails: "Email: info@nableinvent.com || Password: India@123"
  },
  {
    id: "1-horse",
    title: "HORSE MANAGEMENT",
    objective: "Digitize riding school operations and wellness records for equine care centers.",
    tags: "WEB APP • MANAGEMENT SYSTEM",
    media: "project3.png",
    summary: "EQI5 Riding School module allowing seamless management of horse profiles, riding schedules, and more.",
    specs: [
      "React.js UI",
      "Node.js API",
      "Cloud Health Records"
    ],
    links: { live: "https://eqi5.com/", github: "https://github.com/balaji-aadi" },
    loginDetails: "Email: info@nableinvent.com || Password: India@123"
  },
  {
    id: "1-blog",
    title: "BLOG PLATFORM",
    objective: "Create a fast, SEO-friendly reading experience for content creators.",
    tags: "CONTENT MANAGEMENT • UI/UX",
    media: "Blog website finalvideo.mp4",
    summary: "A modern blog application prioritizing an intuitive reading and writing experience with integrated video sharing.",
    specs: [
      "React Frontend",
      "Cloudinary for Media",
      "Mongoose Schema Validation"
    ],
    links: { live: "https://youtu.be/ETeco6aeAEo", github: "https://github.com/balaji-aadi/BlogWebiste.git" },
    loginDetails: null
  },
  {
    id: "2-ecommerce",
    title: "ECOMMERCE WEB",
    objective: "Engineered a high-performance transactional flow for modern retail.",
    tags: "ONLINE STORE • FULLSTACK",
    media: "EcommerceWebsite finalvideo.mp4",
    summary: "A fully featured e-commerce application allowing product browsing, responsive cart features, and checkout.",
    highlights: [
      {
        title: "Secure Payment Pipeline",
        description: "Implemented a resilient checkout flow with real-time stock validation and secure payment processing.",
        media: "Ecommerce1.png"
      }
    ],
    specs: [
      "React UI",
      "Redux for Cart State",
      "Express Backend API"
    ],
    links: { live: "https://youtu.be/gx3UHNeHqb8", github: "https://github.com/balaji-aadi/EcommerceWebsite.git" },
    loginDetails: null
  },
  {
    id: "2-admin",
    title: "ADMIN PANEL",
    objective: "Visualize massive data streams for executive decision-making.",
    tags: "MERN STACK • DATA VISUALIZATION",
    media: "AdminDashboard finalvideo.mp4",
    summary: "A robust admin dashboard built on the full MERN stack to manage complex data analytics and visual representation.",
    specs: [
      "MongoDB Aggregation",
      "Chart.js Visualizations",
      "Node.js Data Processing"
    ],
    links: { live: "https://youtu.be/Cp7BjKazGEo", github: "https://github.com/balaji-aadi/AdminDashboard.git" },
    loginDetails: null
  }
];
