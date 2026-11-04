import type { Milestone } from "./types";
export const email = "aryanyatreekmahanta@gmail.com";
export const links = {
  github: "https://github.com/oceancream777",
  linkedin: "https://linkedin.com/in/aryan-m717",
};
export const sources = {
  product: { label: "Product resume", file: "/evidence/product-resume.pdf" },
  hybrid: { label: "Hybrid resume", file: "/evidence/hybrid-resume.pdf" },
  consulting: {
    label: "Consulting resume",
    file: "/evidence/consulting-resume.pdf",
  },
  vision: { label: "Owner’s story / PRD", file: "/story.html" },
};
export const milestones: Milestone[] = [
  {
    id: "campus",
    title: "Finding my voice",
    district: "Campus Boulevard",
    category: "Leadership",
    date: "VIT · 2022–2026",
    role: "ECE student · E-Cell participant & anchor",
    summary:
      "Before product roadmaps, there was a stage, a microphone, and a room to bring together.",
    problem:
      "Make a research idea understandable—and make a room feel part of it.",
    actions: [
      "B.Tech in Electronics and Communication Engineering at VIT, Vellore; coursework in data structures, probability, linear algebra, microeconomics and game theory.",
      "Anchoring and a Research Department interactive skit at E-Cell, as described in the owner’s PRD.",
    ],
    outcomes: [
      "Experience communicating ideas and facilitating a room. Specific event dates and audience sizes were not supplied.",
    ],
    caveat:
      "The consulting resume calls May 2026 graduation “Expected”; product and hybrid resumes list Aug 2022–May 2026. This site preserves those source versions without independently certifying graduation.",
    tools: ["Communication", "Research", "Systems thinking"],
    sources: ["product", "hybrid", "consulting", "vision"],
    photos: ["ecell.webp"],
    motif: "MIC",
    color: "#d89856",
    pose: 1,
    beats: [
      "A big idea. A quiet room.",
      "Turn research into a story.",
      "Make the room part of it.",
    ],
    quote: "“Pehle mic pakadta tha. Abhi bhi kabhi kabhi bahut bolta hoon.”",
  },
  {
    id: "buildathon",
    title: "A stage for the builders",
    district: "Buildathon Street",
    category: "Leadership",
    date: "E-Cell · date not supplied",
    role: "Host / anchor · owner-described",
    summary: "Helping people move from “what if” to something they can show.",
    problem:
      "Give builders the space and confidence to explain what they are making.",
    actions: [
      "Hosted / anchored a buildathon at E-Cell, as recorded in the owner’s story.",
      "The animated teams and their prototype are fictional composites, not records of named participants.",
    ],
    outcomes: [
      "A community and facilitation chapter. No winner, sponsor, attendance total or event outcome is asserted.",
    ],
    caveat:
      "The PRD supplies the hosting story; an event programme and date were not included.",
    tools: ["Facilitation", "Community", "Storytelling"],
    sources: ["vision"],
    photos: ["ecell.webp"],
    motif: "BUILD",
    color: "#bf8156",
    pose: 1,
    beats: [
      "A room full of possibilities.",
      "Pass the microphone to builders.",
      "An idea becomes a demo.",
    ],
    quote: "“A good host makes room for other people’s ideas.”",
  },
  {
    id: "arena",
    title: "Make the case",
    district: "Entrepreneurship Arena",
    category: "Strategy",
    date: "Dates vary by resume",
    role: "National Entrepreneurship Challenge finalist",
    summary:
      "Turning an open-ended problem into a clear, defensible direction.",
    problem:
      "Make a strategy persuasive while keeping its assumptions visible.",
    actions: [
      "National Entrepreneurship Challenge / Entrepreneurship Challenge finalist at IIT Bombay.",
      "Princeton Business Today impact case recognition is listed in the consulting and hybrid resumes.",
    ],
    outcomes: [
      "IIT Bombay: consulting resume says 2023; product resume says February 2024; hybrid gives no year.",
      "Princeton: consulting says 3rd place (2024, 200+ participants); hybrid says Top-5 finish (200+ participants).",
    ],
    caveat:
      "All supplied versions are retained. A placement or date difference is a source discrepancy, not silently resolved by this site.",
    tools: ["Problem framing", "Market research", "Executive communication"],
    sources: ["product", "hybrid", "consulting"],
    photos: ["iit.webp"],
    motif: "IDEA",
    color: "#cf8655",
    pose: 4,
    beats: [
      "One challenge. Several directions.",
      "Make the assumptions visible.",
      "Defend the trade-off.",
    ],
    quote: "“Bring it on. But first, what are we optimising for?”",
  },
  {
    id: "japan",
    title: "Complex markets. Clear choices.",
    district: "Japan Pavilion",
    category: "Product",
    date: "2024 / 2025 · source versions",
    role: "Product & research collaborator · University of Tokyo",
    summary:
      "An investment onboarding concept that connects market modelling with the experience of a first-time investor.",
    problem:
      "ETF information is dense. The onboarding should help people make sense of it.",
    actions: [
      "TAM/SAM/SOM analysis, demographic and fund-flow research, retirement behaviour and competitive ETF benchmarking.",
      "Compliance-aligned onboarding flows, wireframes, core-satellite portfolios and product prioritisation.",
      "Owner-described Japan memories also include an ambassador greeting and hackathon work; these were explicitly supplied in this build conversation.",
      "Monte Carlo simulations of onboarding completion, churn and market scenarios.",
    ],
    outcomes: [
      "Projected platform: $15B AUM and 500K users, as stated in product / hybrid resumes. These are modelled projections, not acquired assets or users.",
      "Consulting resume: Japan’s JPY 1,860T ETF landscape and recommendations adopted by a university investment committee. Hybrid also cites JPY 1,860T.",
    ],
    caveat:
      "Product / hybrid date this to 2024; consulting to 2025. Market size and committee-adoption statements are resume claims, not independently verified here. Photographs document supplied memories, not institutional endorsement.",
    tools: [
      "TAM / SAM / SOM",
      "Monte Carlo",
      "Wireframes",
      "Core-satellite portfolios",
    ],
    sources: ["product", "hybrid", "consulting"],
    photos: ["tokyo.webp", "tokyo-walk.webp"],
    motif: "ETF",
    color: "#bd7b89",
    pose: 2,
    beats: [
      "Tokyo: a greeting, a new challenge.",
      "At the hackathon workbench: research, discuss, prototype.",
      "Present a clearer investment onboarding concept.",
    ],
    quote:
      "“Good product thinking makes a complicated choice feel understandable.”",
  },
  {
    id: "bank",
    title: "Find the bottleneck",
    district: "Business Junction · Bank",
    category: "Finance",
    date: "Aug 2024–May 2025",
    role: "Trade finance · Euro Exim Bank · remote",
    summary:
      "Making complex trade documentation easier to check, follow and explain.",
    problem:
      "Cross-jurisdiction rules and fragmented documents create friction and obscure risk.",
    actions: [
      "Structured LC, SBLC and BG workflows using UCP 600, ISP98 and URDG 758.",
      "KYC/AML automation and root-cause analysis across Refinitiv, LexisNexis and World-Check.",
      "SWIFT MT700/MT720 dashboards, discrepancy analysis, gpi settlement insights and risk briefings.",
      "Consulting resume additionally describes research across 15+ markets, C-suite presentations and $2M+ identified revenue opportunities.",
    ],
    outcomes: [
      "22% improvement in KYC/AML turnaround / process efficiency, reported across resumes.",
      "30% improvement in documentation visibility / operational transparency, reported across resumes.",
      "$2M+ revenue opportunities identified (consulting source); opportunities are not booked revenue.",
    ],
    caveat:
      "Titles vary: Trade Finance Executive (consulting), Trade Finance Analyst (hybrid), Trade Finance Product & Operations Analyst (product). Metrics are self-reported; baselines and measurement windows were not supplied. All demo documents are fictional.",
    tools: ["KYC / AML", "SWIFT", "Process design", "Risk analysis"],
    sources: ["product", "hybrid", "consulting"],
    photos: [],
    motif: "TRADE",
    color: "#689baf",
    pose: 3,
    beats: [
      "An exception in the paperwork.",
      "Structure the checks. Keep a human in the loop.",
      "Make the process visible.",
    ],
    quote: "“If you cannot see the bottleneck, you cannot fix the flow.”",
  },
  {
    id: "growth",
    title: "A better question for growth",
    district: "Business Junction · Growth",
    category: "Growth",
    date: "Aug–Dec 2024",
    role: "Product, business & growth · OneLab Ventures",
    summary:
      "From broad outreach to deliberate cohorts, experiments and useful signals.",
    problem: "Treating every lead alike makes it harder to recognise intent.",
    actions: [
      "Defined qualification criteria with founders and built Python scoring models for APAC / EU leads.",
      "Tested messaging, timing and funnel stages; automated segmentation in Python and R.",
      "Consulting source specifies 25+ enterprise clients and improved pipeline management / forecast accuracy.",
    ],
    outcomes: [
      "Conversions +15%, CTR +12%, outreach / sales efficiency +25%, as reported in the supplied resumes.",
    ],
    caveat:
      "Titles: Business Development Associate (consulting), Business & Growth Analyst (hybrid), Product & Growth Analyst (product). Experiment sample sizes and time windows were not supplied.",
    tools: ["Python", "R", "A/B testing", "Lead scoring"],
    sources: ["product", "hybrid", "consulting"],
    photos: [],
    motif: "A / B",
    color: "#5a9c8d",
    pose: 4,
    beats: [
      "Many leads. Different intentions.",
      "Segment, test, then learn.",
      "Prioritise the right conversation.",
    ],
    quote: "“Growth starts with a testable question.”",
  },
  {
    id: "loan",
    title: "Credit, with context",
    district: "Innovation Square · Loan Sakhi",
    category: "AI / ML",
    date: "2025 · self-initiated",
    role: "Product lead · Loan Sakhi",
    summary:
      "A lending assistant designed around thin-file borrowers, language and unreliable connectivity.",
    problem:
      "A thin credit file is not a complete picture of a household’s financial life.",
    actions: [
      "Built underwriting with XGBoost, BERT and neural networks using behavioural, demographic and vernacular signals.",
      "Conducted 40+ interviews in low-connectivity regions; designed an offline-first vernacular interface.",
      "Wrote PRDs, flows and wireframes; defined risk-stability, income-volatility, credit-limit and confidence-interval guardrails.",
    ],
    outcomes: [
      "Resume-reported approvals +42%, decision time −38%, NPAs −15%; hybrid and consulting describe pilot context.",
      "Consulting resume describes the project as “in association with NABARD”; product and hybrid call it self-initiated.",
    ],
    caveat:
      "Pilot outcomes are reported by the resumes; dataset, denominators and measurement period are not provided. The NABARD association is a consulting-resume claim, not an independently established endorsement. This demo makes no lending decisions.",
    tools: ["XGBoost", "BERT", "User research", "Offline-first UX"],
    sources: ["product", "hybrid", "consulting"],
    photos: [],
    motif: "SAKHI",
    color: "#b18fba",
    pose: 5,
    beats: [
      "Weak network. Unfamiliar language.",
      "Design around the person’s context.",
      "An explanation they can follow.",
    ],
    quote: "“The user’s context is part of the product.”",
  },
  {
    id: "merchant",
    title: "Look beyond the sales total",
    district: "Innovation Square · Merchant Bazaar",
    category: "Finance",
    date: "2025",
    role: "Builder · Merchant Creditworthiness Engine",
    summary:
      "Settlement patterns, refunds and disputes tell a richer story about cashflow.",
    problem: "Gross revenue alone can hide fragile merchant cashflow.",
    actions: [
      "Scored settlement velocity, refund ratios, dispute cycles and volatility as proxies for SME cashflow stability.",
      "Built early-distress triggers and dashboards for revenue retention, unit economics and 30-day inflow projections.",
    ],
    outcomes: [
      "Hybrid resume reports 12% higher trigger accuracy and 60% lower manual underwriting workload.",
    ],
    caveat:
      "Evaluation set, baseline and timeframe are not supplied. The interactive examples use invented data and demonstrate a concept only.",
    tools: ["Razorpay", "n8n", "Cashflow modelling", "Risk signals"],
    sources: ["hybrid"],
    photos: [],
    motif: "BAZAAR",
    color: "#b19159",
    pose: 5,
    beats: [
      "Healthy sales can hide a weak cashflow.",
      "Inspect refunds, disputes and settlement rhythm.",
      "Flag a pattern for human review.",
    ],
    quote: "“A single number rarely tells the whole story.”",
  },
  {
    id: "recovery",
    title: "Recover value. Not just payments.",
    district: "Innovation Square · RecovPilot Garage",
    category: "AI / ML",
    date: "September 2026 · self-initiated",
    role: "Product & ML lead · RecovPilot",
    summary:
      "A causal recovery agent that asks whether an intervention actually creates incremental net value.",
    problem:
      "A payment might recover without intervention. A retry or discount can cost more than it adds.",
    actions: [
      "Built a multi-treatment T-Learner comparing retries, payment links, reminders and discounts with a no-action control.",
      "Engineered FastAPI, Pydantic v2, SQLAlchemy and React/Vite workflows with Razorpay SDK and ngrok webhooks.",
      "Added human approval, deterministic RBI/NPCI-oriented guardrails, incentive-farming exclusion and audited n8n Blue/Green policy promotion.",
    ],
    outcomes: [
      "An implemented agentic recovery system; the resumes do not claim a production recovery uplift.",
    ],
    caveat:
      "Self-initiated project. Test / demonstration workflows do not imply live customer recovery or regulatory endorsement. Policy checks are implemented controls, not regulator approval.",
    tools: ["Causal ML", "FastAPI", "React / Vite", "n8n", "Razorpay"],
    sources: ["product", "hybrid"],
    photos: ["recovery.webp"],
    links: [
      {
        label: "Explore RecovPilot on GitHub",
        url: "https://github.com/oceancream777/RecovPilot",
      },
    ],
    motif: "RECOV",
    color: "#5b9992",
    pose: 6,
    beats: [
      "A failed payment arrives.",
      "Compare intervention with no action.",
      "Recover only when the extra value makes sense.",
    ],
    quote: "“Sirf retry kyon? What would have happened without us?”",
  },
  {
    id: "risk",
    title: "A forecast should show its doubts",
    district: "Innovation Square · Risk Observatory",
    category: "Finance",
    date: "2024 · quant prototype",
    role: "Builder · Geopolitical & Credit Risk Forecasting",
    summary: "A scenario explainer connecting macro signals with uncertainty.",
    problem: "Market risk comes from connected drivers, not isolated charts.",
    actions: [
      "Unified CDS, FX, commodity, geopolitical and macroeconomic inputs.",
      "Tested VAR, random forest, SVM and Monte Carlo; explored Granger-causal drivers including oil, gold and DXY.",
      "Built an explainer for 2027 volatility scenarios and dashboard prototypes.",
    ],
    outcomes: [
      "Product / hybrid resumes report 66–68% accuracy; evaluation definition and dataset are not supplied.",
      "Hybrid: approximately 8% index variance under geopolitical stress. Consulting: predicted 8% market movement under stress scenarios.",
      "Product source gives oil 0.65 and gold 0.80 correlations. These are source-reported associations, not proof of causality.",
    ],
    caveat:
      "Model accuracy, variance and market movement are different quantities; source versions remain distinct. Scenarios are prototypes, not guaranteed predictions or investment advice.",
    tools: ["VAR / RF / SVM", "Monte Carlo", "Python", "Time series"],
    sources: ["product", "hybrid", "consulting"],
    photos: [],
    motif: "RISK",
    color: "#738daa",
    pose: 4,
    beats: [
      "One shock, many connected signals.",
      "Compare a scenario with a baseline.",
      "Explain the uncertainty alongside the forecast.",
    ],
    quote: "“The uncertainty belongs in the answer.”",
  },
  {
    id: "convention",
    title: "Bring different perspectives together",
    district: "Global Convention Centre",
    category: "Leadership",
    date: "2024 / August 2025 · source versions",
    role: "Leader of delegation · HPAIR",
    summary:
      "Policy, sustainable technology, and the work of finding common ground.",
    problem:
      "A useful discussion needs both conviction and the ability to listen.",
    actions: [
      "Leader of Delegation in Policy & Sustainable Tech at the Harvard Project for Asian & International Relations, as described in the resumes.",
      "The animated discussion is a fictional reconstruction; no policy outcome or real delegate quotation is asserted.",
      "Additional owner-supplied photo memories include a DIFC / Tabby folder, without a documented role, date or outcome.",
    ],
    outcomes: [
      "Consulting resume lists HPAIR in 2024; product lists Harvard College / delegation leadership in August 2025; hybrid provides no year.",
      "The supplied HPAIR certificate separately names Aryan as a Lead Delegate at the 2025 Asia Conference in Tokyo and describes technical development with Bloomo Securities Tokyo. Credentials across resumes: NISM Research Analyst (2024), CFI FMVA (2024–25), Oracle Supply Chain Management Optimisation (2025), IBM AI Product Management Capstone (January 2026).",
    ],
    caveat:
      "Attendance and leadership wording follows the source documents; it does not imply a Harvard degree or institutional endorsement. The supplied NISM image lists a 12 February 2026 test and 14 February 2026 issue date, while resumes say 2024. The Oracle image is OCI 2025 AI Foundations Associate, dated 26 March 2026; it is a separate credential from the resume’s Supply Chain Management listing. DIFC / Tabby images are memories, not evidence of employment.",
    tools: ["Synthesis", "Policy", "Sustainable technology", "Collaboration"],
    sources: ["product", "hybrid", "consulting"],
    photos: [
      "hpair.webp",
      "hpair-leads.webp",
      "hpair-certificate.webp",
      "nism.webp",
      "oracle.webp",
      "difc-1.webp",
      "difc-2.webp",
    ],
    motif: "HPAIR",
    color: "#ba9a58",
    pose: 7,
    beats: [
      "Different disciplines. Different concerns.",
      "Listen, organise, and connect the ideas.",
      "Find a direction worth building together.",
    ],
    quote: "“Building is one thing. Building with people is another.”",
  },
];
// Additional owner-supplied life chapters; invented staging never adds factual results.
milestones.splice(3, 0, {
  id: "case",
  title: "A case, a team, a point of view",
  district: "Case Study Carnival",
  category: "Strategy",
  date: "Campus chapter · date not supplied",
  role: "Case-study competition participant · owner-described",
  summary:
    "A campus case competition becomes a lively street-side workshop of ideas, assumptions and a final pitch.",
  problem: "Find a useful direction in an open-ended business case.",
  actions: [
    "The owner describes taking part in a case-study competition in the E-Cell / ESL campus context.",
    "The animated team, whiteboard discussion, judges and presentation dialogue are invented staging around that supplied headline.",
  ],
  outcomes: [
    "Participation is owner-described. No placement, numerical result, named judge or competition outcome was provided.",
  ],
  caveat:
    "This chapter comes from the owner’s clarification during this build. It is separate from the IIT Bombay and Princeton resume recognitions.",
  tools: ["Case analysis", "Teamwork", "Presentation"],
  sources: ["vision"],
  photos: ["ecell.webp"],
  motif: "THE CASE",
  color: "#ca9b6b",
  pose: 4,
  beats: [
    "A brief lands on the table.",
    "The team debates assumptions and chooses a direction.",
    "Turn a point of view into a clear pitch.",
  ],
  quote: "“Let’s separate what we know from what we’re assuming.”",
});
milestones.push(
  {
    id: "dubai",
    title: "A different skyline. The same curiosity.",
    district: "DIFC Dubai · Company Project",
    category: "Product",
    date: "Dubai · date not supplied",
    role: "Company-based project · owner-described TABI / Tabby",
    summary:
      "A DIFC project memory, staged around a team conversation and a shared product problem.",
    problem:
      "Bring a useful perspective into a new company and market context.",
    actions: [
      "The owner describes visiting DIFC Dubai for a company-based project referred to as TABI; the supplied folder is named DIFC_Tabby.",
      "The scene imagines a briefing, a whiteboard discussion and a prototype walkthrough. These actions illustrate the headline rather than claim a documented deliverable.",
    ],
    outcomes: [
      "Two owner-supplied DIFC / Tabby photographs and the owner’s project context. No business metric or project result was supplied.",
    ],
    caveat:
      "Exact company spelling, role title, date, deliverables and commercial outcome were not supplied. The scene makes no employment or endorsement claim.",
    tools: ["Product thinking", "Collaboration", "Market context"],
    sources: ["vision"],
    photos: ["difc-1.webp", "difc-2.webp"],
    motif: "DIFC DUBAI",
    color: "#bba679",
    pose: 4,
    beats: [
      "A new skyline and a company brief.",
      "Discuss the problem around a shared whiteboard.",
      "Walk through an idea, then listen to the feedback.",
    ],
    quote: "“New context. First, understand the problem.”",
  },
  {
    id: "princeton",
    title: "An idea with an impact",
    district: "Princeton Case Forum",
    category: "Strategy",
    date: "2024 in consulting source",
    role: "Impact case challenge recognition · Princeton Business Today",
    summary:
      "A case presentation that connects business reasoning with impact.",
    problem:
      "Make a compelling case for an idea without losing sight of its assumptions.",
    actions: [
      "Impact case challenge recognition at the Princeton Business Today conference is listed in the consulting and hybrid resumes.",
      "The pitch, discussion and audience gestures in this memory are invented dramatization.",
    ],
    outcomes: [
      "Consulting resume: 3rd place, Impact Case Study Challenge, 200+ participants, 2024.",
      "Hybrid resume: Top-5 finish, Impact Case Challenge, Princeton BusinessToday Conference, 200+ participants.",
    ],
    caveat:
      "The two ranking descriptions are both retained as requested. No new award certificate or exact event dialogue was supplied.",
    tools: ["Impact analysis", "Case strategy", "Communication"],
    sources: ["consulting", "hybrid"],
    photos: [],
    motif: "IMPACT FORUM",
    color: "#ba886d",
    pose: 7,
    beats: [
      "A big problem needs a clear frame.",
      "Connect the economics to the impact.",
      "Present the case and respond to the room.",
    ],
    quote: "“A strong recommendation makes its assumptions easy to challenge.”",
  },
  {
    id: "credentials",
    title: "Keep adding to the toolkit",
    district: "Learning & Credentials Gallery",
    category: "Leadership",
    date: "2024–2026 · see individual sources",
    role: "Continuous learning · finance, AI and product",
    summary:
      "The methods behind the work, and the credentials collected along the way.",
    problem:
      "Work across disciplines without treating learning as a finished task.",
    actions: [
      "Resumes list NISM Research Analyst (2024), CFI Financial Modeling & Valuation Analyst (2024–25), Oracle Supply Chain Management Optimisation (2025), and IBM AI Product Management Capstone (January 2026).",
      "The supplied NISM image records a 12 February 2026 test, 14 February 2026 issue date and validity to 16 February 2029.",
      "The supplied Oracle image is Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate, dated 26 March 2026; this is a separate credential from the supply-chain listing.",
    ],
    outcomes: [
      "Source credential images are linked where supplied. All resume wording and date differences remain accessible.",
    ],
    caveat:
      "Dates and credential names are transcribed from their respective source documents. This website is not a credential-verification service. FMVA and IBM certificates were not supplied in the reference folders.",
    tools: ["Finance", "Product management", "AI foundations", "Supply chain"],
    sources: ["product", "hybrid", "consulting"],
    photos: ["nism.webp", "oracle.webp"],
    motif: "KEEP LEARNING",
    color: "#9eae82",
    pose: 2,
    beats: [
      "A new problem reveals a gap.",
      "Study, practise, and test the understanding.",
      "Bring another tool back to the next project.",
    ],
    quote: "“The city is always under construction. So is the toolkit.”",
  },
);
export const route = [
  "campus",
  "buildathon",
  "arena",
  "japan",
  "business",
  "innovation",
  "convention",
  "press",
  "finale",
];
export const groups: Record<string, string[]> = {
  business: ["bank", "growth"],
  innovation: ["loan", "merchant", "recovery", "risk"],
};
export const skills = {
  Product: [
    "PRDs",
    "User research",
    "A/B testing",
    "RICE / Kano",
    "Roadmaps",
    "Stakeholder management",
  ],
  Finance: [
    "DCF / comps / multiples",
    "Financial modelling",
    "TAM / SAM / SOM",
    "Equity research",
    "KYC / AML",
    "Trade finance",
  ],
  Data: [
    "Python",
    "R",
    "SQL",
    "MATLAB",
    "Pandas / NumPy",
    "scikit-learn",
    "XGBoost / BERT",
    "Causal learning",
    "VAR / RF / SVM",
    "Monte Carlo",
  ],
  Tools: [
    "Excel / VBA / Solver",
    "Power BI",
    "Tableau",
    "Alteryx",
    "FastAPI / Pydantic / SQLAlchemy",
    "React / Vite",
    "SQLite",
    "n8n / Razorpay / ngrok",
    "Docker / Kubernetes",
    "Git / Jira / pytest",
    "AWS Cloud Practitioner (skill listing)",
    "Java / C / C++",
    "Jev (as listed in hybrid resume)",
  ],
};
export const getMilestone = (id: string) => milestones.find((m) => m.id === id);

// Roadside explanations are intentionally concrete; full source variants stay in evidence.
const roadsideDescriptions: Record<string, string> = {
  campus:
    "At VIT E-Cell, Aryan anchored campus activities and helped turn a Research Department skit into an interactive presentation. Watch him take the microphone, introduce the idea and involve the audience.",
  buildathon:
    "Aryan hosted and anchored an E-Cell buildathon, helping teams explain their prototypes. This memory shows him opening the session, visiting a team’s laptop and bringing their demo to the audience.",
  arena:
    "At IIT Bombay, Aryan competed in an entrepreneurship competition and is listed as a finalist in the resumes. The scene follows his pitch, a discussion with the judges and the team’s response.",
  japan:
    "In Japan, Aryan worked on an ETF investment-platform concept with University of Tokyo context: market research, onboarding flows and portfolio simulations. His owner-described ambassador greeting and hackathon are staged as a greeting, prototype session and final presentation.",
  bank: "At Euro Exim Bank, Aryan worked on trade-finance workflows, KYC/AML automation and SWIFT documentation dashboards. Watch documents move through review and approval; the resumes report 22% process improvement and 30% better documentation visibility.",
  growth:
    "At OneLab, Aryan used Python/R pipelines, lead scoring, cohort segmentation and A/B tests for APAC/EU outreach. He compares two campaigns, reviews the response data and adjusts the next outreach experiment.",
  loan: "Loan Sakhi combines thin-file credit assessment with vernacular, offline-first product design. Aryan’s resumes describe 40+ interviews and pilot outcomes; the scene shows a borrower interview, a phone walkthrough and an explained decision.",
  merchant:
    "Aryan’s merchant-credit project uses settlement velocity, refunds, disputes and cashflow volatility to assess a small business. Watch him review a shopkeeper’s transactions, identify a risk signal and explain the cashflow assessment.",
  recovery:
    "RecovPilot compares retries, reminders, payment links and incentives against taking no action. Aryan inspects competing interventions, checks approval controls and selects an action based on incremental net recovery—not simply retrying every payment.",
  risk: "Aryan built a geopolitical and credit-risk prototype using macro, CDS, FX and commodity signals with VAR/RF/SVM and Monte Carlo methods. The scene shows him introducing a shock, comparing scenarios and explaining the model’s uncertainty.",
  convention:
    "Aryan’s HPAIR chapter centres on delegation leadership in policy and sustainable technology. Watch him address a group, invite different perspectives and bring their discussion back into a shared recommendation.",
  case: "In an owner-described campus case-study competition, Aryan worked through a business brief and presented a recommendation. The invented staging shows the team debating assumptions, assembling a case and responding to a judging panel.",
  dubai:
    "Aryan describes a company-based project visit in DIFC Dubai, referred to as TABI in conversation and Tabby in the photo folder. A fictional colleague briefs him, they sketch a product problem and he walks through an idea; no unprovided business result is asserted.",
  princeton:
    "Aryan’s resumes record impact-case recognition at Princeton Business Today: 3rd place in consulting and Top-5 in hybrid. The staged loop shows his team framing the problem, presenting the impact case and responding to questions.",
  credentials:
    "Aryan’s toolkit spans NISM research analysis, FMVA, Oracle and IBM product/AI learning. He studies a topic, applies it to a small exercise and presents a credential; each certificate and its date differences are linked in the evidence.",
};
for (const item of milestones)
  if (roadsideDescriptions[item.id])
    item.summary = roadsideDescriptions[item.id];
