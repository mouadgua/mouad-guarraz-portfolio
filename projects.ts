export type Project = {
  slug: string;
  name: string;
  url: string;
  category: string;
  summary: string;
  description: string;
  preview?: string;
  accent: string;
  initials: string;
  gallery?: ProjectImage[];
  video?: ProjectVideo;
  fieldNotes?: ProjectNote[];
  contentBlocks?: ProjectContentBlock[];
};

export type ProjectImage = {
  src: string;
  alt: string;
};

export type ProjectVideo = {
  src: string;
  poster?: string;
  title?: string;
};

export type ProjectNote = {
  label: string;
  title: string;
  text: string;
};

export type ProjectContentBlock = {
  title: string;
  text: string;
};

export const projects: Project[] = [
  {
    slug: "aether-dashboard",
    name: "Aether Dashboard",
    url: "https://aetherdashboard.ai.studio",
    category: "Data · Product",
    summary: "A Bento-style analytics dashboard.",
    description:
      "Aether Dashboard brings together real-time financial metrics and performance tracking for small businesses and freelancers. Its Bento-style interface makes complex information easy to scan while keeping important alerts and decisions in focus.",
    preview: "/projects/aether-dashboard.png",
    accent: "#28d9e8",
    initials: "A",
    fieldNotes: [
      {
        label: "The challenge",
        title: "Make dense data feel immediately useful.",
        text: "The interface needed to help small teams move from a wall of metrics to a clear next action without adding another layer of complexity.",
      },
      {
        label: "The decision",
        title: "A calm Bento system with a strong rhythm.",
        text: "We grouped information by decision, not by source. Color, spacing, and hierarchy do the work before any chart needs to be read.",
      },
      {
        label: "The takeaway",
        title: "Clarity is a feature.",
        text: "The best dashboard is not the one with the most data. It is the one that makes the important signal impossible to miss.",
      },
    ],
    contentBlocks: [
      {
        title: "From raw metrics to useful moments",
        text: "Aether was designed around the moments when a founder needs confidence: checking performance, spotting a shift, or deciding where to focus next. Every component earns its place by helping one of those moments happen faster.",
      },
      {
        title: "A system made to grow",
        text: "The visual language is intentionally modular. New metrics, alerts, and reporting views can be added without breaking the hierarchy or making the product feel heavier.",
      },
      {
        title: "From raw metrics to useful moments",
        text: "Aether was designed around the moments when a founder needs confidence: checking performance, spotting a shift, or deciding where to focus next. Every component earns its place by helping one of those moments happen faster.",
      },
      {
        title: "A system made to grow",
        text: "The visual language is intentionally modular. New metrics, alerts, and reporting views can be added without breaking the hierarchy or making the product feel heavier.",
      },
    ],
  },
  {
    slug: "barberelite",
    name: "BarberElite",
    url: "https://barberelite-landing-page.ai.studio",
    category: "Branding · Landing page",
    summary: "A premium landing page with glassmorphism and 3D animations.",
    description:
      "BarberElite turns booking a salon appointment into a premium digital experience. A dark visual identity, gold accents, and immersive animations create a high-end presence that attracts discerning clients and streamlines appointment scheduling.",
    preview: "/projects/barber-elite.png",
    accent: "#d9ad2b",
    initials: "B",
    fieldNotes: [
      {
        label: "The challenge",
        title: "Turn a booking flow into a premium ritual.",
        text: "BarberElite needed to feel more like a considered brand experience than a generic appointment form.",
      },
      {
        label: "The decision",
        title: "Let the atmosphere do the convincing.",
        text: "Dark surfaces, restrained gold, and deliberate motion create the feeling of entering a private space before the first appointment is booked.",
      },
    ],
  },
  {
    slug: "kollectif-cafe",
    name: "Kollectif Café",
    url: "https://kollectif-caf-de-sp-cialit.ai.studio",
    category: "Hospitality · E-commerce",
    summary: "A neo-brutalist storefront with a filterable menu.",
    description:
      "Kollectif Café expresses the personality of a specialty coffee shop through a neo-brutalist storefront and interactive catalog. Dynamic filters make it easy to browse available origins, roasts, and formats.",
    accent: "#f0c26b",
    preview: "/projects/kollectif-cafe.png",
    initials: "K",
  },
  {
    slug: "clinique-espace-patient",
    name: "Patient Portal",
    url: "https://clinique-espace-patient.ai.studio",
    category: "Healthcare · Service",
    summary: "A Soft UI healthcare portal with appointments and a care timeline.",
    description:
      "Patient Portal reduces calls to the clinic with a reassuring, accessible experience. Self-service appointment booking, a digital visit history, and a care timeline bring essential information together in a calm Soft UI.",
    accent: "#9bc5bd",
    preview: "/projects/clinique-espace-patient.png",
    initials: "C",
  },
  {
    slug: "neochrome-streetwear",
    name: "Neochrome Streetwear",
    url: "https://neochrome-y2k-cyber-streetwear.ai.studio",
    category: "Fashion · Commerce",
    summary: "A Y2K e-commerce lookbook with horizontal scrolling.",
    description:
      "Neochrome Streetwear creates an immersive shopping experience around a cyber-inspired Y2K lookbook. Horizontal scrolling, chrome contrasts, and editorial transitions give each collection the pace of a campaign while guiding visitors toward a purchase.",
    accent: "#c39cff",
    preview: "/projects/neochrome-streetwear.png",
    initials: "N",
  },
  {
    slug: "domi-azure",
    name: "Domi Azure",
    url: "https://domi-azure.vercel.app",
    category: "Proptech · Dashboard",
    summary: "Property management with interactive maps and dashboards.",
    description:
      "Domi Azure helps real estate agencies manage tenants, rent, and occupancy status. Interactive maps and data tables provide an actionable overview of the entire property portfolio.",
    preview: "/projects/domi-azure.png",
    accent: "#6884d7",
    initials: "D",
  },
  {
    slug: "cod-master",
    name: "COD Master",
    url: "https://cod-master-suivi-caisse-whatsapp.ai.studio",
    category: "Logistics · CRM",
    summary: "A Kanban CRM for cash-on-delivery orders and WhatsApp operations.",
    description:
      "COD Master organizes local shipments, payment reconciliation, and independent courier management. Its Kanban board gives every team a clear view of order status, with WhatsApp at the center of day-to-day operations.",
    preview: "/projects/cod-master.png",
    accent: "#8ee29e",
    initials: "C",
  },
  {
    slug: "generateur-devis",
    name: "Quote Generator",
    url: "https://devis2.vercel.app",
    category: "Sales · Automation",
    summary: "An interactive, step-by-step pricing form.",
    description:
      "Quote Generator automatically qualifies leads and calculates prices in real time. Its step-by-step form reduces friction, while instant previews help sales teams send quotes and collect payments faster.",
    preview: "/projects/devis-generator.png",
    accent: "#16d995",
    initials: "D",
  },
  {
    slug: "tarif-sync-pos",
    name: "Pricing Sync POS",
    url: "https://tarif-sync.vercel.app",
    category: "Retail · Operations",
    summary: "An omnichannel POS with real-time inventory synchronization.",
    description:
      "Pricing Sync POS keeps inventory in sync across physical and online stores. Compare an Excel catalog, review price differences, and publish updates from one interface without adding more tools.",
    preview: "/projects/tarif-sync.png",
    accent: "#7b72ff",
    initials: "T",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
