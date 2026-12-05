export type ProjectFeature = {
  title: string;
  description: string;
  icon?: string;
};

export type ProjectPlatform = "Web" | "iOS" | "Android" | "iOS & Android" | "Desktop" | "Game";

export type ProjectRepo = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  platform: ProjectPlatform;
  /** When the repository was active, from first to last commit */
  period: string;
  /** "Solo" or the number of developers */
  team: string;
  /** My share of the repository's commits, for team projects */
  commitShare?: string;
  /** What I personally built */
  role: string;
  /** Set when the project is not finished, e.g. "In development" */
  status?: string;
  /** A decision or lesson from the build, in my own words */
  decision?: string;
  about: string;
  problem: string;
  solution: string;
  features: ProjectFeature[];
  techStack: string[];
  repos: ProjectRepo[];
  liveUrl?: string;
  images?: string[];
};

export const projectsData: Project[] = [
  {
    id: "uc-online-learning",
    title: "UC Online Learning",
    subtitle: "Student & Alumni Business Directory",
    platform: "Web",
    period: "Dec 2025 – Sep 2026",
    team: "2 developers",
    commitShare: "494 of 655",
    status: "In development",
    decision: "The university already had a website and a database, so the obvious route was to reuse that data. The existing tables had more than a hundred columns, many of them empty or inconsistent, so we designed our own schema for the showcase instead and revised it several times as the requirements became clearer.",
    role: "I wrote most of the application: the business, user, and featured-profile pages, the controllers and routes behind them, the spreadsheet import, and the Docker and Railway deployment setup.",
    about: "A directory for Universitas Ciputra Online Learning where students and alumni publish their business profiles, products, and services, so potential clients and collaborators can find them in one place.",
    problem: "Student and alumni entrepreneurs had no university-backed place to present their businesses and services to the wider academic and business community.",
    solution: "We built a Laravel directory with business profiles, product and service catalogs, and regional mapping. Admins review submissions before they go public, student data is imported in bulk from spreadsheets, and testimonies are screened with the Gemini API.",
    features: [
      { title: "AI testimony moderation", description: "Screens submitted testimonies with the Google Gemini API before they are published.", icon: "BrainCircuit" },
      { title: "Bulk data import", description: "Imports student and alumni profiles from spreadsheets in a single batch.", icon: "Database" },
      { title: "Cloud image storage", description: "Stores and optimizes profile and product images through Cloudinary.", icon: "Cloud" },
      { title: "Admin approval workflow", description: "Admins review, approve, or reject business profiles before they appear in the directory.", icon: "Lock" },
    ],
    techStack: ["Laravel 12 (PHP)", "Blade", "Alpine.js", "Tailwind CSS", "MySQL", "Google Gemini API", "Cloudinary", "Pest"],
    repos: [{ label: "Source code", href: "https://github.com/Jeruk-Kurej/UC-Online-Learning" }],
    liveUrl: "https://uco-web.vercel.app",
    images: ["/images/uco/uco-1.png", "/images/uco/uco-2.png", "/images/uco/uco-3.png", "/images/uco/uco-4.png"]
  },
  {
    id: "cariprint",
    title: "CariPrint",
    subtitle: "Print Shop Finder for Students Around CitraLand",
    platform: "Web",
    period: "Nov 2026 – Dec 2026",
    team: "3 developers",
    commitShare: "140 of 287",
    decision: "We let the AI read what the student wants to print, but never let it set the price. Gemini turns a sentence into a print spec, and the estimate for each shop is calculated from that shop's price list. We also dropped an AI search box we had built, because it did the same job as the print assistant.",
    role: "In a team of three, I set up the project foundation, designed the interface, built the AI print assistant, and set up deployment. I also added Google sign-in through Supabase Auth, live directory updates with Supabase Realtime, the price comparison filters, and the mascot scenes.",
    about: "A website for students around CitraLand Surabaya to find a print shop that is open now, compare prices, and see how far it is. It only connects students with shops; there is no ordering or payment inside it.",
    problem: "Students walk from one print shop to the next to find one that is open and not too expensive, because opening hours and prices are not listed anywhere.",
    solution: "We built a directory of more than 800 shops imported from Google Maps, with a synced map, open status, and prices labelled as estimated or verified. An AI print assistant turns a request into a spec and ranks shops by the estimated total, and a ready-made WhatsApp message lets students ask the shop directly.",
    features: [
      { title: "AI print assistant", description: "Turns a sentence or an attached PDF into a print spec, then ranks shops by an estimate calculated from their price lists.", icon: "Printer" },
      { title: "Map and open status", description: "Shops are shown on a map synced with the list, marked open, closing soon, or closed, and sorted by distance or price.", icon: "MapPin" },
      { title: "Price comparison", description: "Compares prices per paper size and colour, with verified prices kept separate from estimates.", icon: "BarChart" },
      { title: "Colour check for PDFs", description: "Reads the file in the browser and suggests which pages can be printed in black and white to save money.", icon: "FileText" },
      { title: "Suggestions and reports", description: "Signed-in users suggest new shops or report wrong data, and admins review them in a Filament panel.", icon: "ShieldCheck" },
    ],
    techStack: ["Laravel 13 (PHP)", "Inertia.js", "React", "TypeScript", "Tailwind CSS", "Filament", "Supabase", "Google Gemini API", "Leaflet"],
    repos: [{ label: "Source code", href: "https://github.com/Jeruk-Kurej/CariPrint" }],
    liveUrl: "https://cariprint.lius.my.id",
    images: ["/images/cariprint/cariprint-1.png", "/images/cariprint/cariprint-2.png", "/images/cariprint/cariprint-3.png"]
  },
  {
    id: "morpheus-ast",
    title: "MORPHEUS-AST",
    subtitle: "Code Analysis Engine with Two 3D Front Ends",
    platform: "Web",
    period: "Nov 2026 – Dec 2026",
    team: "2 developers",
    commitShare: "43 of 51",
    status: "Kiroween 2026 hackathon entry (Skeleton Crew)",
    decision: "The rules of the hackathon category asked for one shared skeleton behind several apps, so we kept the engine completely headless. A lint script fails the build if the engine imports anything from an app or a UI framework, which kept both 3D apps honest about using only the public contract.",
    role: "In a team of two, I wrote most of the commits: both 3D apps, wiring them to the shared engine, the deterministic code fixes with rollback, loading your own code from a paste, an upload, or a GitHub repository, the command-line tool, the synthesized sound, the first-run tours, and the landing page.",
    about: "One headless TypeScript engine that finds defects in code, measures how far a failure would spread, and repairs it with edits that can be undone byte for byte. It has three front ends: a 3D dungeon game, a 3D city resilience auditor, and a command-line tool.",
    problem: "Static analysis results are usually a flat list of warnings, which makes it hard to see which problem matters most and risky to apply automatic fixes.",
    solution: "The engine parses code with Tree-sitter, builds a call graph, and offers five deterministic fixes. In NECRO-COMPILER code smells become monsters and fixes are spells; in InfraShield 3D you inject a fault into a city of services and watch the blast radius before applying a patch.",
    features: [
      { title: "Real fixes you can undo", description: "Five deterministic fixes edit the actual code, and every change can be rolled back and checked with SHA-256.", icon: "Undo2" },
      { title: "Blast radius", description: "Shows how latency, network failure, large payloads, or uncaught exceptions spread through the call graph.", icon: "Zap" },
      { title: "Bring your own code", description: "Paste, upload, or load a public GitHub repository and analyse it in the browser.", icon: "Code" },
      { title: "Command-line tool", description: "A morpheus CLI with JSON output and a fail-on option for CI pipelines.", icon: "Terminal" },
      { title: "Works everywhere", description: "Mobile bottom sheet, accessibility checks, and a 2D fallback when WebGL is not available.", icon: "ShieldCheck" },
    ],
    techStack: ["TypeScript", "React", "Three.js", "Vite", "Tree-sitter", "Web Audio API", "Vitest", "pnpm workspaces"],
    repos: [
      { label: "Source code", href: "https://github.com/Althaf2406/Morpheus-ast" },
      { label: "NECRO-COMPILER", href: "https://necro-compiler.vercel.app" },
      { label: "InfraShield 3D", href: "https://infrashield-3d.vercel.app" },
    ],
    liveUrl: "https://morpheus-ast.vercel.app",
    images: ["/images/morpheus/morpheus-1.png", "/images/morpheus/morpheus-2.png", "/images/morpheus/morpheus-3.png"]
  },
  {
    id: "yukdebat",
    title: "YukDebat",
    subtitle: "iOS Platform for the Debate Community",
    platform: "iOS",
    period: "May 2026 – Jun 2026",
    team: "4 developers",
    commitShare: "60 of 210",
    decision: "We first planned to store images in Firebase Storage, but it turned out to need a paid plan. We moved image uploads to Cloudinary and kept Firestore for the rest of the data.",
    role: "In a team of four, I worked on the sparring rooms (capacity checks, team slots, visibility, and automatic start and cancel), the Gemini motion generator and its fallback, the adjudicator evaluation form, and the admin moderation screens.",
    about: "An iOS app for the competitive debate community. Debaters find sparring partners, generate practice motions, share case-building notes for feedback from adjudicators, and follow upcoming competitions.",
    problem: "Finding sparring partners, getting feedback from adjudicators, and tracking competition schedules were scattered across different social media groups.",
    solution: "We built a SwiftUI app on Firebase with a sparring lobby that updates in real time, a motion generator powered by the Gemini API, and a review flow where approved adjudicators evaluate debaters' notes.",
    features: [
      { title: "AI motion generator", description: "Generates debate motions with the Google Gemini API, with a fallback list when the request fails.", icon: "Bot" },
      { title: "Sparring lobby", description: "Create and join public or private sparring rooms with limited slots.", icon: "Swords" },
      { title: "Case-building and evaluation", description: "Write case notes, set their visibility, and request feedback from approved adjudicators.", icon: "FileText" },
      { title: "Competition tracker", description: "Browse upcoming debate competitions and their details.", icon: "Trophy" },
      { title: "Admin moderation", description: "Admins approve adjudicator requests and moderate public notes.", icon: "ShieldCheck" },
    ],
    techStack: ["Swift", "SwiftUI (MVVM)", "Firebase Auth", "Cloud Firestore", "Google Gemini API", "Cloudinary"],
    repos: [{ label: "Source code", href: "https://github.com/Jeruk-Kurej/YukDebat" }],
    images: ["/images/yukdebat/yukdebat-1.png", "/images/yukdebat/yukdebat-2.png"]
  },
  {
    id: "yukbadmin",
    title: "YukBadmin",
    subtitle: "Badminton Club App for Players and Club Managers",
    platform: "iOS & Android",
    period: "Nov 2026 – Dec 2026",
    team: "6 people (5 developers)",
    status: "In development",
    role: "In a team of six, I was the software engineer. I set up the app foundation (routing, local cache, photos, onboarding tour, and map), connected it to Supabase, and built partner shops with invite codes, notifications, transaction history, an admin mode, realtime sync, and the iOS-style glass components.",
    about: "A Flutter app that helps people who want to start playing badminton find a club, and helps club managers run their club: members, sessions, attendance, and dues.",
    problem: "Newcomers do not know which clubs exist near them, and club managers track members and dues in chat groups, notebooks, and spreadsheets.",
    solution: "We built a mobile app on Supabase where players search clubs by area, day, and level, and managers handle members, sessions, attendance, and dues in one place. Photos of handwritten notes or chats can be turned into member and dues data, which the manager confirms before saving.",
    features: [
      { title: "Find a club", description: "Search clubs by area, day, and level, see schedules and fees, and contact the manager on WhatsApp.", icon: "MapPin" },
      { title: "Club management", description: "Members, sessions, attendance, and dues, with reminders for unpaid members.", icon: "UsersRound" },
      { title: "AI import from photos", description: "A photo of a note or chat becomes member and dues data, confirmed by the manager before it is saved.", icon: "Camera" },
      { title: "Partner shops", description: "Shops join with an invite code, list products and stock, and pay a subscription through Midtrans.", icon: "Store" },
      { title: "Realtime sync", description: "Join requests, attendance, dues, and payments update without reopening the screen.", icon: "Cloud" },
    ],
    techStack: ["Flutter", "Dart", "Supabase", "Google Sign-In", "Google Gemini API", "Midtrans"],
    repos: [{ label: "Source code", href: "https://github.com/Jeruk-Kurej/YukBadmin" }],
    images: ["/images/yukbadmin/yukbadmin-1.png"]
  },
  {
    id: "gki-darmo-permai",
    title: "GKI Darmo Permai",
    subtitle: "Community Portal & Management System",
    platform: "Web",
    period: "Apr 2026 – Sep 2026",
    team: "Solo",
    status: "On hold, waiting for the next briefing",
    role: "I designed and built the whole project on my own, from the data model and admin panel to the public pages.",
    about: "A website and admin panel for GKI Darmo Permai church. Members check worship schedules, read the weekly e-bulletin, and browse events, videos, and galleries, while committees manage the content themselves.",
    problem: "The church relied on printed bulletins and scattered communication channels for schedules and announcements, which made information slow to reach the congregation.",
    solution: "I built a public site backed by an admin panel where committees manage schedules, bulletins, events, and media. Access is organised into teams with roles and invitations, and accounts can be protected with two-factor authentication.",
    features: [
      { title: "Worship schedules and events", description: "Admins publish service schedules and church events that appear on the public site.", icon: "Calendar" },
      { title: "E-bulletin", description: "The weekly bulletin is published online instead of on paper.", icon: "BookOpen" },
      { title: "Media library", description: "Worship videos and photo galleries collected in one place.", icon: "Video" },
      { title: "Two-factor authentication", description: "Accounts can enable 2FA with recovery codes through Laravel Fortify.", icon: "Key" },
      { title: "Teams and roles", description: "Committee members are invited into teams with role-based permissions.", icon: "UsersRound" },
    ],
    techStack: ["Laravel 13 (PHP)", "Inertia.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Laravel Fortify", "Pest"],
    repos: [{ label: "Source code", href: "https://github.com/Jeruk-Kurej/GKI-Darmo-Permai" }],
    liveUrl: "https://gki-darmo-permai.vercel.app",
    images: ["/images/gki/gki-1.png", "/images/gki/gki-2.png", "/images/gki/gki-3.png"]
  },
  {
    id: "dagify",
    title: "Dagify",
    subtitle: "Business Management Suite for iPhone, iPad, and Mac",
    platform: "iOS",
    period: "May 2026 – Jun 2026",
    team: "3 developers",
    commitShare: "54 of 166",
    role: "In a team of three, I built the customer (CRM) module and authentication, worked on the offline order sync, and wrote unit tests for the view models.",
    about: "A business management app for small shops on iPhone, iPad, and Mac. It combines a point of sale, ingredient-level inventory, cashflow records, and a customer list in one native app.",
    problem: "Small business owners on Apple devices often track sales, stock, cash flow, and customers in separate tools, and a dropped connection can interrupt the cashier.",
    solution: "We built a native SwiftUI app backed by Firebase. Orders taken offline are stored on the device with SwiftData and synced when the connection returns, and the same data is available on iPhone, iPad, and a dedicated Mac app.",
    features: [
      { title: "Point of sale with offline orders", description: "Orders taken without a connection are saved on the device and synced later.", icon: "ShoppingCart" },
      { title: "Inventory and recipes", description: "Tracks ingredients in batches, links them to products through recipes, and warns before a batch expires.", icon: "Package" },
      { title: "Cashflow reports", description: "Records income and expenses and exports them as a PDF report.", icon: "FileText" },
      { title: "Customer loyalty", description: "Tracks customer visits and spending, and flags loyal customers based on store thresholds.", icon: "Users" },
      { title: "Sales analytics", description: "Charts for product performance and daily results.", icon: "BarChart" },
    ],
    techStack: ["Swift", "SwiftUI", "SwiftData", "Firebase Auth", "Cloud Firestore", "Swift Charts", "Swift Testing"],
    repos: [{ label: "Source code", href: "https://github.com/Jeruk-Kurej/Dagify" }],
    images: ["/images/dagify/dagify-1.png", "/images/dagify/dagify-2.png"]
  },
  {
    id: "sumo",
    title: "Sum-O",
    subtitle: "Android Point of Sale with a REST API",
    platform: "Android",
    period: "Dec 2025 – Jan 2026",
    team: "3 developers",
    commitShare: "95 of 143",
    role: "I wrote most of both codebases: store and product management, the order and cart flow, and navigation in the Android app, plus the store, product, order, and image-upload endpoints and the Railway deployment on the backend.",
    about: "A point-of-sale app for small businesses on Android. Owners manage one or more stores, their product catalog, and incoming orders, and see revenue by day, week, and month.",
    problem: "Small shops that run more than one outlet need a cashier app that keeps each outlet's menu, orders, and revenue separate and easy to check.",
    solution: "We built a Jetpack Compose app on top of our own Express and Prisma API. Each owner signs in, creates stores, assigns products to them, takes orders with cash or QRIS payment, and reviews revenue in an analysis view.",
    features: [
      { title: "Cashier flow", description: "A cart with automatic totals and tax, followed by cash or QRIS payment.", icon: "ShoppingCart" },
      { title: "Multi-store management", description: "One owner can run several stores and assign products to each of them.", icon: "Store" },
      { title: "Revenue analysis", description: "Revenue by day, week, and month, calculated from recorded orders.", icon: "BarChart" },
      { title: "Per-owner data isolation", description: "JWT authentication, with every store, category, and product scoped to its owner.", icon: "Shield" },
    ],
    techStack: ["Kotlin", "Jetpack Compose", "MVVM", "Retrofit", "Node.js (Express)", "Prisma", "PostgreSQL", "Cloudinary"],
    repos: [
      { label: "Android app source", href: "https://github.com/Jeruk-Kurej/Sum-O_Frontend" },
      { label: "API source", href: "https://github.com/Jeruk-Kurej/Sum-O_Backend" },
    ],
    images: ["/images/sumo/sumo-1.png", "/images/sumo/sumo-2.png"]
  },
  {
    id: "fixit",
    title: "FixIt",
    subtitle: "On-Demand Maintenance Service Marketplace",
    platform: "Web",
    period: "May 2026",
    team: "Solo",
    decision: "The order chat was the part I learned the most from. It was my first time building messaging, and getting two people to see each other's messages inside one order made the whole app feel real to me.",
    role: "I designed and built the whole project on my own, including the Prisma data model, authentication, and all three dashboards.",
    about: "A marketplace that connects customers with technicians for appliance repair and maintenance, covering booking, payment verification, chat, and reviews.",
    problem: "Customers struggle to find reliable technicians, see prices upfront, and follow the progress of a repair.",
    solution: "I built a Next.js application with a guided booking flow, order status tracking, per-order chat, and separate dashboards for customers, technicians, and admins.",
    features: [
      { title: "Multi-step booking", description: "Guides customers through appliance selection, diagnostics, price breakdown, and scheduling.", icon: "ClipboardList" },
      { title: "Order chat", description: "Customers and their assigned technician message each other inside an order.", icon: "MessageSquare" },
      { title: "Notifications and reminders", description: "In-app notifications and reminders keep both sides updated on order status.", icon: "BellRing" },
      { title: "Payment verification", description: "Down payments and final payments are checked and approved by an admin.", icon: "ShieldCheck" },
      { title: "Role-based dashboards", description: "Separate views for admins, customers, and technicians.", icon: "LayoutDashboard" },
    ],
    techStack: ["Next.js (App Router)", "React", "TypeScript", "Prisma ORM", "TiDB (MySQL)", "NextAuth.js", "Cloudinary", "Tailwind CSS"],
    repos: [{ label: "Source code", href: "https://github.com/Jeruk-Kurej/FixIt" }],
    liveUrl: "https://fix-it-project.vercel.app",
    images: ["/images/fixit/fixit-1.png", "/images/fixit/fixit-2.png", "/images/fixit/fixit-3.png"]
  },
  {
    id: "rute-lari-anti-haus",
    title: "Rute Lari Anti-Haus",
    subtitle: "Running Route Planner That Stays Near Drinks",
    platform: "Desktop",
    period: "Oct 2026 – Nov 2026",
    team: "3 developers",
    commitShare: "11 of 30",
    role: "In a team of three, I worked on the data and GIS side: loading road, shop, and landmark data for the whole of Surabaya from OpenStreetMap, snapping shops onto the nearest road with a spatial index, place search from local data and online geocoding, and the virtual runner that starts as soon as a route is ready.",
    about: "A desktop app for runners in Surabaya that plans a route which never strays too far from a place to buy a drink, and compares it with the shortest route.",
    problem: "On long runs in a hot city, the shortest route can leave a runner far from any minimarket or drinks stall when they need water.",
    solution: "We turned the city's road network into a graph and built safe zones around hydration points, measured either as a radius or along the road. The planner finds the shortest route that stays inside those zones, offers alternatives, and reroutes a virtual runner who leaves the path.",
    features: [
      { title: "Route that stays near drinks", description: "Finds a route within a chosen distance of minimarkets, drinks stalls, and restaurants, compared with the fastest route.", icon: "Droplets" },
      { title: "Alternative routes", description: "Makes roads already used more expensive and searches again, so the next route takes different streets.", icon: "Route" },
      { title: "Virtual runner", description: "Move a runner with W, A, S, D; leaving the route triggers a new route to the next stop.", icon: "Footprints" },
      { title: "Whole-city data", description: "Roads and hydration points for all of Surabaya are cached, so the app works offline.", icon: "Database" },
    ],
    techStack: ["Python", "OSMnx", "NetworkX", "GeoPandas", "Shapely", "pygame-ce"],
    repos: [{ label: "Source code", href: "https://github.com/Jeruk-Kurej/Rute-Lari-Anti-Haus" }],
    images: ["/images/rute-lari/rute-lari-1.png"]
  },
  {
    id: "cyber-block",
    title: "Cyber-Block",
    subtitle: "Isolation Board Game Against a Minimax AI",
    platform: "Game",
    period: "Oct 2026 – Nov 2026",
    team: "4 developers",
    commitShare: "9 of 43",
    role: "In a team of four, I set up the project and wrote the game rules, the board renderer and sprites, a text view of the board for debugging, the rule tests, and the final balancing settings.",
    about: "A pixel-art cyberpunk board game for the Artificial Intelligence course and the NPLC rally games. You and the AI each move a piece on a 7 by 7 board and turn one tile into a wall every turn; whoever cannot move loses.",
    problem: "The game tree is far too large to search to the end, but the AI still has to answer quickly and stay a fair opponent at different levels.",
    solution: "The AI uses Minimax with Alpha-Beta Pruning, a depth limit with a mobility-based evaluation, move ordering, and filtering of wall placements near the opponent. Three fixed depths give three difficulty levels.",
    features: [
      { title: "Minimax with Alpha-Beta", description: "Depth-limited search with move ordering so pruning happens early.", icon: "BrainCircuit" },
      { title: "Three levels", description: "Easy, Normal, and Hard search one, two, or three turns ahead.", icon: "Gamepad2" },
      { title: "Debug view", description: "Press Tab to see how the AI is thinking about the board.", icon: "Cpu" },
      { title: "Simulation tools", description: "AI versus bot runs and a node count comparison between Alpha-Beta and plain Minimax.", icon: "BarChart" },
    ],
    techStack: ["Python", "pygame-ce", "uv", "unittest"],
    repos: [{ label: "Source code", href: "https://github.com/Jeruk-Kurej/Cyber-Block" }],
    images: ["/images/cyber-block/cyber-block-1.png", "/images/cyber-block/cyber-block-2.png"]
  },
  {
    id: "the-sloping-vale",
    title: "The Sloping Vale",
    subtitle: "Low-Poly 3D Adventure About Clean Water",
    platform: "Game",
    period: "Nov 2026 – Dec 2026",
    team: "4 developers",
    commitShare: "27 of 60",
    status: "In development",
    role: "In a team of four, I modelled much of the world in Blender (cliffs, houses, the water mill, the sawmill, pipes, characters, and first-person hands), wrote Unity editor tools that build the scene, added PBR and water shaders, placed NPCs with NavMesh, and did the UI and audio pass.",
    about: "A first-person low-poly game for the Computer Graphics course, set in a valley of terraced villages. The player fixes their village, then discovers that its waste is clogging the channels and polluting the water of the people below.",
    problem: "Food scraps and cooking oil washed down the drain seem to disappear for the person washing up, but they block channels and pollute water downstream (SDG 6.3).",
    solution: "We built a tiered valley where water flows from a mountain lake through pipes to the villages. Cleaning a filter helps only for a while; the lasting fix is changing habits at the source.",
    features: [
      { title: "Terraced valley", description: "Three village tiers on a cliff, connected by stairs, pipes, and a waterfall.", icon: "Mountain" },
      { title: "Water and PBR shaders", description: "Triplanar PBR materials and water shaders for the river and channels.", icon: "Droplets" },
      { title: "Villagers", description: "NPC variants such as guards, workers, children, and elders, walking with NavMesh.", icon: "UsersRound" },
      { title: "Scene builder tools", description: "Unity editor tools that rebuild the scene and check for placement mistakes.", icon: "Box" },
    ],
    techStack: ["Unity 6 (URP)", "C#", "Blender", "HLSL"],
    repos: [],
    images: ["/images/sloping-vale/sloping-vale-1.jpg", "/images/sloping-vale/sloping-vale-2.jpg", "/images/sloping-vale/sloping-vale-3.jpg"]
  },
  {
    id: "dental-dash",
    title: "Dental Dash",
    subtitle: "Dental Health Learning Game for Children",
    platform: "Game",
    period: "Sep 2026 – Dec 2026",
    team: "2 developers",
    commitShare: "71 of 73",
    role: "In a team of two, I built most of the game: the lessons, the practice activities, the drag-and-drop puzzles and quizzes, scoring, the leaderboard, and the PIN-protected admin panel.",
    about: "An educational Unity game that teaches children about their teeth: tooth structure, cavities, brushing habits, healthy food, and visiting the dentist.",
    problem: "Dental health lessons for children are often a talk or a poster, which is hard for them to remember.",
    solution: "We turned six lessons into short interactive activities with puzzles and quizzes, and gave every answer a score so children can compare results on a class leaderboard.",
    features: [
      { title: "Six lessons", description: "Tooth structure, cavities, how cavities form, brushing frequency, sorting foods, and visiting the dentist.", icon: "BookOpen" },
      { title: "Practice activities", description: "Choosing a toothbrush and toothpaste, and putting the brushing steps in order.", icon: "Gamepad2" },
      { title: "Scoring and leaderboard", description: "Points per question, a penalty for wrong answers, and results saved by name and class.", icon: "Trophy" },
      { title: "Admin panel", description: "A PIN-protected panel for teachers to manage saved results.", icon: "Lock" },
    ],
    techStack: ["Unity 6", "C#"],
    repos: [{ label: "Source code", href: "https://github.com/Jeruk-Kurej/dem-sift" }],
    images: ["/images/dem-sift/dem-sift-1.jpg", "/images/dem-sift/dem-sift-2.jpg", "/images/dem-sift/dem-sift-3.jpg"]
  }
];

const summaryGroups: { label: string; platforms: ProjectPlatform[] }[] = [
  { label: "web", platforms: ["Web"] },
  { label: "mobile", platforms: ["iOS", "Android", "iOS & Android"] },
  { label: "games", platforms: ["Game"] },
  { label: "desktop", platforms: ["Desktop"] },
];

/** e.g. "13 projects: 5 web, 4 mobile, 3 games, 1 desktop" */
export const projectSummary = `${projectsData.length} projects: ${summaryGroups
  .map(({ label, platforms }) => ({
    label,
    count: projectsData.filter((project) => platforms.includes(project.platform)).length,
  }))
  .filter(({ count }) => count > 0)
  .map(({ label, count }) => `${count} ${label}`)
  .join(", ")}`;
