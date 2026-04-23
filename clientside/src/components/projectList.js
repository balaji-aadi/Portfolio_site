export const modernProjects = [
  {
    id: "crm-system",
    title: "CRM SYSTEM",
    objective: "Streamline sales workflows, lead tracking, and automated quotations in a unified high-performance interface.",
    tags: "MERN STACK • CRM • SALES AUTOMATION",
    media: "crm_main.png",
    isPrivate: true,
    summary: "An enterprise-grade CRM solution designed to manage complex customer relationships and internal sales pipelines with zero-lag interactions and real-time data synchronization.",
    highlights: [
      {
        title: "Dynamic Leads Board",
        description: "Implemented a high-performance drag-and-drop leads board, allowing sales teams to move opportunities through custom pipelines with instant state synchronization.",
        media: ["crm_leads.png", "crm_pipeline.png"]
      },
      {
        title: "Automated Quotation Engine",
        description: "Built a modular quotation engine that generates professional PDFs based on real-time inventory and pricing data, reducing manual entry time by 60%.",
        media: ["crm_quotes.png"]
      }
    ],
    challenges: [
      {
        title: "Data Synchronization Lag",
        description: "Managing thousands of lead updates without blocking the UI thread. Resolved using Lodash debouncing and strategic React optimization (useMemo/useCallback).",
        media: ["crm_perf_graph.png"]
      }
    ],
    security: [
      {
        title: "RBAC & JWT Authorization",
        description: "Strict Role-Based Access Control system using JWT tokens and secure cookie storage to ensure localized data access for branch users.",
        media: ["crm_security.png"]
      }
    ],
    systemDesign: "The architecture follows a micro-services mindset with a clean separation between the Lead Management engine and the Financial/Quotation module. State is centralized yet optimized using context-splitting.",
    devops: "Docker-compose for consistent local development. Production managed via PM2 for zero-downtime reloads and Nginx for secure SSL termination.",
    specs: ["React.js", "Node.js", "MongoDB", "Tailwind CSS", "PDF Kit"],
    links: { live: null, github: null }
  },
  {
    id: "ess-platform",
    title: "ESS PLATFORM",
    objective: "Centralize HR operations, high-precision geofenced attendance, and automated payroll management.",
    tags: "MERN STACK • HRMS • PAYROLL",
    media: "ess_main.png",
    isPrivate: true,
    summary: "A comprehensive Employee Self-Service system featuring geofenced attendance tracking, dynamic payroll calculation, and interactive leave management for large-scale organizations.",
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
    challenges: [
      {
        title: "High-Precision Location Tracking",
        description: "Overcoming GPS drift in urban environments to ensure 100% accuracy in geofenced attendance logs.",
        media: ["ess_gps_logic.png"]
      }
    ],
    security: [
      {
        title: "Biometric Data Security",
        description: "Encrypted storage of sensitive employee data and multi-factor authentication for payroll access.",
        media: ["ess_security.png"]
      }
    ],
    systemDesign: "Modular design separating HR, Attendance, and Finance modules to ensure high availability and independent scalability.",
    devops: "AWS EC2 deployment with auto-scaling groups and MongoDB Atlas for managed database reliability.",
    specs: ["React.js", "Node.js", "MongoDB", "Tailwind CSS", "Geofencing API"],
    links: { live: null, github: null }
  },
  {
    id: "e-delivery-ghana",
    title: "E-DELIVERY",
    objective: "Engineered a high-performance transactional flow for modern retail in Ghana.",
    tags: "ECOMMERCE • GHANA • PAYMENT GATEWAY",
    media: "edelivery_main.png",
    isPrivate: true,
    summary: "A localized ecommerce solution for Ghana, featuring optimized delivery routes, multi-vendor support, and integrated local payment gateways.",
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
    challenges: [
      {
        title: "Network Latency Management",
        description: "Optimizing image loading and API responses to maintain performance on low-bandwidth networks common in some regions.",
        media: ["edelivery_perf.png"]
      }
    ],
    security: [
      {
        title: "Transaction Integrity",
        description: "End-to-end encryption for all checkout processes and fraud detection algorithms for high-volume transactions.",
        media: ["edelivery_secure.png"]
      }
    ],
    systemDesign: "Event-driven architecture for order processing to ensure high throughput during peak sales seasons.",
    devops: "Clustered Node.js processes and Redis caching to handle massive concurrent traffic.",
    specs: ["React.js", "Node.js", "MongoDB", "Tailwind CSS", "Hubtel/Slydepay API"],
    links: { live: null, github: null }
  },
  {
    id: "cash-crop-ghana",
    title: "CASH CROP",
    objective: "Connect Ghanaian farmers directly to consumers through a crop-focused ecommerce platform.",
    tags: "AGRITECH • GHANA • ECOMMERCE",
    media: "cashcrop_main.png",
    isPrivate: true,
    summary: "An agritech platform designed for the Ghana market, facilitating the direct sale of crops and agricultural products from farms to end consumers.",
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
    challenges: [
      {
        title: "Inventory Freshness Logic",
        description: "Creating a dynamic expiration system that automatically prioritizes or discounts perishable crops based on harvest time.",
        media: ["cashcrop_logic.png"]
      }
    ],
    security: [
      {
        title: "Farmer Identity Verification",
        description: "Vetting process for sellers to maintain platform trust and prevent fraudulent listings.",
        media: ["cashcrop_security.png"]
      }
    ],
    systemDesign: "Centralized marketplace architecture with distributed vendor management modules.",
    devops: "DigitalOcean droplets with automated backups to ensure platform continuity.",
    specs: ["React.js", "Node.js", "MongoDB", "Tailwind CSS", "Cloudinary for Images"],
    links: { live: null, github: null }
  },
  {
    id: "groomer-dubai",
    title: "GROOMER APP",
    objective: "Revolutionize pet grooming services in Dubai with a full-fledge ecosystem and live tracking.",
    tags: "SERVICE APP • DUBAI • LIVE TRACKING",
    media: "groomer_main.png",
    isPrivate: true,
    summary: "A comprehensive pet grooming platform for the Dubai market, featuring separate apps for Admins, Customers, and Groomers with real-time van tracking.",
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
    challenges: [
      {
        title: "Real-time State Sync",
        description: "Maintaining consistent booking status across all three applications simultaneously during high-demand periods.",
        media: ["groomer_sync.png"]
      }
    ],
    security: [
      {
        title: "Verified Service Providers",
        description: "Strict documentation and background check verification system for all registered groomers in Dubai.",
        media: ["groomer_verify.png"]
      }
    ],
    systemDesign: "WebSocket-heavy architecture for real-time updates combined with a RESTful API for transactional data.",
    devops: "Kubernetes for managing the multi-container environment and ensuring high availability.",
    specs: ["React.js", "Node.js", "MongoDB", "Tailwind CSS", "Socket.io"],
    links: { live: null, github: null }
  },
  {
    id: "outbox-gym-dubai",
    title: "OUTBOX GYM",
    objective: "Transform gym management and trainer scheduling for the Dubai fitness market.",
    tags: "FITNESS • DUBAI • TRACKING",
    media: "outbox_main.png",
    isPrivate: true,
    summary: "A premium gym management application for Dubai, offering personal trainer booking, workout tracking, and live location services for mobile training.",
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
    challenges: [
      {
        title: "Dynamic Pricing Logic",
        description: "Implementing a flexible pricing system for peak vs off-peak training sessions and seasonal Dubai fitness packages.",
        media: ["outbox_pricing.png"]
      }
    ],
    security: [
      {
        title: "Member Privacy Protection",
        description: "Securing personal health and fitness data with industry-standard encryption protocols.",
        media: ["outbox_secure.png"]
      }
    ],
    systemDesign: "Scalable MERN architecture with a focus on high-performance data visualization for member stats.",
    devops: "Vercel for frontend hosting and Render for backend services with CI/CD pipelines.",
    specs: ["React.js", "Node.js", "MongoDB", "Tailwind CSS", "Chart.js"],
    links: { live: null, github: null }
  },
  {
    id: "khayate-tailor-dubai",
    title: "KHAYATE APP",
    objective: "Modernize bespoke tailoring with an integrated platform for customers and master tailors in Dubai.",
    tags: "TAILORING • DUBAI • ECOMMERCE",
    media: "khayate_main.png",
    isPrivate: true,
    summary: "A dedicated tailoring application for the Dubai market, allowing users to customize garments and for tailors to manage measurements and orders efficiently.",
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
    challenges: [
      {
        title: "Visualizing Bespoke Details",
        description: "Ensuring the UI accurately represents complex fabric textures and design choices for high-end garments.",
        media: ["khayate_ui.png"]
      }
    ],
    security: [
      {
        title: "Order Authentication",
        description: "QR-code based order tracking to ensure secure handover of high-value custom clothing.",
        media: ["khayate_qr.png"]
      }
    ],
    systemDesign: "Component-based architecture for the configurator to allow easy addition of new style options.",
    devops: "Managed MongoDB instances for reliable storage of complex garment configuration data.",
    specs: ["React.js", "Node.js", "MongoDB", "Tailwind CSS", "Framer Motion"],
    links: { live: null, github: null }
  },
  {
    id: "erp-realestate-dubai",
    title: "REALESTATE ERP",
    objective: "Manage massive property portfolios and sales cycles for Dubai's real estate leaders.",
    tags: "REACT.JS • SQL • NODE.JS • ERP",
    media: "erp_main.png",
    isPrivate: true,
    summary: "A high-performance ERP system built with React and SQL for the Dubai real estate market, handling large-scale property selling, leasing, and financial workflows.",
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
    challenges: [
      {
        title: "SQL Performance Tuning",
        description: "Optimizing complex relational queries for massive property datasets to ensure sub-second report generation.",
        media: ["erp_query.png"]
      }
    ],
    security: [
      {
        title: "Financial Audit Trails",
        description: "Immutable logging of all financial transactions and sensitive document access within the ERP ecosystem.",
        media: ["erp_audit.png"]
      }
    ],
    systemDesign: "Relational database architecture designed for data integrity and complex cross-table reporting.",
    devops: "Azure SQL database for enterprise-grade security and Node.js backend hosted on Azure App Services.",
    specs: ["React.js", "Node.js", "SQL Database", "Express", "Azure Cloud"],
    links: { live: null, github: null }
  }
];
