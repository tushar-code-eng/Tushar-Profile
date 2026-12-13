/**
 * ─────────────────────────────────────────────────────────────
 *  ALL WEBSITE CONTENT LIVES IN THIS FILE.
 *  Edit the values below — no need to touch any component.
 *  Anything marked TODO still needs a real value.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: "Tushar Bajaj",
  role: "GHL | Automation | Business Systems | AI",
  valueProp:
    "Bring me the problem, not just the spec. I work out what your business actually needs, build it end to end, and own it until it works.",
  // Highlighted promise in the hero panel. Leave empty ("") to hide it.
  promise: "Get your idea working within 3 days!",
  availability: {
    open: true, // set false to show "Currently booked"
    label: "Available for new projects",
  },
  location: "India · Working with clients worldwide",
  email: "", // optional: add an email to show an email button in the Contact section
  bookingUrl: "#contact", // TODO: Calendly / Cal.com link, e.g. "https://calendly.com/you"
  upworkUrl: "https://www.upwork.com/freelancers/~01adae8673d8d4410e",
  socials: [
    // TODO: replace with your real profile links (remove any you don't use)
    { label: "Upwork", href: "https://www.upwork.com/freelancers/~01adae8673d8d4410e" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "GitHub", href: "https://github.com/" },
  ],
};

/**
 * Intro video shown in the hero (3/4 width).
 *  - Local file: put it at public/videos/intro.mp4 → { type: "file", src: "/videos/intro.mp4" }
 *  - YouTube:     { type: "youtube", src: "VIDEO_ID" }   (the part after watch?v=)
 *  - Vimeo:       { type: "vimeo",   src: "VIDEO_ID" }
 *  Leave src empty to show the placeholder.
 */
export const introVideo: {
  type: "file" | "youtube" | "vimeo";
  src: string;
  poster?: string;
} = {
  type: "file",
  src: "",
};

// Proof points shown next to the video. Keep to 3.
export const stats = [
  { value: "5.0★", label: "Upwork rating" },
  { value: "4+", label: "Years building" },
  { value: "1,200+", label: "Hours on one client project" },
];

/**
 * YOUR WORK — add, remove or reorder items here.
 * `category` drives the filter buttons automatically.
 * `image` is optional: put files in public/work/ and use "/work/file.jpg".
 * `link` is optional: a live URL, video, case study, etc.
 */
export type WorkItem = {
  title: string;
  client: string;
  category: string;
  year: string;
  summary: string;
  result?: string;
  image?: string;
  link?: string;
  // Screenshots that open full-size when the card is clicked (used when there's no live link)
  gallery?: { src: string; caption?: string }[];
  tags?: string[];
};

export const work: WorkItem[] = [
  // ── Websites with AI voice agents ──
  {
    title: "An agency website that answers its own phone",
    client: "Hire Nova Digital",
    category: "Websites + AI Voice",
    year: "2026",
    summary:
      "Contractors lose jobs when nobody picks up. I built the site around a live AI receptionist visitors can talk to, plus missed-call text-back, online booking and automated CRM follow-up.",
    image: "/work/hire-nova-digital.png",
    link: "https://hirenovadigital.com/",
    tags: ["AI voice agent", "Website", "CRM follow-up"],
  },
  {
    title: "24/7 plumber site where an AI books the emergency calls",
    client: "911 Plumbing & Drain Rescue · San Diego",
    category: "Websites + AI Voice",
    year: "2026",
    summary:
      "Emergencies don't wait for office hours. A conversion-focused site with an AI voice agent that talks to customers and books free estimates around the clock.",
    image: "/work/911-plumbing.png",
    link: "https://911-plumbing-rescue.vibepreview.app/",
    tags: ["AI voice agent", "Website", "Local SEO"],
  },
  {
    title: "Tree & earthworks crew that never misses an estimate",
    client: "NaB Tree Removal & Earthworks",
    category: "Websites + AI Voice",
    year: "2026",
    summary:
      "A two-person crew can't answer the phone from an excavator. The site and its AI voice agent capture and qualify estimate requests while they're on the job.",
    image: "/work/nab-earthworks.png",
    link: "https://nab-earthworks.vibepreview.app/",
    tags: ["AI voice agent", "Website", "Lead capture"],
  },
  {
    title: "A sales rep's own site that books in-home estimates",
    client: "Carmen with Empire Today",
    category: "Websites + AI Voice",
    year: "2026",
    summary:
      "A personal site for an independent flooring rep that turns local visitors into booked in-home estimates, with an AI assistant on hand to answer questions.",
    image: "/work/empire-today.png",
    link: "https://carmen-with-empire-today.com/",
    tags: ["AI assistant", "Website", "Estimate booking"],
  },
  {
    title: "One site for a family of construction companies",
    client: "Enco Group · La Plata, MD",
    category: "Websites + AI Voice",
    year: "2026",
    summary:
      "Development consulting, property management and general contracting under one premium brand, so owners and investors see one accountable team.",
    image: "/work/enco-group.png",
    link: "https://enco-group.vibepreview.app/",
    tags: ["Website", "Multi-brand", "Lead capture"],
  },

  // ── Funnels ──
  {
    title: "Turning promo traffic into booked consultations",
    client: "Renewal by Andersen",
    category: "Funnels",
    year: "2026",
    summary:
      "A focused landing-page funnel for a windows & doors offer: social proof up top, the offer front and centre, and one clear path to a free consultation.",
    image: "/work/renewal-funnel.png",
    link: "https://ss.renewalwindowsanddoors.com/PHI-NonBuyer-SS",
    tags: ["Funnel", "Lead capture", "Offer page"],
  },
  {
    title: "Local tub-to-shower funnel for a bath remodeler",
    client: "Bath Experts · Fort Wayne",
    category: "Funnels",
    year: "2026",
    summary:
      "A city-specific funnel that pairs a seasonal offer with real reviews and a single consultation CTA, built to turn local ad clicks into appointments.",
    image: "/work/bath-experts-funnel.png",
    link: "https://bathexperts.savvyremodeler.com/Fort-Wayne",
    tags: ["Funnel", "Local campaign", "Lead capture"],
  },

  // ── Email campaigns ──
  {
    title: "Emails people actually open: 42% across 150,000 sends",
    client: "Carmen with Empire Today",
    category: "Email Campaigns",
    year: "2026",
    summary:
      "Campaigns, sequences and workflow emails for a home-improvement business. Over two months, 150,088 emails delivered at a 42% open rate, with top sends like the weekly blog digest reaching 67% opens and 43% clicks.",
    result: "42% open rate · 12% click rate · 1% ordered",
    image: "/work/email-engagement.png",
    gallery: [
      {
        src: "/work/email-engagement.png",
        caption: "Engagement summary, Jun–Jul 2026: 150,088 delivered, 42% opened, 12% clicked, 1% ordered.",
      },
      {
        src: "/work/email-open-rate.webp",
        caption: "Open rate over time (42.19%) and top-performing campaigns, up to 67% opens and 46% clicks.",
      },
    ],
    tags: ["GoHighLevel", "Email campaigns", "Sequences", "Workflows"],
  },

  // ── Workflows ──
  {
    title: "Cold email outreach that adapts to every lead",
    client: "Outbound lead generation · GoHighLevel",
    category: "Workflows",
    year: "2026",
    summary:
      "Blasting the same email to everyone burns leads. This workflow sends at the right times, tracks opens, re-sends to non-openers with a new subject line, follows up with openers, and drops every lead into the sales pipeline automatically.",
    result: "Open tracking · Subject-line retry · Auto pipeline updates",
    image: "/work/workflow-cold-email.png",
    gallery: [
      {
        src: "/work/workflow-cold-email.png",
        caption: "Cold Email Outreach: send windows → Email 1 → create opportunity → wait for open → branch on opened / not opened → follow-up or re-send with a new subject.",
      },
    ],
    tags: ["GoHighLevel", "Workflow", "Email automation", "Pipeline"],
  },
  {
    title: "Cold SMS outreach that stops the moment a lead replies",
    client: "Outbound lead generation · GoHighLevel",
    category: "Workflows",
    year: "2026",
    summary:
      "Nothing kills a hot lead faster than another automated text after they've replied. A three-step SMS sequence that waits longer between each message, and the moment someone replies it updates the deal, exits the sequence and alerts the team to call.",
    result: "Reply detection · Instant team alerts · No double-texting",
    image: "/work/workflow-cold-sms.png",
    gallery: [
      {
        src: "/work/workflow-cold-sms.png",
        caption: "Cold SMS Outreach: Message 1 → wait for reply → replied? update opportunity, remove from workflow, notify team → otherwise Message 2 and 3 with growing wait times.",
      },
    ],
    tags: ["GoHighLevel", "Workflow", "SMS automation", "Lead routing"],
  },

  // ── Systems, automation & product work ──
  {
    title: "Sales, payments and booking in one place",
    client: "Ongoing client · 2026",
    category: "Business Systems",
    year: "2026",
    summary:
      "The client's websites, funnels, forms, calendars, payments and third-party tools didn't talk to each other. I own the whole system on GoHighLevel and keep it running as the business grows.",
    result: "5.0★ · \"Committed to Quality, Clear Communicator\"",
    image: "/work/business-systems-cover.png", // illustration (source: business-systems-cover.svg)
    tags: ["GoHighLevel", "Payment gateways", "Integrations", "Automation"],
  },
  {
    title: "Rescuing years of data from a locked-down CRM",
    client: "Upwork client",
    category: "Automation & Data",
    year: "2026",
    summary:
      "The old CRM had no usable export. I scripted my way through it with Playwright, cleaned and standardised every record, moved it all into GHL, and got the contacts onto the client's phone.",
    result: "5.0★ across 2 reviews · \"Reliable, Solution Oriented\"",
    image: "/work/crm-migration-cover.png", // illustration (source: crm-migration-cover.svg)
    tags: ["Playwright", "Data cleaning", "API", "CRM migration"],
  },
  {
    title: "Eight months owning a product's features end to end",
    client: "Upwork client · 1,223 hours",
    category: "Product Engineering",
    year: "2025",
    summary:
      "A long-term engagement where I took features from requirement to production across frontend, backend and integrations, and was trusted with the outcome, not just the tickets.",
    result: "5.0★ · \"Professional, Accountable for Outcomes\"",
    image: "/work/product-engineering-cover.png", // illustration (source: product-engineering-cover.svg)
    tags: ["React", "Node.js", "APIs", "Full-stack"],
  },
  // Add more projects here, same shape as above.
];

/**
 * How the Work section is laid out: one row per entry, top to bottom.
 * `categories` picks which projects go in the row (in this order).
 * `scroll: true` puts the row in one horizontal line with ← → arrows (shown when cards don't all fit).
 */
export const workRows: {
  title: string;
  categories: string[];
  scroll: boolean;
}[] = [
  { title: "Websites with AI voice agents", categories: ["Websites + AI Voice"], scroll: true },
  { title: "Email campaigns & workflows", categories: ["Email Campaigns", "Workflows"], scroll: true },
  { title: "Systems, automation & product engineering", categories: ["Business Systems", "Automation & Data", "Product Engineering"], scroll: true },
  { title: "Funnels", categories: ["Funnels"], scroll: false },
];

// Problems I solve — each card: the client's problem, then what I do about it.
export const services = [
  {
    problem: "Leads slip through the cracks",
    title: "Sales & CRM systems",
    body: "One connected system for leads, follow-ups, bookings and payments, often built on GoHighLevel.",
    points: [
      "CRM, pipelines and follow-up workflows",
      "Funnels, websites, forms and calendars",
      "Email & SMS nurturing",
      "Payments, Stripe and third-party integrations",
      "Migrating and cleaning up old CRM data",
    ],
  },
  {
    problem: "Your team is stuck doing repetitive work",
    title: "Automation & practical AI",
    body: "I find the manual work worth removing and automate it, adding AI only where it really helps.",
    points: [
      "Workflow automation across your tools",
      "AI agents, chatbots and assistants",
      "LLMs and RAG over your own data",
      "Scraping and data entry handled by scripts",
    ],
  },
  {
    problem: "You need software that doesn't exist yet",
    title: "Custom web apps & platforms",
    body: "From an idea or a rough requirement to a working product, or a fix for the system you already have.",
    points: [
      "Full-stack web apps (React, Node.js, .NET)",
      "APIs, integrations and event-driven systems",
      "Auth, roles and secure backends",
      "Payments, recurring billing and subscriptions",
      "Cloud deployment on Azure / AWS",
    ],
  },
  {
    problem: "Your data is messy or locked away",
    title: "Data pipelines & reporting",
    body: "Raw data from anywhere turned into clean pipelines and numbers you can act on.",
    points: [
      "Extraction from APIs, PDFs and databases",
      "Cleaning, validation and transformation",
      "ETL pipelines (Python, PySpark, SQL, Snowflake)",
      "KPIs, dashboards and reporting",
    ],
  },
];

// "Why work with me" points.
export const whyMe = [
  { title: "I own the outcome", body: "I don't stop at \"done as specified\". I stay on it until it actually works for your business." },
  { title: "Problem first, code second", body: "I start with your goals and workflows, then pick the solution, so we build the right thing." },
  { title: "Technically deep", body: "Frontend, backend, databases, APIs, automation and AI. When a problem crosses layers, I can follow it." },
  { title: "Right tool, not favourite tool", body: "GoHighLevel, custom code, a script or AI: whichever solves it best. No forcing one hammer on every nail." },
  { title: "Built to last", body: "Clean, maintainable systems your business can grow on, not quick hacks that break next month." },
  { title: "You always know where things stand", body: "Structured delivery, regular updates and straight answers, including when something is harder than expected." },
];

export const tools = [
  "GoHighLevel", "React", "Node.js", ".NET Core", "Python", "PySpark", "SQL", "PostgreSQL",
  "Supabase", "Snowflake", "OpenAI", "Claude", "Vector DBs", "Playwright", "Stripe", "Worldpay",
  "REST APIs", "Webhooks", "n8n", "Zapier", "Azure", "AWS", "Git", "CI/CD",
];

// How working together goes.
export const process = [
  { step: "01", title: "Understand the problem", body: "A free call about your business, what's broken or slow, and what success looks like." },
  { step: "02", title: "Propose the right fix", body: "A clear plan, timeline and price, with the simplest solution that really solves it." },
  { step: "03", title: "Build & own it", body: "One person responsible end to end, with regular updates and no handing problems back to you." },
  { step: "04", title: "Launch & support", body: "Tested, handed over and documented, with support while it settles in." },
];

/**
 * Client reviews — screenshots from Upwork, stored in public/reviews/.
 * To add one: drop the image in public/reviews/ and add an entry here.
 */
export const reviews = [
  {
    image: "/reviews/ghl-development.png",
    alt: "5.0 star Upwork review for ongoing GoHighLevel development: Tushar did a great job with GHL and automation, including websites, payment gateway integrations, third-party integration and forms, funnels and calendars setup.",
    width: 847,
    height: 397,
  },
  {
    image: "/reviews/crm-migration.png",
    alt: "5.0 star Upwork review, 2 reviews, for a Playwright CRM clean-up: Tushar did a great job scraping a very difficult CRM, sorting and importing it into GHL.",
    width: 840,
    height: 517,
  },
  {
    image: "/reviews/full-stack.png",
    alt: "5.0 star Upwork review for a full-stack developer role: Tushar consistently demonstrated exceptional technical skill, professionalism and ownership throughout the project.",
    width: 845,
    height: 483,
    // Hides the earnings / hourly-rate row at the bottom of the screenshot. Remove to show the full image.
    cropHeight: 405,
  },
];
