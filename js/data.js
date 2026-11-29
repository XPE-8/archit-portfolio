export const COMPETITIONS = [
  {
    id: "amc12",
    badge: "MAA • 2025",
    metric: "127.5",
    metricLabel: "Score • Top 5% Globally",
    title: "AMC 12 — Certificate of Distinction",
    description:
      "Awarded by the Mathematical Association of America for scoring in the top 5% on the American Mathematics Competition 12.",
    proofType: "amc12",
    proofLabel: "View Proof",
  },
  {
    id: "sof-imo",
    badge: "26 Zones • International",
    metric: "Top 25",
    metricLabel: "Zonal Rank • Gold Medal",
    title: "SOF International Mathematics Olympiad (IMO)",
    description:
      "Awarded Gold Medal of Distinction & Certificate of Distinction as a Top 25 Zonal Rank holder across 26 zones.",
    proofType: null,
    proofLabel: null,
  },
  {
    id: "mctc",
    badge: "MCTC • Class 12",
    metric: "1st",
    metricLabel: "First Prize Winner",
    title: "Math & Computer Tech Competition (MCTC)",
    description:
      "Secured First Prize in the Class 12 division for excellence in mathematics and algorithmic computing.",
    externalUrl: "https://www.edtechplatform.net/mctc-result/",
    externalLabel: "View Result ↗",
  },
  {
    id: "iitm",
    badge: "IIT Madras CODE",
    metric: "95%",
    metricLabel: "Final Score",
    title: "IIT Madras School Connect — Data Science & AI",
    description:
      "Completed the Data Science & Artificial Intelligence certification program from IIT Madras with a 95% final score.",
    proofType: null,
    proofLabel: null,
  },
  {
    id: "northeastern",
    badge: "Northeastern University",
    metric: "100%",
    metricLabel: "126.00 / 126.00 Points",
    title: "Future You: Leveraging AI for Success",
    description:
      "Earned a 100% grade (126.00 / 126.00 points) across Modules 1–5 quizzes, academic integrity attestation, and assignments.",
    proofType: "northeastern",
    proofLabel: "View Proof",
  },
];

export const PROJECTS = [
  {
    id: "c-compiler",
    filterKey: "systems",
    category: "Systems & Compilers",
    emoji: "⚙️",
    title: "C Compiler Built from Scratch in C",
    shortDesc:
      "Custom lexical analyzer, recursive-descent parser, AST, and x86-64 assembly code generation built without LLVM or external compiler frameworks.",
    tags: ["C", "x86-64 Assembly", "AST", "Lexing & Parsing"],
    link: "https://github.com/XPE-8",
    linkLabel: "GitHub ↗",
    eli5: {
      analogy:
        "Imagine translating a recipe written in English into exact step-by-step hand movements a robot chef understands — without using Google Translate!",
      steps: [
        {
          title: "1. Breaking Words Apart (Lexer)",
          detail:
            "Reads raw C code character by character and groups them into meaningful tokens like numbers, keywords (int, return), and symbols.",
        },
        {
          title: "2. Building a Grammar Tree (Parser & AST)",
          detail:
            "Checks that the grammar makes sense and organizes the program into an Abstract Syntax Tree (AST) so math order and logic are crystal clear.",
        },
        {
          title: "3. Speaking CPU Language (x86-64 Codegen)",
          detail:
            "Walks the tree and outputs real x86-64 assembly instructions that the computer's processor can execute directly.",
        },
      ],
    },
  },
  {
    id: "ai-agents",
    filterKey: "ai",
    category: "Autonomous AI",
    emoji: "🤖",
    title: "Self-Learning AI Agents",
    shortDesc:
      "Multi-agent Python system with iterative reinforcement feedback loops, persistent memory, and dynamic task decomposition.",
    tags: ["Python", "LangGraph", "Multi-Agent", "Memory Loops"],
    link: "https://github.com/XPE-8",
    linkLabel: "GitHub ↗",
    eli5: {
      analogy:
        "Like a team of mini-detectives who split up a giant puzzle, remember every clue they've ever found, and get smarter every time they make a mistake.",
      steps: [
        {
          title: "1. Smart Task Splitting",
          detail:
            "A planner agent breaks a big, messy goal into smaller sub-tasks and assigns them to specialized worker agents.",
        },
        {
          title: "2. Persistent Long-Term Memory",
          detail:
            "Results and lessons learned are saved so the agents don't repeat the same mistakes on future runs.",
        },
        {
          title: "3. Self-Critique & Feedback Loop",
          detail:
            "An evaluator checks each output, scores it, and sends feedback so the system refines its own strategy automatically.",
        },
      ],
    },
  },
  {
    id: "private-search",
    filterKey: "search",
    category: "Search Engine",
    emoji: "🔍",
    title: "Private Search Engine",
    shortDesc:
      "Asynchronous web crawler, inverted index, and TF-IDF / BM25 ranking engine engineered for speed with zero user tracking.",
    tags: ["Python", "Async Crawler", "BM25 / TF-IDF", "Inverted Index"],
    link: "https://github.com/XPE-8",
    linkLabel: "GitHub ↗",
    eli5: {
      analogy:
        "Think of building your own giant library index card system that finds the exact book page in milliseconds — without spying on who asked the question.",
      steps: [
        {
          title: "1. Fast Async Web Crawler",
          detail:
            "Visits web pages concurrently in the background, extracts clean text, and discovers connected links.",
        },
        {
          title: "2. Inverted Index",
          detail:
            "Maps every word directly to the list of pages containing it, so searching doesn't have to scan the entire internet every time.",
        },
        {
          title: "3. BM25 / TF-IDF Ranking",
          detail:
            "Scores pages by how relevant and rare your search terms are, surfacing the best answers first with zero tracking cookies.",
        },
      ],
    },
  },
  {
    id: "trash-talkers",
    filterKey: "hackathon",
    category: "🏆 Hackathon Honorable Mention",
    emoji: "♻️",
    title: "Trash-Talkers",
    shortDesc:
      "Civic engagement platform gamifying neighborhood cleanups; awarded Honorable Mention / Top 5 Finalist at Code for Impact Hackathon.",
    tags: ["Full-Stack", "Gamification", "Civic Tech", "Top 5 Finalist"],
    link: "https://devpost.com/software/trash-talkers",
    linkLabel: "Devpost ↗",
    eli5: {
      analogy:
        "Turns cleaning up your neighborhood into a fun multiplayer game where picking up litter earns points, streaks, and community leaderboards!",
      steps: [
        {
          title: "1. Spot & Report Cleanup Zones",
          detail:
            "Users pin messy spots in their neighborhood and organize quick local cleanup missions.",
        },
        {
          title: "2. Verify & Earn Points",
          detail:
            "Volunteers submit before-and-after proof to unlock badges, streaks, and climb the community leaderboard.",
        },
        {
          title: "3. Measurable Civic Impact",
          detail:
            "Recognized as a Top 5 Finalist & Honorable Mention at the Code for Impact Hackathon for real-world community engagement.",
        },
      ],
    },
  },
];

export const SKILLS = [
  {
    index: "01 / Languages",
    subtitle: "Systems & Core",
    items: ["Python", "C++", "Java", "C", "JavaScript", "TypeScript"],
  },
  {
    index: "02 / Web & Backend",
    subtitle: "Full-Stack",
    items: ["React", "Next.js", "Node.js", "FastAPI", "Tailwind CSS", "REST APIs", "SSE"],
  },
  {
    index: "03 / AI & Machine Learning",
    subtitle: "Agentic & Deep Learning",
    items: [
      "LangChain",
      "LangGraph",
      "RAG",
      "RLHF / SFT",
      "Multi-agent systems",
      "MCP",
      "TensorFlow",
      "scikit-learn",
      "OpenCV",
      "n8n",
      "Prompt Engineering",
    ],
  },
  {
    index: "04 / Data & Analytics",
    subtitle: "Pipelines & DBs",
    items: [
      "SQL",
      "MongoDB",
      "PostgreSQL (Supabase)",
      "DuckDB",
      "ClickHouse",
      "dbt",
      "Apache Airflow",
      "Apache Spark",
    ],
  },
  {
    index: "05 / Cloud & DevOps",
    subtitle: "Infra & CI/CD",
    items: [
      "AWS (EC2, IAM, S3)",
      "GCP",
      "Docker",
      "Nginx",
      "Linux",
      "Vercel",
      "Railway",
      "Git",
      "CI/CD",
      "pytest / JUnit",
    ],
  },
];
