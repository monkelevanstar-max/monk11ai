import {
  Activity,
  AlertTriangle,
  Battery,
  Bell,
  Building2,
  Clock,
  Cloud,
  Database,
  Factory,
  FileSearch,
  Gauge,
  HeartPulse,
  Home,
  Inbox,
  LayoutDashboard,
  Link2,
  MonitorSmartphone,
  Monitor,
  Network,
  Radio,
  ShieldCheck,
  Sparkles,
  Sun,
  TrendingUp,
  Truck,
  UserCheck,
  Users,
  Wallet,
  Warehouse,
  Wifi,
  Wind,
  Zap,
} from "lucide-react";
import batteryOverviewImg from "../assets/images/case-studies/battery-health-monitoring-overview.webp";
import batteryFieldImg from "../assets/images/case-studies/battery-monitoring-field.webp";
import enterpriseAutomationImg from "../assets/images/case-studies/enterprise-automation-overview.webp";

export const caseStudies = [
  {
    slug: "battery-health-monitoring",
    featured: true,
    badge: "Flagship Case Study",
    status: "Active Engagement",
    category: "Industrial IoT · Energy Infrastructure",
    title: "Smart Battery Monitoring Platform",
    accent: "Monitoring Platform",
    subtitle:
      "Centralized monitoring and cloud intelligence for distributed battery infrastructure",
    overviewImage: batteryOverviewImg,
    overviewImageAlt:
      "Smart Battery Health Monitoring System overview diagram — battery fleet, BHMS devices, connectivity, cloud platform and monitoring dashboard, with challenges, solution, tech stack and business outcomes",
    cardImage: batteryFieldImg,
    cardImageAlt:
      "Field engineer reviewing live battery voltage, current and temperature readings on a tablet in front of a battery bank",
    intro:
      "Monk11 is building a centralized Battery Health Monitoring System (BHMS) that connects hundreds of existing battery-monitoring devices across sites to a single cloud platform — replacing scattered, vendor-locked dashboards with unified live monitoring, historical analytics and threshold-based alerting.",
    stats: [
      { value: "200–300", label: "monitoring devices per site" },
      { value: "1 / min", label: "continuous telemetry interval" },
      { value: "≈15.77 Cr", label: "projected readings a year at scale" },
    ],
    problemKicker: "Challenges",
    problemIntro:
      "Businesses running large battery installations can't see what's happening across hundreds of batteries spread over multiple sites — so problems get caught late, on a scheduled visit, instead of the moment they start.",
    challenges: [
      {
        title: "No centralized visibility",
        desc: "When hundreds of batteries are distributed across locations, operations teams don't have one view of voltage, current, temperature, connectivity or history — only scattered, vendor-specific tools.",
      },
      {
        title: "Manual monitoring, delayed detection",
        desc: "Without continuous monitoring, abnormal voltage or temperature can go unnoticed until a technician inspects the site or a battery actually fails.",
      },
      {
        title: "Multi-site management at scale",
        desc: "Managing devices, identifying problem locations and preparing reports gets harder with every new customer or site, without structured software.",
      },
      {
        title: "Unexpected failures and replacement costs",
        desc: "Poor visibility into operating conditions makes it hard to catch warning signs early — leading to unplanned replacements, downtime and extra maintenance visits.",
      },
    ],
    resultsKicker: "Key Results (Targeted)",
    results: [
      {
        title: "Centralized visibility",
        desc: "One platform to monitor battery health across every site, replacing fragmented vendor dashboards.",
      },
      {
        title: "Proactive alerting",
        desc: "Threshold-based alarms designed to flag abnormal readings before they become failures.",
      },
      {
        title: "Scalable foundation",
        desc: "Architecture built to grow from the first site to the full battery infrastructure.",
      },
    ],
    solutionKicker: "How It Works",
    solutionIntro:
      "We connect the client's existing battery-monitoring hardware directly into a centralized IoT pipeline — no hardware replacement required. Readings travel over 4G, Wi-Fi or RS485 into an MQTT-based cloud backend, where they're validated, stored as time-series data and checked against configurable thresholds in real time.",
    flow: [
      {
        icon: Battery,
        label: "Battery Fleet",
        desc: "200–300 batteries + BHMS monitoring devices capturing voltage, current & temperature",
      },
      {
        icon: Wifi,
        label: "Connectivity",
        desc: "4G · Wi-Fi · RS485 feeding into an MQTT messaging layer",
      },
      {
        icon: Cloud,
        label: "Cloud Backend",
        desc: "Ingestion, validation & time-series storage",
      },
      {
        icon: LayoutDashboard,
        label: "Application Layer",
        desc: "Live dashboards, threshold alerts & health reports",
      },
    ],
    flowCaption:
      "Initial deployment: ≈200–300 devices per site · 1 reading per minute · 4G / Wi-Fi / RS485 connectivity",
    techStack: [
      "React.js / Next.js",
      "Node.js / NestJS",
      "MQTT (EMQX)",
      "PostgreSQL + TimescaleDB",
      "Redis",
      "WebSockets",
      "Docker",
      "AWS / Azure",
    ],
    whyItWorks: [
      {
        icon: Link2,
        title: "Hardware-agnostic integration",
        desc: "Works directly with the client's existing BHMS devices — no rip-and-replace.",
      },
      {
        icon: Zap,
        title: "Real-time telemetry",
        desc: "Voltage, current & temperature streamed and checked every minute via MQTT.",
      },
      {
        icon: TrendingUp,
        title: "Built to scale",
        desc: "Time-series storage and device management designed for hundreds of devices per site.",
      },
    ],
    platformFeatures: [
      { module: "Device Management", functionality: "Register and manage BHMS devices" },
      { module: "Customer Management", functionality: "Organize customers and their installations" },
      { module: "Site Management", functionality: "Manage batteries across different locations" },
      { module: "Live Monitoring", functionality: "Display voltage, current and temperature" },
      { module: "Device Status", functionality: "Track online / offline connectivity" },
      { module: "Alert Management", functionality: "Generate threshold-based alerts" },
      { module: "Historical Data", functionality: "Review battery readings over time" },
      { module: "Analytics", functionality: "Visualize battery parameter trends" },
      { module: "Reports", functionality: "Generate customer-wise and site-wise reports" },
      { module: "User Management", functionality: "Control access through user roles" },
    ],
    scaleMath: {
      perSite: "300 devices",
      perMinute: "300 messages / min",
      perHour: "18,000 messages / hr",
      perDay: "432,000 messages / day",
      perYear: "≈15.77 Cr messages / year",
    },
    outcomes: [
      {
        title: "Centralized visibility",
        desc: "Monitor batteries across multiple sites through one platform.",
      },
      {
        title: "Reduced manual monitoring",
        desc: "Less dependence on repeated physical inspections for routine checks.",
      },
      {
        title: "Faster issue identification",
        desc: "Abnormal readings surfaced through configurable alerts, not a scheduled visit.",
      },
      {
        title: "Improved maintenance planning",
        desc: "Historical readings help prioritize inspections instead of guessing.",
      },
      {
        title: "Scalable management",
        desc: "Support additional customers, sites and devices through one structured platform.",
      },
    ],
    disclaimer:
      "This is an active engagement. The results above are targeted outcomes the platform is designed to deliver, not yet independently measured — we'll publish verified numbers once the deployment has production data behind it.",
    cta: {
      title: "Have hundreds of connected devices",
      accent: "to monitor?",
      body: "Monk11 can help you connect your hardware, collect real-time data, and build a centralized platform around your actual operational requirements.",
    },
    seoTitle: "Smart Battery Monitoring Platform — Industrial IoT Case Study | Monk11",
    seoDescription:
      "How Monk11 is building a centralized, cloud-connected Battery Health Monitoring System for 200–300+ devices per site — real-time telemetry, alerts and analytics.",
  },
  {
    slug: "smart-energy-monitoring",
    badge: "Capability",
    category: "Energy Monitoring · Smart Buildings · Industrial IoT",
    title: "Smart Energy Monitoring",
    accent: "Energy Monitoring",
    subtitle: "Turning raw meter data into automated energy decisions",
    intro:
      "IoT energy monitoring that tracks electricity, water and heat consumption in real time — surfacing waste, catching equipment failures early, and optimizing usage across every site from a single dashboard.",
    problemKicker: "The Problem",
    problemIntro:
      "Facilities often run separate tools for power, water and heat metering — making it hard to catch waste or predict failures before costs add up.",
    challenges: [
      { title: "No single view across electricity, water & heat usage", desc: "" },
      { title: "Equipment failures caught late, after downtime or damage", desc: "" },
      { title: "Manual reporting for compliance & audits", desc: "" },
    ],
    solutionKicker: "How We Solved It",
    solutionIntro:
      "We connect smart meters and industrial sensors through an IoT gateway speaking MQTT and Modbus, then run readings through a rule engine that flags anomalies — a spike, a drop, an out-of-range value — the moment they happen. Results reach facility teams as live dashboards, mobile alerts and scheduled reports, with history kept for time-of-day and seasonal optimization.",
    flow: [
      {
        icon: Gauge,
        label: "Smart Meters & Sensors",
        desc: "Electricity, water, heat & environmental readings",
      },
      {
        icon: Network,
        label: "IoT Gateway",
        desc: "MQTT · Modbus · CoAP protocol bridging",
      },
      {
        icon: AlertTriangle,
        label: "Rule Engine",
        desc: "Anomaly & threshold detection in real time",
      },
      {
        icon: MonitorSmartphone,
        label: "Dashboards & Alerts",
        desc: "Live monitoring, notifications & reporting",
      },
    ],
    techStack: [
      "MQTT",
      "Modbus",
      "CoAP / HTTP / LwM2M",
      "Rule Engine (Kafka / SQS)",
      "Time-Series Database",
      "Mobile Alerts",
    ],
    whyItWorks: [
      {
        icon: Zap,
        title: "Failure detection",
        desc: "Unusual voltage, water or heat patterns are flagged before they become costly failures.",
      },
      {
        icon: Clock,
        title: "Dynamic optimization",
        desc: "Usage adjusts automatically by time of day, load or site conditions to cut waste.",
      },
      {
        icon: LayoutDashboard,
        title: "Centralized control",
        desc: "One platform oversees electricity, water and heat across every site from a single screen.",
      },
    ],
    applications: [
      { icon: Factory, label: "Factories" },
      { icon: Building2, label: "Campuses" },
      { icon: Warehouse, label: "Commercial Buildings" },
      { icon: Database, label: "Data Centres" },
    ],
    cta: {
      title: "Running separate tools for power,",
      accent: "water and heat?",
      body: "Monk11 can bring your meters and sensors onto one platform with real-time alerts and reporting.",
    },
    seoTitle: "Smart Energy Monitoring — Industrial IoT Capability | Monk11",
    seoDescription:
      "IoT energy monitoring platforms that track electricity, water and heat in real time, flag anomalies, and cut waste across every site.",
  },
  {
    slug: "scada-energy-management",
    badge: "Capability",
    category: "SCADA · Renewable Energy · Grid & Microgrid",
    title: "SCADA Energy Management",
    accent: "Energy Management",
    subtitle: "One live view from generation to distribution",
    intro:
      "A real-time SCADA layer that brings generation (solar, wind, generators), storage (batteries) and distribution (transformers, grid) onto a single operating picture — so operators see the full power flow and respond to faults as they happen.",
    problemKicker: "The Problem",
    problemIntro:
      "Generation, storage and distribution are usually monitored through separate systems — so operators piece the picture together manually when a fault occurs.",
    challenges: [
      { title: "Generation, storage & distribution tracked in disconnected tools", desc: "" },
      { title: "Delayed fault response without a single live view", desc: "" },
      { title: "Legacy PLCs / RTUs hard to bridge to modern dashboards", desc: "" },
    ],
    solutionKicker: "How We Solved It",
    solutionIntro:
      "We bridge PLCs, RTUs, inverters and meters into one IoT gateway over Modbus, OPC-UA and BACnet — with local buffering so data isn't lost during outages. The site is then rendered as a live mimic diagram: generation, batteries, transformers and grid, all on one screen, with alarms that escalate automatically if unacknowledged.",
    flow: [
      {
        icon: Sun,
        label: "Power Assets",
        desc: "Generation (solar, wind, generators), storage (batteries) & distribution (transformers, grid)",
      },
      {
        icon: Network,
        label: "IoT Gateway",
        desc: "Modbus · OPC-UA · BACnet bridging",
      },
      {
        icon: Gauge,
        label: "SCADA Platform",
        desc: "Live mimic diagram & calculated fields",
      },
      {
        icon: Monitor,
        label: "Operator Dashboard",
        desc: "Live view & alarm escalation",
      },
    ],
    techStack: [
      "Modbus RTU/TCP",
      "OPC-UA",
      "BACnet",
      "IoT Gateway",
      "Rule Chains & Calculated Fields",
      "Email / SMS / Webhook Alerts",
    ],
    whyItWorks: [
      {
        icon: LayoutDashboard,
        title: "Unified operating view",
        desc: "Generation, storage and distribution shown together on one live mimic diagram.",
      },
      {
        icon: Zap,
        title: "Faster fault response",
        desc: "Alarms escalate automatically the moment a reading goes out of range.",
      },
      {
        icon: Link2,
        title: "Legacy-friendly bridging",
        desc: "Modbus, OPC-UA and BACnet connect older PLCs & RTUs without replacing hardware.",
      },
    ],
    applications: [
      { icon: Factory, label: "Industrial Plants" },
      { icon: Wind, label: "Renewable Plants" },
      { icon: Zap, label: "Utilities & Microgrids" },
    ],
    cta: {
      title: "Generation, storage and distribution",
      accent: "in one view?",
      body: "Monk11 can bridge your PLCs, RTUs and meters into a single live SCADA picture.",
    },
    seoTitle: "SCADA Energy Management — Industrial IoT Capability | Monk11",
    seoDescription:
      "A real-time SCADA layer unifying generation, storage and distribution for faster fault response and legacy-friendly PLC/RTU integration.",
  },
  {
    slug: "smart-assisted-living",
    badge: "Capability",
    category: "Healthcare IoT · Assisted Living · Wearables",
    title: "Smart Assisted Living",
    accent: "Assisted Living",
    subtitle: "Helping caregivers notice problems sooner",
    intro:
      "Wearables and room sensors stream vitals, location and environment data to one platform — alerting staff the moment a resident needs attention, using thresholds tuned to each individual.",
    problemKicker: "The Problem",
    problemIntro:
      "A resident's condition can change quickly between staff rounds — and generic, facility-wide alerts don't reflect how urgent an individual case really is.",
    challenges: [
      { title: "Condition changes missed between manual rounds", desc: "" },
      { title: "One-size-fits-all alerts, not tuned per resident", desc: "" },
      { title: "No historical view for chronic condition tracking", desc: "" },
    ],
    solutionKicker: "How We Solved It",
    solutionIntro:
      "Wearables and room sensors stream vitals, approximate location and room conditions over BLE and LoRaWAN into one platform. Each resident gets their own alert thresholds, so staff are notified based on what's actually abnormal for that person — with automatic escalation if an alert goes unacknowledged, and full history retained for trend review.",
    flow: [
      {
        icon: HeartPulse,
        label: "Wearables & Room Sensors",
        desc: "Vitals, location & room conditions via BLE / LoRaWAN",
      },
      {
        icon: Radio,
        label: "Gateway",
        desc: "BLE · LoRaWAN · MQTT connectivity",
      },
      {
        icon: Cloud,
        label: "Cloud Platform",
        desc: "Location estimation & per-resident threshold rules",
      },
      {
        icon: Bell,
        label: "Caregiver Alerts",
        desc: "App · SMS · Email, with escalation",
      },
    ],
    techStack: [
      "BLE / LoRaWAN Wearables",
      "MQTT / CoAP / HTTP",
      "RSSI-Based Location Estimation",
      "Role-Based Access & Audit Logs",
      "App / SMS / Email Alerts",
    ],
    whyItWorks: [
      {
        icon: Clock,
        title: "Faster emergency response",
        desc: "Vitals and panic alerts reach staff immediately, not at the next scheduled round.",
      },
      {
        icon: Users,
        title: "Personalized thresholds",
        desc: "Each resident's alerts are tuned to their own baseline, not a one-size-fits-all rule.",
      },
      {
        icon: ShieldCheck,
        title: "Full history on demand",
        desc: "Every reading is retained for chronic condition review and compliance reporting.",
      },
    ],
    applications: [
      { icon: Home, label: "Assisted Living Facilities" },
      { icon: HeartPulse, label: "Hospitals" },
      { icon: Activity, label: "Rehabilitation Centres" },
    ],
    cta: {
      title: "Want caregivers to know",
      accent: "the moment it matters?",
      body: "Monk11 can connect wearables and room sensors into one alerting platform tuned to each resident.",
    },
    seoTitle: "Smart Assisted Living — Healthcare IoT Capability | Monk11",
    seoDescription:
      "Wearables and room sensors streaming vitals and alerts to caregivers, with per-resident thresholds and full history for compliance.",
  },
  {
    slug: "enterprise-workflow-automation",
    featured: true,
    badge: "Featured Case Study",
    status: "Active Engagement",
    category: "Enterprise AI · Workflow & Finance Automation",
    title: "AI-Powered Enterprise Workflow & Finance Automation",
    accent: "Workflow & Finance Automation",
    subtitle:
      "One connected automation layer across commercial, procurement & finance",
    cardImage: enterpriseAutomationImg,
    cardImageAlt:
      "AI-powered automation for industrial operations — enquiries by email, WhatsApp and PDF/Excel flow through an AI engine into Zoho CRM, Zoho Books and warehouse management, driving RFQ processing, quotations, sales orders, purchase orders, dispatch and finance reporting",
    cardImageFit: "contain",
    overviewImage: enterpriseAutomationImg,
    overviewImageAlt:
      "AI-Powered Automation for Industrial Operations overview diagram — enquiry channels, AI document understanding, Zoho/warehouse integration, the 6-step workflow, and the RFQ management dashboard",
    intro:
      "For an engineering & industrial supply business, Monk11 is building an AI-assisted automation layer across 10 business workflows — from customer enquiry to quotation, procurement, dispatch and finance — directly inside their existing Zoho and warehouse systems.",
    stats: [
      { value: "10", label: "business workflows automated" },
      { value: "2", label: "core divisions — commercial & finance" },
      { value: "4", label: "delivery milestones" },
    ],
    problemKicker: "Challenges",
    problemIntro:
      "Enquiries, quotations, procurement and finance were running as separate, manual workflows — so nothing was visible end to end, and small teams absorbed the busywork.",
    challenges: [
      {
        title: "Manual document processing",
        desc: "Customer RFQs and quotations handled by hand across PDF, Excel and Word formats.",
      },
      {
        title: "Disconnected operations",
        desc: "Sales, procurement, dispatch and finance ran as separate, uncoordinated workflows.",
      },
      {
        title: "Scattered financial visibility",
        desc: "AP/AR, GST reconciliation and collections tracked manually with no consolidated reporting.",
      },
    ],
    resultsKicker: "Key Results (Targeted)",
    results: [
      {
        title: "One connected ecosystem",
        desc: "Commercial, procurement and finance workflows unified inside the client's existing Zoho and WMS systems.",
      },
      {
        title: "AI-assisted document handling",
        desc: "Enquiries and RFQs processed with AI-driven product matching and quotation drafting.",
      },
      {
        title: "Consolidated management visibility",
        desc: "A single reporting layer across sales, procurement and financial operations.",
      },
    ],
    solutionKicker: "How It Works",
    solutionIntro:
      "We mapped the client's full enquiry-to-cash cycle and layered AI automation on top of it — inside their existing Zoho and warehouse systems, not a separate app. AI reads incoming RFQs, matches products against the item master, and drafts quotations using historical pricing; confirmed orders flow into procurement, dispatch and finance, with people kept in the loop on pricing and uncertain matches.",
    flow: [
      {
        icon: Inbox,
        label: "Enquiry & RFQ Intake",
        desc: "Customer documents and specs arrive across PDF, Excel and Word",
      },
      {
        icon: Sparkles,
        label: "AI Matching & Quotation",
        desc: "Product matching against the item master and quotation drafting from historical pricing",
      },
      {
        icon: Truck,
        label: "Order, Procurement & Dispatch",
        desc: "Confirmed orders flow into procurement and warehouse dispatch",
      },
      {
        icon: Wallet,
        label: "Finance & Reconciliation",
        desc: "AP/AR, GST reconciliation, expense and collections tracking",
      },
      {
        icon: LayoutDashboard,
        label: "Unified Management Dashboards",
        desc: "Consolidated operational and financial visibility for leadership",
      },
    ],
    techStack: [
      "Zoho CRM / Zoho Books",
      "Custom WMS",
      "Large Language Models (LLMs)",
      "REST APIs",
      "Email & WhatsApp Integration",
      "Workflow Orchestration",
    ],
    whyItWorks: [
      {
        icon: FileSearch,
        title: "AI document understanding",
        desc: "Reads RFQs across PDF, Excel & Word to extract products and specs automatically.",
      },
      {
        icon: UserCheck,
        title: "Human-in-the-loop",
        desc: "People stay in control of pricing decisions and uncertain product matches.",
      },
      {
        icon: Link2,
        title: "Native Zoho integration",
        desc: "Automation runs inside the client's existing CRM, Books and warehouse system.",
      },
    ],
    platformFeatures: [
      { module: "01 — RFQ Management", functionality: "AI-powered enquiry intake" },
      { module: "02 — Quotation Management", functionality: "AI-assisted quotation drafting" },
      { module: "03 — Sales Order Management", functionality: "Commercial automation" },
      { module: "04 — Procurement & Dispatch", functionality: "Commercial automation" },
      { module: "05 — Accounts Payable", functionality: "Finance automation" },
      { module: "06 — Accounts Receivable", functionality: "Finance automation" },
      { module: "07 — GST Reconciliation", functionality: "Finance automation" },
      { module: "08 — Expense Management", functionality: "Finance automation" },
      { module: "09 — Collections Management", functionality: "Finance automation" },
      { module: "10 — MIS Reports & Dashboards", functionality: "Consolidated reporting" },
    ],
    disclaimer:
      "This is an active engagement. The results above are targeted outcomes the automation layer is designed to deliver, not yet independently measured.",
    cta: {
      title: "Running sales, procurement and finance",
      accent: "as separate tools?",
      body: "Monk11 can map your enquiry-to-cash cycle and automate it inside the systems you already run — no rip-and-replace.",
    },
    seoTitle: "AI-Powered Enterprise Workflow & Finance Automation — Case Study | Monk11",
    seoDescription:
      "How Monk11 is unifying commercial, procurement and finance workflows for an engineering & industrial supply business inside their existing Zoho and warehouse systems.",
  },
];

export const getCaseStudy = (slug) =>
  caseStudies.find((item) => item.slug === slug);
