export interface FlowNode {
  label: string;
  sub?: string;
}

export interface FlowBranch {
  condition: string;
  nodes: FlowNode[];
  note?: string;
}

export interface FlowRowNode {
  label: string;
  sub?: string;
  tag?: "Approval" | "Client";
}

export interface FlowRow {
  label: string;
  nodes: FlowRowNode[];
}

export interface FlowAside {
  label: string;
  items: { label: string; sub?: string }[];
}

export interface ProjectFlow {
  note?: string;
  start?: FlowNode[];
  decision?: string;
  branches?: FlowBranch[];
  rows?: FlowRow[];
  aside?: FlowAside;
}

export interface Project {
  number: string;
  slug: string;
  company: string;
  title: string;
  category: string;
  theme: "light" | "dark";
  image: string;
  liveUrl: string;
  overview: string;
  outcome: string;
  problems: string[];
  solutions: string[];
  role: string[];
  tags: string[];
  flow: ProjectFlow;
}

export const projects: Project[] = [
  {
    number: "01",
    slug: "alufab-landing",
    company: "ALUFAB",
    title: "Landing Page",
    category: "Web Design",
    theme: "dark",
    image: "/work/alufab-landing.jpg",
    liveUrl: "https://www.alufab.co.in/",
    overview:
      "ALUFAB fabricates facades, glazing, and aluminium systems for commercial buildings, but had no website — every lead came through referrals and word of mouth.",
    outcome:
      "ALUFAB has a credible digital presence for the first time, giving cold leads a project gallery and a clear way to start a conversation.",
    problems: [
      "No digital presence meant no way to showcase completed facade work.",
      "Credibility relied entirely on referrals, with nothing to show a cold lead.",
      "No structured way for a prospect to start a conversation.",
    ],
    solutions: [
      "Designed a corporate site built around the work itself — services, process, and a project gallery.",
      "Gave the brand a clean, structural visual identity that matches the industry.",
      "Added a clear \"Start a Project\" path from the homepage.",
    ],
    role: [
      "UI/UX design and visual identity direction",
      "Frontend development in Next.js and Tailwind CSS",
      "Deployment",
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    flow: {
      start: [
        { label: "Home" },
        { label: "Browse Gallery" },
        { label: "Filter by category", sub: "6 service types" },
      ],
      decision: "Found matching work?",
      branches: [
        {
          condition: "NO",
          nodes: [{ label: "Refine filter", sub: "Try another category" }],
          note: "↻ back to Filter by category",
        },
        {
          condition: "YES",
          nodes: [
            { label: "View project detail", sub: "Lightbox with caption" },
            { label: "Contact page" },
            { label: "Fill enquiry form", sub: "Name / Phone / Email / Message" },
            { label: "Submit", sub: "Lead routed to client's inbox" },
            { label: "Thank-you confirmation" },
          ],
        },
      ],
    },
  },
  {
    number: "02",
    slug: "alufab-erp",
    company: "ALUFAB",
    title: "ERP",
    category: "Product Design",
    theme: "light",
    image: "/work/alufab-erp.png",
    liveUrl: "",
    overview:
      "A project ERP + client portal for running facade projects end to end — quotations, project setup, planning, procurement and execution, then reporting and closure, with a separate gated view for clients.",
    outcome:
      "Project status, approvals, and procurement now live in one system instead of spreadsheets and WhatsApp, and clients can check progress without calling for an update.",
    problems: [
      "Project status, approvals, and procurement lived across spreadsheets and WhatsApp threads.",
      "No single view of what was delayed, in progress, or waiting on approval.",
      "Clients had no visibility into their own project without calling for an update.",
    ],
    solutions: [
      "Built one app serving both the internal ERP and a client-facing portal from the same codebase.",
      "Mapped the full lifecycle into six stages: sign in, quotations, project setup, planning, procurement/execution, reporting and closure.",
      "Marked every approval step and every client-visible step explicitly in the flow so ownership is never ambiguous.",
    ],
    role: [
      "Product design — end-to-end flow across 6 stages plus an admin settings layer",
      "Full-stack build: Next.js app, Auth.js login, MongoDB via Mongoose",
      "Infrastructure setup: hosting, file storage, email, and DNS",
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "Auth.js",
      "bcrypt",
      "MongoDB Atlas",
      "Mongoose",
      "Cloudflare R2",
      "Brevo (SMTP)",
      "Railway",
      "GitHub",
      "GoDaddy DNS",
      "Bitwarden",
    ],
    flow: {
      note:
        "How a project moves through the ERP. Read top to bottom: sign in, win the quote, set up, plan, buy and build, then report and close. Each row reads left to right. An accepted quote (row 2) is what starts row 3. Settings on the right are for Owner and Admin only.",
      rows: [
        {
          label: "1. Sign in and see your work",
          nodes: [
            { label: "Sign in", sub: "Forgot password: reset link by email" },
            { label: "Dashboard", sub: "My dashboard or company view" },
            { label: "To approve", sub: "POs and expenses waiting on you", tag: "Approval" },
          ],
        },
        {
          label: "2. Win the work (Quotations)",
          nodes: [
            { label: "Upload quotation", sub: "Client, value, planned expenses" },
            { label: "Quotation follow-up", sub: "Pending, approved, rejected, drafts" },
            { label: "Client accepts or rejects the quote", tag: "Client" },
            { label: "Quote summary report", sub: "Win rate by quarter or year" },
          ],
        },
        {
          label: "3. Set up the project (after a quote is accepted)",
          nodes: [
            { label: "Add or pick client" },
            { label: "Invite client to the portal", tag: "Client" },
            { label: "Create project", sub: "Dates, PM, scope, value" },
            { label: "Project details", sub: "Status, team, money" },
          ],
        },
        {
          label: "4. Plan",
          nodes: [
            { label: "Tasks and Gantt", sub: "Who does what, by when" },
            { label: "BOQ", sub: "Items, rates, budget" },
            { label: "BOM", sub: "Materials worked out from BOQ" },
            { label: "Send BOQ or BOM", sub: "Email or PDF to client", tag: "Client" },
            { label: "Client approves the BOQ", tag: "Approval" },
          ],
        },
        {
          label: "5. Buy and build",
          nodes: [
            { label: "Raise purchase order", sub: "From BOM materials" },
            { label: "PO approval", sub: "Owner or admin approves", tag: "Approval" },
            { label: "Goods received (GRN)", sub: "Material reaches site" },
            { label: "Work updates, expenses, daily report (DPR)" },
            { label: "Client signs off finished work", tag: "Approval" },
          ],
        },
        {
          label: "6. Report and close",
          nodes: [
            { label: "Project report", sub: "Weekly and monthly", tag: "Client" },
            { label: "Reports dashboard", sub: "All projects, quotes, budget" },
            { label: "Project closure", sub: "Checklist before handover" },
            { label: "Final report" },
            { label: "Client handover sign-off", tag: "Approval" },
          ],
        },
      ],
      aside: {
        label: "Admin only: Settings",
        items: [
          { label: "Users", sub: "Add, invite, deactivate" },
          { label: "Roles and permissions", sub: "Who can see and do what" },
          { label: "Company profile", sub: "Name, GST, logo, ID formats" },
          { label: "Notifications", sub: "Who gets which alerts" },
          { label: "Integrations", sub: "Email (SMTP), file transfer (SFTP)" },
          { label: "Activity log", sub: "Who did what, and when" },
        ],
      },
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
