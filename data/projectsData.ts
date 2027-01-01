export interface CaseStudy {
  id: string;
  index: string;
  name: string;
  tagline: string;
  category: "mobile" | "web" | "saas" | "ai" | "open-source" | "game";
  tags: string[];
  status: "live" | "dev" | "beta";
  statusLabel: string;
  accentColor: string;
  summary: string;
  challenge: string;
  approach: string;
  result: string;
  // Facts only. Download brackets are copied from the public Google Play listing
  // (see PLAY_DATA_CHECKED); never add usage numbers that cannot be verified.
  metrics?: { label: string; value: string }[];
  /** Public Google Play install bracket, e.g. "100+". */
  downloads?: string;
  /** Title of the listing on Google Play, when it differs from `name`. */
  storeName?: string;
  /** App icon as published on the store. */
  iconSrc?: string;
  storeLinks?: {
    playStore?: string;
    appStore?: string;
    webDemo?: string;
    github?: string;
  };
  // Policy pages linked from store listings. Never remove or rename these paths.
  legalLinks?: { label: string; href: string }[];
  platforms: string;
  mockupType: "mobile" | "dashboard" | "dual";
  primaryBadge: string;
  imageSrc?: string;
  galleryImages?: string[];
}

/** When the Google Play figures below were last copied from the public listings. */
export const PLAY_DATA_CHECKED = "December 2026";

export const projectsData: CaseStudy[] = [
  {
    id: "sancta",
    index: "01",
    name: "Sancta",
    tagline: "Catholic Prayer & Bible App — Daily Rosary, Scripture & Liturgical Celebrations.",
    category: "mobile",
    tags: ["Mobile App", "Faith & Culture", "Catholic Devotions", "Offline First"],
    status: "live",
    statusLabel: "Live on Google Play",
    accentColor: "#6B21A8",
    summary:
      "A Catholic prayer, Holy Rosary, and Bible companion application featuring liturgical calendar celebration stories, daily scripture readings, offline audio prayers, intention tracking, and prayer streaks.",
    challenge:
      "Catholic believers seek a unified, beautifully designed digital companion for daily prayer, Rosary meditations, and liturgical saint stories that operates seamlessly offline.",
    approach:
      "Engineered an offline-first Flutter application with a curated General Roman Calendar story engine, audio Rosary decade player, offline Bible reader, and serverless Firebase synchronization for bookmarks and prayer progress.",
    result:
      "Published on Google Play as a daily Catholic prayer companion with a complete liturgical calendar, offline Bible and audio Rosary.",
    metrics: [
      { label: "Google Play downloads", value: "100+" },
      { label: "Works offline", value: "Bible & audio Rosary" },
      { label: "Platform", value: "Android" },
    ],
    downloads: "100+",
    storeName: "Catholic Hymns, Rosary, novena",
    iconSrc: "/images/icons/sancta.webp",
    storeLinks: {
      playStore: "https://play.google.com/store/apps/details?id=com.sancta.sancta",
    },
    legalLinks: [
      { label: "Privacy Policy", href: "/sancta/privacy" },
      { label: "Terms of Service", href: "/sancta/terms" },
      { label: "Delete Account", href: "/sancta/delete-account" },
    ],
    platforms: "Android",
    mockupType: "mobile",
    primaryBadge: "Catholic Prayer & Liturgy",
  },
  {
    id: "biblewise",
    index: "02",
    name: "BibleWise",
    tagline: "Ask. Learn. Grow in Faith. Get instant guidance from your AI Bible Coach.",
    category: "ai",
    tags: ["Mobile App", "AI Coach", "Chapter Insights", "EdTech"],
    status: "live",
    statusLabel: "Live on Google Play",
    accentColor: "#0F4C3A",
    summary:
      "An AI-powered Bible study platform featuring conversational AI Coach guidance, structured chapter insights (Summary, Main Idea, Timeline, Cross-Refs), daily reflection prompts, and reading plans.",
    challenge:
      "Readers seeking to understand Scripture struggle to connect biblical passages with daily life applications, lacking structured tools for instant theological context and guided study.",
    approach:
      "Engineered a mobile-first app combining an AI Coach with RAG context routing, structured Chapter Insights (Summary, Key Takeaway, Life Application, Reflection Questions), reading streaks, and serverless Firestore sync.",
    result:
      "Live on Google Play, giving readers instant guidance from an AI Bible Coach alongside chapter insights and interactive verse reflections.",
    metrics: [
      { label: "Google Play downloads", value: "50+" },
      { label: "Study tools", value: "AI Coach · Chapter Insights" },
      { label: "Platform", value: "Android" },
    ],
    downloads: "50+",
    storeName: "BibleWise: Learn the Bible",
    iconSrc: "/images/icons/biblewise.webp",
    storeLinks: {
      playStore: "https://play.google.com/store/apps/details?id=com.biblewise.biblewise",
    },
    legalLinks: [{ label: "Privacy Policy", href: "/privacy/biblewise" }],
    platforms: "Android",
    mockupType: "mobile",
    primaryBadge: "AI Coach & Scripture Study",
    imageSrc: "/images/biblewise.jpg",
    galleryImages: [
      "/images/biblewise.jpg",
      "/images/biblewise_1.jpg",
      "/images/biblewise_2.jpg",
    ],
  },
  {
    id: "kadi-party",
    index: "03",
    name: "Kadi Classic",
    tagline: "The fast-paced Kenyan card game, digitally reimagined.",
    category: "game",
    tags: ["Mobile Game", "Real-Time Multiplayer", "Gaming", "Consumer"],
    status: "live",
    statusLabel: "Live on Google Play",
    accentColor: "#f59e0b",
    summary:
      "A digital version of the traditional Kenyan Kadi card game featuring instant online matchmaking, smart AI opponents, custom rooms, and global leaderboards.",
    challenge:
      "Translating a high-speed physical card game into a real-time multiplayer mobile app required low-latency state synchronization, cheat prevention, and seamless fallback when users lose cellular connection.",
    approach:
      "Designed a real-time WebSocket state engine with local prediction and authoritative server validation. Implemented stateful bot fallbacks when players drop out, and crafted smooth card movement animations at 60 FPS.",
    result:
      "Launched on Google Play with online matchmaking, AI opponents and private rooms, bringing a game Kenyans grew up playing to their phones.",
    metrics: [
      { label: "Google Play downloads", value: "100+" },
      { label: "Game modes", value: "Online · AI · Rooms" },
      { label: "Platform", value: "Android" },
    ],
    downloads: "100+",
    storeName: "Kadi Classic: Cards & Dice",
    iconSrc: "/images/icons/kadi-classic.webp",
    storeLinks: {
      playStore: "https://play.google.com/store/apps/details?id=com.kadiclassic.game",
    },
    platforms: "Android",
    mockupType: "mobile",
    primaryBadge: "Gaming & Multiplayer",
    imageSrc: "/images/kadi_classic.jpg",
  },
  {
    id: "pupgrid",
    index: "04",
    name: "PupGrid: Puppy Sudoku",
    tagline: "A dog-themed logic puzzle — one pup per row, column and region.",
    category: "game",
    tags: ["Mobile Game", "Logic Puzzle", "Daily Challenge", "AdMob"],
    status: "live",
    statusLabel: "Live on Google Play",
    accentColor: "#d97706",
    summary:
      "A dog-themed take on one-star Star Battle puzzles. Place dogs on a grid so there is exactly one per row, column and region, and no two dogs touch — not even diagonally. Includes a level campaign, a daily puzzle, hints and leaderboards.",
    challenge:
      "Logic puzzles like Star Battle are satisfying but intimidating for casual players. The goal was to make the rules click instantly and keep players returning every day without paywalls.",
    approach:
      "Built a campaign of hand-tuned levels plus a daily puzzle, a three-tier hint system (Think, Sniff and Fetch) that teaches the deduction instead of just giving the answer, and optional rewarded videos so the game stays free.",
    result:
      "A free, all-ages puzzle game with a campaign, daily puzzle and leaderboards, supported by optional rewarded ads.",
    metrics: [
      { label: "Google Play downloads", value: "10+" },
      { label: "Modes", value: "Campaign · Daily" },
      { label: "Hints", value: "Think · Sniff · Fetch" },
    ],
    downloads: "10+",
    storeName: "Puppy Sudoku: Brain Games",
    iconSrc: "/images/icons/pupgrid.webp",
    storeLinks: {
      playStore: "https://play.google.com/store/apps/details?id=com.pupgrid.pupgrid",
    },
    legalLinks: [
      { label: "Privacy Policy", href: "/pupgrid/privacy" },
      { label: "Terms of Service", href: "/pupgrid/terms" },
    ],
    platforms: "Android, iOS",
    mockupType: "mobile",
    primaryBadge: "Puzzle Game",
    imageSrc: "/images/pupgrid.jpg",
    galleryImages: [
      "/images/pupgrid_1.jpg",
      "/images/pupgrid_2.jpg",
      "/images/pupgrid_3.jpg",
    ],
  },
  {
    id: "wordnova",
    index: "05",
    name: "WordNova",
    tagline: "Connect words, discover worlds — a cosmic word-association puzzle.",
    category: "game",
    tags: ["Mobile Game", "Word Puzzle", "Vocabulary", "Casual"],
    status: "live",
    statusLabel: "Live on Google Play",
    accentColor: "#7c3aed",
    summary:
      "A word-association and vocabulary puzzle game set across a 600-level galaxy campaign — from Home Orbit and Lunar Fields out to Neptune and the Genesis Singularity — with Star Link puzzles, constellation discovery and leaderboards.",
    challenge:
      "Word games are crowded. WordNova needed a sense of journey and discovery that keeps players moving level after level, while staying friendly for all ages.",
    approach:
      "Wrapped word-association puzzles in a space-exploration progression, with regions that unlock as you play, constellation collection, and an in-game economy (Stardust, time freezes, mistake shields) earned through play or optional rewarded ads.",
    result:
      "A family-friendly word puzzle game with a 600-level campaign that saves progress locally on the device.",
    metrics: [
      { label: "Google Play downloads", value: "10+" },
      { label: "Genre", value: "Word association" },
      { label: "Platform", value: "Android" },
    ],
    downloads: "10+",
    storeName: "Four of a Kind: Word Links",
    iconSrc: "/images/icons/wordnova.webp",
    storeLinks: {
      playStore: "https://play.google.com/store/apps/details?id=com.wordnova.wordnova",
    },
    legalLinks: [
      { label: "Privacy Policy", href: "/wordnova/privacy" },
      { label: "Terms of Service", href: "/wordnova/terms" },
    ],
    platforms: "Android",
    mockupType: "mobile",
    primaryBadge: "Word Game",
    imageSrc: "/images/wordnova.jpg",
  },
  {
    id: "wash-rush",
    index: "06",
    name: "Wash Rush: Pressure Panic",
    tagline: "A satisfying 3D pressure-washing game against the clock.",
    category: "game",
    tags: ["Mobile Game", "Godot", "3D", "Casual"],
    status: "live",
    statusLabel: "Live on Google Play",
    accentColor: "#0ea5e9",
    summary:
      "A 3D casual game built in Godot where you blast grime off surfaces with a pressure washer before time runs out, using custom cleanable-surface shaders.",
    challenge:
      "Pressure-washing games live or die on how satisfying the cleaning feels. That needs real-time surface cleaning that still runs smoothly on budget Android phones.",
    approach:
      "Built in the Godot engine with custom cleanable-surface shaders, Firebase Remote Config for tuning difficulty without app updates, and anonymous analytics to find levels where players get stuck.",
    result:
      "A lightweight 3D game tuned for mid-range Android devices, with progress saved on the device and difficulty adjustable remotely.",
    metrics: [
      { label: "Google Play downloads", value: "100+" },
      { label: "Engine", value: "Godot" },
      { label: "Platform", value: "Android" },
    ],
    downloads: "100+",
    storeName: "Wash Rush: Car Wash Tycoon",
    iconSrc: "/images/icons/wash-rush.webp",
    storeLinks: {
      playStore: "https://play.google.com/store/apps/details?id=com.washrush.washrush",
    },
    legalLinks: [
      { label: "Privacy Policy", href: "/wash-rush/privacy" },
      { label: "Terms of Service", href: "/wash-rush/terms" },
    ],
    platforms: "Android",
    mockupType: "mobile",
    primaryBadge: "3D Casual Game",
  },
  {
    id: "jiranify",
    index: "07",
    name: "JiraniFy",
    tagline: "Explore your neighborhood — trusted local tools & verified resident signals.",
    category: "web",
    tags: ["Web App", "Hyperlocal Social", "Community Marketplace", "Verified Resident Feed"],
    status: "live",
    statusLabel: "Live at jiranify.com",
    accentColor: "#f97316",
    summary:
      "A verified neighborhood social network and local operating platform enabling estate residents to share live signals, buy & sell locally, host community events, and post neighbor shouts.",
    challenge:
      "Urban estates and neighborhood communities rely on fragmented, unverified chat groups plagued by spam, security risks, and poor local commerce discovery.",
    approach:
      "Engineered geo-verified resident feeds, estate marketplace listings, local shouts, events, polls, gigs, and dual light/dark mode with global admin moderation consoles.",
    result:
      "Live at jiranify.com — giving residents a verified feed for security alerts, local buy/sell listings and community events.",
    metrics: [
      { label: "Status", value: "Live at jiranify.com" },
      { label: "Platform", value: "Web" },
    ],
    storeLinks: {
      webDemo: "https://jiranify.com",
    },
    platforms: "Web",
    mockupType: "mobile",
    primaryBadge: "Community & Local Commerce",
    imageSrc: "/images/jiranify.jpg",
    galleryImages: [
      "/images/jiranify_1.jpg",
      "/images/jiranify_2.jpg",
      "/images/jiranify_3.jpg",
    ],
  },
  {
    id: "nyimbo-za-jeshi",
    index: "08",
    name: "Nyimbo za Jeshi la Wokovu",
    tagline: "Digital Swahili songbook & hymnal app for Salvation Army congregations.",
    category: "mobile",
    tags: ["Mobile App", "Faith & Culture", "Swahili Hymnal", "Offline First"],
    status: "live",
    statusLabel: "Live on Google Play",
    accentColor: "#dc2626",
    summary:
      "A digital Swahili hymnal and songbook application serving Salvation Army congregations with instant song search by number/title, offline access, and audio tunes.",
    challenge:
      "Congregations and choir leaders frequently lack physical songbooks or face difficulty searching specific Swahili hymns during worship services in areas with limited internet connectivity.",
    approach:
      "Engineered an offline-first Flutter application with instant full-text search indexing across hundreds of Swahili hymns, numerical lookup, favorites bookmarking, and low-memory footprint.",
    result:
      "Live on Google Play, giving worshippers and choir leaders across East Africa a searchable hymnal that works without internet.",
    metrics: [
      { label: "Google Play downloads", value: "5K+" },
      { label: "Language", value: "Swahili" },
      { label: "Works offline", value: "Yes" },
    ],
    downloads: "5K+",
    storeName: "Salvation Army Songs & Worship",
    iconSrc: "/images/icons/nyimbo-za-jeshi.webp",
    storeLinks: {
      playStore: "https://play.google.com/store/apps/details?id=com.jeshiwawokovu.salvation_army_songbook",
    },
    platforms: "Android",
    mockupType: "mobile",
    primaryBadge: "Faith & Localization",
  },
  {
    id: "sda-worship",
    index: "09",
    name: "SDA Worship & Hymnal",
    tagline: "Your church's hymnal and Bible in one app, in English and Kiswahili.",
    category: "mobile",
    tags: ["Mobile App", "Faith & Culture", "Bilingual", "Worship Tools"],
    status: "live",
    statusLabel: "Live on Google Play",
    accentColor: "#1d4ed8",
    summary:
      "A hymnal and Bible app for Seventh-day Adventist congregations with 698 English and 222 Kiswahili hymns, the full Bible in both languages, and tools for building and projecting worship services.",
    challenge:
      "Worship leaders switch between printed hymnals, a Bible and a projector, often in two languages. They needed one place to find a hymn fast, build a service and put the words on screen.",
    approach:
      "Designed around the service itself: search hymns by number, title or theme, switch language with one tap, assemble a service from hymns and readings, then open it in a large-text sing mode or a projector mode built for church screens.",
    result:
      "Live on Google Play as a free bilingual hymnal and Bible, with favourites, sharing, light and dark themes and optional reminders.",
    metrics: [
      { label: "Google Play downloads", value: "50+" },
      { label: "Hymns", value: "698 English · 222 Kiswahili" },
      { label: "Modes", value: "Sing · Projector" },
    ],
    downloads: "50+",
    storeName: "SDA Hymnal, Bible & Worship",
    iconSrc: "/images/icons/sda-worship.webp",
    storeLinks: {
      playStore: "https://play.google.com/store/apps/details?id=com.sdaworship.sda_worship_hymnal",
    },
    legalLinks: [
      { label: "Privacy Policy", href: "/sda/privacy" },
      { label: "Terms of Service", href: "/sda/terms" },
      { label: "Delete Data", href: "/sda/delete-data" },
    ],
    platforms: "Android",
    mockupType: "mobile",
    primaryBadge: "Faith & Worship",
  },
  {
    id: "ai-interview",
    index: "10",
    name: "AI Interview Coach",
    tagline: "Practise interviews out loud with model answers built from your own CV.",
    category: "ai",
    tags: ["Mobile App", "AI Coach", "Careers", "Speech"],
    status: "live",
    statusLabel: "Live on Google Play",
    accentColor: "#0d9488",
    summary:
      "An interview practice app: upload your CV, paste the job description you are targeting, then rehearse technical and behavioural questions out loud with role-specific model answers and scored feedback.",
    challenge:
      "Generic interview advice does not reflect a candidate's own projects, and practising silently in your head is nothing like answering out loud under pressure.",
    approach:
      "Questions are transcribed in real time as you speak or play them, and model answers are grounded in your CV and the target job description. Answers can be switched between styles, such as brief or detailed, to match how you speak.",
    result:
      "Live on Google Play, helping candidates rehearse with answers that reference their real experience before the interview.",
    metrics: [
      { label: "Google Play downloads", value: "50+" },
      { label: "Answers grounded in", value: "Your CV + job description" },
      { label: "Platform", value: "Android" },
    ],
    downloads: "50+",
    storeName: "AI Interview Coach & Practice",
    iconSrc: "/images/icons/ai-interview.webp",
    storeLinks: {
      playStore: "https://play.google.com/store/apps/details?id=com.shelnova.aiinterview",
    },
    legalLinks: [
      { label: "Privacy Policy", href: "/ai-interview/privacy" },
      { label: "Terms of Service", href: "/ai-interview/terms" },
      { label: "Delete Account", href: "/ai-interview/delete-account" },
    ],
    platforms: "Android",
    mockupType: "mobile",
    primaryBadge: "AI & Careers",
  },
  {
    id: "etymon",
    index: "11",
    name: "Etymon",
    tagline: "A hex word puzzle where every word you make claims territory.",
    category: "game",
    tags: ["Mobile Game", "Word Puzzle", "Online Multiplayer", "Daily Challenge"],
    status: "live",
    statusLabel: "Live on Google Play",
    accentColor: "#b45309",
    summary:
      "A word puzzle played on a hex map. Each turn you transform a word you own by adding, removing, replacing or rearranging a letter, and every valid English word expands your territory. Includes a campaign, daily puzzles and ranked online duels.",
    challenge:
      "Word games tend to be solitary and static. Etymon set out to make wordplay feel tactical, with a board to fight over and a reason to come back every day.",
    approach:
      "Word ladders and anagrams became moves on a territory map, with longer words reaching further and combo bonuses for chained transformations. Around that core sit 12 handcrafted campaign levels with boss duels, a daily Word Ladder and Territory Rush shared by every player worldwide, and ranked online duels with private room codes.",
    result:
      "Live on Google Play with a campaign, daily puzzles and ranked online multiplayer.",
    metrics: [
      { label: "Google Play downloads", value: "10+" },
      { label: "Modes", value: "Campaign · Daily · Ranked" },
      { label: "Campaign", value: "12 levels" },
    ],
    downloads: "10+",
    storeName: "Etymon: Word Puzzle Game",
    iconSrc: "/images/icons/etymon.webp",
    storeLinks: {
      playStore: "https://play.google.com/store/apps/details?id=com.shelnova.etymon",
    },
    legalLinks: [
      { label: "Privacy Policy", href: "/etymon/privacy" },
      { label: "Terms of Service", href: "/etymon/terms" },
    ],
    platforms: "Android",
    mockupType: "mobile",
    primaryBadge: "Word Strategy Game",
  },
  {
    id: "us-citizenship-test",
    index: "12",
    name: "US Citizenship Test 2026",
    tagline: "Practise the U.S. civics test out loud, with explanations in Spanish.",
    category: "mobile",
    tags: ["Mobile App", "Education", "Speech", "Bilingual"],
    status: "live",
    statusLabel: "Live on Google Play",
    accentColor: "#b91c1c",
    summary:
      "An independent study app for the civics part of the U.S. naturalization interview. It covers the 2025 test (128 questions) and the 2008 test (100 questions), and lets you practise by answering out loud.",
    challenge:
      "The civics test is spoken, but most study apps are tap-to-answer quizzes. Applicants also need to know which of two test versions applies to them.",
    approach:
      "Answers are spoken and checked by the phone's speech recognition against every accepted answer from the official lists. You pick your test version once, based on your filing date, and the whole app follows. Explanations are available in Spanish or English.",
    result:
      "Live on Google Play. Not affiliated with USCIS or any government agency.",
    metrics: [
      { label: "Test versions", value: "2025 · 2008" },
      { label: "Questions", value: "128 + 100" },
      { label: "Languages", value: "English · Español" },
    ],
    downloads: "1+",
    iconSrc: "/images/icons/us-citizenship-test.webp",
    storeLinks: {
      playStore: "https://play.google.com/store/apps/details?id=com.shelnova.ciudadano",
      webDemo: "https://shelnovalabs.com/us-citizenship-test",
    },
    legalLinks: [
      { label: "Privacy Policy", href: "/us-citizenship-test/privacy" },
      { label: "Terms of Service", href: "/us-citizenship-test/terms" },
    ],
    platforms: "Android",
    mockupType: "mobile",
    primaryBadge: "Education",
  },
  {
    id: "jobfind",
    index: "13",
    name: "Jobfind",
    tagline: "AI job search and CV assistant that prepares applications for you to approve.",
    category: "ai",
    tags: ["Mobile App", "AI & Careers", "Flutter", "Firebase"],
    status: "live",
    statusLabel: "Live on Google Play",
    accentColor: "#4263EB",
    summary:
      "A mobile app for finding jobs worldwide, building and tailoring a CV, practicing interviews and tracking applications, with AI that suggests and you decide.",
    challenge:
      "Job seekers juggle many boards, rewrite the same CV for every role, and lose track of where they applied, while generic AI tools can invent experience they do not have.",
    approach:
      "A Flutter app on Firebase with server-side AI. Listings are aggregated from open job feeds, CV and job text is treated as untrusted data with contact details stripped before AI calls, and AutoApply rules prepare application packages for review instead of sending anything automatically.",
    result:
      "Live on Google Play: one app for the whole job search, with a filtered job feed, match scores against your own CV, an AI CV builder, cover letters, ATS keyword checks, an interview coach and an application tracker.",
    metrics: [
      { label: "Google Play downloads", value: "100+" },
      { label: "AI tools", value: "CV · Cover letter · Interview" },
      { label: "Platform", value: "Android" },
    ],
    downloads: "100+",
    storeName: "Jobfind: Jobs, CV & Interview",
    iconSrc: "/images/icons/jobfind.webp",
    storeLinks: {
      playStore: "https://play.google.com/store/apps/details?id=com.shelnova.jobfind",
    },
    platforms: "Android",
    mockupType: "mobile",
    primaryBadge: "AI & Careers",
    legalLinks: [
      { label: "Privacy Policy", href: "/jobfind/privacy" },
      { label: "Terms of Service", href: "/jobfind/terms" },
      { label: "Delete Account", href: "/jobfind/delete-account" },
    ],
  },
  {
    id: "career-ops",
    index: "14",
    name: "CareerOps",
    tagline: "AI-powered career operations engine & automated job search OS.",
    category: "open-source",
    tags: ["AI & Go", "Open Source", "CLI & Web", "Automation"],
    status: "live",
    statusLabel: "Open Source Project",
    accentColor: "#059669",
    summary:
      "An AI career operations platform built on Claude Code featuring 14 skill modes, a Go dashboard, PDF resume synthesis, and batch application processing.",
    challenge:
      "Job seekers waste dozens of hours tailoring CVs, managing applications across fragmented sites, and preparing for technical interviews without data feedback.",
    approach:
      "Developed a CLI + Web system written in Go and Node, executing multi-step LLM workflows for resume parsing, vacancy alignment scoring, and PDF generation.",
    result:
      "Published as an open-source project for developer productivity, demonstrating AI agent orchestration and CLI/Web dashboard integration.",
    metrics: [{ label: "Skill Modes", value: "14" }],
    storeLinks: {
      github: "https://github.com/Shamola-Shelton/career-ops",
    },
    platforms: "CLI, Web",
    mockupType: "dashboard",
    primaryBadge: "Open Source & AI Agent",
    imageSrc: "/images/career_ops.jpg",
  },
  {
    id: "shelnova-os",
    index: "15",
    name: "ShelNova OS (FlowDesk)",
    tagline: "All-in-one business operations, analytics, and revenue engine.",
    category: "saas",
    tags: ["Web App", "SaaS", "Dashboard", "Product Engineering"],
    status: "dev",
    statusLabel: "In Development",
    accentColor: "#06b6d4",
    summary:
      "A SaaS dashboard being built to manage digital products, monitor subscription revenue, automate customer support workflows, and track product health.",
    challenge:
      "Growing product studios need unified visibility into active users, recurring revenue, system uptime, and AI usage across multiple applications without juggling separate dashboards.",
    approach:
      "Architecting a Next.js App Router dashboard with Server Actions, role-based access control (RBAC), multi-tenant data isolation in PostgreSQL, and streaming charts for financial and usage analytics.",
    result:
      "In active development as the internal operations cockpit for ShelNova Labs products.",
    platforms: "Web",
    mockupType: "dashboard",
    primaryBadge: "SaaS & Product Engineering",
    imageSrc: "/images/shelnova_os.jpg",
  },
  {
    id: "gist-and-gain",
    index: "16",
    name: "Gist & Gain",
    tagline: "Learn more in less time through AI-curated audio & micro-insights.",
    category: "ai",
    tags: ["Mobile App", "AI & ML", "EdTech", "Content"],
    status: "dev",
    statusLabel: "In Development",
    accentColor: "#ec4899",
    summary:
      "An AI-powered self-improvement app delivering key book summaries, audio lessons, smart flashcards, and retention quizzes in Gist (5-min) and Deep (15-min) modes.",
    challenge:
      "Traditional learning summaries are static text. Learners want interactive audio micro-lessons that fit their commute and help them actually remember what they read.",
    approach:
      "Using LLM pipelines for key-takeaway extraction, text-to-speech for instant audio lessons, and spaced-repetition scheduling for flashcard reviews.",
    result:
      "In development: a mobile learning pipeline that turns long business and tech books into bite-sized audio and quiz formats.",
    metrics: [{ label: "Lesson Modes", value: "5 min · 15 min" }],
    platforms: "Android, iOS",
    mockupType: "mobile",
    primaryBadge: "EdTech & Microlearning",
    imageSrc: "/images/gist_gain.jpg",
  },
  {
    id: "greennexus",
    index: "17",
    name: "GreenNexus",
    tagline: "AI-powered environmental data & climate intelligence platform.",
    category: "web",
    tags: ["Web App", "AI & ClimateTech", "Open Data", "Environmental Analytics"],
    status: "dev",
    statusLabel: "In Development",
    accentColor: "#10b981",
    summary:
      "A climate data platform in development for analyzing regional environmental metrics, carbon monitoring, and sustainability compliance.",
    challenge:
      "Organizations and environmental researchers face fragmented climate datasets across government portals without unified analysis or actionable sustainability insights.",
    approach:
      "Building a Next.js + Python platform that ingests open satellite data, processes carbon metrics, and provides interactive geospatial dashboards.",
    result:
      "In development, aimed at giving sustainability researchers and policy teams one place to explore environmental data.",
    platforms: "Web",
    mockupType: "dashboard",
    primaryBadge: "AI & ClimateTech",
  },
  {
    id: "cargo-jam",
    index: "18",
    name: "Cargo Jam: Color Sort Puzzle",
    tagline: "Color sort puzzle: load colorful containers onto trucks in a 3D harbor.",
    category: "game",
    tags: ["Mobile Game", "Puzzle", "Cocos Creator", "3D"],
    status: "beta",
    statusLabel: "Coming soon to Google Play",
    accentColor: "#f59e0b",
    summary:
      "A 3D sorting puzzle set in a harbour: tap stacks of cargo containers to load them onto waiting trucks by colour, using a small yard to park boxes, across a 500-level campaign.",
    challenge:
      "Sorting puzzles are only fun when every level is fair: a hidden dead end feels like cheating, and too easy gets boring fast. A large campaign also needs difficulty that rises steadily rather than jumping around.",
    approach:
      "Every level is generated from a seed and checked by an exact solver before it ships, so each one is proven solvable. Levels are scored for difficulty and scheduled into easy, medium and hard bands, with new mechanics such as mystery boxes introduced one at a time. Built in Cocos Creator, with Firebase and optional rewarded ads for boosters.",
    result:
      "500 solver-verified levels that play offline, with progress saved on the device. Launching on Android.",
    legalLinks: [
      { label: "Privacy Policy", href: "/apps/cargo-jam/privacy" },
      { label: "Terms of Use", href: "/apps/cargo-jam/terms" },
    ],
    platforms: "Android",
    mockupType: "mobile",
    primaryBadge: "Puzzle Game",
  },
  {
    id: "tidy-garden",
    index: "19",
    name: "Tidy Garden: Arrange & Sort",
    tagline: "Cozy sorting puzzle: find, sort and arrange everything in Nonna's messy garden.",
    category: "game",
    tags: ["Mobile Game", "Puzzle", "Unity", "Blender"],
    status: "beta",
    statusLabel: "Coming soon to Google Play",
    accentColor: "#2f7d4f",
    summary:
      "A relaxing tidy-up game with real strategy: search heaps of garden things, sort them into the right boxes and keep five slots from filling up, across 100 levels in a garden, a potting shed, a greenhouse and a vegetable patch.",
    challenge:
      "A tidying game needs real heaps, with more than 200 things on top of each other, yet every thing must stay easy to see and touch on a small phone, and no level may be impossible.",
    approach:
      "Each level is generated, solved and stored with its solution, and simulated careful and casual players rate its difficulty. Biscuit the cat gives hints by playing ahead on a copy of the level. Built in Unity, with artwork modelled in Blender.",
    result:
      "100 levels that can all be won, with no timer, no account and progress saved on the device. Launching on Android.",
    legalLinks: [
      { label: "Privacy Policy", href: "/apps/tidy-garden/privacy" },
      { label: "Terms of Use", href: "/apps/tidy-garden/terms" },
      { label: "Trader Information", href: "/apps/tidy-garden/trader" },
    ],
    platforms: "Android",
    mockupType: "mobile",
    primaryBadge: "Puzzle Game",
  },
];

export const servicesData = [
  {
    index: "01",
    title: "Product Engineering",
    description:
      "From napkin idea to production-ready digital product. We handle full-lifecycle architecture, code quality, testing, and deployment.",
    icon: "Layers",
    slug: "product-engineering",
    seoTitle: "Product Engineering Company Nairobi | ShelNova Labs",
    metaDescription:
      "Full-lifecycle product engineering in Nairobi, Kenya — architecture, development, testing and deployment of reliable software products.",
    intro:
      "ShelNova Labs is a product engineering company in Nairobi, Kenya. We take products from idea to production, covering architecture, development, testing, deployment, and ongoing evolution.",
    whatWeBuild: [
      {
        title: "MVP Development",
        description: "Validate your idea fast with a lean, production-quality MVP you can ship to real users and investors.",
      },
      {
        title: "Full-Product Builds",
        description: "End-to-end construction of complex products with clean architecture, type-safe code, and automated testing.",
      },
      {
        title: "Platform Architecture",
        description: "Scalable system design — APIs, databases, cloud infrastructure, and CI/CD pipelines built to grow with you.",
      },
      {
        title: "Product Evolution",
        description: "Post-launch iteration driven by real usage data, performance optimization, and continuous feature releases.",
      },
    ],
    faqs: [
      {
        question: "How much does product engineering cost in Kenya?",
        answer:
          "Costs vary with scope and complexity. We typically scope fixed packages for MVPs and retainers for ongoing product work. Contact us for a tailored estimate.",
      },
      {
        question: "How long does it take to build a product?",
        answer:
          "A focused MVP usually ships in 6-12 weeks depending on scope. Larger platforms are phased into milestones so you see working software early.",
      },
    ],
    relatedProjectIds: ["shelnova-os", "career-ops"],
  },
  {
    index: "02",
    title: "Web Applications",
    description:
      "Fast, high-performance web platforms and SaaS dashboards built with Next.js, React, TypeScript, and modern backend infrastructure.",
    icon: "Globe",
    slug: "web-applications",
    seoTitle: "Web Application Development Kenya | ShelNova Labs",
    metaDescription:
      "Custom web applications and SaaS platforms built in Nairobi, Kenya with Next.js, React, Node.js and modern backend infrastructure.",
    intro:
      "ShelNova Labs builds custom web applications and SaaS platforms for businesses in Kenya and worldwide. From dashboards to marketplaces, we engineer fast, scalable, maintainable web products.",
    whatWeBuild: [
      {
        title: "SaaS Platforms",
        description: "Multi-tenant software products with subscription billing, role-based access, and real-time collaboration.",
      },
      {
        title: "Business Dashboards",
        description: "Operational cockpits that stream live analytics, usage metrics, and decision intelligence to leadership teams.",
      },
      {
        title: "Portals & Marketplaces",
        description: "Customer portals, vendor marketplaces, and two-sided platforms engineered for reliability and scale.",
      },
      {
        title: "Custom Web Applications",
        description: "Internal tools and line-of-business applications tailored to your organization's exact workflows.",
      },
    ],
    faqs: [
      {
        question: "What technologies do you use for web applications?",
        answer:
          "We build with Next.js, React, and TypeScript on the frontend, and Node.js, Laravel, or Go on the backend — with PostgreSQL, Redis, and cloud infrastructure on AWS or Vercel.",
      },
      {
        question: "Do you build e-commerce websites?",
        answer:
          "Yes. We build custom e-commerce and marketplace platforms with secure payments, inventory management, and admin consoles tailored to your business.",
      },
    ],
    relatedProjectIds: ["shelnova-os", "greennexus"],
  },
  {
    index: "03",
    title: "Mobile Applications",
    description:
      "Native-grade iOS and Android mobile apps engineered with Flutter and React Native for fluid 60 FPS user experiences.",
    icon: "Smartphone",
    slug: "mobile-applications",
    seoTitle: "Mobile App Development Kenya | ShelNova Labs",
    metaDescription:
      "Android and iOS app development in Nairobi, Kenya with Flutter. Business, consumer, e-commerce, and educational mobile applications.",
    intro:
      "ShelNova Labs designs and develops modern mobile applications for Android and iOS. We build apps for startups, businesses, and organizations using Flutter and user-focused design.",
    whatWeBuild: [
      {
        title: "Business Applications",
        description: "Operational apps that streamline field work, approvals, inventory, and internal communication.",
      },
      {
        title: "Consumer Applications",
        description: "Beautiful, engaging consumer apps with onboarding, push notifications, and social features.",
      },
      {
        title: "E-commerce Applications",
        description: "Mobile shopping experiences with secure payments, order tracking, and local delivery integration.",
      },
      {
        title: "Educational & Community Applications",
        description: "Learning, faith, and community platforms — including offline-first apps for low-connectivity regions.",
      },
    ],
    faqs: [
      {
        question: "Do you build for both Android and iOS?",
        answer:
          "Yes. We use Flutter to deliver a single codebase that runs natively on both Android and iOS, cutting time and cost in half.",
      },
      {
        question: "Can the app work offline?",
        answer:
          "Yes. We build offline-first apps where needed, using local storage and sync engines — ideal for regions with unreliable connectivity.",
      },
    ],
    relatedProjectIds: ["sancta", "biblewise", "kadi-party", "pupgrid", "wordnova", "nyimbo-za-jeshi"],
  },
  {
    index: "04",
    title: "AI & Intelligent Systems",
    description:
      "Custom AI integrations, LLM workflows, RAG search pipelines, intelligent search engines, and smart automated agent systems.",
    icon: "Cpu",
    slug: "ai-intelligent-systems",
    seoTitle: "AI Development Company Kenya | ShelNova Labs",
    metaDescription:
      "Custom AI development in Nairobi, Kenya — LLM integrations, RAG pipelines, intelligent agents, and AI-powered product features.",
    intro:
      "ShelNova Labs builds AI-powered features and intelligent systems. From LLM integrations to RAG search pipelines, we engineer AI that is reliable, useful, and production-ready.",
    whatWeBuild: [
      {
        title: "AI Coaches & Assistants",
        description: "Conversational AI experiences grounded in your content with structured, verified answers.",
      },
      {
        title: "RAG & Intelligent Search",
        description: "Retrieval-augmented generation pipelines that search your data and answer with citations.",
      },
      {
        title: "AI Agents & Automation",
        description: "Multi-step automated workflows for document processing, job matching, and operations.",
      },
      {
        title: "Predictive Analytics",
        description: "ML models for forecasting, scoring, and classification applied to real business data.",
      },
    ],
    faqs: [
      {
        question: "What AI technologies do you use?",
        answer:
          "We work with OpenAI, Anthropic Claude, vector embeddings, RAG pipelines, and PyTorch — integrated into products with Node.js, Python, or Go backends.",
      },
      {
        question: "Can you add AI to an existing product?",
        answer:
          "Yes. We integrate AI features into existing apps and platforms, adding assistants, search, and automation without a rewrite.",
      },
    ],
    relatedProjectIds: ["biblewise", "gist-and-gain", "greennexus", "career-ops"],
  },
  {
    index: "05",
    title: "UI/UX & Product Design",
    description:
      "Clean, intuitive, polished interfaces designed around the people who use them, for speed, clarity and conversion.",
    icon: "Layout",
    slug: "uiux-product-design",
    seoTitle: "UI/UX Design Company Kenya | ShelNova Labs",
    metaDescription:
      "Product design and UI/UX services in Nairobi, Kenya — interfaces engineered for clarity, speed, and conversion.",
    intro:
      "ShelNova Labs designs clean, intuitive interfaces engineered around user ergonomics, speed, clarity, and conversion. We turn complex workflows into simple, elegant experiences.",
    whatWeBuild: [
      {
        title: "Product UX Strategy",
        description: "User research, journeys, and information architecture that shape what you build.",
      },
      {
        title: "UI Design & Design Systems",
        description: "High-fidelity interfaces and reusable design systems that keep your product consistent as it scales.",
      },
      {
        title: "Prototyping & Testing",
        description: "Clickable prototypes validated with users before a single line of production code is written.",
      },
      {
        title: "Design Engineering",
        description: "Pixel-perfect implementation of designs in code, so what ships matches what was designed.",
      },
    ],
    faqs: [
      {
        question: "Do you offer design and development together?",
        answer:
          "Yes. Most projects include design and engineering in one workflow, which keeps the product consistent and speeds up delivery.",
      },
    ],
    relatedProjectIds: ["kadi-party", "jiranify", "biblewise"],
  },
  {
    index: "06",
    title: "Maintenance & Scale",
    description:
      "Performance optimization, database refactoring, security audits, automated testing pipelines, and long-term product evolution.",
    icon: "ShieldCheck",
    slug: "maintenance-scale",
    seoTitle: "Software Maintenance & Support Kenya | ShelNova Labs",
    metaDescription:
      "Website and app maintenance, performance optimization, bug fixing, and security audits for businesses in Kenya and worldwide.",
    intro:
      "ShelNova Labs keeps existing products healthy. We diagnose and fix bugs, optimize performance, harden security, and evolve your software as your business grows.",
    whatWeBuild: [
      {
        title: "Bug Fixing & Reliability",
        description: "Rapid diagnosis and resolution of issues in your existing websites and applications.",
      },
      {
        title: "Performance Optimization",
        description: "Speed up slow pages, databases, and APIs with profiling, caching, and refactoring.",
      },
      {
        title: "Security Audits & Hardening",
        description: "Identify vulnerabilities, patch them, and add automated guardrails to your deployment.",
      },
      {
        title: "Feature Evolution",
        description: "Continuous product improvement — new features, integrations, and infrastructure upgrades.",
      },
    ],
    faqs: [
      {
        question: "Can you maintain software built by another team?",
        answer:
          "Yes. We take on existing codebases, audit their quality, fix bugs, and provide ongoing maintenance regardless of who built them.",
      },
    ],
    relatedProjectIds: ["shelnova-os", "career-ops"],
  },
];

export const workflowSteps = [
  {
    number: "01",
    title: "DISCOVER",
    subtitle: "Understand problem, target users, and technical scope.",
    description:
      "We dive deep into your business objectives, target audience requirements, and existing infrastructure to define a sharp product blueprint.",
  },
  {
    number: "02",
    title: "DESIGN",
    subtitle: "Define product experience and system architecture.",
    description:
      "We craft high-fidelity UI wireframes, establish interactive design systems, and model robust API schemas before writing code.",
  },
  {
    number: "03",
    title: "BUILD",
    subtitle: "Engineer with modern frameworks and rigorous testing.",
    description:
      "Our team writes clean, modular, type-safe code using Next.js, Flutter, Go, and Laravel with continuous integration and automated testing.",
  },
  {
    number: "04",
    title: "LAUNCH",
    subtitle: "Deploy, verify performance, and release to real users.",
    description:
      "We orchestrate seamless cloud deployments (Vercel, AWS, Firebase), monitor error metrics, and launch your product cleanly.",
  },
  {
    number: "05",
    title: "IMPROVE",
    subtitle: "Measure analytics, optimize speed, and evolve features.",
    description:
      "Post-launch, we analyze real-world telemetry, refine user conversion funnels, and ship iterative feature updates.",
  },
];

export const techStackData = [
  {
    category: "Frontend Frameworks",
    items: ["React 19", "Next.js 16", "Flutter", "TypeScript", "Tailwind CSS v4"],
  },
  {
    category: "Backend & APIs",
    items: ["Laravel", "Node.js", "Go", "Python", "REST & WebSockets"],
  },
  {
    category: "Cloud & Infrastructure",
    items: ["AWS", "Firebase", "Vercel", "Cloudflare", "Docker"],
  },
  {
    category: "Databases & Storage",
    items: ["PostgreSQL", "MySQL", "Firestore", "Redis", "SQLite"],
  },
  {
    category: "AI & Machine Learning",
    items: ["OpenAI API", "Claude / Anthropic", "Vector Embeddings", "RAG Pipelines", "PyTorch"],
  },
  {
    category: "Engineering Tools",
    items: ["Git & GitHub", "GitHub Actions CI/CD", "Jest / Vitest", "Turbopack", "Postman"],
  },
];
