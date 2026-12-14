export type DiagramKey = "sync-engine" | "coordination" | "clockinmaster" | "joyride";

export type Section = {
  heading: string;
  body?: string[];
  bullets?: string[];
  diagram?: DiagramKey;
  diagramCaption?: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  kicker: string;
  client: string;
  period: string;
  role: string;
  stack: string[];
  summary: string;
  metrics: { value: string; label: string }[];
  sections: Section[];
  links?: { label: string; href: string }[];
  /** Shown in "Selected work" on the home page; the rest live on /work. */
  featured?: boolean;
};

export const work: CaseStudy[] = [
  {
    slug: "local-first-sync-engine",
    featured: true,
    title: "A local-first sync engine for a restaurant POS fleet",
    kicker: "Offline-first architecture",
    client: "Foodhub",
    period: "2026 – Present",
    role: "Staff Software Engineer · designed and built the core",
    stack: ["React Native", "TypeScript", "SQLite (op-sqlite via JSI)", "GraphQL", "AWS AppSync", "P2P TCP"],
    summary:
      "Foodhub's POS ran on AWS Amplify DataStore. I designed and built the core of an in-house TypeScript local-first engine to replace it, plus the multi-terminal coordination layer that keeps tills in the same restaurant consistent.",
    metrics: [
      { value: "40", label: "stores live" },
      { value: "~5/day", label: "rollout pace" },
      { value: "~200 ms", label: "distributed lock" },
    ],
    sections: [
      {
        heading: "Context",
        body: [
          "Foodhub is a UK-headquartered online ordering and POS platform with 30,000+ restaurant partners across the UK, Ireland, the US, Australia and New Zealand. Before this engine, I owned the front-end AppSync / Amplify DataStore architecture across the POS and merchant apps: offline order creation and editing, real-time subscriptions, reconnect strategy, and schema and SQLite migrations.",
          "Two lost-order incidents and DataStore stalls that blocked offline saves made the case for owning the sync layer end to end, rather than relying on a library we had to patch around.",
        ],
      },
      {
        heading: "Architecture",
        body: [
          "Every write lands in a local SQLite database first, accessed through JSI for speed. Changes are recorded in a durable outbox that survives restarts and connection loss. A sync worker drains the outbox with GraphQL, falls back to REST when needed, and pulls remote changes as deltas so tills download only what changed.",
        ],
        diagram: "sync-engine",
        diagramCaption: "Write path: local first, durable outbox, then cloud. Read path: GraphQL delta sync back into SQLite.",
        bullets: [
          "SQLite via JSI (op-sqlite) as the on-device source of truth.",
          "Durable outbox with REST fallback, so a failed request never means a lost order.",
          "GraphQL delta sync to keep tills current without full reloads.",
          "In-app order recovery for anything that fails along the way.",
        ],
      },
      {
        heading: "Multi-terminal coordination",
        body: [
          "A restaurant often runs several tills on the same local network. I built the coordinator RPC layer, with heartbeats and round-trip tracking, and a ~200 ms distributed lock channel over the peer-to-peer TCP link so two tills can't edit the same order or table at once.",
          "I also fixed a leader-election failover defect that had left a fleet without a coordinator for 42+ minutes, against a 10-second spec.",
        ],
        diagram: "coordination",
        diagramCaption: "One elected coordinator, followers on peer-to-peer TCP, heartbeats and a lock channel for orders and tables.",
      },
      {
        heading: "Order-loss prevention",
        bullets: [
          "Redesigned failure handling so a failed AppSync order creation falls back to the offline queue instead of being dropped.",
          "Root-caused the DataStore stalls that were blocking offline saves, and shipped fixes at both the app and library level.",
          "Replaced a single-endpoint internet check with a 7-provider connectivity probe to stop false switches to offline mode.",
        ],
      },
      {
        heading: "Rollout",
        body: [
          "I deployed the engine onsite at client restaurants in the UK for its major release (Aug–Oct 2026). In the field I retuned inter-terminal sync so state is sent only when it changes and heartbeats are relaxed, cutting background traffic. I also built a one-command store diagnostic report for QA and support.",
          "The engine is live in 40 stores and rolling out at about 5 stores a day.",
        ],
      },
    ],
  },
  {
    slug: "yas-driving-academy",
    featured: true,
    title: "Yas Driving Academy: trainee, trainer and tablet exam apps",
    kicker: "Product suite · Freelance",
    client: "Yas Driving Academy · Abu Dhabi",
    period: "2025 – 2026",
    role: "Created the exam app · co-built the trainee and trainer apps · owned releases",
    stack: ["React Native", "TypeScript", "Redux Toolkit", "Redux-Saga", "Zustand → Redux", "Multilingual (EN, AR, UR, ML)", "Android · iOS · tablets"],
    summary:
      "Three connected React Native apps for an EFA-accredited driving school in Abu Dhabi: YDA Drive for trainees, an app for trainers, and a tablet exam app for theory tests. I created the exam app, re-architected its state layer, co-built the other two and owned their Staging, UAT and Production releases.",
    metrics: [
      { value: "3", label: "apps in the suite" },
      { value: "4", label: "languages supported" },
      { value: "3", label: "release environments owned" },
    ],
    sections: [
      {
        heading: "Context",
        body: [
          "Yas Driving Academy trains Light Vehicle and Motorcycle learners in Abu Dhabi. A learner's journey runs through theory sessions, a computer-based theory exam taken on tablets in on-site halls, practical and simulator sessions, and a final road test. Instruction is offered in English, Arabic, Urdu and Malayalam.",
          "The three apps cover that journey: learners book and track their training on their phones, trainers work from their own app, and theory exams run on the academy's tablets.",
        ],
      },
      {
        heading: "The tablet exam app",
        body: [
          "I created the exam app that runs on the academy's tablets. Learners sit multilingual theory exams on it, and their answers are scored on the server rather than on the device.",
          "The first version kept its state in Zustand. As the exam flow grew, I re-architected the state layer to Redux Toolkit with Redux-Saga. The exam's asynchronous work moved into sagas, giving it the same structured, testable state pattern as the rest of the suite.",
        ],
        bullets: [
          "Multilingual exams, matching the academy's four teaching languages.",
          "Server-scored results instead of on-device scoring.",
          "State layer migrated from Zustand to Redux Toolkit + Redux-Saga.",
          "Runs on the tablets in the academy's on-site exam halls.",
        ],
      },
      {
        heading: "YDA Drive: the trainee app",
        body: [
          "I co-built YDA Drive, the learner app on the App Store and Google Play. It takes a learner from sign-up to their final test:",
        ],
        bullets: [
          "Registration, and browsing and buying course packages.",
          "24/7 booking of theory and practical lessons, with real-time availability of the preferred instructor and vehicle.",
          "Rescheduling and cancelling, with automated reminders.",
          "Attendance history, a progress dashboard and instructor feedback notes.",
          "Voucher payments, and switching the app's language between English, Arabic, Urdu and Malayalam.",
          "An option for female learners to choose a female trainer.",
        ],
      },
      {
        heading: "The trainer app",
        body: [
          "I co-built the trainer app, the instructor-side companion to YDA Drive. It is built on the same React Native, TypeScript and Redux foundations as the rest of the suite.",
        ],
      },
      {
        heading: "Releases",
        body: [
          "I owned the releases across the Staging, UAT and Production environments, taking builds from internal testing through acceptance to the live apps.",
        ],
      },
    ],
    links: [
      { label: "YDA Drive · App Store", href: "https://apps.apple.com/us/app/yda-drive/id6753014987" },
      { label: "YDA Drive · Google Play", href: "https://play.google.com/store/apps/details?id=ae.yda.trainee" },
      { label: "yda.ae", href: "https://yda.ae/" },
    ],
  },
  {
    slug: "clockinmaster",
    featured: true,
    title: "ClockInMaster: building a workforce SaaS as co-founder",
    kicker: "Full-stack · SaaS",
    client: "ClockInMaster · Pivotium Ltd, UK",
    period: "Sep 2023 – Present",
    role: "Co-founder & engineer (part-time)",
    stack: ["React Native", "Firebase (Firestore)", "Cloud Functions (Node.js)", "Web"],
    summary:
      "A workforce-management SaaS for restaurants (time and attendance, rota, wage reports and payroll export) on Android/iOS tablets and web, built in partnership with Foodhub. I wrote the wage engine, moved critical writes server-side and led the security hardening.",
    metrics: [
      { value: "10–15 s", label: "approval delay removed" },
      { value: "38", label: "audit findings authored" },
      { value: "21", label: "fixed, incl. 5 Critical" },
    ],
    sections: [
      {
        heading: "The wage engine",
        body: [
          "I wrote the original time-and-pay engine. It covers multi-week overtime, session wages, round-off, labour cost and automatic clock-out cut-offs, and it has since been reused for payroll export.",
        ],
      },
      {
        heading: "Moving writes server-side",
        body: [
          "Shift approvals were written straight to Firestore from the client and took 10–15 seconds to land. I moved them to Cloud Function callables with optimistic UI, so managers see the result immediately and the server stays the source of truth.",
          "I also built scheduled report delivery: cron Cloud Functions that generate PDF and CSV reports, including US payroll formats.",
        ],
        diagram: "clockinmaster",
        diagramCaption: "Clients call server functions with optimistic UI; scheduled functions produce reports.",
      },
      {
        heading: "Security hardening",
        body: [
          "Ahead of a payroll partner's penetration test, I led the hardening work. I authored a 38-finding audit (10 Critical, 16 High, 12 Medium) and fixed 21 findings, including 5 Critical and 12 High.",
        ],
      },
      {
        heading: "Keeping the platform current",
        bullets: [
          "Upgraded React Native 0.75 → 0.77.",
          "Moved to Android target SDK 35 to meet Google Play's 16 KB page-size requirement.",
          "Resolved the iOS 26 SDK build and the launch crashes behind an App Store rejection.",
        ],
      },
    ],
    links: [
      { label: "clockinmaster.com", href: "https://clockinmaster.com/" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.foodhub.shiftbuddy" },
      { label: "App Store", href: "https://apps.apple.com/us/app/clock-in-master/id6680192687" },
    ],
  },
  {
    slug: "joyride",
    featured: true,
    title: "JoyRide: rider and driver apps for 10M+ downloads",
    kicker: "Real-time mobile · Freelance",
    client: "JoyRide · Philippines",
    period: "2019",
    role: "Built the rider and driver apps and backend functions from scratch",
    stack: ["React Native", "Redux", "Firebase", "Cloud Functions", "Google Maps"],
    summary:
      "A ride-hailing super app in the Philippines. I built the rider and driver apps and the Firebase Cloud Functions behind them from scratch, with Google Maps booking and real-time ride updates.",
    metrics: [
      { value: "10M+", label: "Google Play downloads" },
      { value: "2", label: "apps from scratch" },
      { value: "Dec 2019", label: "rider app launch" },
    ],
    sections: [
      {
        heading: "What I built",
        bullets: [
          "Rider app: Google Maps booking and real-time ride updates.",
          "Driver app, built alongside the rider app on the same real-time backend.",
          "Firebase Cloud Functions for the server side.",
        ],
        diagram: "joyride",
        diagramCaption: "Two React Native apps share one real-time Firebase backend.",
      },
      {
        heading: "Outcome",
        body: [
          "The rider app launched in December 2019 and has passed 10 million downloads on Google Play.",
        ],
      },
    ],
    links: [
      { label: "Rider · Google Play", href: "https://play.google.com/store/apps/details?id=com.joyride.rider" },
      { label: "Rider · App Store", href: "https://apps.apple.com/ph/app/joyride-book-moto-taxi-car/id1482083123" },
      { label: "Driver · Google Play", href: "https://play.google.com/store/apps/details?id=com.joyride.driverv3" },
    ],
  },
  {
    slug: "manar-abu-dhabi",
    featured: true,
    title: "Manar Abu Dhabi: a public art guide for the city",
    kicker: "Maps & navigation · Freelance",
    client: "Department of Culture and Tourism, Abu Dhabi",
    period: "2024 – 2025",
    role: "Created the app · largest code author",
    stack: ["React Native", "TypeScript", "Redux Toolkit"],
    summary:
      "Formerly Public Art Abu Dhabi. I created the app from scratch for Abu Dhabi's Department of Culture and Tourism and was its largest code author.",
    metrics: [
      { value: "0 → 1", label: "created from scratch" },
      { value: "Largest", label: "code author" },
      { value: "iOS + Android", label: "live on both stores" },
    ],
    sections: [
      {
        heading: "What I built",
        bullets: [
          "An interactive art map with point-of-interest filters.",
          "Artwork views and event listings.",
          "In-app turn-by-turn route guidance to each artwork.",
        ],
      },
    ],
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.publicartabudhabi" },
      { label: "App Store", href: "https://apps.apple.com/us/app/manar-abu-dhabi/id6738164283" },
    ],
  },
  {
    slug: "foodhub-pos",
    title: "Foodhub POS: the core of a restaurant point of sale",
    kicker: "Product engineering · POS",
    client: "Foodhub",
    period: "2022 – Present",
    role: "Senior → Staff Software Engineer · core POS domain, sync and architecture",
    stack: ["React Native", "TypeScript", "Redux-Saga", "AWS AppSync", "Amplify DataStore", "SQLite", "GraphQL", "OpenSearch / Kibana", "Jest"],
    summary:
      "The Android-tablet POS that runs restaurants on the Foodhub platform. Beyond the sync engine, I built much of its core order logic, multi-store support, payments and permissions, led its modular split from the monolith, and drove its performance, resilience and platform upgrades.",
    metrics: [
      { value: "~39,000", label: "lines of dead code removed" },
      { value: "1 + 10", label: "stores per device" },
      { value: "225", label: "Jest tests written" },
    ],
    sections: [
      {
        heading: "Core POS domain",
        body: [
          "I built the core logic for table ordering, offline ordering and the basket: creating and editing orders, totals and offline printing. I'm the top contributor to the Redux-Saga order and basket code that every till depends on.",
        ],
      },
      {
        heading: "Multi-store POS",
        body: [
          "I co-built multi-store support (2023, extended in 2024). One device runs a primary takeaway plus up to 10 secondary ones, with per-store sync, store selection and card payments restricted to the primary store.",
        ],
      },
      {
        heading: "Payments and permissions",
        bullets: [
          "Card-over-phone payments.",
          "Failure handling for Adyen cloud payment terminals.",
          "PDQ terminal event integration.",
          "Role-based staff permissions with manager-PIN prompts (co-developed).",
        ],
      },
      {
        heading: "Modular architecture",
        body: [
          "I co-led extracting the Orders POS app from the monolith into an independent micro-app. We removed about 39,000 lines of dead code and fixed 91 broken imports, and I built the Order Management hub for refunds, gift cards and house accounts.",
        ],
      },
      {
        heading: "Sync layer and platform migration",
        body: [
          "Before the local-first engine, I owned the front-end AWS AppSync / Amplify DataStore architecture across the POS and merchant apps: offline order creation and editing, real-time subscriptions, timeouts and fallbacks, keep-alive and reconnect strategy, and schema and SQLite migrations.",
          "I drove the Amplify v5.3 → v6.9 upgrade of the React Native POS (2024–25), covering the v6 configuration, Lambda authorization, GraphQL and DataStore API changes, and re-creating our library patches.",
        ],
      },
      {
        heading: "Performance, resilience and observability",
        bullets: [
          "Led the out-of-memory investigation: instrumented production tills, kept an unbounded dev-tool queue out of release builds, showed the remaining growth was retention rather than a leak, and wrote the performance plan the team carried out.",
          "Replaced a single-endpoint internet check with a 7-provider connectivity probe to stop false switches to offline mode.",
          "Migrated 13 order-API call sites to v2, fixing pre-order times that showed 7–8 hours early outside the UK.",
          "Built the order, payment and sync diagnostic logging (OpenSearch, Kibana, on-device logs) the team uses to trace production issues to root cause.",
        ],
      },
      {
        heading: "Quality",
        body: [
          "I audited Redux-Saga test coverage (about 11% of generators), introduced AI-assisted test automation with Claude Code, and wrote 225 Jest tests, taking the payment saga to about 80% statement coverage.",
        ],
      },
      {
        heading: "In the field",
        body: [
          "I spent February to May 2025 onsite in Newcastle, NSW on a contract with Foodhub Australia for a major release: training the local tech team, gathering feedback directly from merchants and shipping weekly releases.",
        ],
      },
    ],
    links: [{ label: "Foodhub POS", href: "https://foodhubforbusiness.com/pos" }],
  },
  {
    slug: "my-business-hub",
    title: "My Business Hub and Fusion POS: one React Native codebase",
    kicker: "Native → React Native",
    client: "Foodhub (Touch2Success)",
    period: "2018 – 2021",
    role: "Software Engineer · order, basket and menu modules, hardware, real-time sync",
    stack: ["React Native", "Redux-Saga", "AWS AppSync", "Amplify DataStore", "Native printer SDKs", "PAX · Citaq · Sunmi"],
    summary:
      "Foodhub rebuilt its native merchant app (My Business Hub) and its Fusion tablet POS as one React Native codebase. I built the order, basket and menu modules and the hardware integrations, and laid the real-time sync foundation the POS still builds on.",
    metrics: [
      { value: "2 → 1", label: "apps on one codebase" },
      { value: "3", label: "POS hardware families" },
      { value: "3", label: "new markets set up" },
    ],
    sections: [
      {
        heading: "The rebuild",
        body: [
          "My Business Hub lets takeaway managers check their store remotely: the day's orders and order details, configuration settings and live support. Fusion is the in-store tablet POS. Both were rebuilt from native code into a single React Native codebase.",
        ],
        bullets: [
          "Built the order, basket and menu modules, and pre-orders.",
          "Integrated printers and POS hardware: PAX A920, Citaq and Sunmi devices.",
          "Handled market setup for Mexico, Guatemala and Spain.",
        ],
      },
      {
        heading: "Real-time sync foundation",
        body: [
          "I built the AWS AppSync / DataStore proof of concept, then co-developed the production real-time order sync for the POS in 2021, including sync expressions, a feature toggle for a safe rollout, and pay-by-link over AppSync. That work became the sync layer I later owned, and that the local-first engine now replaces.",
        ],
      },
    ],
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.t2s.mytakeaway" },
      { label: "App Store", href: "https://apps.apple.com/us/app/my-business-hub-mytakeaway/id1125440336" },
    ],
  },
  {
    slug: "drive2success",
    title: "Drive2Success: Foodhub's first React Native app",
    kicker: "Native modules · Real-time location",
    client: "Foodhub (Touch2Success)",
    period: "2018",
    role: "Built single-handedly",
    stack: ["React Native", "Custom native modules (Android, iOS)", "Background location", "CodePush OTA"],
    summary:
      "Drive2Success is the delivery-driver app that connects drivers to the Fusion POS. I rewrote the native app from scratch in React Native on my own, making it the first React Native app at the company.",
    metrics: [
      { value: "1st", label: "React Native app at Foodhub" },
      { value: "Weekly", label: "OTA updates" },
      { value: "4.6★", label: "App Store rating (UK)" },
    ],
    sections: [
      {
        heading: "What the app does",
        body: [
          "Drivers connect to the restaurant's Fusion system, take orders they assign themselves or that Fusion assigns to them, and share their location so customers can follow the order's status.",
        ],
      },
      {
        heading: "What I built",
        bullets: [
          "A from-scratch React Native rewrite of the native driver app, built single-handedly.",
          "Real-time background location on Android and iOS through custom native modules.",
          "Weekly over-the-air updates with CodePush, so fixes reached drivers without store releases.",
        ],
      },
      {
        heading: "Why it mattered",
        body: [
          "It proved React Native for Foodhub in 2018, ahead of the native-to-React Native rebuilds of the merchant and POS apps that followed.",
        ],
      },
    ],
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.ignite_drive2success" },
      { label: "App Store", href: "https://apps.apple.com/gb/app/drive2success/id1014490190" },
    ],
  },
  {
    slug: "foodhub-app",
    title: "Foodhub: rebuilding the consumer menu",
    kicker: "Consumer app · Performance UI",
    client: "Foodhub",
    period: "2018 – 2021",
    role: "Rewrote the menu experience; built location and address flows",
    stack: ["React Native", "Virtualized lists", "Animations", "Location services"],
    summary:
      "Foodhub's consumer ordering app has 1M+ installs. I rewrote its menu as an animated, virtualized section list with scroll-synced tabs and search, and built its location and address flows.",
    metrics: [
      { value: "1M+", label: "installs" },
      { value: "Android + iOS", label: "both stores" },
      { value: "Menu", label: "rewritten as a virtualized list" },
    ],
    sections: [
      {
        heading: "The menu rewrite",
        body: [
          "Takeaway menus can run to hundreds of items. I rebuilt the menu as a virtualized section list so only what's on screen is rendered, with category tabs that stay in sync as you scroll, animated transitions and search.",
        ],
      },
      {
        heading: "Location and addresses",
        body: ["I also built the location and address flows customers go through before they order."],
      },
    ],
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.t2s.foodhub" },
      { label: "App Store", href: "https://apps.apple.com/gb/app/foodhub-online-takeaways/id1201845916" },
      { label: "foodhub.co.uk", href: "https://foodhub.co.uk/" },
    ],
  },
  {
    slug: "digital-board",
    title: "Digital Board: order display for Android TV and Fire TV",
    kicker: "TV apps",
    client: "Foodhub",
    period: "2018 – 2021",
    role: "Main developer and release owner (v5.0, v6.0)",
    stack: ["React Native", "Android TV", "Fire TV", "D-pad navigation"],
    summary:
      "Digital Board shows a restaurant's orders on TV screens. I was its main developer and owned the v5.0 and v6.0 releases on Android TV and Fire TV.",
    metrics: [
      { value: "2", label: "major releases owned" },
      { value: "2", label: "TV platforms" },
      { value: "v6.0", label: "latest release I owned" },
    ],
    sections: [
      {
        heading: "What I did",
        bullets: [
          "Main developer of the React Native order-display app for Android TV and Fire TV.",
          "Owned the v5.0 and v6.0 releases end to end.",
        ],
      },
    ],
    links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.t2s.t2sproduct.tv" }],
  },
];

export const featuredWork = work.filter((w) => w.featured);
export const getWork = (slug: string) => work.find((w) => w.slug === slug);
