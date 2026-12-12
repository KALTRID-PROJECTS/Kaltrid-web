import type { MediaKey } from "./media";

/* ────────────────────────────────────────────────────────────
   SOLUTIONS — What we engineer
   ──────────────────────────────────────────────────────────── */

export type Solution = {
  slug: string;
  index: string;
  title: string;
  summary: string;
  lead: string;
  signals: string[];
  builds: { title: string; text: string }[];
  approach: string[];
  stack: string[];
  tags: string[];
  image: MediaKey;
  seo: { title: string; description: string };
};

export const solutions: Solution[] = [
  {
    slug: "custom-digital-platforms",
    index: "01",
    title: "Custom Digital Platforms",
    summary:
      "Purpose-built applications, portals and platforms designed around specific business requirements.",
    lead:
      "When off-the-shelf software forces your team to change how it works, the software becomes the problem. We design and build platforms that fit the way your business actually operates.",
    signals: [
      "Spreadsheets have quietly become your system of record.",
      "Several subscriptions are patched together to do one job.",
      "Customers email or call for things they should be able to do themselves.",
      "Your process is the advantage — and no product supports it.",
    ],
    builds: [
      { title: "Customer & partner portals", text: "Self-service access to orders, documents, bookings and account information." },
      { title: "Multi-role web applications", text: "One platform, different views and permissions for customers, staff and administrators." },
      { title: "Booking & scheduling platforms", text: "Availability, reservations, reminders and payments in a single flow." },
      { title: "Marketplaces & listing platforms", text: "Structured catalogues, search, enquiries and seller management." },
      { title: "Progressive web apps", text: "App-like experiences on mobile without the overhead of separate native builds." },
    ],
    approach: [
      "Map the real workflow before choosing features.",
      "Design data models that reflect how the business thinks.",
      "Ship a focused first version, then extend with evidence.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "REST & GraphQL APIs"],
    tags: ["Portals", "Web apps", "PWA"],
    image: "planes",
    seo: {
      title: "Custom Software & Web Application Development",
      description:
        "Custom web applications, portals and digital platforms engineered around how your business actually operates — not around the limits of off-the-shelf software.",
    },
  },
  {
    slug: "business-automation",
    index: "02",
    title: "Business Automation",
    summary:
      "Automate repetitive processes, connect workflows and reduce unnecessary manual operations.",
    lead:
      "Most businesses don't need more people doing repetitive work — they need that work to happen on its own, correctly, every time. We identify the high-volume tasks and engineer automations that remove them.",
    signals: [
      "The same information is typed into more than one system.",
      "Approvals wait in someone's inbox.",
      "Weekly reports are assembled by hand.",
      "Follow-ups depend on someone remembering to send them.",
    ],
    builds: [
      { title: "Workflow automation", text: "Connect the tools you already use so data moves between them without re-entry." },
      { title: "Document generation", text: "Quotes, invoices, contracts and reports produced automatically from your data." },
      { title: "Approval flows", text: "Structured, trackable approvals with clear ownership and escalation." },
      { title: "Notification pipelines", text: "Timely email, SMS and messaging updates triggered by real business events." },
      { title: "Scheduled reporting", text: "The numbers you need, delivered on time, without spreadsheet assembly." },
    ],
    approach: [
      "Measure where time is actually being lost.",
      "Automate the highest-volume, lowest-judgement tasks first.",
      "Keep humans in the loop where decisions matter.",
    ],
    stack: ["Node.js", "Webhooks", "Background jobs", "Queues", "Third-party APIs", "Serverless functions"],
    tags: ["Workflows", "Integrations", "Reporting"],
    image: "fins",
    seo: {
      title: "Business Process Automation",
      description:
        "Automate repetitive work, connect disconnected tools and remove manual re-entry with business process automation engineered around your operations.",
    },
  },
  {
    slug: "commerce-systems",
    index: "03",
    title: "Commerce Systems",
    summary:
      "Connected e-commerce experiences, order management, payments, inventory and fulfilment workflows.",
    lead:
      "A storefront is only the visible part of commerce. Behind it sit orders, stock, payments, shipping and customers — and they need to move as one system. We engineer commerce from the storefront to the warehouse.",
    signals: [
      "Stock levels differ between your website, store and marketplaces.",
      "Orders are re-entered into accounting or shipping tools.",
      "Fulfilment status is tracked in chat threads.",
      "Wholesale buyers still order by phone or message.",
    ],
    builds: [
      { title: "Custom & headless storefronts", text: "Fast, distinctive shopping experiences connected to your operations." },
      { title: "Order management", text: "One place to see, process and track every order across channels." },
      { title: "Inventory synchronisation", text: "Accurate stock across website, physical locations and marketplaces." },
      { title: "Payment integration", text: "Payment gateways, refunds, reconciliation and payment links." },
      { title: "B2B ordering portals", text: "Customer-specific pricing, credit terms and repeat ordering." },
    ],
    approach: [
      "Design the order lifecycle end to end, not just checkout.",
      "Treat inventory as a single source of truth.",
      "Build for the peaks, not the average day.",
    ],
    stack: ["Next.js", "Headless commerce APIs", "Payment gateways", "Shipping APIs", "PostgreSQL", "Webhooks"],
    tags: ["E-commerce", "Orders", "Inventory"],
    image: "curve",
    seo: {
      title: "E-commerce Development & Commerce Systems",
      description:
        "Connected e-commerce development — storefronts, order management, inventory, payments and fulfilment engineered as one commerce system.",
    },
  },
  {
    slug: "ai-powered-systems",
    index: "04",
    title: "AI-Powered Systems",
    summary:
      "Practical AI integrations that assist real business processes, information handling and customer interactions.",
    lead:
      "AI is useful when it removes real work reliably. We integrate AI into specific business processes — reading documents, answering routine questions, organising information — with guardrails and human oversight built in.",
    signals: [
      "Your team answers the same questions every day.",
      "Information is extracted from PDFs and emails by hand.",
      "Knowledge lives in documents nobody can search.",
      "Customer enquiries pile up outside business hours.",
    ],
    builds: [
      { title: "Document extraction", text: "Pull structured data from invoices, forms and documents into your systems." },
      { title: "Knowledge assistants", text: "Internal assistants grounded in your own documents and data." },
      { title: "Customer assistance", text: "AI-assisted responses for routine enquiries, with clear human handover." },
      { title: "AI-assisted drafting", text: "Drafts for replies, descriptions and summaries inside existing workflows." },
      { title: "Intelligent search", text: "Find information by meaning across your business content." },
    ],
    approach: [
      "Use AI only where it is reliable enough for the task.",
      "Ground outputs in your own data, not guesswork.",
      "Evaluate, monitor and keep people in control.",
    ],
    stack: ["LLM APIs", "Embeddings", "Vector search", "Retrieval pipelines", "Evaluation & guardrails", "Python / Node.js"],
    tags: ["LLMs", "Documents", "Assistants"],
    image: "surface",
    seo: {
      title: "AI-Powered Business Systems & Workflows",
      description:
        "Practical AI integrations for real business workflows — document extraction, knowledge assistants and customer assistance with guardrails and human oversight.",
    },
  },
  {
    slug: "business-management-systems",
    index: "05",
    title: "Business Management Systems",
    summary:
      "Custom dashboards, internal tools, CRM workflows and operational management platforms.",
    lead:
      "If answering “how are we doing this week?” takes a day of collecting spreadsheets, the business is missing a system. We build internal platforms that give teams a single, reliable view of operations.",
    signals: [
      "There is no single view of what is happening in the business.",
      "Your CRM is a shared spreadsheet.",
      "Staff permissions are managed by sharing passwords.",
      "Decisions wait for someone to compile the numbers.",
    ],
    builds: [
      { title: "Operational dashboards", text: "Live visibility into orders, revenue, workload and performance." },
      { title: "Custom CRM & pipelines", text: "Lead, customer and deal management shaped to your sales process." },
      { title: "Resource & inventory management", text: "Track stock, assets, bookings and capacity in one place." },
      { title: "Roles & permissions", text: "Secure access designed around teams, branches and responsibilities." },
      { title: "Internal admin tools", text: "Fast, purpose-built tools for the tasks your team performs every day." },
    ],
    approach: [
      "Start from the decisions people need to make.",
      "Design for daily use by non-technical teams.",
      "Connect to existing data rather than duplicating it.",
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Role-based access", "Charting & reporting"],
    tags: ["Dashboards", "CRM", "Internal tools"],
    image: "corner",
    seo: {
      title: "Business Management Platforms, Dashboards & CRM",
      description:
        "Custom business management systems — dashboards, CRM workflows, internal tools and operational platforms that give teams one reliable view of the business.",
    },
  },
  {
    slug: "digital-infrastructure",
    index: "06",
    title: "Digital Infrastructure",
    summary:
      "APIs, databases, cloud architecture, integrations and reliable technical foundations.",
    lead:
      "Everything else depends on the foundation. We design the APIs, databases, integrations and cloud environments that keep business systems secure, connected and dependable as they grow.",
    signals: [
      "Your systems cannot exchange data with each other.",
      "Hosting is fragile and nobody is sure how it is configured.",
      "There are no reliable backups or monitoring.",
      "Adding a new tool means another manual export.",
    ],
    builds: [
      { title: "API design & development", text: "Clean, documented APIs that let systems and partners connect safely." },
      { title: "System integrations", text: "Connect ERPs, CRMs, payment providers, logistics and marketplaces." },
      { title: "Database design & migration", text: "Well-structured data, migrated carefully from legacy sources." },
      { title: "Cloud architecture & deployment", text: "Reliable environments, automated deployments and sensible costs." },
      { title: "Security & monitoring", text: "Authentication, access control, backups, logging and alerting." },
    ],
    approach: [
      "Design for clarity first, scale second.",
      "Document everything a future engineer will need.",
      "Automate deployment, backups and recovery.",
    ],
    stack: ["Node.js", "PostgreSQL", "Supabase", "Cloud platforms", "CI/CD", "Observability"],
    tags: ["APIs", "Cloud", "Data"],
    image: "facade",
    seo: {
      title: "Digital Infrastructure, APIs & System Integration",
      description:
        "APIs, databases, integrations and cloud architecture — the secure, reliable technical foundations that connected business systems depend on.",
    },
  },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);

/* ────────────────────────────────────────────────────────────
   INDUSTRIES
   ──────────────────────────────────────────────────────────── */

export type Industry = {
  slug: string;
  name: string;
  intro: string;
  challenges: string[];
  systems: string[];
  image: MediaKey;
};

export const industries: Industry[] = [
  {
    slug: "retail-ecommerce",
    name: "Retail & E-commerce",
    intro: "Selling across a store, a website and marketplaces multiplies the operational work behind every order.",
    challenges: [
      "Stock levels differ between store, website and marketplaces.",
      "Orders processed manually across separate channels.",
      "Little insight into repeat customers and buying patterns.",
    ],
    systems: [
      "Unified inventory and order management",
      "Custom storefront connected to operations",
      "Customer data and retention workflows",
    ],
    image: "indRetail",
  },
  {
    slug: "fashion-apparel",
    name: "Fashion & Apparel",
    intro: "Variants, seasons and returns make fashion one of the most operationally demanding forms of commerce.",
    challenges: [
      "Size and colour variants multiply catalogue complexity.",
      "Seasonal drops put pressure on limited stock.",
      "Returns and exchanges handled by hand.",
    ],
    systems: [
      "Variant-aware catalogue and inventory",
      "Pre-order and drop management",
      "Returns and exchange workflows",
    ],
    image: "indFashion",
  },
  {
    slug: "wholesale-distribution",
    name: "Wholesale & Distribution",
    intro: "B2B trade still runs on calls, messages and spreadsheets — with pricing and credit managed from memory.",
    challenges: [
      "Orders arrive by phone, email and messaging apps.",
      "Customer-specific pricing kept in spreadsheets.",
      "Deliveries and outstanding dues tracked across people.",
    ],
    systems: [
      "B2B ordering portal with tiered pricing",
      "Order-to-invoice automation",
      "Dealer and receivables dashboard",
    ],
    image: "indWholesale",
  },
  {
    slug: "healthcare-clinics",
    name: "Healthcare & Clinics",
    intro: "Clinics need dependable scheduling and records, with privacy treated as a requirement rather than a feature.",
    challenges: [
      "Appointments scheduled by phone and paper registers.",
      "Patient records and follow-ups are not connected.",
      "Reminders and confirmations handled manually.",
    ],
    systems: [
      "Online booking with automated reminders",
      "Patient management with role-based access",
      "Billing and follow-up workflows",
    ],
    image: "indHealthcare",
  },
  {
    slug: "education-training",
    name: "Education & Training",
    intro: "From first enquiry to course completion, education involves many hand-offs that are easy to lose.",
    challenges: [
      "Admissions and enquiries tracked in spreadsheets.",
      "Fee collection and reminders done manually.",
      "Course content and student progress in separate tools.",
    ],
    systems: [
      "Enquiry-to-enrolment pipeline",
      "Fee management with automated reminders",
      "Student and course portal",
    ],
    image: "indEducation",
  },
  {
    slug: "real-estate-construction",
    name: "Real Estate & Construction",
    intro: "Leads, sites, materials and approvals move fast — and information scattered across chats slows everything down.",
    challenges: [
      "Leads from multiple sources go unanswered.",
      "Site progress and material updates shared over messaging.",
      "Project documentation scattered across devices.",
    ],
    systems: [
      "Lead management CRM",
      "Project and site progress tracker",
      "Document and approval management",
    ],
    image: "indRealestate",
  },
  {
    slug: "hospitality-tourism",
    name: "Hospitality & Tourism",
    intro: "Guests expect immediacy, while operators juggle bookings, channels and service requests.",
    challenges: [
      "Bookings arrive from several channels at once.",
      "Guest communication repeated manually for every stay.",
      "Heavy dependence on third-party booking platforms.",
    ],
    systems: [
      "Direct booking engine",
      "Guest communication automation",
      "Occupancy and services dashboard",
    ],
    image: "indHospitality",
  },
  {
    slug: "logistics-operations",
    name: "Logistics & Operations",
    intro: "Every shipment generates questions. Without visibility, the phone becomes the tracking system.",
    challenges: [
      "Shipment status communicated through phone calls.",
      "Dispatch and route planning done manually.",
      "Proof of delivery captured on paper.",
    ],
    systems: [
      "Shipment tracking portal",
      "Dispatch and driver workflows",
      "Digital proof of delivery and exception alerts",
    ],
    image: "indLogistics",
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    intro: "Expertise is the product — yet much of the week goes to onboarding, documents and billing administration.",
    challenges: [
      "Client onboarding spread across long email threads.",
      "Time, billing and project status tracked separately.",
      "Sensitive documents exchanged insecurely.",
    ],
    systems: [
      "Client portal with secure document exchange",
      "Proposal-to-invoice automation",
      "Project and utilisation dashboard",
    ],
    image: "indServices",
  },
  {
    slug: "growing-businesses",
    name: "Growing Businesses",
    intro: "Growth adds manual work faster than it adds people. The systems that worked at ten customers break at a thousand.",
    challenges: [
      "Tools adopted one at a time that don't connect.",
      "Processes that live only in people's heads.",
      "Manual work growing faster than the team.",
    ],
    systems: [
      "Systems audit and integration roadmap",
      "Consolidated internal operations platform",
      "Automation of the highest-volume tasks",
    ],
    image: "indGrowing",
  },
];

/* ────────────────────────────────────────────────────────────
   PROBLEMS, THINKING, PROCESS, SYSTEM
   ──────────────────────────────────────────────────────────── */

export const problems = [
  {
    title: "Repetitive work consuming valuable time",
    text: "Skilled people spend hours copying data, chasing updates and preparing the same documents.",
    symptom: "The same order typed into three systems",
  },
  {
    title: "Information scattered across platforms",
    text: "Customer details in one place, orders in another, conversations in a third — and no single version of the truth.",
    symptom: "“Which spreadsheet is the latest?”",
  },
  {
    title: "Manual order and customer management",
    text: "Orders, enquiries and follow-ups depend on someone noticing them in time.",
    symptom: "Orders confirmed over chat, tracked from memory",
  },
  {
    title: "Disconnected departments and workflows",
    text: "Sales, operations and accounts each work in their own tools, with hand-offs that leak information.",
    symptom: "Hand-offs by forwarded email",
  },
  {
    title: "No visibility into operations",
    text: "Simple questions about performance take days to answer, so decisions are made on instinct.",
    symptom: "Reports compiled by hand every Monday",
  },
  {
    title: "Systems that cannot adapt to growth",
    text: "Tools chosen for a smaller business become the constraint on a larger one.",
    symptom: "Workarounds for the workarounds",
  },
];

export const thinking = [
  {
    index: "01",
    title: "Understand",
    text: "Understand the business, its processes and operational challenges — how work actually flows, where it stalls and what it costs.",
    points: ["Process mapping", "Stakeholder conversations", "Systems audit"],
  },
  {
    index: "02",
    title: "Engineer",
    text: "Design and build technology around the actual requirements — not around a template, a trend or a preferred tool.",
    points: ["System architecture", "Interface design", "Software engineering"],
  },
  {
    index: "03",
    title: "Connect",
    text: "Integrate systems, automate workflows and continuously improve them, so the whole business moves as one.",
    points: ["Integrations", "Automation", "Continuous improvement"],
  },
];

export const process = [
  { index: "01", title: "Discover", text: "Understand the business challenge, the people involved and how work flows today." },
  { index: "02", title: "Define", text: "Identify the requirements, priorities, constraints and the right technical approach." },
  { index: "03", title: "Design", text: "Structure the experience, data and system architecture before writing production code." },
  { index: "04", title: "Develop", text: "Engineer, integrate and test the solution in focused, reviewable increments." },
  { index: "05", title: "Evolve", text: "Maintain, measure, improve and adapt the system as the business changes." },
];

export type SystemLayer = {
  id: string;
  index: string;
  title: string;
  text: string;
  modules: string[];
};

export const systemLayers: SystemLayer[] = [
  {
    id: "experience",
    index: "L1",
    title: "Customer Experience",
    text: "The interfaces your customers and partners use — websites, storefronts, portals and apps.",
    modules: ["Websites", "Storefronts", "Customer portals", "Mobile web apps"],
  },
  {
    id: "applications",
    index: "L2",
    title: "Business Applications",
    text: "The tools your team uses to run the business — administration, CRM, orders and operations.",
    modules: ["Admin panels", "CRM", "Order management", "Internal tools"],
  },
  {
    id: "automation",
    index: "L3",
    title: "Automation & Integrations",
    text: "The connective layer that moves information between systems and removes manual steps.",
    modules: ["Workflows", "Payments", "Notifications", "Third-party APIs"],
  },
  {
    id: "data",
    index: "L4",
    title: "Data & Operations",
    text: "A structured, secure foundation where business data lives and stays consistent.",
    modules: ["Databases", "Inventory", "Records", "Access control"],
  },
  {
    id: "insights",
    index: "L5",
    title: "Insights & Improvement",
    text: "Reporting, AI capabilities and feedback loops that help the business see clearly and improve.",
    modules: ["Dashboards", "Reports", "AI assistance", "Monitoring"],
  },
];

export const systemCapabilities = [
  { label: "Customer-facing interfaces", layers: ["experience"] },
  { label: "Administrative systems", layers: ["applications"] },
  { label: "Business workflows", layers: ["applications", "automation"] },
  { label: "Payment integrations", layers: ["experience", "automation"] },
  { label: "Notifications", layers: ["automation"] },
  { label: "Data management", layers: ["data"] },
  { label: "AI capabilities", layers: ["automation", "insights"] },
  { label: "Reporting & visibility", layers: ["data", "insights"] },
];

export const heroLayers = [
  { id: "customers", label: "Customers", text: "Storefronts, portals and every touchpoint your customers use." },
  { id: "commerce", label: "Commerce", text: "Orders, payments, inventory and fulfilment moving as one." },
  { id: "operations", label: "Operations", text: "The internal tools and workflows your team relies on daily." },
  { id: "automation", label: "Automation", text: "Repetitive steps removed. Systems that hand work to each other." },
  { id: "intelligence", label: "Intelligence", text: "Practical AI and reporting that turn activity into insight." },
  { id: "data", label: "Data", text: "One structured, secure source of truth beneath everything." },
];

export const requirementTypes = [
  "Custom digital platform",
  "Business automation",
  "Commerce / e-commerce system",
  "AI-powered system",
  "Business management system",
  "Digital infrastructure / integrations",
  "Not sure yet — need guidance",
];

export const budgetRanges = [
  "Prefer not to say",
  "Under ₹2 lakh",
  "₹2 – 5 lakh",
  "₹5 – 15 lakh",
  "₹15 lakh +",
  "Need help estimating",
];

export const contactMethods = ["Email", "Phone call", "WhatsApp"];
