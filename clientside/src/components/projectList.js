export const modernProjects = [
  {
    id: "crm-system",
    indexLabel: "01",
    categoryGroup: "Enterprise & ERP",
    region: "Multi-Branch • Enterprise",
    editorialTitle: "Multi-Branch CRM, Kanban Pipelines & Quotation Automation",
    categoryPill: "Enterprise CRM",
    duration: "10 Months",
    title: "Enterprise CRM Management Platform",
    objective:
      "Unify multi-branch lead lifecycles, role-isolated staff operations, and server-authoritative quotation workflows into a high-throughput sales platform.",
    subtitle:
      "A production-grade, multi-branch CRM engineered for distributed sales teams—featuring optimistic drag-and-drop Kanban pipelines, branch-scoped RBAC, and automated quotation generation.",
    tags: "CRM • SALES AUTOMATION • REACT & NODE.JS • MONGODB • RBAC",
    techStackPills: [
      "React.js",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT & RBAC",
      "Tailwind CSS"
    ],
    metadata: {
      role: "Full-Stack Developer",
      type: "Enterprise SaaS",
      architecture: "Modular Monolith (REST)",
      status: "Production"
    },
    impactMetrics: [
      { value: "25%", label: "Higher Sales Workflow Efficiency" },
      { value: "0ms", label: "Perceived Kanban Drag Latency" },
      { value: "100%", label: "Branch-Level Data Isolation" }
    ],
    media: "project1/CRM_video2.mp4",
    posterMedia: "project1.png",
    galleryMedia: [
      { src: "project1/CRM_video2.mp4", label: "Full CRM Walkthrough" },
      { src: "project1.png", label: "Kanban Lead Board" },
      { src: "project1/hb1.png", label: "Branch Directory & Staff Allocation" },
      { src: "project1/hb2.png", label: "Add Branch Modal Workflow" },
      { src: "project1/hb3.png", label: "Multi-Region Branch Cards" },
      { src: "project1/highlight1.png", label: "Pipeline Deal Stage Filtering" },
      { src: "project1/hl1.mp4", label: "Drag-and-Drop Lead Pipeline" },
      { src: "project1/hq1.mp4", label: "Automated Quotation Engine" }
    ],
    isPrivate: true,
    summary:
      "Architected an interactive, multi-branch enterprise CRM that replaced fragmented regional spreadsheets with a centralized Kanban pipeline, branch-level RBAC, and server-validated quotation engine—improving sales tracking efficiency by 25%.",
    problemStatement:
      "Distributed sales branches were tracking leads, follow-ups, and client quotes across disconnected spreadsheets and legacy tools. This led to duplicate customer outreach, zero cross-branch visibility for leadership, and manual pricing errors in quotations. The system needed strict branch-level isolation while staying fluid under heavy daily pipeline updates.",
    highlights: [
      {
        title: "Core Module 1: Multi-Branch Management & Staff Allocation",
        description:
          "Built a hierarchical branch directory where Super Admins create regional branches, assign Branch Managers, and allocate sales executives. Every API request passes through a branch-scoping middleware that extracts the user's branchId and role from the verified JWT, automatically injecting query filters so regional teams only see their own leads while leadership gets aggregated cross-branch KPIs.",
        media: ["project1/hb1.png", "project1/hb2.png", "project1/hb3.png"]
      },
      {
        title: "Core Module 2: Optimistic Drag-and-Drop Kanban Pipeline",
        description:
          "Engineered a dynamic deal-stage Kanban board (New → Contacted → Qualified → Proposal → Won/Lost). When a rep drags a lead card, Redux Toolkit applies an immediate optimistic UI update for zero-latency feedback while firing a PATCH request in the background; if validation or network fails, the board deterministically rolls back to the previous snapshot. Paired with debounced multi-criteria filtering (assignee, priority, date range, source).",
        media: ["project1/hl1.mp4", "project1/highlight1.png"]
      },
      {
        title: "Core Module 3: Server-Authoritative Quotation & Pricing Engine",
        description:
          "Developed a modular quotation builder linked directly to lead records. Sales reps select products/services, quantities, and discount tiers via reusable form schemas, while the Node.js backend acts as the single source of truth—recomputing line-item subtotals, enforcing max discount caps per role, applying tax rules, and storing immutable versioned quote histories.",
        media: ["project1/hq1.mp4"]
      },
      {
        title: "Core Module 4: Activity Timeline, Follow-Ups & Audit Logs",
        description:
          "Implemented a chronological activity engine tracking every stage transition, call note, scheduled follow-up, and quotation revision per lead. Automated overdue-task indicators and calendar views keep sales reps accountable and make lead handoffs seamless across team members.",
        media: []
      }
    ],
    engineeringHighlights: [
      {
        title: "Normalized Redux Store & Render Isolation",
        description:
          "Structured lead entities by ID in Redux Toolkit with memoized selectors (createSelector) so dragging a single card only re-renders the source and destination columns instead of the entire board."
      },
      {
        title: "MongoDB Compound Indexing & Aggregation Pipelines",
        description:
          "Created compound indexes on (branchId, stage, updatedAt) and (branchId, assignedTo) to eliminate collection scans on filtered Kanban loads, and used aggregation pipelines for real-time conversion funnels."
      },
      {
        title: "Centralized Branch-Scoped RBAC Middleware",
        description:
          "Eliminated client-trusted branch parameters by resolving tenant/branch boundaries exclusively from signed JWT claims inside reusable Express authorization middleware."
      },
      {
        title: "Schema Validation & Standardized Error Pipeline",
        description:
          "Enforced strict payload validation at the route boundary and centralized Express error handling to return deterministic error codes for clean frontend toast/rollback handling."
      }
    ],
    challenges: [
      {
        title: "Preventing Horizontal Privilege Escalation Across Branches",
        description:
          "Passing branchId from frontend query params risked cross-branch data exposure. Solved this by deriving branch scope strictly from the authenticated JWT context at the middleware layer before any Mongoose query runs."
      },
      {
        title: "Maintaining 60fps Kanban Dragging on Dense Boards",
        description:
          "Early prototypes suffered frame drops when boards exceeded 200+ leads due to cascading React re-renders. Normalized state by entity ID, memoized card/column components, and debounced search inputs to restore smooth 60fps interactions."
      },
      {
        title: "Eliminating Client-Server Pricing Drift in Quotations",
        description:
          "Complex discount and tax combinations initially caused mismatches between frontend previews and saved records. Moved all financial math and discount-cap validation to a server-authoritative pricing service."
      }
    ],
    architecture: {
      diagram:
        "React + Redux Toolkit (Normalized Store) → Express REST API → JWT & Branch-Scoped RBAC Middleware → Validation & Service Layer → MongoDB (Compound Indexed Collections)",
      layers: [
        {
          name: "Frontend Layer",
          description:
            "Modular React.js SPA with Redux Toolkit normalized state, optimistic Kanban updates, reusable Tailwind CSS UI primitives, and route-level code splitting."
        },
        {
          name: "Backend & Auth Layer",
          description:
            "Layered Node.js/Express REST API (Routes → Middleware → Controllers → Services) enforcing JWT authentication, branch-level RBAC, and server-side quotation pricing."
        },
        {
          name: "Database Layer",
          description:
            "MongoDB with Mongoose schemas for branches, users, leads, quotations, and activity logs—optimized with compound indexes and aggregation pipelines."
        }
      ]
    },
    securityDetails: {
      list: [
        "JWT Access & Refresh Token Flow",
        "Branch-Scoped RBAC Middleware",
        "Protected Frontend & API Routes",
        "Schema-Based Request Validation",
        "Server-Authoritative Discount Caps",
        "Audit Trail on Stage & Quote Changes"
      ],
      explanation:
        "Enforced defense-in-depth authorization where every endpoint validates both role permissions and branch ownership on the server, preventing unauthorized cross-branch reads or writes."
    },
    performanceOptimization: {
      list: [
        "Normalized Redux Entity State",
        "Optimistic UI with Rollback",
        "MongoDB Compound Indexing",
        "Route-Level Code Splitting",
        "Debounced Search & Multi-Filtering",
        "Server-Side Pagination"
      ],
      explanation:
        "Paired frontend render isolation and lazy-loaded routes with backend compound indexes and paginated list APIs to keep data-heavy CRM dashboards consistently fast."
    },
    futureScaling: [
      "Redis Caching for Branch KPIs & Token Blacklisting",
      "Socket.io Real-Time Multi-User Kanban Sync",
      "BullMQ Async Workers for Quotation PDF & Email Dispatch",
      "Read Replicas for Heavy Executive Reporting"
    ],
    learnings:
      "Solidified hands-on patterns for enforcing multi-branch isolation at the middleware layer, normalizing frontend state for interactive boards, and keeping all pricing logic strictly server-authoritative.",
    devops:
      "Containerized local environments with Docker Compose; production managed via PM2 zero-downtime reloads behind Nginx with SSL termination.",
    specs: ["React.js", "Redux Toolkit", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    links: { live: null, github: null }
  },

  {
    id: "erp-realestate-dubai",
    indexLabel: "02",
    categoryGroup: "Enterprise & ERP",
    region: "Dubai, UAE • PropTech ERP",
    editorialTitle: "Multi-Tenant Real Estate ERP: Leases, UAE VAT & Payment Webhooks",
    categoryPill: "Enterprise ERP",
    duration: "8 Months",
    title: "Multi-Tenant Real Estate ERP Platform",
    objective:
      "Automate end-to-end property portfolios, multi-tenant lease lifecycles, recurring UAE VAT invoicing, and idempotent payment reconciliation at enterprise scale.",
    subtitle:
      "A high-integrity, multi-tenant Real Estate ERP engineered with React.js, Node.js, Express.js, and MySQL—automating leases, recurring billing, server-authoritative pricing, and webhook-driven payments.",
    tags: "MULTI-TENANT ERP • MYSQL • NODE.JS • REACT • UAE VAT • WEBHOOKS",
    techStackPills: [
      "React.js",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MySQL",
      "REST APIs",
      "Payment Webhooks",
      "Tailwind CSS"
    ],
    metadata: {
      role: "Full-Stack Developer",
      type: "Enterprise Multi-Tenant ERP",
      architecture: "Modular Monolith (Relational)",
      status: "Production"
    },
    impactMetrics: [
      { value: "35%", label: "Smaller List API Payload Overhead" },
      { value: "20%", label: "Faster Initial Page Load Time" },
      { value: "0", label: "Duplicate Charges (Idempotent Webhooks)" }
    ],
    media: null,
    isPrivate: true,
    summary:
      "Engineered core modules for a multi-tenant Real Estate ERP using React.js, Node.js, Express.js, and MySQL—automating lease lifecycles, tenant/property records, recurring UAE VAT invoicing, and idempotent payment webhooks while cutting API payloads by 35% and page loads by 20%.",
    problemStatement:
      "Real estate agencies managing multi-tenant portfolios struggled with disconnected lease tracking, manual recurring rent schedules, UAE VAT compliance errors, and duplicate payment entries from unreliable gateway callbacks. The business required a relationally strict, auditable ERP capable of fast multi-branch reporting across large tenant datasets.",
    highlights: [
      {
        title: "Core Module 1: Lease Lifecycle & Property/Tenant Registry",
        description:
          "Architected relational modules managing buildings, individual units, occupancy states (Available, Reserved, Leased, Maintenance), and complete lease lifecycles—covering onboarding, security deposits, renewals, escalations, and move-out settlements with strict MySQL foreign-key integrity.",
        media: []
      },
      {
        title: "Core Module 2: Recurring Invoicing & Localized UAE VAT Engine",
        description:
          "Built an automated billing engine generating scheduled rent and utility invoices with localized UAE VAT (5%) calculations, residential vs. commercial tax exemptions, credit notes, and pro-rata adjustments. All monetary calculations are server-authoritative to ensure audit compliance.",
        media: []
      },
      {
        title: "Core Module 3: Idempotent Payment Gateway & Webhook Pipeline",
        description:
          "Integrated third-party payment gateways using cryptographic HMAC webhook signature verification, idempotency keys, and automated retry handling. Guaranteed that retried or out-of-order gateway callbacks never trigger duplicate charges or corrupt tenant ledger balances.",
        media: []
      },
      {
        title: "Core Module 4: High-Throughput Cursor Pagination & Dynamic Filtering",
        description:
          "Designed scalable REST endpoints supporting cursor-based pagination, multi-field dynamic filtering (property, status, due date, tenant), sparse field selection, and centralized schema validation—cutting list API payload overhead by 35% compared to offset-based legacy endpoints.",
        media: []
      }
    ],
    engineeringHighlights: [
      {
        title: "Normalized MySQL Schema & Composite Indexing",
        description:
          "Designed 3NF-normalized MySQL tables for tenants, properties, leases, invoices, and payments with strict foreign keys and composite indexes (tenant_id, status, due_date) to keep multi-table operational reports fast."
      },
      {
        title: "Cursor-Based Pagination & Payload Trimming",
        description:
          "Replaced expensive OFFSET/LIMIT scans with keyset/cursor pagination and lean DTO projections, preventing deep-page slowdowns and reducing list API payload sizes by 35%."
      },
      {
        title: "Cryptographic Webhook Verification & Idempotency",
        description:
          "Verified raw webhook payloads via HMAC signatures before processing, recorded processed event IDs in an idempotency ledger, and wrapped balance updates in MySQL ACID transactions."
      },
      {
        title: "Frontend Code-Splitting & Memoized Selectors",
        description:
          "Optimized the React + Redux Toolkit + Tailwind CSS console using route-level code splitting, debounced search, memoized selectors, and reusable UI primitives—reducing initial load times by 20%."
      }
    ],
    challenges: [
      {
        title: "Eliminating Duplicate Charges on Retried Payment Webhooks",
        description:
          "Payment gateways retry webhooks on timeouts, risking double-credited or duplicate invoice records. Solved this with unique gateway_event_id constraints, idempotent status checks, and atomic MySQL transactions."
      },
      {
        title: "Slow Multi-Branch Reporting Across Large Tenant Datasets",
        description:
          "Multi-table joins across leases, invoices, and payments degraded under scale. Analyzed query plans with EXPLAIN, introduced targeted composite indexes, and eliminated N+1 query patterns."
      },
      {
        title: "Maintaining Pricing Consistency Between Quotes & Invoices",
        description:
          "Synchronized the quotation/pricing engine with the invoicing module so server-authoritative discount rules and UAE VAT computations remain identical from proposal to final receipt."
      }
    ],
    architecture: {
      diagram:
        "React + Redux Toolkit (Code-Split SPA) → Express REST API (Cursor Pagination + Schema Validation) → Service & Pricing Engine → MySQL (3NF + Composite Indexes) ↔ Verified Payment Webhooks",
      layers: [
        {
          name: "Frontend Layer",
          description:
            "React.js + Redux Toolkit + Tailwind CSS enterprise dashboard featuring reusable table/form primitives, debounced filtering, memoized selectors, and lazy-loaded feature modules."
        },
        {
          name: "Backend & Integration Layer",
          description:
            "Node.js/Express REST API with centralized error handling, schema-based request validation, server-authoritative VAT/pricing services, and HMAC-verified webhook consumers."
        },
        {
          name: "Database Layer",
          description:
            "Normalized MySQL database with strict foreign-key constraints, ACID transactions for financial ledgers, and composite indexes tuned for multi-branch reporting."
        }
      ]
    },
    securityDetails: {
      list: [
        "HMAC Webhook Signature Verification",
        "Idempotent Payment Reconciliation",
        "Multi-Tenant Query Isolation",
        "Role-Based Access Control (RBAC)",
        "Schema-Based Input Validation",
        "Parameterized SQL Queries (SQLi Prevention)"
      ],
      explanation:
        "Protected financial and tenant workflows using cryptographic webhook verification, strict multi-tenant data scoping, parameterized SQL queries, and centralized schema validation."
    },
    performanceOptimization: {
      list: [
        "Cursor-Based Pagination",
        "35% Smaller List API Payloads",
        "MySQL Composite Indexing",
        "Route-Level Code Splitting (20% Faster Loads)",
        "Debounced Search & Memoized Selectors",
        "Reusable UI Primitives"
      ],
      explanation:
        "Combined database-level composite indexing and cursor pagination with React code-splitting and memoized state selectors to keep enterprise reporting fast."
    },
    futureScaling: [
      "Read Replicas for Heavy Financial & Occupancy Analytics",
      "Message Queue (RabbitMQ/BullMQ) for Bulk Monthly Invoice Generation",
      "Redis Caching for Property Reference Catalogs",
      "Automated PDF Lease Contract E-Signature Integration"
    ],
    learnings:
      "Deepened production expertise in MySQL relational modeling, ACID financial workflows, idempotent third-party webhook engineering, and API payload optimization.",
    devops:
      "Managed multi-environment Node.js deployments with automated MySQL backups, environment-isolated secrets, and structured error logging.",
    specs: ["React.js", "Redux Toolkit", "Node.js", "Express.js", "MySQL", "Tailwind CSS"],
    links: { live: null, github: null }
  },

  {
    id: "quik-invoice",
    indexLabel: "03",
    categoryGroup: "Enterprise & ERP",
    region: "Full-Stack • Open Source",
    editorialTitle: "QuikInvoice: Concurrency-Safe Billing & ACID Payment Engine",
    categoryPill: "FinTech / Billing",
    duration: "2 Months",
    title: "QuikInvoice — Billing & Invoice Management",
    objective:
      "Build a concurrency-safe invoicing and payment tracking platform that eliminates race conditions, floating-point rounding bugs, and manual PDF billing.",
    subtitle:
      "End-to-end billing platform engineered with React.js, Node.js, Express.js, MySQL, and Docker—featuring ACID row-level locking, integer monetary arithmetic, and server-generated PDF invoices.",
    tags: "MYSQL ACID • ROW-LEVEL LOCKING • NODE.JS • REACT • DOCKER",
    techStackPills: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MySQL",
      "Docker",
      "JWT & RBAC"
    ],
    metadata: {
      role: "Full-Stack Engineer",
      type: "Billing & FinTech App",
      architecture: "Transactional REST API",
      status: "Live / GitHub"
    },
    impactMetrics: [
      { value: "ACID", label: "SELECT FOR UPDATE Row-Level Locking" },
      { value: "0", label: "Floating-Point Rounding Errors (Integer Math)" },
      { value: "100%", label: "Dockerized Local-to-Prod Parity" }
    ],
    media: null,
    isPrivate: false,
    summary:
      "Engineered an end-to-end billing and invoice management system featuring client registries, automated tax rules, concurrency-safe payment processing via MySQL SELECT FOR UPDATE locking, and server-generated PDF invoices with INR financial summaries.",
    problemStatement:
      "Concurrent partial payments on the same invoice can cause lost updates or overpayments if handled with naive read-modify-write logic, while JavaScript floating-point math introduces penny/paisa drift in financial totals. QuikInvoice solves both at the database and application layers.",
    highlights: [
      {
        title: "Core Module 1: Concurrency-Safe Payment Engine (SELECT FOR UPDATE)",
        description:
          "Wrapped payment recording inside MySQL ACID transactions using SELECT ... FOR UPDATE row-level locking on the target invoice row. Concurrent payment requests serialize cleanly on the locked row, preventing race conditions, double-payments, and inconsistent balance states.",
        media: []
      },
      {
        title: "Core Module 2: Integer-Based Monetary Arithmetic & Tax Engine",
        description:
          "Stored and computed all line-item prices, discounts, GST/tax rules, and payment amounts in integer sub-units (paise) rather than floating-point numbers, eliminating IEEE-754 rounding discrepancies across financial summaries.",
        media: []
      },
      {
        title: "Core Module 3: Server-Generated PDF Invoices & Client Ledger",
        description:
          "Built a dynamic server-side PDF generator producing audit-ready invoices with itemized breakdowns, tax summaries, and INR formatting, backed by normalized MySQL schemas for clients, invoices, line items, and payment histories.",
        media: []
      }
    ],
    engineeringHighlights: [
      {
        title: "Pessimistic Row-Level Locking in MySQL",
        description:
          "Used InnoDB row-level locks (SELECT FOR UPDATE) inside explicit transactions so concurrent payment writes never read stale outstanding balances."
      },
      {
        title: "Normalized Relational Schema Design",
        description:
          "Modeled clients, invoices, invoice_items, and payments in 3NF with foreign-key constraints and indexed lookup columns for fast ledger queries."
      },
      {
        title: "Containerized Multi-Service Setup",
        description:
          "Dockerized the React frontend, Node.js/Express API, and MySQL database for reproducible one-command startup and consistent deployment."
      }
    ],
    challenges: [
      {
        title: "Preventing Race Conditions on Simultaneous Partial Payments",
        description:
          "Two simultaneous API calls paying the remaining balance could both pass balance checks. Solved by acquiring a pessimistic row lock on the invoice inside a MySQL transaction before validating and inserting the payment."
      },
      {
        title: "Avoiding Floating-Point Precision Drift",
        description:
          "Standard JS float math caused 0.01 discrepancies on multi-line tax totals. Standardized all backend calculations and database columns to integer minor units (paise)."
      }
    ],
    architecture: {
      diagram:
        "React SPA → Express REST API (JWT + RBAC + Validation) → Transactional Billing Service (Integer Math) → MySQL (InnoDB ACID + SELECT FOR UPDATE) → PDF Engine",
      layers: [
        {
          name: "Frontend Layer",
          description:
            "React.js dashboard for client management, dynamic line-item invoice creation, payment tracking, and one-click PDF invoice downloads."
        },
        {
          name: "Backend Layer",
          description:
            "Node.js & Express.js REST API protected by JWT authentication, RBAC middleware, schema validation, and server-side PDF generation."
        },
        {
          name: "Database & Infra",
          description:
            "Normalized MySQL (InnoDB) schema leveraging ACID transactions and row-level locking, fully containerized with Docker."
        }
      ]
    },
    securityDetails: {
      list: [
        "JWT Authentication",
        "Role-Based Access Control (RBAC)",
        "Strict Input Validation",
        "Parameterized SQL Queries",
        "Server-Side Financial Authority"
      ],
      explanation:
        "Secured all billing endpoints with JWT + RBAC guards and parameterized queries while keeping all tax and balance math strictly on the server."
    },
    performanceOptimization: {
      list: [
        "Indexed Foreign Keys & Lookup Columns",
        "Targeted Row-Level Locking (No Table Locks)",
        "Lightweight Server-Side PDF Streaming"
      ],
      explanation:
        "Scoped InnoDB locks strictly to individual invoice rows by primary key so high-concurrency billing never blocks unrelated invoices."
    },
    futureScaling: [
      "Automated Recurring Invoice Cron Scheduler",
      "Webhook-Based Online Payment Links (Razorpay/Stripe)",
      "Multi-Currency Exchange Rate Snapshots"
    ],
    learnings:
      "Reinforced real-world FinTech fundamentals: pessimistic row-level locking, ACID transaction boundaries, and integer-only monetary arithmetic.",
    devops:
      "Multi-container Docker and Docker Compose setup for consistent local development and production deployment.",
    specs: ["React.js", "JavaScript", "Node.js", "Express.js", "MySQL", "Docker"],
    links: { live: null, github: "https://github.com/balaji-aadi/QuikInvoice.git" }
  },

  {
    id: "collab-sync",
    indexLabel: "04",
    categoryGroup: "Real-Time & SaaS",
    region: "Full-Stack • Real-Time",
    editorialTitle: "CollabSync: Sub-100ms Real-Time Collaborative Workspace",
    categoryPill: "Real-Time SaaS",
    duration: "2 Months",
    title: "CollabSync — Real-Time Collaborative Workspace",
    objective:
      "Deliver a low-latency multi-user document editing workspace with live cursor presence, deterministic conflict handling, and write-efficient persistence.",
    subtitle:
      "A bidirectional WebSocket collaborative editor built with React.js, Redux Toolkit, Node.js, Socket.io, and MongoDB—featuring sub-100ms state sync, sequence-versioning, and debounced snapshots.",
    tags: "SOCKET.IO • REAL-TIME • REACT & REDUX • MONGODB • WEBSOCKETS",
    techStackPills: [
      "React.js",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "Socket.io",
      "MongoDB",
      "JWT Auth"
    ],
    metadata: {
      role: "Full-Stack Engineer",
      type: "Real-Time Collaborative App",
      architecture: "Event-Driven WebSockets",
      status: "Live / GitHub"
    },
    impactMetrics: [
      { value: "<100ms", label: "Real-Time State Sync Latency" },
      { value: "Debounced", label: "MongoDB Snapshot Persistence" },
      { value: "Auto", label: "Session Recovery on Reconnect" }
    ],
    media: null,
    isPrivate: false,
    summary:
      "Built a low-latency collaborative workspace supporting multi-user document editing, live cursor tracking, and user presence via Socket.io—combining optimistic UI, sequence-versioning conflict resolution, and debounced MongoDB snapshot persistence.",
    problemStatement:
      "Naive real-time editors either suffer from choppy typing latency, overwrite concurrent edits during network jitter, or hammer the database with a write on every single keystroke. CollabSync solves concurrency, latency, and write-amplification together.",
    highlights: [
      {
        title: "Core Module 1: Bidirectional WebSocket Sync & Live Presence",
        description:
          "Engineered room-based Socket.io broadcasting for document deltas, live collaborator cursors, and active user presence lists—maintaining sub-100ms synchronization across concurrent sessions.",
        media: []
      },
      {
        title: "Core Module 2: Optimistic UI & Sequence-Versioning Conflict Handling",
        description:
          "Paired instant optimistic UI updates in React/Redux Toolkit with server-assigned sequence version numbers. If a client sends an edit based on a stale version, the server detects the version mismatch and reconciles state cleanly without silent overwrites.",
        media: []
      },
      {
        title: "Core Module 3: Debounced Snapshot Persistence & Reconnect Recovery",
        description:
          "Implemented debounced document persistence in MongoDB to save versioned snapshots after idle intervals rather than on every keystroke—eliminating database write-amplification while supporting automatic state resync on client reconnect.",
        media: []
      }
    ],
    engineeringHighlights: [
      {
        title: "Eliminating Database Write-Amplification",
        description:
          "Buffered active document mutations in memory per room and flushed versioned snapshots to MongoDB via debounced timers and room-exit hooks."
      },
      {
        title: "JWT-Authenticated Socket Handshakes & Room Guards",
        description:
          "Validated JWT tokens during the Socket.io connection handshake and verified document-level room permissions before allowing clients to join or emit edits."
      },
      {
        title: "Graceful Reconnection & State Catch-Up",
        description:
          "Tracked last-acknowledged sequence versions on the client so reconnecting users automatically fetch missed state and resume editing seamlessly."
      }
    ],
    challenges: [
      {
        title: "Resolving Concurrent Edits Without Silent Data Loss",
        description:
          "Simultaneous edits from multiple users risked last-write-wins overwrites. Introduced monotonic sequence-versioning per document room to detect stale updates and synchronize clients deterministically."
      },
      {
        title: "Preventing MongoDB Overload on Rapid Typing",
        description:
          "Persisting every keystroke caused excessive I/O. Switched to in-memory room state with debounced snapshot writes and version history checkpoints."
      }
    ],
    architecture: {
      diagram:
        "React + Redux (Optimistic UI) ↔ WSS Socket.io (JWT Room Auth + Sequence Versioning) → In-Memory Room State → Debounced Snapshots → MongoDB",
      layers: [
        {
          name: "Frontend Layer",
          description:
            "React.js + Redux Toolkit editor managing optimistic local edits, remote cursor overlays, presence indicators, and automatic reconnect handlers."
        },
        {
          name: "Real-Time Backend Layer",
          description:
            "Node.js + Socket.io server handling JWT handshake auth, room-scoped broadcasts, sequence-version validation, and debounced persistence scheduling."
        },
        {
          name: "Database Layer",
          description:
            "MongoDB storing user access lists, document metadata, and versioned content snapshots."
        }
      ]
    },
    securityDetails: {
      list: [
        "JWT Socket Handshake Authentication",
        "Document-Scoped Room Authorization",
        "Encrypted WSS Transport",
        "Input Sanitization on Emitted Payloads"
      ],
      explanation:
        "Authenticated every WebSocket connection at handshake time and enforced per-document room membership checks before broadcasting or accepting edits."
    },
    performanceOptimization: {
      list: [
        "Optimistic Local Rendering",
        "Debounced MongoDB Snapshot Writes",
        "Room-Scoped Broadcasts (Zero Global Fan-Out)",
        "Throttled Cursor Coordinate Emissions"
      ],
      explanation:
        "Combined throttled cursor updates, room-isolated broadcasts, and debounced DB writes to maintain sub-100ms responsiveness under concurrent load."
    },
    futureScaling: [
      "Redis Pub/Sub Adapter for Multi-Node Horizontal Socket.io Scaling",
      "CRDT / Yjs Integration for Offline-First Merging",
      "Granular Comment Threads & Inline Mentions"
    ],
    learnings:
      "Mastered real-time WebSocket architecture, optimistic UI reconciliation, sequence-versioning trade-offs, and strategies to prevent write-amplification in collaborative apps.",
    devops:
      "Deployed with sticky-session WebSocket routing and environment-managed MongoDB persistence.",
    specs: ["React.js", "Redux Toolkit", "Node.js", "Socket.io", "MongoDB"],
    links: { live: null, github: "https://github.com/balaji-aadi" }
  },

  {
    id: "groomer-dubai",
    indexLabel: "05",
    categoryGroup: "Real-Time & SaaS",
    region: "Dubai, UAE • Live Dispatch",
    editorialTitle: "Groomer App: Row-Locked Booking Calendar & Live Van Tracking",
    categoryPill: "Live Service SaaS",
    duration: "3 Months",
    title: "GROOMER APP",
    objective:
      "Power on-demand mobile pet grooming across Dubai with concurrency-safe slot booking, live GPS van tracking, and triple-app dispatch sync.",
    subtitle:
      "A real-time mobile service ecosystem connecting Admins, Customers, and Groomers—featuring a row-locked booking calendar, WebSocket live van tracking, and geospatial dispatch.",
    tags: "LIVE TRACKING • ROW-LEVEL LOCKING • SOCKET.IO • DUBAI • NODE.JS",
    techStackPills: [
      "React.js",
      "Node.js",
      "Express.js",
      "Socket.io",
      "MySQL / MongoDB",
      "Redis",
      "Tailwind CSS"
    ],
    metadata: {
      role: "Full-Stack Developer",
      type: "Real-Time Service Ecosystem",
      architecture: "REST + WebSocket Gateway",
      status: "Production"
    },
    impactMetrics: [
      { value: "0", label: "Double-Booked Slots (Row-Level Locking)" },
      { value: "3-Way", label: "Live Sync (Admin, Groomer, Customer)" },
      { value: "Sub-Sec", label: "Real-Time Van GPS Telemetry" }
    ],
    media: null,
    isPrivate: true,
    summary:
      "Engineered a three-sided real-time mobile pet grooming platform for Dubai, featuring a concurrency-safe booking calendar with row-level locking to prevent simultaneous double-bookings alongside sub-second Socket.io GPS van tracking.",
    problemStatement:
      "In high-demand mobile grooming, two customers frequently attempt to book the exact same van and time slot simultaneously, causing costly double-bookings. Additionally, dispatching vans across Dubai without live telemetry led to missed arrival windows and status drift across apps.",
    highlights: [
      {
        title: "Core Module 1: Concurrency-Safe Booking Calendar (Row-Level Locking)",
        description:
          "Built an interactive grooming appointment calendar backed by transactional row-level locking (SELECT ... FOR UPDATE). When two users attempt to reserve the exact same date, time slot, and van concurrently, the database locks the slot row—allowing the first transaction to commit while cleanly rejecting the second with real-time slot availability feedback.",
        media: []
      },
      {
        title: "Core Module 2: Live Van GPS Tracking & Room-Scoped Telemetry",
        description:
          "Integrated persistent Socket.io channels streaming throttled GPS coordinates from groomer devices to assigned customer rooms, enabling pet owners to track approaching vans in real time.",
        media: []
      },
      {
        title: "Core Module 3: Triple-App State Machine (Admin, Groomer, Customer)",
        description:
          "Synchronized booking lifecycle states (Booked → Dispatched → En Route → In Progress → Completed) across all three portals with strict transition guards and instant push/socket notifications.",
        media: []
      }
    ],
    engineeringHighlights: [
      {
        title: "Atomic Slot Reservation with Row-Level Locking",
        description:
          "Eliminated race conditions on peak weekend grooming slots by wrapping availability checks and booking inserts inside ACID transactions with row-level locks and unique composite constraints on (van_id, slot_date, slot_time)."
      },
      {
        title: "Throttled High-Frequency WebSocket Pipeline",
        description:
          "Built a resilient Socket.io broadcast layer that throttles redundant GPS pings to conserve mobile battery and server bandwidth while keeping map markers smooth."
      },
      {
        title: "Geospatial Van Proximity Matching",
        description:
          "Matched incoming bookings with the closest available grooming vans by service zone and shift availability."
      }
    ],
    challenges: [
      {
        title: "Preventing Concurrent Double-Booking on Identical Date/Time Slots",
        description:
          "Application-level 'check-then-insert' queries failed under simultaneous checkout bursts. Solved by enforcing transactional row-level locking and unique composite slot indexes at the database layer."
      },
      {
        title: "Concurrent Multi-Role State Sync",
        description:
          "Prevented state drift when dispatchers reassigned vans while groomers updated job statuses by enforcing a centralized server-side state machine."
      }
    ],
    architecture: {
      diagram:
        "Customer / Groomer / Admin Apps ↔ WSS Socket.io Layer + Express REST API → Transactional Booking Engine (Row-Level Locking) → Database & Redis",
      layers: [
        {
          name: "Real-Time Telemetry Layer",
          description:
            "Socket.io gateway managing room-scoped GPS coordinate streams, van status updates, and instant arrival alerts."
        },
        {
          name: "Transactional Booking Layer",
          description:
            "Express REST API enforcing ACID row-locked calendar reservations, booking state machines, and payment settlement."
        },
        {
          name: "Data & Cache Layer",
          description:
            "Relational/geospatial storage with composite slot constraints paired with Redis for live van presence."
        }
      ]
    },
    securityDetails: {
      list: [
        "WSS Encrypted WebSockets",
        "Scoped Room Authorization",
        "Role-Based Portal Isolation",
        "Atomic Transactional Slot Guards"
      ],
      explanation:
        "Secured telemetry streams over WSS with strict room-level authorization so live van coordinates are visible only to the assigned customer and dispatchers."
    },
    performanceOptimization: {
      list: [
        "Client-Side GPS Ping Throttling",
        "Targeted Row-Level Slot Locking",
        "Redis Active-Van Caching"
      ],
      explanation:
        "Combined GPS emission throttling with targeted row-level locks and Redis presence lookups to keep dispatch responsive under peak weekend load."
    },
    futureScaling: [
      "Traffic-Aware Dynamic ETA Predictions",
      "Automated Multi-Stop Van Route Sequencing",
      "Redis Pub/Sub for Multi-Region Socket Scaling"
    ],
    learnings:
      "Gained deep practical experience combining transactional database locking for high-contention calendars with persistent WebSocket telemetry.",
    devops:
      "Containerized services with automated health checks and zero-downtime rolling restarts.",
    specs: ["React.js", "Node.js", "Express.js", "Socket.io", "MySQL", "Redis"],
    links: { live: null, github: null }
  },

  {
    id: "ess-platform",
    indexLabel: "06",
    categoryGroup: "Enterprise & ERP",
    region: "Enterprise • HRMS",
    editorialTitle: "ESS Platform: High-Precision Geofenced Attendance & Payroll",
    categoryPill: "HRMS & Geofence",
    duration: "3 Months",
    title: "ESS PLATFORM",
    objective:
      "Eliminate proxy check-ins and manual payroll spreadsheets by unifying 100m geofenced attendance verification with automated salary computation.",
    subtitle:
      "Enterprise Employee Self-Service platform featuring 100m geofenced attendance, leave approval workflows, document vaults, and automated payroll pipelines.",
    tags: "MERN STACK • HRMS • GEOFENCING • PAYROLL",
    techStackPills: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Geofencing API",
      "JWT & RBAC",
      "Tailwind CSS"
    ],
    metadata: {
      role: "Full-Stack Developer",
      type: "Enterprise HRMS",
      architecture: "Modular Services",
      status: "Production"
    },
    impactMetrics: [
      { value: "100m", label: "Geofenced Check-In Precision" },
      { value: "Auto", label: "End-of-Month Payroll Aggregation" },
      { value: "0", label: "Proxy Check-Ins Permitted" }
    ],
    media: "project2.png",
    posterMedia: "project2.png",
    galleryMedia: [{ src: "project2.png", label: "ESS Admin & Staff Dashboard" }],
    isPrivate: true,
    summary:
      "Engineered a comprehensive Employee Self-Service (ESS) system uniting 100m Haversine geofenced attendance verification, multi-step leave approvals, and automated monthly payroll computation in a single workforce hub.",
    problemStatement:
      "Multi-branch organizations faced proxy check-ins, scattered HR documents, and error-prone manual payroll spreadsheets. The platform enforces server-verified 100m branch geofencing and automates attendance-to-payroll calculations.",
    highlights: [
      {
        title: "Core Module 1: 100m Server-Verified Geofenced Attendance",
        description:
          "Implemented Haversine distance verification on the backend comparing employee GPS coordinates against assigned branch coordinates within a strict 100-meter radius, logging verified shift-in/shift-out timestamps.",
        media: []
      },
      {
        title: "Core Module 2: Automated Payroll & Immutable Payslip Engine",
        description:
          "Built a batch payroll pipeline aggregating daily attendance logs, late/early penalties, approved leaves, tax deductions, and bonuses into immutable monthly salary sheets.",
        media: []
      },
      {
        title: "Core Module 3: Leave Workflows, Staff Directory & Notice Board",
        description:
          "Developed role-based leave request/approval chains, holiday calendars, internal announcements, and a protected employee document vault.",
        media: []
      }
    ],
    engineeringHighlights: [
      {
        title: "Server-Side Haversine Verification & Drift Smoothing",
        description:
          "Validated coordinates server-side (never trusting client-side boolean flags) and applied accuracy-threshold filtering to handle urban GPS drift cleanly."
      },
      {
        title: "Asynchronous Batch Payroll Processing",
        description:
          "Offloaded month-end salary sheet generation to scheduled background jobs so heavy aggregations never block live check-in traffic."
      }
    ],
    challenges: [
      {
        title: "Urban GPS Drift Mitigation",
        description:
          "Dense office buildings caused mobile GPS readings to jump outside the 100m fence. Solved by sampling multiple readings with accuracy-radius checks before rejecting check-ins."
      }
    ],
    architecture: {
      diagram:
        "React Mobile/Admin UI → Express REST API (JWT + RBAC) → Geofence & Payroll Services → MongoDB Atlas",
      layers: [
        {
          name: "Frontend Layer",
          description:
            "Responsive React dashboard optimized for both HR administrators and quick mobile employee check-ins."
        },
        {
          name: "Backend Layer",
          description:
            "Modular Node.js/Express services separating attendance geofencing, leave workflows, and payroll computation."
        },
        {
          name: "Database Layer",
          description:
            "MongoDB schemas modeling employee profiles, indexed daily attendance logs, and immutable payroll ledgers."
        }
      ]
    },
    securityDetails: {
      list: [
        "Server-Side Coordinate Verification",
        "Strict HR vs. Employee RBAC",
        "Encrypted Compensation Records",
        "Protected Document Vault"
      ],
      explanation:
        "Enforced strict role boundaries so compensation data and payroll triggers are accessible only to authorized HR roles, while check-in coordinates are verified server-side."
    },
    performanceOptimization: {
      list: [
        "Debounced Mobile Location Sampling",
        "Indexed Attendance Date-Range Queries",
        "Background Cron Jobs for Batch Payroll"
      ],
      explanation:
        "Reduced mobile battery usage via debounced GPS polling and moved heavy payroll aggregations to off-peak background jobs."
    },
    futureScaling: [
      "Timesheet Anomaly Detection Alerts",
      "Multi-Region Tax Compliance Rulesets",
      "Biometric Fallback Integration"
    ],
    learnings:
      "Mastered mobile geolocation edge cases and designed an auditable, fail-safe attendance-to-payroll pipeline.",
    devops:
      "Hosted on cloud Linux instances with managed MongoDB Atlas clusters and automated daily backups.",
    specs: ["React.js", "Node.js", "Express.js", "MongoDB", "Geofencing API", "Tailwind CSS"],
    links: { live: null, github: null }
  },

  {
    id: "e-delivery-ghana",
    indexLabel: "07",
    categoryGroup: "Marketplaces",
    region: "Ghana • B2C Logistics",
    editorialTitle: "E-Delivery: Regional Logistics & Mobile Money Commerce in Ghana",
    categoryPill: "B2C Ecommerce",
    duration: "3 Months",
    title: "E-DELIVERY",
    objective:
      "Engineer a resilient multi-vendor ecommerce and delivery routing platform tailored for Ghana's Mobile Money ecosystem and variable 3G networks.",
    subtitle:
      "A localized multi-vendor commerce and logistics solution featuring Hubtel/Slydepay Mobile Money settlement, zone-grouped dispatch, and Redis-cached catalog performance.",
    tags: "ECOMMERCE • GHANA • HUBTEL / SLYDEPAY • REDIS",
    techStackPills: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "Hubtel / Slydepay",
      "Tailwind CSS"
    ],
    metadata: {
      role: "Full-Stack Developer",
      type: "Ecommerce & Logistics",
      architecture: "Event-Driven REST",
      status: "Production"
    },
    impactMetrics: [
      { value: "70%", label: "Lower Primary DB Catalog Reads (Redis)" },
      { value: "<2s", label: "Mobile Load Time on 3G Networks" },
      { value: "100%", label: "Idempotent Mobile Money Webhooks" }
    ],
    media: null,
    isPrivate: true,
    summary:
      "Built a localized multi-vendor commerce and logistics platform for Ghana, combining idempotent Hubtel/Slydepay Mobile Money settlement with zone-grouped delivery dispatch and Redis-cached low-bandwidth performance.",
    problemStatement:
      "Operating multi-vendor ecommerce in emerging markets requires fault-tolerant Mobile Money webhook reconciliation, address-agnostic regional delivery grouping, and fast catalog loads over variable 3G connections.",
    highlights: [
      {
        title: "Core Module 1: Idempotent Mobile Money Payment Pipeline",
        description:
          "Integrated Hubtel and Slydepay Mobile Money and card gateways with cryptographic webhook signature verification and idempotent transaction keys, ensuring asynchronous callbacks never double-confirm or drop orders.",
        media: []
      },
      {
        title: "Core Module 2: Zone-Grouped Multi-Vendor Dispatch Routing",
        description:
          "Built zone-based routing logic that batches multi-merchant orders targeting overlapping delivery sectors across Accra and regional hubs, optimizing rider utilization.",
        media: []
      }
    ],
    engineeringHighlights: [
      {
        title: "Transactional Order & Inventory Reconciliation",
        description:
          "Implemented atomic inventory reservation and state-machine order transitions so stock levels and payment statuses stay consistent across asynchronous gateway callbacks."
      },
      {
        title: "Redis Catalog Caching Layer",
        description:
          "Cached high-read vendor catalogs and category listings in Redis with targeted invalidation on stock updates, cutting primary MongoDB read load by ~70%."
      }
    ],
    challenges: [
      {
        title: "Low-Bandwidth Network Resilience",
        description:
          "Optimizing asset payloads, image compression, and Redis-cached catalog responses to maintain sub-2-second loads and resilient checkout retries on unstable 3G connections."
      }
    ],
    architecture: {
      diagram:
        "PWA React Client → Express API → Redis Catalog Cache → Order & Dispatch Engine → MongoDB ↔ Hubtel / Slydepay Webhooks",
      layers: [
        {
          name: "Frontend Layer",
          description:
            "Progressive Web App configured with aggressive asset caching and resilient checkout retry handling."
        },
        {
          name: "Backend Layer",
          description:
            "Node.js/Express API handling concurrent order intake, vendor splits, zone routing, and webhook reconciliation."
        },
        {
          name: "Cache & Data Layer",
          description:
            "Redis caching layer fronting MongoDB collections for fast catalog reads during peak traffic."
        }
      ]
    },
    securityDetails: {
      list: [
        "Signed Payment Webhooks",
        "Idempotent Transaction Keys",
        "End-to-End TLS Checkout",
        "Fraud Velocity Checks"
      ],
      explanation:
        "Guaranteed checkout integrity with cryptographic webhook signature verification and idempotent payment reconciliation."
    },
    performanceOptimization: {
      list: [
        "Redis Catalog Caching",
        "Image Compression Pipeline",
        "PWA Asset Caching"
      ],
      explanation:
        "Compressed product media and cached read-heavy catalog endpoints in Redis for sub-2s mobile load times."
    },
    futureScaling: [
      "Dynamic Surge Pricing Rules",
      "Live Fleet GPS Tracking Integration"
    ],
    learnings:
      "Gained practical experience building fault-tolerant Mobile Money transaction pipelines and mobile-first UX for low-bandwidth markets.",
    devops:
      "Clustered Node.js runtime backed by Redis caching and automated health monitoring.",
    specs: ["React.js", "Node.js", "Express.js", "MongoDB", "Redis", "Hubtel API"],
    links: { live: null, github: null }
  },

  {
    id: "cash-crop-ghana",
    indexLabel: "08",
    categoryGroup: "Marketplaces",
    region: "Ghana • Agritech",
    editorialTitle: "Cash Crop: Direct Farm-to-Consumer Agritech Marketplace",
    categoryPill: "Agritech Commerce",
    duration: "2 Months",
    title: "CASH CROP",
    objective:
      "Connect Ghanaian smallholder farmers directly with urban buyers through a low-friction marketplace with harvest-timestamp freshness tracking.",
    subtitle:
      "Dual-portal agritech platform facilitating direct farm-to-consumer sales with structured quality vetting and dynamic perishable inventory pricing.",
    tags: "AGRITECH • GHANA • DIRECT MARKETPLACE • MERN",
    techStackPills: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Cloudinary",
      "Tailwind CSS"
    ],
    metadata: {
      role: "Full-Stack Developer",
      type: "Agritech Marketplace",
      architecture: "Dual-Portal Monolith",
      status: "Production"
    },
    impactMetrics: [
      { value: "Direct", label: "Farm-to-Buyer Supply Chain" },
      { value: "Dynamic", label: "Harvest-Age Freshness Pricing" },
      { value: "CDN", label: "Adaptive Low-Data Crop Media" }
    ],
    media: null,
    isPrivate: true,
    summary:
      "Engineered an agritech marketplace empowering rural farmers in Ghana to list harvests directly, pass structured quality vetting, and sell fresh produce with automated shelf-life prioritization.",
    problemStatement:
      "Smallholder farmers lost margins to middlemen and suffered spoilage from slow distribution. Cash Crop introduces a mobile-first farmer supply portal paired with harvest-timestamp freshness tracking.",
    highlights: [
      {
        title: "Core Module 1: Direct Farmer Supply Portal & Vetting Flow",
        description:
          "Built a simplified mobile-first interface enabling farmers to publish harvest quantities, upload crop photos, and track payouts, gated by a structured quality-assurance approval workflow.",
        media: []
      },
      {
        title: "Core Module 2: Dynamic Freshness & Perishable Pricing Engine",
        description:
          "Implemented an inventory lifecycle tracker that prioritizes or applies tiered discounts to perishable produce based on harvest timestamps to minimize spoilage.",
        media: []
      }
    ],
    engineeringHighlights: [
      {
        title: "Time-Sensitive Perishable Inventory Modeling",
        description:
          "Modeled harvest timestamps, shelf-life windows, and real-time stock decrements cleanly in MongoDB to prevent overselling expired batches."
      },
      {
        title: "Adaptive Media Delivery via Cloudinary",
        description:
          "Offloaded crop photo resizing and WebP compression to Cloudinary CDN for fast browsing on low-end mobile devices."
      }
    ],
    challenges: [
      {
        title: "Balancing Shelf-Life Decay with Real-Time Stock Sync",
        description:
          "Ensuring perishable pricing tiers updated accurately without causing checkout price mismatches during peak harvest windows."
      }
    ],
    architecture: {
      diagram:
        "Farmer & Buyer Portals (React) → Express REST API → MongoDB Atlas → Cloudinary Media CDN",
      layers: [
        {
          name: "Frontend Layer",
          description:
            "Dual-interface React web app separating the simplified farmer supply portal from the consumer storefront."
        },
        {
          name: "Backend Layer",
          description:
            "Node.js/Express API orchestrating produce vetting states, freshness lifecycle jobs, and order settlement."
        }
      ]
    },
    securityDetails: {
      list: [
        "Seller Identity Vetting",
        "Curated Listing Approval States",
        "Signed Cloudinary Media Uploads"
      ],
      explanation:
        "Enforced seller verification checkpoints and admin approval gates before agricultural listings become publicly purchasable."
    },
    performanceOptimization: {
      list: [
        "Cloudinary Adaptive Media",
        "Lazy-Loaded Produce Grids",
        "Indexed Category & Freshness Queries"
      ],
      explanation:
        "Combined CDN-level image optimization with lazy-loaded grids for fast mobile browsing."
    },
    futureScaling: [
      "IoT Cold-Chain Telemetry Integration",
      "Automated SMS Listing Alerts for Feature-Phone Farmers"
    ],
    learnings:
      "Learned how to design intuitive software for diverse digital literacy levels while modeling time-sensitive perishable inventory.",
    devops:
      "Deployed on cloud Linux servers with automated MongoDB snapshot backups.",
    specs: ["React.js", "Node.js", "Express.js", "MongoDB", "Cloudinary"],
    links: { live: null, github: null }
  },

  {
    id: "outbox-gym-dubai",
    indexLabel: "09",
    categoryGroup: "Real-Time & SaaS",
    region: "Dubai, UAE • Fitness SaaS",
    editorialTitle: "Outbox Gym: Conflict-Free Trainer Scheduling & Progress Analytics",
    categoryPill: "Fitness SaaS",
    duration: "2 Months",
    title: "OUTBOX GYM",
    objective:
      "Eliminate trainer double-booking across multi-branch Dubai fitness clubs and deliver visual workout progression analytics.",
    subtitle:
      "A gym management and personal training SaaS featuring conflict-checked scheduling matrices, dynamic peak pricing, and Chart.js member analytics.",
    tags: "FITNESS SAAS • DUBAI • SCHEDULING • CHART.JS",
    techStackPills: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Chart.js",
      "Tailwind CSS"
    ],
    metadata: {
      role: "Full-Stack Developer",
      type: "Fitness SaaS",
      architecture: "Modular Monolith",
      status: "Production"
    },
    impactMetrics: [
      { value: "0", label: "Trainer Double-Bookings" },
      { value: "Dynamic", label: "Peak / Off-Peak Session Pricing" },
      { value: "Instant", label: "Pre-Aggregated Progress Charts" }
    ],
    media: null,
    isPrivate: true,
    summary:
      "Built a gym and personal trainer management platform for Dubai clubs, coordinating multi-branch trainer availability via conflict-checked scheduling matrices, dynamic peak pricing, and interactive member performance charts.",
    problemStatement:
      "Coordinating personal trainers across multiple gym locations caused overlapping bookings and rigid flat-rate pricing. Outbox Gym solves this with interval-collision detection and configurable peak/off-peak pricing rules.",
    highlights: [
      {
        title: "Core Module 1: Conflict-Free Trainer Scheduling Matrix",
        description:
          "Developed a real-time interval collision engine evaluating trainer shifts, branch operating hours, and session buffers before atomically confirming member bookings.",
        media: []
      },
      {
        title: "Core Module 2: Dynamic Pricing & Member Progress Analytics",
        description:
          "Implemented configurable peak vs. off-peak session pricing alongside MongoDB-aggregated workout logs rendered via memoized Chart.js progression curves.",
        media: []
      }
    ],
    engineeringHighlights: [
      {
        title: "Date-Time Interval Collision Detection",
        description:
          "Enforced server-side overlap checks across trainer schedules and branch timezones to guarantee conflict-free reservations."
      },
      {
        title: "MongoDB Aggregation Pipelines for Analytics",
        description:
          "Pre-aggregated member strength, attendance, and milestone metrics in MongoDB so dashboard charts render without heavy client-side loops."
      }
    ],
    challenges: [
      {
        title: "Timezone & Pricing Rule Complexity",
        description:
          "Evaluating overlapping peak-hour tiers and multi-branch trainer schedules cleanly without sluggish calendar rendering."
      }
    ],
    architecture: {
      diagram:
        "React Scheduling UI (Chart.js) → Express REST API (Collision & Pricing Engine) → MongoDB Aggregation Pipelines",
      layers: [
        {
          name: "Frontend Layer",
          description:
            "Interactive React booking calendar paired with memoized Chart.js member analytics views."
        },
        {
          name: "Backend Layer",
          description:
            "Node.js & Express API enforcing atomic slot reservations, dynamic pricing rules, and workout aggregations."
        }
      ]
    },
    securityDetails: {
      list: [
        "JWT Session Protection",
        "Member Privacy Controls",
        "Role-Scoped Trainer & Admin APIs"
      ],
      explanation:
        "Protected personal fitness measurements and booking histories with authenticated API scopes and strict role boundaries."
    },
    performanceOptimization: {
      list: [
        "MongoDB Aggregation Pipelines",
        "Memoized Calendar Grids",
        "Indexed Trainer Schedule Queries"
      ],
      explanation:
        "Pre-aggregated historical workout statistics via MongoDB pipelines and memoized calendar cells for smooth UI rendering."
    },
    futureScaling: [
      "Apple Health & Wearable Sync",
      "Adaptive Training Volume Recommendations"
    ],
    learnings:
      "Strengthened expertise in date-time interval collision logic and high-density interactive scheduling UIs.",
    devops:
      "CI/CD automated deployments with environment-isolated staging and production builds.",
    specs: ["React.js", "Node.js", "Express.js", "MongoDB", "Chart.js", "Tailwind CSS"],
    links: { live: null, github: null }
  },

  {
    id: "khayate-tailor-dubai",
    indexLabel: "10",
    categoryGroup: "Marketplaces",
    region: "Dubai, UAE • Bespoke Retail",
    editorialTitle: "Khayate App: Bespoke Garment Configurator & Measurement Vault",
    categoryPill: "Bespoke Configurator",
    duration: "3 Months",
    title: "KHAYATE APP",
    objective:
      "Digitize luxury bespoke tailoring in Dubai with a zero-lag garment customizer, versioned measurement vault, and QR order handovers.",
    subtitle:
      "A bespoke tailoring configurator and atelier management platform enabling layered fabric/cut customization, historical measurement versioning, and QR-verified fulfillment.",
    tags: "TAILORING • DUBAI • CONFIGURATOR • FRAMER MOTION",
    techStackPills: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Framer Motion",
      "AWS S3",
      "Tailwind CSS"
    ],
    metadata: {
      role: "Full-Stack & UI Engineer",
      type: "Bespoke Ecommerce",
      architecture: "Layered Configurator",
      status: "Production"
    },
    impactMetrics: [
      { value: "0ms", label: "Texture Toggle Flicker (Preloaded)" },
      { value: "Versioned", label: "Digital Measurement Vault" },
      { value: "QR", label: "Tamper-Resistant Order Handover" }
    ],
    media: null,
    isPrivate: true,
    summary:
      "Built a digital tailoring platform for Dubai ateliers, pairing an interactive layered garment configurator for clients with a versioned measurement vault and QR-tracked fulfillment for master tailors.",
    problemStatement:
      "Traditional bespoke tailoring relied on paper measurement ledgers and verbal style notes, causing rework on repeat orders. Khayate digitizes style customization and tracks body measurement revisions over time.",
    highlights: [
      {
        title: "Core Module 1: Zero-Lag Layered Garment Configurator",
        description:
          "Built a composable visual configurator preloading high-resolution fabric swatches and cut overlays (collars, cuffs, stitching accents) for instantaneous, flicker-free transitions.",
        media: []
      },
      {
        title: "Core Module 2: Versioned Measurement Vault & QR Handover",
        description:
          "Designed immutable historical measurement snapshots so master tailors can compare fit adjustments across seasonal orders without overwriting prior specs, paired with QR-verified pickup handovers.",
        media: []
      }
    ],
    engineeringHighlights: [
      {
        title: "Asset Preloading & Composable Layer Stack",
        description:
          "Preloaded S3 fabric texture layers on configurator mount and memoized layer components to eliminate visual flicker when toggling cuts and materials."
      },
      {
        title: "Versioned Measurement Schema",
        description:
          "Structured append-only measurement revisions in MongoDB linked to customer profiles and bespoke order IDs."
      }
    ],
    challenges: [
      {
        title: "Authentic Textile & Cut Visualization Across Viewports",
        description:
          "Aligning layered garment parts and fabric textures accurately across responsive viewports without asset loading flicker."
      }
    ],
    architecture: {
      diagram:
        "React Configurator (Framer Motion) → Express REST API → MongoDB (Versioned Measurements) & AWS S3 (Textures)",
      layers: [
        {
          name: "Frontend Layer",
          description:
            "Animated React configurator leveraging Framer Motion and preloaded S3 texture assets for smooth bespoke customization."
        },
        {
          name: "Backend Layer",
          description:
            "Node.js/Express API handling order state, measurement history versioning, and QR handover verification codes."
        }
      ]
    },
    securityDetails: {
      list: [
        "QR Handover Verification",
        "Authenticated Atelier Access",
        "Encrypted Client Measurement Profiles"
      ],
      explanation:
        "Implemented tamper-resistant QR order verification to safeguard high-value bespoke garment pickups and client privacy."
    },
    performanceOptimization: {
      list: [
        "Texture Asset Preloading",
        "Component Memoization",
        "S3 CDN Asset Delivery"
      ],
      explanation:
        "Preloaded fabric texture layers on configurator mount to eliminate flicker when toggling cuts and materials."
    },
    futureScaling: [
      "Camera-Assisted Sizing Estimates",
      "Automated Pattern Cutter Integrations"
    ],
    learnings:
      "Refined UI engineering craft around visual product configurators, asset preloading, and versioned domain modeling.",
    devops:
      "Managed MongoDB clusters paired with AWS S3 texture storage.",
    specs: ["React.js", "Node.js", "Express.js", "MongoDB", "Framer Motion", "AWS S3"],
    links: { live: null, github: null }
  }
];
