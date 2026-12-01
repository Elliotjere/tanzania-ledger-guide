// Blog articles. Body is structured sections so the table of contents and anchors are generated.
export type Section = { id: string; h2: string; paras: string[]; bullets?: string[] };
export type Article = {
  slug: string;
  title: string; // SEO title
  h1: string;
  description: string;
  category: string;
  published: string;
  updated: string;
  readMins: number;
  excerpt: string;
  sections: Section[];
  links: { label: string; to: string; params?: { slug: string } }[];
};

export const AUTHOR = {
  name: "StellarTech Editorial Team",
  bio: "Written by the implementation consultants at Stellar Technologies Limited, who set up and support accounting systems for businesses in Tanzania. Reviewed for accuracy before publication.",
};

export const CATEGORIES = [
  "Accounting Software in Tanzania",
  "Zoho Books",
  "Accounting Software Comparisons",
  "TRA and Tax Compliance",
  "Business Management",
];

export const articles: Article[] = [
  {
    slug: "best-accounting-software-tanzania",
    title: "Best Accounting Software in Tanzania: A Complete Business Guide",
    h1: "Best accounting software in Tanzania: a complete business guide",
    description: "Which is the best accounting software in Tanzania? Compare cloud and desktop options, what matters for TRA, TZS and local banks, and how to decide.",
    category: "Accounting Software in Tanzania",
    published: "2026-12-01",
    updated: "2026-12-01",
    readMins: 9,
    excerpt: "There is no single best system for every business. Here is how Tanzanian companies should evaluate the options — and where popular products fit.",
    sections: [
      { id: "no-single-best", h2: "There is no single “best” — but there is a best fit", paras: [
        "Ask ten accountants in Dar es Salaam which accounting software is best and you will hear at least four answers: Tally, QuickBooks, Zoho Books, Sage, or a locally developed system. Each of them is right for some businesses. The useful question is not which product is best in general, but which one fits your size, industry, team and growth plans.",
        "This guide explains the criteria that matter most for Tanzanian businesses, where the common products fit, and the mistakes we see most often when companies choose a system.",
      ]},
      { id: "what-matters", h2: "What matters most for Tanzanian businesses", paras: [
        "Feature lists look similar between products. The differences that affect daily work are usually these:",
      ], bullets: [
        "Shilling and dollar handling: many businesses invoice or buy in USD and need proper multi-currency accounting, not a separate spreadsheet.",
        "VAT at the standard rate of 18%, with correct treatment of exempt and zero-rated supplies, and reports that help prepare VAT returns.",
        "A realistic approach to EFD/VFD: accounting software does not replace your TRA fiscal device, so you need a process to keep both aligned.",
        "Access from more than one location — head office, branches, sites and your external accountant.",
        "Local implementation and support, so someone can set up the chart of accounts properly and train your team.",
        "Total cost over three to five years, not only the first-year licence.",
      ]},
      { id: "cloud-vs-desktop", h2: "Cloud or desktop?", paras: [
        "Desktop software such as Tally Prime runs on computers in your office. It works without internet, which is valuable in areas with unreliable connectivity, but remote access, backups and multi-branch use need extra setup.",
        "Cloud software such as Zoho Books and QuickBooks Online runs in a browser and mobile app. Updates and backups are handled by the vendor and several people can work at the same time from different places. It depends on a working internet connection, which is now reasonably reliable in most Tanzanian towns.",
        "For most growing businesses with more than one location or a remote accountant, cloud is the better default. We explain the trade-offs in more detail in our guide to cloud versus traditional accounting systems.",
      ]},
      { id: "common-options", h2: "Where the common options fit", paras: [
        "Zoho Books suits small and medium businesses that want a cloud system with strong invoicing, banking, approvals and inventory, and that may later add CRM, inventory or HR tools from the same vendor. It is our primary recommendation for many clients, but not all.",
        "QuickBooks Online is widely known and has a large ecosystem of add-ons, mainly built for the US, UK and other markets. Check local support availability and pricing in your region.",
        "Tally Prime is popular with accountants trained on it, particularly in trading and distribution businesses with heavy inventory, and is often used on desktop with remote access added.",
        "Larger enterprises with complex manufacturing, many legal entities or heavy customisation may need an ERP rather than an accounting package.",
      ]},
      { id: "mistakes", h2: "Mistakes to avoid", paras: [
        "The most expensive mistakes are not about the product. They are about the implementation:",
      ], bullets: [
        "Copying an old, messy chart of accounts into a new system.",
        "Migrating years of unreconciled balances instead of clean opening balances.",
        "Skipping user training and expecting staff to learn by themselves.",
        "Choosing on licence price alone and ignoring setup and support costs.",
        "Assuming the software handles TRA compliance automatically.",
      ]},
      { id: "how-to-decide", h2: "How to decide", paras: [
        "Write down your ten most important requirements, ask two or three vendors or implementers to demonstrate them with your own scenarios, and compare the total three-year cost. If Zoho Books is on your list, we can run a demonstration using examples from your industry.",
      ]},
    ],
    links: [
      { label: "Zoho Books in Tanzania", to: "/zoho-books" },
      { label: "Accounting software comparison", to: "/accounting-software-comparison" },
      { label: "Accounting software costs in Tanzania", to: "/pricing" },
      { label: "How to choose accounting software", to: "/blog/$slug", params: { slug: "how-to-choose-accounting-software-tanzania" } },
    ],
  },
  {
    slug: "zoho-books-tanzania-guide",
    title: "Zoho Books in Tanzania: Features, Benefits and Implementation",
    h1: "Zoho Books in Tanzania: features, benefits and implementation",
    description: "A practical guide to Zoho Books for Tanzanian businesses: key features, TZS and USD accounting, VAT setup, EFD considerations and how implementation works.",
    category: "Zoho Books",
    published: "2026-12-01",
    updated: "2026-12-01",
    readMins: 8,
    excerpt: "What Zoho Books does well, what to configure for Tanzania, and the steps of a typical implementation.",
    sections: [
      { id: "what-is", h2: "What is Zoho Books?", paras: [
        "Zoho Books is cloud accounting software from Zoho Corporation. It covers invoicing, expenses, banking, purchases, inventory, projects and financial reporting, and runs in a web browser and on iOS and Android apps. It is part of a larger family of Zoho business applications, including Zoho CRM, Zoho Inventory and Zoho Analytics.",
      ]},
      { id: "features", h2: "Key features for Tanzanian businesses", paras: ["The features our clients in Tanzania use most are:"], bullets: [
        "Quotes, invoices, recurring invoices and payment reminders.",
        "Bills, purchase orders and approval workflows.",
        "Bank accounts in TZS and USD with reconciliation against imported statements.",
        "Expense capture with receipt photos from the mobile app.",
        "Inventory items with stock tracking, and deeper inventory with Zoho Inventory.",
        "Reporting tags and branches for sites, departments and projects.",
        "User roles and permissions, with an audit trail of changes.",
      ]},
      { id: "tanzania-setup", h2: "Setting it up for Tanzania", paras: [
        "Zoho Books does not ship with a Tanzania-specific edition, so local requirements are handled through configuration: the base currency is set to TZS, VAT at 18% and exempt or zero-rated tax codes are created, and invoice templates are adjusted to show your TIN and VRN.",
        "Withholding taxes are typically handled through dedicated accounts and adjustments. Your tax adviser should confirm the treatment for your business.",
        "EFD and VFD receipting remains a separate requirement. Zoho Books does not replace a TRA-approved fiscal device, so we design a process for when and how fiscal receipts are issued and referenced in the accounts.",
      ]},
      { id: "implementation", h2: "How implementation works", paras: ["A typical StellarTech implementation follows these stages:"], bullets: [
        "Discovery: understand your processes, reports and users.",
        "Design: chart of accounts, tax codes, tags, roles and approval rules.",
        "Data migration: customers, suppliers, items and opening balances.",
        "Configuration and testing with your real scenarios.",
        "Training for finance staff and other users.",
        "Go-live and follow-up support through the first month-end close.",
      ]},
      { id: "who-for", h2: "Who it suits — and who it does not", paras: [
        "Zoho Books suits small and medium businesses across trading, services, NGOs and light manufacturing. Very large enterprises, complex manufacturers or businesses that need deep industry functions may need an ERP or additional systems. We will tell you if that applies to you.",
      ]},
    ],
    links: [
      { label: "Zoho Books Tanzania", to: "/zoho-books" },
      { label: "Pricing and costs", to: "/pricing" },
      { label: "Understanding TRA compliance", to: "/blog/$slug", params: { slug: "tra-compliance-accounting-software" } },
    ],
  },
  {
    slug: "zoho-books-vs-quickbooks-tanzania",
    title: "Zoho Books vs QuickBooks in Tanzania: Which Should You Choose?",
    h1: "Zoho Books vs QuickBooks in Tanzania",
    description: "Zoho Books vs QuickBooks for Tanzanian businesses: features, multi-currency, inventory, local support and cost. An honest comparison to help you decide.",
    category: "Accounting Software Comparisons",
    published: "2026-12-01",
    updated: "2026-12-01",
    readMins: 7,
    excerpt: "Both are capable cloud accounting systems. The differences are in ecosystem, inventory, regional focus and support.",
    sections: [
      { id: "overview", h2: "Two capable cloud systems", paras: [
        "Zoho Books and QuickBooks Online are both mature cloud accounting products with invoicing, expenses, banking and reporting. For many small businesses either would work. The right choice depends on details that matter in Tanzania.",
      ]},
      { id: "differences", h2: "Where they differ", paras: [], bullets: [
        "Ecosystem: Zoho Books connects natively to other Zoho apps (CRM, Inventory, Analytics, Creator). QuickBooks has a large third-party app marketplace focused mainly on North America, the UK and Australia.",
        "Regional focus: QuickBooks localises strongly for specific countries. Neither has a dedicated Tanzania edition, so local tax setup is done through configuration.",
        "Inventory: both offer inventory tracking; Zoho adds a separate Zoho Inventory product for warehouses, batches and higher volumes.",
        "Approvals and roles: Zoho Books includes configurable approval workflows for transactions on its plans; check QuickBooks plan details for equivalent controls.",
        "Pricing: both are subscriptions priced per organisation and plan. Prices vary by region and change over time, so confirm current pricing on each vendor's website.",
      ]},
      { id: "local-support", h2: "Local support matters", paras: [
        "Whichever product you choose, setup and training determine success. Check who in Tanzania can implement, train and support it, and how quickly they respond when month-end is due.",
      ]},
      { id: "verdict", h2: "Our view", paras: [
        "We implement Zoho Books, so we are not neutral — and we say so. In our experience Zoho Books is a strong fit for Tanzanian SMEs that want approvals, multi-currency and room to add CRM or inventory later. If your accountant already knows QuickBooks well and your needs are simple, QuickBooks may also serve you well.",
      ]},
    ],
    links: [
      { label: "Full accounting software comparison", to: "/accounting-software-comparison" },
      { label: "Zoho Books Tanzania", to: "/zoho-books" },
      { label: "Zoho Books vs Tally Prime", to: "/blog/$slug", params: { slug: "zoho-books-vs-tally-prime" } },
    ],
  },
  {
    slug: "zoho-books-vs-tally-prime",
    title: "Zoho Books vs Tally Prime: Which Is Better for Your Business?",
    h1: "Zoho Books vs Tally Prime: which is better for your business?",
    description: "Comparing Zoho Books and Tally Prime for Tanzanian businesses: cloud vs desktop, inventory, multi-user access, implementation and running costs.",
    category: "Accounting Software Comparisons",
    published: "2026-12-01",
    updated: "2026-12-01",
    readMins: 7,
    excerpt: "Tally is familiar to many accountants; Zoho Books is built for the cloud. Here is how to weigh them.",
    sections: [
      { id: "background", h2: "Different design philosophies", paras: [
        "Tally Prime, from Tally Solutions in India, is a desktop-first accounting and inventory package known for keyboard-driven speed. Many accountants in Tanzania learned on Tally, which is a real advantage.",
        "Zoho Books is cloud-first. It is used through a browser or mobile app and is designed for teams working from different places.",
      ]},
      { id: "comparison", h2: "Key differences", paras: [], bullets: [
        "Access: Tally runs on a local computer or server; remote access is added through Tally's own features or remote desktop setups. Zoho Books is accessible anywhere with internet.",
        "Internet dependence: Tally works offline. Zoho Books needs a connection.",
        "Inventory: Tally has deep built-in inventory features. Zoho Books covers core inventory and extends with Zoho Inventory.",
        "Ease of use: Tally is fast for trained users; Zoho Books is easier for non-accountants such as sales or site staff.",
        "Licensing: Tally is licensed per site with optional renewal for updates; Zoho Books is a subscription. Confirm current terms with each vendor.",
      ]},
      { id: "when-tally", h2: "When Tally may suit you", paras: [
        "A single-location trading business with a skilled Tally user, unreliable internet and heavy inventory may be well served by Tally.",
      ]},
      { id: "when-zoho", h2: "When Zoho Books may suit you better", paras: [
        "Businesses with branches, sites or remote staff, those who want approvals and mobile expense capture, and those planning to connect CRM or other tools usually benefit more from Zoho Books.",
      ]},
    ],
    links: [
      { label: "Compare Zoho Books, QuickBooks and Tally", to: "/accounting-software-comparison" },
      { label: "Zoho Books for wholesale and distribution", to: "/industries/$slug", params: { slug: "wholesale-distribution" } },
      { label: "Talk to a consultant", to: "/contact" },
    ],
  },
  {
    slug: "how-to-choose-accounting-software-tanzania",
    title: "How to Choose Accounting Software for a Tanzanian Business",
    h1: "How to choose accounting software for a Tanzanian business",
    description: "A step-by-step method to choose accounting software in Tanzania: define requirements, test with your own data, check local support and compare total cost.",
    category: "Business Management",
    published: "2026-12-01",
    updated: "2026-12-01",
    readMins: 8,
    excerpt: "A practical, seven-step process that avoids the common traps.",
    sections: [
      { id: "step-1", h2: "1. Start with your problems, not features", paras: [
        "List what is going wrong today: late invoices, unknown stock levels, month-end taking two weeks, the director not trusting the numbers. These problems become your selection criteria.",
      ]},
      { id: "step-2", h2: "2. Define must-haves and nice-to-haves", paras: ["Common must-haves for Tanzanian businesses include:"], bullets: [
        "TZS base currency and multi-currency where you trade in USD.",
        "VAT setup for standard, exempt and zero-rated supplies.",
        "Inventory with the right depth for your business.",
        "Multi-user access with roles and approvals.",
        "Reports your bank, investors or donors require.",
      ]},
      { id: "step-3", h2: "3. Shortlist two or three products", paras: [
        "More than three makes demos meaningless. Use our comparison of Zoho Books, QuickBooks and Tally Prime as a starting point.",
      ]},
      { id: "step-4", h2: "4. Demo with your scenarios", paras: [
        "Give each vendor three real scenarios: a typical sale, a typical purchase and a month-end report. Watch them do it live.",
      ]},
      { id: "step-5", h2: "5. Check implementation and support", paras: [
        "Who will set it up? Who will train your staff? Who answers the phone on the last day of the month? A strong local partner is often worth more than a long feature list.",
      ]},
      { id: "step-6", h2: "6. Compare total cost over three years", paras: [
        "Include subscriptions or licences, implementation, data migration, training, integrations and ongoing support. Our pricing page explains each of these.",
      ]},
      { id: "step-7", h2: "7. Plan the migration before you sign", paras: [
        "Agree on a go-live date, usually the start of a month or financial year, decide how much history to bring across and who will clean the data.",
      ]},
    ],
    links: [
      { label: "Accounting software comparison", to: "/accounting-software-comparison" },
      { label: "Implementation and pricing", to: "/pricing" },
      { label: "Best accounting software in Tanzania", to: "/blog/$slug", params: { slug: "best-accounting-software-tanzania" } },
    ],
  },
  {
    slug: "tra-compliance-accounting-software",
    title: "Understanding TRA Compliance When Choosing Accounting Software",
    h1: "Understanding TRA compliance when choosing accounting software",
    description: "What accounting software can and cannot do for TRA compliance in Tanzania: VAT, EFD and VFD, withholding tax, record keeping and the role of your tax adviser.",
    category: "TRA and Tax Compliance",
    published: "2026-12-01",
    updated: "2026-12-01",
    readMins: 8,
    excerpt: "Software helps you keep accurate records. It does not make you compliant on its own. Here is the difference.",
    sections: [
      { id: "software-vs-compliance", h2: "Software supports compliance — it does not guarantee it", paras: [
        "Vendors sometimes describe software as “TRA compliant”. Be careful with that phrase. Compliance is the responsibility of the taxpayer. Good accounting software helps by keeping complete, accurate records and producing reports that make returns easier to prepare, but it does not file returns, issue fiscal receipts or interpret tax law on your behalf.",
        "This article is general information, not tax advice. Always confirm current requirements with the Tanzania Revenue Authority (tra.go.tz) or a qualified tax adviser.",
      ]},
      { id: "vat", h2: "VAT", paras: [
        "Tanzania's standard VAT rate is 18%, and businesses above the registration threshold must register for VAT. Your accounting system should let you set up standard-rated, zero-rated and exempt tax codes, record input VAT on purchases and output VAT on sales, and produce a VAT summary to support the monthly return.",
      ]},
      { id: "efd-vfd", h2: "EFD and VFD receipts", paras: [
        "TRA requires many businesses to issue fiscal receipts or invoices through Electronic Fiscal Devices (EFDs) or approved Virtual Fiscal Device (VFD) solutions. Accounting software such as Zoho Books, QuickBooks or Tally does not replace those devices.",
        "In practice, businesses either issue the fiscal receipt from the EFD/VFD and record the matching invoice in the accounting system, or use an integration where a verified one exists. Before relying on any integration, ask the provider for evidence that it is approved and working in Tanzania.",
      ]},
      { id: "withholding", h2: "Withholding tax and other obligations", paras: [
        "Withholding tax on services, rent and other payments, PAYE, SDL and other obligations have their own rules and rates. Your accounting system can record them through dedicated accounts and tax settings, but the calculations and filings should be reviewed by someone who knows current rules.",
      ]},
      { id: "records", h2: "Record keeping", paras: [
        "Tax law requires businesses to keep records for a number of years. Cloud systems help because data is backed up and transactions keep an audit trail, but you should still export and archive data periodically.",
      ]},
      { id: "questions", h2: "Questions to ask any vendor", paras: [], bullets: [
        "How do I set up VAT codes for my supplies?",
        "Can invoices show our TIN and VRN?",
        "How will fiscal receipts from our EFD/VFD be linked to invoices?",
        "Is there a verified EFD/VFD integration, and who supports it?",
        "Which reports support our VAT and withholding returns?",
      ]},
    ],
    links: [
      { label: "Zoho Books Tanzania — local considerations", to: "/zoho-books" },
      { label: "Accounting software for retail", to: "/industries/$slug", params: { slug: "retail" } },
      { label: "Talk to a consultant", to: "/contact" },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
