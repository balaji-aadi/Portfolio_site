export const modernProjects = [
  {
    id: "crm-system",
    title: "Enterprise CRM Management Platform",
    objective: "Streamline sales workflows, lead tracking, and automated quotations in a unified high-performance interface.",
    subtitle: "A workflow-driven CRM platform designed for multi-branch sales management, quotation automation, pipeline tracking, and team collaboration with scalable dashboard architecture.",
    tags: "CRM • SALES AUTOMATION",
    techStackPills: ["React", "Redux Toolkit", "Node.js", "Express", "PostgreSQL", "JWT Auth", "Docker", "Redis (Planned)"],
    metadata: {
      role: "Full Stack Developer",
      type: "Enterprise SaaS",
      architecture: "Monolithic Modular Architecture",
      status: "Active"
    },
    media: "project1/CRM_video2.mp4",
    isPrivate: true,
    summary: "An enterprise-grade CRM solution designed to manage complex customer relationships and internal sales pipelines with zero-lag interactions and real-time data synchronization.",
    problemStatement: "Modern businesses often struggle to manage distributed sales pipelines, branch-specific operations, lead tracking, and quotation workflows within fragmented systems. This CRM platform was designed to centralize sales operations, improve workflow visibility, and provide scalable administrative tooling for multi-branch organizations.",
    highlights: [
      {
        title: "Multi-Branch CRM Management",
        description: "Designed a centralized branch management architecture allowing organizations to independently manage localized operations while maintaining unified reporting and administrative oversight. Implemented branch-level filtering, user segmentation, and scalable dashboard routing for modular business expansion.",
        media: ["project1/hb1.png", "project1/hb2.png", "project1/hb3.png"]
      },
      {
        title: "High-Performance Kanban Pipeline",
        description: "Built an interactive drag-and-drop Kanban pipeline system for lead management and workflow visualization. Optimized state synchronization and component rendering to maintain responsive interactions during frequent pipeline updates.",
        media: ["project1/hl1.mp4"]
      },
      {
        title: "Sales & Quotation Engine",
        description: "Developed a modular quotation workflow system enabling automated sales tracking, customer lead association, and structured quotation generation with reusable form architecture.",
        media: ["project1/hq1.mp4"]
      },
      {
        title: "Activity & Team Collaboration System",
        description: "Integrated calendar-driven activity tracking and task coordination modules to improve internal team visibility and operational management across departments.",
        media: []
      }
    ],
    engineeringHighlights: [
      {
        title: "Optimized Rendering Architecture",
        description: "Reduced unnecessary dashboard re-renders using memoization strategies, modular state separation, and reusable UI composition patterns."
      },
      {
        title: "Modular Component System",
        description: "Built reusable dashboard widgets, dynamic form modules, and scalable layout structures to reduce duplication and simplify feature expansion."
      },
      {
        title: "State Management Strategy",
        description: "Structured global and local state separation using Redux Toolkit for predictable dashboard updates and scalable workflow management."
      },
      {
        title: "Lazy Loading & Route Splitting",
        description: "Implemented route-level lazy loading to improve initial dashboard load performance and optimize resource delivery."
      }
    ],
    challenges: [
      {
        title: "Managing Complex Shared State",
        description: "Handling synchronized updates across dashboards, Kanban pipelines, and activity systems required careful separation between local UI state and centralized application state.",
        media: []
      },
      {
        title: "Dynamic Form Scalability",
        description: "Designing reusable form modules for multiple CRM workflows while maintaining validation consistency and low component duplication.",
        media: []
      },
      {
        title: "Dashboard Performance",
        description: "Preventing excessive re-renders in data-heavy dashboard sections while maintaining responsive user interactions.",
        media: []
      }
    ],
    architecture: {
      diagram: "Frontend (React) → API Layer (Express) → Authentication Service → PostgreSQL Database → Caching Layer (Planned Redis)",
      layers: [
        { name: "Frontend Layer", description: "Component-driven dashboard architecture with reusable UI systems and centralized state management." },
        { name: "Backend Layer", description: "RESTful API architecture handling lead management, quotations, user authentication, and branch-level data isolation." },
        { name: "Database Layer", description: "Relational schema design for users, leads, branches, quotations, and activities with optimized query relationships." }
      ]
    },
    securityDetails: {
      list: ["JWT-based Authentication", "Protected Route Architecture", "Role-Based Access Control", "Input Validation", "API Authorization Middleware", "Secure Session Handling"],
      explanation: "Implemented role-based authorization middleware to isolate branch-level access and restrict administrative actions based on user permissions."
    },
    performanceOptimization: {
      list: ["Lazy Loading", "Debounced Search", "Optimized Rendering", "Memoization", "Code Splitting", "API Request Optimization", "Pagination Strategy"],
      explanation: "Optimized dashboard rendering by isolating expensive component updates and implementing lazy-loaded route modules."
    },
    futureScaling: [
      "Redis Caching", "WebSocket Realtime Notifications", "Microservice Migration", "Queue-Based Email Processing", "CDN Asset Optimization", "Server-Side Pagination", "Horizontal Scaling"
    ],
    learnings: "This project significantly improved my understanding of scalable frontend architecture, workflow-driven system design, state management tradeoffs, and enterprise dashboard engineering.",
    videoWalkthrough: null,
    devops: "Docker-compose for consistent local development. Production managed via PM2 for zero-downtime reloads and Nginx for secure SSL termination.",
    specs: ["React.js", "Node.js", "MongoDB", "Tailwind CSS", "PDF Kit"],
    links: { live: null, github: null }
  },
  {
    id: "ess-platform",
    title: "ESS PLATFORM",
    objective: "Centralize HR operations, high-precision geofenced attendance, and automated payroll management.",
    subtitle: "Enterprise HRMS platform featuring geofenced attendance tracking and automated payroll logic for large-scale organizations.",
    tags: "MERN STACK • HRMS • PAYROLL",
    techStackPills: ["React.js", "Node.js", "MongoDB", "Geofencing API", "AWS EC2", "JWT", "Tailwind CSS"],
    metadata: {
      role: "Full Stack Developer",
      type: "Enterprise HRMS",
      architecture: "Modular Services Architecture",
      status: "Production-Style Portfolio Project"
    },
    media: "ess_main.png",
    isPrivate: true,
    summary: "A comprehensive Employee Self-Service system featuring geofenced attendance tracking, dynamic payroll calculation, and interactive leave management for large-scale organizations.",
    problemStatement: "Large-scale organizations often struggle with proxy attendance, fragmented HR records, and complex manual payroll calculations. This platform unifies attendance with 100m geofencing accuracy and completely automates tax deductions and performance bonuses.",
    highlights: [
      {
        title: "Geofenced Attendance",
        description: "Implemented 100m geofencing accuracy for attendance marking, preventing proxy attendance and ensuring location-based verification.",
        media: ["ess_geo.png", "ess_map.png"]
      },
      {
        title: "Automated Payroll Logic",
        description: "Developed a complex payroll engine that calculates tax, deductions, and bonuses automatically based on attendance and performance logs.",
        media: ["ess_payroll.png"]
      }
    ],
    engineeringHighlights: [
      {
        title: "High-Precision Location Tracking",
        description: "Engineered a real-time location verification module to ensure employees are within 100m of branches before allowing attendance marking, actively overcoming GPS drift."
      },
      {
        title: "Event-Driven Payroll Pipeline",
        description: "Designed a payroll calculator that aggregates daily attendance, processes tax rules asynchronously, and generates instant immutable payslips."
      }
    ],
    challenges: [
      {
        title: "High-Precision Location Tracking",
        description: "Overcoming GPS drift in urban environments to ensure 100% accuracy in geofenced attendance logs.",
        media: ["ess_gps_logic.png"]
      }
    ],
    architecture: {
      diagram: "Frontend (React) → API Gateway (Node) → HR/Payroll Services → MongoDB Atlas → AWS EC2",
      layers: [
        { name: "Frontend Layer", description: "Mobile-optimized React interface allowing seamless employee check-ins and leave requests." },
        { name: "Backend Layer", description: "Microservice architecture separating HR document management from intensive Finance/Payroll computations." },
        { name: "Database Layer", description: "Document-based storage in MongoDB for flexible employee records and relational-style payroll mapping." }
      ]
    },
    securityDetails: {
      list: ["Biometric Data Security", "Encrypted Pay Data", "Strict RBAC", "MFA Verification"],
      explanation: "Encrypted storage of sensitive employee data and multi-factor authentication specifically mandated for payroll access."
    },
    performanceOptimization: {
      list: ["Geo-caching", "Debounced Location Updates", "Asynchronous Payroll Cron Jobs"],
      explanation: "Optimized mobile location pinging to save employee battery life and offloaded heavy payroll calculations to background cron jobs."
    },
    futureScaling: [
      "AI timesheet anomaly detection", "Multi-region tax compliance modules", "Facial recognition attendance fallback"
    ],
    learnings: "Mastered handling real-time geolocation constraints across different mobile devices while building a robust, fail-safe financial computation engine.",
    devops: "AWS EC2 deployment with auto-scaling groups and MongoDB Atlas for managed database reliability.",
    specs: ["React.js", "Node.js", "MongoDB", "Tailwind CSS", "Geofencing API"],
    links: { live: null, github: null }
  },
  {
    id: "e-delivery-ghana",
    title: "E-DELIVERY",
    objective: "Engineered a high-performance transactional flow for modern retail in Ghana.",
    subtitle: "A localized multi-vendor ecommerce solution featuring optimized delivery routes and integrated Ghanaian payment gateways.",
    tags: "ECOMMERCE • GHANA • PAYMENT GATEWAY",
    techStackPills: ["React", "Node.js", "MongoDB", "Redis", "Hubtel/Slydepay", "Tailwind"],
    metadata: {
      role: "Backend & Frontend Engineer",
      type: "Ecommerce & Logistics",
      architecture: "Event-Driven Architecture",
      status: "Production Ready"
    },
    media: "edelivery_main.png",
    isPrivate: true,
    summary: "A localized ecommerce solution for Ghana, featuring optimized delivery routes, multi-vendor support, and integrated local payment gateways.",
    problemStatement: "The Ghanaian ecommerce market faces unique logistical and payment challenges. This platform bridges the gap by offering localized mobile money integrations (Hubtel/Slydepay) alongside custom delivery routing logic tailored to regional infrastructures.",
    highlights: [
      {
        title: "Localized Payment Pipeline",
        description: "Integrated popular Ghanaian payment gateways for seamless and secure transactions across mobile and web.",
        media: ["edelivery_pay.png"]
      },
      {
        title: "Logistics Optimization",
        description: "Built a custom routing algorithm to manage multi-vendor deliveries across various regions in Ghana.",
        media: ["edelivery_logistic.png"]
      }
    ],
    engineeringHighlights: [
      {
        title: "Transactional Integrity Engine",
        description: "Implemented two-phase commit protocols for order processing to ensure data consistency during payment gateway callbacks."
      },
      {
        title: "Custom Routing Algorithms",
        description: "Developed multi-node routing logic to dynamically group orders from different vendors targeting similar geographical delivery zones."
      }
    ],
    challenges: [
      {
        title: "Network Latency Management",
        description: "Optimizing image loading and API responses to maintain performance on low-bandwidth networks common in some regions.",
        media: ["edelivery_perf.png"]
      }
    ],
    architecture: {
      diagram: "Client Apps → API Gateway → Redis Cache → Order Processing Engine → Hubtel API",
      layers: [
        { name: "Frontend Layer", description: "Progressive Web App (PWA) configured for robust offline caching and low-bandwidth resilience." },
        { name: "Backend Layer", description: "Clustered Node.js processes designed to handle massive concurrent traffic during seasonal sales." },
        { name: "Data & Cache Layer", description: "Redis caching layer reducing main database hits by 70% for product catalogs." }
      ]
    },
    securityDetails: {
      list: ["End-to-end Encryption", "Fraud Detection Algorithms", "Secure Webhooks"],
      explanation: "Ensured transactional integrity via end-to-end encryption for all checkout processes and payload signature verification for payment webhooks."
    },
    performanceOptimization: {
      list: ["Image Compression Pipeline", "Redis Caching", "PWA Offline Mode"],
      explanation: "Aggressively optimized asset delivery to maintain sub-2-second load times on 3G network connections."
    },
    futureScaling: [
      "Dynamic surge pricing algorithms", "Fleet management live-tracking integrations"
    ],
    learnings: "Gained significant experience in building resilient applications for emerging markets where network stability and localized payment logic are critical.",
    devops: "Clustered Node.js processes and Redis caching to handle massive concurrent traffic.",
    specs: ["React.js", "Node.js", "MongoDB", "Tailwind CSS", "Hubtel/Slydepay API"],
    links: { live: null, github: null }
  },
  {
    id: "cash-crop-ghana",
    title: "CASH CROP",
    objective: "Connect Ghanaian farmers directly to consumers through a crop-focused ecommerce platform.",
    subtitle: "Agritech marketplace facilitating direct farm-to-consumer sales with dynamic inventory freshness tracking.",
    tags: "AGRITECH • GHANA • ECOMMERCE",
    techStackPills: ["React", "Node.js", "MongoDB", "DigitalOcean", "Cloudinary"],
    metadata: {
      role: "Full Stack Engineer",
      type: "Agritech Marketplace",
      architecture: "Centralized Monolith",
      status: "Production Ready"
    },
    media: "cashcrop_main.png",
    isPrivate: true,
    summary: "An agritech platform designed for the Ghana market, facilitating the direct sale of crops and agricultural products from farms to end consumers.",
    problemStatement: "Farmers often lose profits to middlemen and struggle with perishable inventory management. Cash Crop provides a direct-to-consumer marketplace with an automated quality assurance flow and dynamic freshness tracking.",
    highlights: [
      {
        title: "Direct Farmer Portal",
        description: "A simplified interface for farmers to list crops, set pricing, and manage inventory directly from their mobile devices.",
        media: ["cashcrop_farm.png"]
      },
      {
        title: "Quality Assurance Flow",
        description: "Implemented a multi-step verification process to ensure the quality and freshness of agricultural products delivered.",
        media: ["cashcrop_qa.png"]
      }
    ],
    engineeringHighlights: [
      {
        title: "Dynamic Expiration System",
        description: "Engineered an inventory lifecycle tracker that automatically prioritizes or discounts perishable crops based on harvest timestamp."
      },
      {
        title: "Low-Friction Mobile UI",
        description: "Designed an incredibly simplified vendor dashboard specifically catered to users with limited digital literacy."
      }
    ],
    challenges: [
      {
        title: "Inventory Freshness Logic",
        description: "Creating a dynamic expiration system that automatically prioritizes or discounts perishable crops based on harvest time.",
        media: ["cashcrop_logic.png"]
      }
    ],
    architecture: {
      diagram: "Farmer UI / Buyer UI → Node.js API → MongoDB Atlas → Cloudinary (Media)",
      layers: [
        { name: "Frontend", description: "Dual-interface React application separating the farmer dashboard from the consumer marketplace." },
        { name: "Backend", description: "Centralized Node.js API managing product lifecycles, user vetting, and transaction histories." }
      ]
    },
    securityDetails: {
      list: ["Farmer Identity Verification", "Fraudulent Listing Prevention", "Secure Uploads"],
      explanation: "Implemented a strict vetting process for sellers to maintain platform trust and prevent fraudulent or unsafe agricultural listings."
    },
    performanceOptimization: {
      list: ["Image Optimization via Cloudinary", "Lazy Loaded Product Grids"],
      explanation: "Offloaded all media processing to Cloudinary to ensure fast loading times for high-resolution crop images."
    },
    futureScaling: [
      "IoT sensor integration for crop tracking", "Automated SMS notification system for farmers without smartphones"
    ],
    learnings: "Deepened knowledge in building accessible tech for non-traditional demographics and handling time-sensitive digital inventory.",
    devops: "DigitalOcean droplets with automated backups to ensure platform continuity.",
    specs: ["React.js", "Node.js", "MongoDB", "Tailwind CSS", "Cloudinary for Images"],
    links: { live: null, github: null }
  },
  {
    id: "groomer-dubai",
    title: "GROOMER APP",
    objective: "Revolutionize pet grooming services in Dubai with a full-fledge ecosystem and live tracking.",
    subtitle: "A real-time service ecosystem connecting Admins, Customers, and Groomers with live van tracking and instant synchronization.",
    tags: "SERVICE APP • DUBAI • LIVE TRACKING",
    techStackPills: ["React Native / React", "Node.js", "Socket.io", "MongoDB", "Kubernetes"],
    metadata: {
      role: "System Architect",
      type: "Real-time Service Ecosystem",
      architecture: "WebSocket-Heavy Microservices",
      status: "Production Ready"
    },
    media: "groomer_main.png",
    isPrivate: true,
    summary: "A comprehensive pet grooming platform for the Dubai market, featuring separate apps for Admins, Customers, and Groomers with real-time van tracking.",
    problemStatement: "Coordinating mobile pet grooming services requires immense logistical precision. This platform solves dispatch chaos by providing real-time GPS tracking of grooming vans and syncing booking states across three independent applications instantly.",
    highlights: [
      {
        title: "Live Van Tracking",
        description: "Integrated real-time GPS tracking using Socket.io, allowing customers to monitor their groomer's arrival time precisely.",
        media: ["groomer_track.png", "groomer_map.mp4"]
      },
      {
        title: "Triple-App Synchronization",
        description: "Seamless state management across three distinct user roles (Admin, Customer, Groomer) with instant notifications.",
        media: ["groomer_roles.png"]
      }
    ],
    engineeringHighlights: [
      {
        title: "Real-time WebSocket Infrastructure",
        description: "Built a robust Socket.io pipeline capable of handling high-frequency GPS ping broadcasts to thousands of active clients without dropping connections."
      },
      {
        title: "Distributed State Sync",
        description: "Engineered a centralized state-machine on the backend that guarantees booking status consistency across Admin, Groomer, and Customer interfaces."
      }
    ],
    challenges: [
      {
        title: "Real-time State Sync",
        description: "Maintaining consistent booking status across all three applications simultaneously during high-demand periods.",
        media: ["groomer_sync.png"]
      }
    ],
    architecture: {
      diagram: "Mobile Apps (Customer/Groomer) ↔ WebSocket Layer ↔ Node.js API ↔ MongoDB / Redis",
      layers: [
        { name: "Real-time Layer", description: "Dedicated WebSocket microservice handling live GPS emissions and instant push notifications." },
        { name: "Transactional Layer", description: "RESTful API responsible for booking logic, payments, and user profile management." },
        { name: "Infrastructure", description: "Kubernetes managed containers ensuring high availability and zero-downtime scaling." }
      ]
    },
    securityDetails: {
      list: ["Verified Service Providers", "Secure WebSocket Connections", "WSS Encryption"],
      explanation: "Mandated strict documentation and background check verifications for all registered groomers, securing all live tracking over WSS."
    },
    performanceOptimization: {
      list: ["Location Throttling", "Socket Connection Pooling", "Geospatial Indexing"],
      explanation: "Optimized MongoDB with 2dsphere indexes for rapid proximity searches and throttled GPS pings to balance accuracy with server load."
    },
    futureScaling: [
      "Dynamic ETA predictions using Google Maps Matrix API", "Automated fleet routing optimizations"
    ],
    learnings: "Acquired deep expertise in managing persistent WebSocket connections at scale and architecting real-time distributed systems.",
    devops: "Kubernetes for managing the multi-container environment and ensuring high availability.",
    specs: ["React.js", "Node.js", "MongoDB", "Tailwind CSS", "Socket.io"],
    links: { live: null, github: null }
  },
  {
    id: "outbox-gym-dubai",
    title: "OUTBOX GYM",
    objective: "Transform gym management and trainer scheduling for the Dubai fitness market.",
    subtitle: "A premium gym management platform featuring complex trainer scheduling matrices and visual member progress analytics.",
    tags: "FITNESS • DUBAI • TRACKING",
    techStackPills: ["React.js", "Node.js", "MongoDB", "Chart.js", "Vercel"],
    metadata: {
      role: "Full Stack Engineer",
      type: "Fitness SaaS",
      architecture: "Monolithic Application",
      status: "Production Ready"
    },
    media: "outbox_main.png",
    isPrivate: true,
    summary: "A premium gym management application for Dubai, offering personal trainer booking, workout tracking, and live location services for mobile training.",
    problemStatement: "Managing multiple trainer schedules across various branches often results in double-booking and inefficient resource allocation. Outbox Gym provides a centralized scheduling matrix and dynamic pricing engine to maximize operational efficiency.",
    highlights: [
      {
        title: "Trainer Scheduling Matrix",
        description: "A complex calendar system for managing multiple trainer schedules and avoiding double-booking across different gym branches.",
        media: ["outbox_calendar.png"]
      },
      {
        title: "Member Progress Analytics",
        description: "Built-in workout logger with visual progress charts to help members track their fitness journey in Dubai.",
        media: ["outbox_stats.png"]
      }
    ],
    engineeringHighlights: [
      {
        title: "Conflict-Free Calendar Algorithm",
        description: "Developed a sophisticated booking engine that cross-references trainer availability, branch operating hours, and member overlapping constraints in real-time."
      },
      {
        title: "Dynamic Pricing Logic Engine",
        description: "Implemented a flexible pricing system calculating costs based on peak vs off-peak hours and seasonal packages dynamically."
      }
    ],
    challenges: [
      {
        title: "Dynamic Pricing Logic",
        description: "Implementing a flexible pricing system for peak vs off-peak training sessions and seasonal Dubai fitness packages.",
        media: ["outbox_pricing.png"]
      }
    ],
    architecture: {
      diagram: "React Dashboard → RESTful Express API → MongoDB Atlas",
      layers: [
        { name: "Frontend", description: "High-performance React application heavily utilizing Chart.js for interactive member analytics." },
        { name: "Backend", description: "Node.js server handling complex date-time algorithms and payment processing." }
      ]
    },
    securityDetails: {
      list: ["Member Privacy Protection", "Health Data Encryption", "Secure JWT Sessions"],
      explanation: "Secured personal health, weight logs, and fitness data using industry-standard encryption protocols and strict access controls."
    },
    performanceOptimization: {
      list: ["Aggregated Chart Data", "Memoized Calendar Views"],
      explanation: "Utilized MongoDB aggregation pipelines to format historical workout data efficiently before sending to the frontend rendering charts."
    },
    futureScaling: [
      "Wearable device integrations (Apple Health / Fitbit)", "Automated AI workout recommendations"
    ],
    learnings: "Mastered complex date-time manipulation across timezones and built highly interactive, data-heavy calendar interfaces.",
    devops: "Vercel for frontend hosting and Render for backend services with CI/CD pipelines.",
    specs: ["React.js", "Node.js", "MongoDB", "Tailwind CSS", "Chart.js"],
    links: { live: null, github: null }
  },
  {
    id: "khayate-tailor-dubai",
    title: "KHAYATE APP",
    objective: "Modernize bespoke tailoring with an integrated platform for customers and master tailors in Dubai.",
    subtitle: "A digital tailoring vault and 3D configuration platform allowing bespoke garment customization and precise measurement tracking.",
    tags: "TAILORING • DUBAI • ECOMMERCE",
    techStackPills: ["React.js", "Node.js", "MongoDB", "Framer Motion", "AWS S3"],
    metadata: {
      role: "Frontend & UI/UX Engineer",
      type: "Bespoke Ecommerce",
      architecture: "Component-Based Configurator",
      status: "Production Ready"
    },
    media: "khayate_main.png",
    isPrivate: true,
    summary: "A dedicated tailoring application for the Dubai market, allowing users to customize garments and for tailors to manage measurements and orders efficiently.",
    problemStatement: "Bespoke tailoring relies heavily on manual measurement books and subjective design choices. Khayate digitizes the entire process, offering a visual design configurator for clients and a digital measurement vault for master tailors.",
    highlights: [
      {
        title: "Custom Design Configurator",
        description: "Interactive UI for customers to select fabrics, collar styles, and cuff designs for their bespoke garments.",
        media: ["khayate_config.png"]
      },
      {
        title: "Measurement Management",
        description: "A digital vault for storing customer measurements with historical tracking for precise future orders.",
        media: ["khayate_meas.png"]
      }
    ],
    engineeringHighlights: [
      {
        title: "Interactive UI Configurator",
        description: "Built a complex, layered rendering component that instantly visualizes selected fabrics and design cuts using optimized overlapping image assets."
      },
      {
        title: "Digital Measurement Vault",
        description: "Designed a secure schema to store precise historical measurement data, allowing tailors to track client body changes over time."
      }
    ],
    challenges: [
      {
        title: "Visualizing Bespoke Details",
        description: "Ensuring the UI accurately represents complex fabric textures and design choices for high-end garments.",
        media: ["khayate_ui.png"]
      }
    ],
    architecture: {
      diagram: "React Configurator → API Gateway → Document Store (Measurements) & Blob Storage (Textures)",
      layers: [
        { name: "Frontend", description: "Heavily animated React interface utilizing Framer Motion for premium user interactions." },
        { name: "Backend", description: "Node API handling order workflows, QR generation, and measurement versioning." }
      ]
    },
    securityDetails: {
      list: ["Order Authentication", "QR-Code Tracking", "Encrypted Measurements"],
      explanation: "Implemented a QR-code based order tracking and handover system to guarantee secure delivery of high-value custom clothing."
    },
    performanceOptimization: {
      list: ["Texture Image Preloading", "Component Memoization"],
      explanation: "Preloaded heavy fabric texture maps to ensure the 3D configurator switches styles instantly without network lag."
    },
    futureScaling: [
      "AR Body scanning integration", "Automated fabric cutting machine APIs"
    ],
    learnings: "Refined skills in managing complex UI states for product configurators and delivering a highly polished, premium visual experience.",
    devops: "Managed MongoDB instances for reliable storage of complex garment configuration data.",
    specs: ["React.js", "Node.js", "MongoDB", "Tailwind CSS", "Framer Motion"],
    links: { live: null, github: null }
  },
  {
    id: "erp-realestate-dubai",
    title: "REALESTATE ERP",
    objective: "Manage massive property portfolios and sales cycles for Dubai's real estate leaders.",
    subtitle: "High-performance enterprise ERP system designed for large-scale property leasing, inventory, and financial workflows.",
    tags: "REACT.JS • SQL • NODE.JS • ERP",
    techStackPills: ["React.js", "Node.js", "Express", "Azure SQL", "Azure App Services"],
    metadata: {
      role: "Lead Full Stack Developer",
      type: "Enterprise ERP",
      architecture: "Relational Services Architecture",
      status: "Production Ready"
    },
    media: "erp_main.png",
    isPrivate: true,
    summary: "A high-performance ERP system built with React and SQL for the Dubai real estate market, handling large-scale property selling, leasing, and financial workflows.",
    problemStatement: "Managing thousands of high-value property listings requires immense data integrity and complex cross-table reporting. This ERP system automates the complete sales pipeline, enforces financial audit trails, and synchronizes inventory in real-time.",
    highlights: [
      {
        title: "Property Inventory Engine",
        description: "A robust system managing thousands of listings with real-time status updates and cross-platform synchronization.",
        media: ["erp_inv.png", "erp_props.png"]
      },
      {
        title: "Sales Pipeline Automation",
        description: "Automated workflows for lead qualification, property viewings, and contract generation specifically for Dubai real estate laws.",
        media: ["erp_sales.png"]
      }
    ],
    engineeringHighlights: [
      {
        title: "SQL Performance Tuning",
        description: "Optimized complex relational queries indexing massive property datasets to ensure sub-second report generation for brokers."
      },
      {
        title: "Automated Contract Generation",
        description: "Integrated automated PDF contract generation workflows incorporating dynamic clauses based on specific property leasing conditions."
      }
    ],
    challenges: [
      {
        title: "SQL Performance Tuning",
        description: "Optimizing complex relational queries for massive property datasets to ensure sub-second report generation.",
        media: ["erp_query.png"]
      }
    ],
    architecture: {
      diagram: "React Admin Panels → Enterprise Node API → Azure SQL Database",
      layers: [
        { name: "Frontend", description: "Data-dense React dashboards heavily optimized with virtualized lists and complex data-grid components." },
        { name: "Backend", description: "Node.js services strictly enforcing transactional integrity and generating comprehensive financial audits." },
        { name: "Database", description: "Azure SQL utilizing advanced indexing, stored procedures, and strict relational constraints." }
      ]
    },
    securityDetails: {
      list: ["Financial Audit Trails", "Immutable Logging", "Azure AD Integration"],
      explanation: "Implemented immutable logging of all financial transactions and strictly restricted sensitive document access within the ERP ecosystem."
    },
    performanceOptimization: {
      list: ["Query Optimization", "Table Indexing", "Virtualized Data Grids"],
      explanation: "Implemented React Window for massive list rendering and fine-tuned SQL queries to handle complex cross-table filtering with zero lag."
    },
    futureScaling: [
      "Data warehouse migration for PowerBI reporting", "Blockchain smart-contract integrations for leasing"
    ],
    learnings: "Achieved deep mastery of relational database optimization, complex data visualization, and enterprise-grade financial architecture.",
    devops: "Azure SQL database for enterprise-grade security and Node.js backend hosted on Azure App Services.",
    specs: ["React.js", "Node.js", "SQL Database", "Express", "Azure Cloud"],
    links: { live: null, github: null }
  }
];
