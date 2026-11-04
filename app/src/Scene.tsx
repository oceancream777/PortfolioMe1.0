import { useState } from "react";
import type { Milestone } from "./types";
export function Avatar({
  pose = 0,
  className = "",
}: {
  pose?: number;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label="Stylised Aryan avatar"
      className={"avatar-sprite " + className}
      style={{
        backgroundPosition: `${((pose % 4) * 100) / 3}% ${Math.floor(pose / 4) * 100}%`,
      }}
    />
  );
}
export function Scene({
  m,
  stopped,
  reduced,
  onProof,
}: {
  m: Milestone;
  stopped: boolean;
  reduced: boolean;
  onProof: () => void;
}) {
  return (
    <div
      className={`scene-stage ${stopped ? "is-stopped" : "is-driving"} ${reduced ? "is-static" : ""}`}
      style={{ "--district-color": m.color } as React.CSSProperties}
    >
      <svg
        className="street-art"
        viewBox="0 0 1000 570"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="sky" x2="0" y2="1">
            <stop stopColor="#f5ebd5" />
            <stop offset="1" stopColor="#e6e7db" />
          </linearGradient>
          <pattern
            id="windows"
            width="42"
            height="53"
            patternUnits="userSpaceOnUse"
          >
            <rect
              x="10"
              y="9"
              width="19"
              height="31"
              rx="6"
              fill="#e9e9da"
              opacity=".8"
            />
          </pattern>
        </defs>
        <rect width="1000" height="570" fill="url(#sky)" />
        <circle cx="830" cy="95" r="57" fill="#e9c17b" opacity=".7" />
        <g className="clouds" fill="#fffaf0" opacity=".8">
          <ellipse cx="140" cy="80" rx="95" ry="17" />
          <ellipse cx="185" cy="65" rx="44" ry="29" />
          <ellipse cx="630" cy="54" rx="76" ry="16" />
        </g>
        <g opacity=".32" fill={m.color}>
          <rect x="0" y="190" width="95" height="230" rx="20" />
          <rect x="109" y="143" width="130" height="275" rx="12" />
          <rect x="773" y="150" width="150" height="270" rx="9" />
          <rect x="930" y="240" width="90" height="180" />
        </g>
        <path d="M0 418H1000V570H0Z" fill="#d3c7ac" />
        <path d="M0 474H1000V570H0Z" fill="#a8b0a1" />
        <path
          d="M0 529H1000"
          stroke="#eee6cf"
          strokeWidth="4"
          strokeDasharray="48 30"
          className="road-dashes"
        />
        <g className="shop-building">
          <path d="M246 165L500 104L751 165V432H246Z" fill={m.color} />
          <path
            d="M230 165L500 96L766 165"
            fill="none"
            stroke="#fbf0d7"
            strokeWidth="17"
            strokeLinejoin="round"
          />
          <rect
            x="275"
            y="192"
            width="450"
            height="206"
            rx="10"
            fill="#233f3e"
          />
          <rect
            x="290"
            y="208"
            width="420"
            height="180"
            rx="8"
            fill="#f7e8ca"
          />
          <rect x="267" y="398" width="466" height="23" rx="5" fill="#efe3c7" />
          <rect x="245" y="421" width="510" height="15" rx="4" fill="#b6a284" />
          <rect x="300" y="160" width="400" height="34" rx="7" fill="#fcf6e6" />
          <text
            x="500"
            y="183"
            textAnchor="middle"
            fontFamily="sans-serif"
            letterSpacing="5"
            fontSize="18"
            fill="#2e5149"
          >
            {m.motif}
          </text>
        </g>
        <g fill="#5e8764">
          <circle cx="117" cy="328" r="53" />
          <circle cx="870" cy="329" r="57" />
          <circle cx="909" cy="344" r="35" />
        </g>
        <g stroke="#8b795b" strokeWidth="11">
          <path d="M119 356V439M873 355V440" />
        </g>
        <g fill="#e3b06c">
          <rect x="76" y="423" width="83" height="24" rx="8" />
          <rect x="839" y="423" width="79" height="24" rx="8" />
        </g>
        <g className="story-props">
          <rect
            x="510"
            y="251"
            width="163"
            height="99"
            rx="10"
            fill="#fffaf0"
            stroke={m.color}
            strokeWidth="4"
          />
          <path
            d="M532 326L557 305L582 317L611 275L644 287"
            fill="none"
            stroke={m.color}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx="647" cy="284" r="9" fill="#d9aa52" />
          <path
            d="M500 350H685"
            stroke="#3f5b51"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </g>
      </svg>
      <Avatar pose={m.pose} className="memory-avatar" />
      <div className="memory-beats">
        <span className="beat beat-1">{m.beats[0]}</span>
        <span className="beat beat-2">{m.beats[1]}</span>
        <span className="beat beat-3">{m.beats[2]}</span>
      </div>
      <button className="scene-hotspot" onClick={onProof}>
        <span>+</span> Inside the story
      </button>
      <div className="scene-label">
        STYLISED MEMORY · {stopped ? "15-SECOND LOOP" : "PASSING THROUGH"}
      </div>
      <div className="sidecar-sill">
        <span>D’aM City Express</span>
        <i />
        <i />
      </div>
    </div>
  );
}
export function Experiment({ id }: { id: string }) {
  const [choice, setChoice] = useState("");
  const data: Record<
    string,
    { title: string; options: string[]; answers: string[] }
  > = {
    arena: {
      title: "A strategy starts with a trade-off",
      options: ["Grow fastest", "Understand the user", "Minimise cost"],
      answers: [
        "Speed can reveal demand; it can also amplify a wrong assumption.",
        "Research reduces uncertainty; keep the scope focused enough to act.",
        "Lean execution buys time; check that the core experience still works.",
      ],
    },
    japan: {
      title: "Design an onboarding flow",
      options: ["Show every fund", "Start with a goal", "Explain the fees"],
      answers: [
        "Choice overload: many options, little context.",
        "A goal creates a useful first filter. This is a UX illustration, not financial advice.",
        "Visible fees help people understand a choice before committing.",
      ],
    },
    bank: {
      title: "Spot the fictional document mismatch",
      options: ["Applicant: Acme", "Invoice: USD 10,000", "LC: USD 100,000"],
      answers: [
        "The applicant alone is not the inconsistency. Compare the amounts.",
        "The invoice and LC amounts differ by a factor of ten. Flag for a person to review.",
        "The invoice and LC amounts differ by a factor of ten. Flag for a person to review.",
      ],
    },
    growth: {
      title: "Choose a growth experiment",
      options: ["Broadcast to all", "Test one message", "Change everything"],
      answers: [
        "A large blast gives little information about why a lead responds.",
        "Holding other variables steady makes the result easier to interpret.",
        "Several simultaneous changes make attribution difficult.",
      ],
    },
    loan: {
      title: "Design for the context",
      options: ["Weak network", "Local language", "Explain decision"],
      answers: [
        "Save the application locally and clearly show “waiting to sync”. No real applicant data is entered here.",
        "Use clear language and ask the user which language works for them.",
        "Explain the signals and next steps. This demo never approves or rejects a loan.",
      ],
    },
    merchant: {
      title: "The sales total is only the beginning",
      options: ["Steady settlements", "Rising refunds", "Dispute spike"],
      answers: [
        "Predictable settlement timing can support a more stable cashflow picture.",
        "Higher refunds can reduce usable inflows even when sales look healthy.",
        "A dispute spike deserves investigation, not automatic rejection.",
      ],
    },
    recovery: {
      title: "Would you intervene?",
      options: ["Retry", "Offer a discount", "Do nothing"],
      answers: [
        "Compare incremental recovery with retry cost and a no-action control. A retry is not automatically useful.",
        "An incentive may recover revenue but erode margin or reward gaming. Require policy checks and human approval.",
        "No action is a legitimate treatment and the counterfactual baseline. Do not spend to cause an outcome that would happen anyway.",
      ],
    },
    risk: {
      title: "Inspect a scenario",
      options: ["Baseline", "Oil shock", "FX volatility"],
      answers: [
        "A baseline is a comparison point, not a promise about the future.",
        "An oil shock can change several connected drivers. Direction and magnitude depend on the model assumptions.",
        "FX volatility can affect exposures across currencies. Uncertainty should stay visible.",
      ],
    },
    convention: {
      title: "Whose perspective comes first?",
      options: ["Impact", "Feasibility", "Affordability"],
      answers: [
        "Who benefits, and how will the benefit be measured?",
        "What must be true for this to work in practice?",
        "Who pays, and who is excluded if the cost is too high?",
      ],
    },
  };
  const d = data[id];
  if (!d) return null;
  return (
    <section className="experiment">
      <span className="eyebrow">TRY THE THINKING · ILLUSTRATIVE DEMO</span>
      <h3>{d.title}</h3>
      <div className="chips">
        {d.options.map((o) => (
          <button
            key={o}
            className={choice === o ? "selected" : ""}
            onClick={() => setChoice(o)}
          >
            {o}
          </button>
        ))}
      </div>
      <p aria-live="polite">
        {choice
          ? d.answers[d.options.indexOf(choice)]
          : "Choose an approach to explore the trade-off."}
      </p>
    </section>
  );
}
