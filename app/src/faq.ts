import { normalize } from "./engine.ts";
export type FAQ = { q: string; a: string; proof: string; tags: string[] };
export const faqs: FAQ[] = [
  {
    q: "What happened in DIFC Dubai?",
    a: "The owner describes a company-based project in DIFC, referred to as TABI in conversation and Tabby in the photo-folder name. Two supplied photos place the memory at DIFC / Emirates Financial Towers. The briefing and whiteboard actions are illustrative; no dated role or commercial result was supplied.",
    proof: "dubai",
    tags: ["difc", "dubai", "tabby", "tabi"],
  },
  {
    q: "What was the campus case competition?",
    a: "An owner-described E-Cell / ESL campus case competition. The street carnival reconstructs a team discussing a brief and pitching its recommendation; no placement or event date was supplied.",
    proof: "case",
    tags: ["campus case", "case competition"],
  },
  {
    q: "What happened at Princeton?",
    a: "The consulting resume reports 3rd place in an Impact Case Study Challenge in 2024 with 200+ participants; the hybrid resume reports a Top-5 finish. Both versions are retained.",
    proof: "princeton",
    tags: ["princeton placement", "princeton recognition"],
  },
  {
    q: "What connects your work?",
    a: "Product thinking across finance and applied AI: understand the process, model the trade-off, and build something a person can use.",
    proof: "recovery",
    tags: ["connects", "background", "about", "journey"],
  },
  {
    q: "What is RecovPilot?",
    a: "A self-initiated causal payment-recovery agent. It ranks interventions by incremental net recovery against a no-action control. The resumes report the implementation, not production revenue uplift.",
    proof: "recovery",
    tags: ["recovpilot", "recovery", "agent"],
  },
  {
    q: "Why not just retry every payment?",
    a: "A retry is one treatment. Comparing retries, reminders, links and discounts against no action helps distinguish genuine incremental recovery from payments that would recover anyway.",
    proof: "recovery",
    tags: ["retry", "treatment", "no action", "sirf retry kyon nahi"],
  },
  {
    q: "What are RecovPilot’s controls?",
    a: "Human approval, deterministic RBI/NPCI-oriented checks, incentive-farming exclusions and audited n8n Blue/Green promotion. These are project controls, not regulator endorsement.",
    proof: "recovery",
    tags: ["controls", "guardrails", "compliance", "promotion"],
  },
  {
    q: "What is the recovery stack?",
    a: "FastAPI, Pydantic v2, SQLAlchemy, React/Vite, Razorpay SDK, ngrok webhooks and n8n, with a multi-treatment T-Learner.",
    proof: "recovery",
    tags: ["stack", "fastapi", "t learner", "technical"],
  },
  {
    q: "What did you do at Euro Exim?",
    a: "Trade-finance workflow structuring, KYC/AML automation, SWIFT documentation dashboards and risk analysis. Resume variants use different role titles; the proof card retains all three.",
    proof: "bank",
    tags: ["euro exim", "bank", "trade finance"],
  },
  {
    q: "How did the bank process improve?",
    a: "The resumes report 22% KYC/AML turnaround or efficiency improvement and 30% documentation visibility or transparency improvement. Baselines and measurement windows were not supplied.",
    proof: "bank",
    tags: ["22", "30", "bottleneck", "turnaround"],
  },
  {
    q: "Which trade frameworks did you use?",
    a: "UCP 600, ISP98 and URDG 758, alongside LC/SBLC/BG workflows, SWIFT MT700/MT720 and gpi data, as described in the resumes.",
    proof: "bank",
    tags: ["ucp", "isp98", "urdg", "swift"],
  },
  {
    q: "What was the OneLab growth approach?",
    a: "Lead scoring, cohort segmentation and A/B testing of messaging, timing and funnel stages for APAC/EU outreach. Python and R supported the pipelines.",
    proof: "growth",
    tags: ["onelab", "growth", "segmentation"],
  },
  {
    q: "What were the growth results?",
    a: "Resume-reported conversions +15%, CTR +12% and outreach or sales efficiency +25%. The evidence card explains source wording and the missing evaluation context.",
    proof: "growth",
    tags: ["conversion", "ctr", "15", "25"],
  },
  {
    q: "Who is Loan Sakhi for?",
    a: "Thin-file borrowers. The project combines underwriting models with vernacular and offline-first product design, informed by 40+ user interviews reported in the resumes.",
    proof: "loan",
    tags: ["loan sakhi", "borrowers", "thin file", "sakhi kaise"],
  },
  {
    q: "How did research shape Loan Sakhi?",
    a: "The resumes describe interviews in low-connectivity regions and design work on language, offline use, household cashflow cyclicality and explanations.",
    proof: "loan",
    tags: ["interviews", "user research", "offline", "vernacular"],
  },
  {
    q: "What are Loan Sakhi’s reported outcomes?",
    a: "Approvals +42%, decision time −38% and NPAs −15%; the hybrid and consulting versions describe pilot outcomes. These are source-reported, with no supplied dataset or denominator.",
    proof: "loan",
    tags: ["42", "38", "npa", "pilot"],
  },
  {
    q: "Was Loan Sakhi associated with NABARD?",
    a: "The consulting resume says “in association with NABARD”. The product and hybrid resumes label the project self-initiated. Both versions are preserved; no independent institutional endorsement is asserted.",
    proof: "loan",
    tags: ["nabard", "association"],
  },
  {
    q: "How does merchant credit work?",
    a: "It looks at settlement velocity, refund ratios, dispute cycles and volatility to assess cashflow patterns, with early-distress triggers and 30-day inflow projections.",
    proof: "merchant",
    tags: ["merchant", "settlement", "refund", "shopkeeper"],
  },
  {
    q: "What did you build in Japan?",
    a: "Investment onboarding flows, market sizing, core-satellite portfolio concepts and Monte Carlo simulations for an ETF platform concept, described as a University of Tokyo collaboration.",
    proof: "japan",
    tags: ["japan", "tokyo", "etf", "onboarding"],
  },
  {
    q: "Were $15B and 500K achieved?",
    a: "No. They are projected AUM and user scale in the product and hybrid resumes, not assets raised or users acquired.",
    proof: "japan",
    tags: ["15b", "500k", "aum", "projection"],
  },
  {
    q: "What year was the Japan project?",
    a: "Product and hybrid resumes list 2024; the consulting version lists 2025. This site shows the versions instead of choosing an unsupported date.",
    proof: "japan",
    tags: ["japan year", "date japan"],
  },
  {
    q: "What does the risk prototype do?",
    a: "It combines CDS, FX, commodities, geopolitical and macro signals, tests VAR/RF/SVM/Monte Carlo approaches and explains stress scenarios, including modelled 2027 volatility.",
    proof: "risk",
    tags: ["risk", "forecast", "volatility", "geopolitical"],
  },
  {
    q: "How accurate was the risk model?",
    a: "Product and hybrid resumes report 66–68% accuracy; evaluation definition and dataset were not supplied. The 8% stress claims differ: index variance in hybrid, market movement in consulting.",
    proof: "risk",
    tags: ["accuracy", "66", "68", "variance"],
  },
  {
    q: "What happened at E-Cell?",
    a: "The owner’s PRD describes anchoring, a Research Department skit and buildathon hosting at VIT. The scenes are stylised reconstructions; dates and audience counts were not supplied.",
    proof: "campus",
    tags: ["ecell", "e cell", "campus", "anchoring", "college"],
  },
  {
    q: "What did you do at the buildathon?",
    a: "The PRD describes hosting / anchoring. It does not supply a documented event title, participant total or winning project, so the animated teams remain fictional composites.",
    proof: "buildathon",
    tags: ["buildathon", "host", "hosting"],
  },
  {
    q: "What was your HPAIR role?",
    a: "The resumes describe delegation leadership in Policy & Sustainable Tech. Consulting lists 2024, product August 2025, and hybrid no year. Supplied conference photos and a certificate are linked.",
    proof: "convention",
    tags: ["hpair", "harvard", "delegation", "leadership"],
  },
  {
    q: "Which competitions and credentials?",
    a: "IIT Bombay finalist; Princeton impact case recognition with 3rd-place versus Top-5 source wording; NISM, FMVA, Oracle and IBM credentials across the resumes. See the cards and originals for dates and variants.",
    proof: "arena",
    tags: ["competition", "princeton", "iit", "credentials", "certifications"],
  },
  {
    q: "What did you study?",
    a: "Electronics and Communication Engineering at VIT, Aug 2022–May 2026. The consulting version describes graduation as expected; the other supplied resumes list the period without that qualifier.",
    proof: "campus",
    tags: ["study", "education", "vit", "degree"],
  },
  {
    q: "Are these real recordings?",
    a: "No. This is an original, stylised memory city. Animations and conversations are illustrative; photographs and resumes are separately labelled source material.",
    proof: "campus",
    tags: ["real", "recordings", "animation", "dramatization"],
  },
];
export function matchFAQ(input: string): FAQ | null {
  const n = normalize(input);
  if (n.length < 3) return null;
  const exact = faqs.find((f) => normalize(f.q) === n);
  if (exact) return exact;
  // A known place/project word alone must not turn an unrelated question into
  // a confident answer. Match the subject AND most of the question's intent.
  const filler = new Set(
    "a an the what which who how why when where is are was were do did does i you your me my can could would please tell about in at of to for and with it that this much have has like".split(
      " ",
    ),
  );
  const terms = n.split(" ").filter((word) => !filler.has(word));
  const scored = faqs
    .map((f) => ({
      f,
      score: f.tags.reduce(
        (s, t) =>
          s +
          (` ${n} `.includes(` ${normalize(t)} `) &&
          normalize(t)
            .split(" ")
            .some((word) => !filler.has(word))
            ? Math.max(1, t.split(" ").length)
            : 0),
        0,
      ),
    }))
    .sort((a, b) => b.score - a.score);
  if (!scored[0]?.score || scored[1]?.score === scored[0].score) return null;
  const candidate = scored[0].f;
  const vocabulary = new Set(
    normalize([candidate.q, candidate.a, ...candidate.tags].join(" ")).split(
      " ",
    ),
  );
  const supported = terms.filter((word) => vocabulary.has(word)).length;
  if (!terms.length || supported / terms.length <= 0.5) return null;
  return candidate;
}
