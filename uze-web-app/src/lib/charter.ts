/** The Blockchain Project Loop charter — the explanation rendered at
 *  /devpartner/<locale>/charter. Required reading in the developer
 *  introduction flow: every developer — internal or external,
 *  blockchain or full-stack only — reads this before contributing
 *  work. The canonical charter text lives in the master decisioning
 *  repository (GSSMPS); this module carries the explanation copy so
 *  the page stays static. The charter's canonical text is English;
 *  every locale renders the same English explanation. */

export const CHARTER_URL =
  "https://github.com/DEVBUILDSTACK/L2LAUNCH-GOVERNANCE-SWARM-MANAGEMENT/blob/main/BLOCKCHAIN-PROJECT-LOOP-CHARTER.md";

export const CHARTER = {
  title: "The Blockchain Project Loop Charter — DevPartner",
  kicker: "UZEmarkets · DevPartner · Required reading",
  h1: "The Blockchain Project Loop — Explained",
  status:
    "Required reading. Every developer introduced to this ecosystem — internal or external, blockchain or full-stack only — reads this charter as the first step of the introduction flow, before contributing work. The canonical charter lives in the master decisioning repository; this page is its explanation.",
  introHeading: "The one-paragraph version",
  intro:
    "Whenever work involves a blockchain, it does not drift into a generic work queue. The moment a blockchain is named, the work is automatically routed into a specialized loop. That loop is run by two lead engineers working as a pair — a blockchain lead in the first position, a full-stack lead beside them — and the pair is assembled according to which blockchains the job touches. The pair directs small agent teams that plan, build, check, and critique the work; nobody checks their own work; and nothing moves forward until an independent audit says PASS. A standing rule book — the charter — holds all of this, in exactly one place, so the principal, the developers, and the agents are all reading the same rules.",
  creationHeading: "How the charter came to be, and who reads it",
  creationBody:
    "In plain words: the principal directed a specialized loop for blockchain work. A scope was drafted. DeepSeek, acting as a proofing engineer, audited it and named twelve defects. Each defect was checked against the filed record — eleven were real and were corrected; the twelfth had already been settled by the principal's own ruling. The principal then directed one structural addition of his own (the specialty seating, below), DeepSeek proposed a round of extensions, and the principal adopted the clean set. Only then was the charter written and filed — once, in the master decisioning repository. From there it reaches two audiences: the human principals, whose decisions activate it piece by piece, and the developer principals and agents, who work under it day to day. Every project repository points to the one charter; no project keeps its own copy, so the rules can never drift into conflicting versions.",
  creationChartTitle: "Diagram 1 — how the charter was created",
  creationChart: `flowchart TD
    A["Principal direction, 2026-11-29<br/>a differentiated blockchain loop<br/>dual lead, blockchain first"] --> B["Scope v0.1 drafted<br/>DFI launch-team/swarm"]
    B --> C["DeepSeek audit, as text<br/>12 defects named"]
    C --> D["SoSem verifies each defect<br/>against the filed record"]
    D --> E["Principal adoption tap"]
    E --> F["Scope v0.2 + Specification v0.2<br/>corrections baked in"]
    F --> G["Specialty seating direction<br/>Spec 2a added"]
    G --> H["DeepSeek collaborative round<br/>extensions proposed"]
    H --> I["Clean set adopted<br/>on the principal's tap"]
    I --> J["Specification v0.3"]
    J --> K["CHARTER FILED<br/>one canonical text<br/>GSSMPS, master decisioning repo"]
    K --> L["Human principals read<br/>the charter and its open rulings<br/>their taps activate it, item by item"]
    K --> M["Dev principals and agents read<br/>charter in GSSMPS, scope and specs in DFI<br/>check in by issue, work by trigger"]
    L --> N["Pointers in every project repo<br/>never copies, so nothing drifts"]
    M --> N`,
  castHeading: "The cast, in plain words",
  cast: [
    {
      name: "The principal",
      body: "Hammond. He directs, he approves, and his tap is the gate for anything that publishes, sends, or spends. Decisions reserved to him are never taken by the loop.",
    },
    {
      name: "The dual lead",
      body: "Every blockchain job is led by a pair. The Blockchain Lead sits first: chain choices, program design, and the final engineering call on anything that touches a chain. The Full-Stack Lead sits second: the screens, data, and plumbing that carry the chain work to people.",
    },
    {
      name: "Specialty seating",
      body: "The pair is not generic — it is seated by which chains the job touches. Chains that are their own blockchain (Solana, NEAR, Provenance) each have their own specialist lead. The EVM chains (Base, Arbitrum, Robinhood Chain, Ink, Optimism, LightLink, Arc) sit under one EVM specialist, who works through the specific chain's specialization for that job. If a job spans several chains, the lead of the chain carrying the deciding risk leads the job.",
    },
    {
      name: "The teams",
      body: "Under the leads, small agent teams do the work in a fixed pattern: one plans, one researches, one builds, one checks, one critiques. The checker is always a separate agent from the builder.",
    },
    {
      name: "The Gate",
      body: "The audit point. Work returns as a pull request; the Gate audits it against the charter and the evidence, and posts PASS or FAIL. PASS is the only way work advances.",
    },
  ],
  mockHeading: "The loop at work: a mock job",
  mockIntro:
    "The job, as a mock use case: build a payment solution on Solana that can settle across chains — a payment made in USDC on Solana, routed cross-chain through NEAR Intents, settling out to USDC on Base and to USDG on Robinhood Chain.",
  mockChartTitle: "Diagram 2 — the loop running the Solana payment commission",
  mockChart: `flowchart TD
    A["Commission enters<br/>Solana payment solution<br/>cross-chain stablecoin settlement"] --> B["Intake scan<br/>chains named: Solana, NEAR,<br/>Base, Robinhood Chain"]
    B --> C["CHAIN TRIGGER FIRES<br/>routed into the<br/>BLOCKCHAIN-PROJECT-LOOP"]
    C --> D["Duo seated by specialty<br/>NEAR Lead of record, deciding risk is routing<br/>Solana Lead, EVM Lead, Full-Stack Lead"]
    D --> E["Matrices checked<br/>skill rows verified by sandbox artifacts<br/>release-check: newest mainnet vs sandbox"]
    E --> F["Makers build, sandbox first"]
    F --> G["Leg A: Solana USDC payment"]
    G --> H["HANDOFF TICKET filed in the PR<br/>asset pair, constraints, source artifact,<br/>destination lane"]
    H --> I["NEAR Intents route"]
    I --> J["Leg B: Base USDC"]
    I --> K["Leg C: Robinhood Chain USDG"]
    J --> L["Checker, a separate instance<br/>verifies artifacts and tickets"]
    K --> L
    L --> M["Critic reviews<br/>against the filed record"]
    M --> N{"Gate audit"}
    N -->|PASS| O["Hand back by PR<br/>advancement trigger fires<br/>next commission"]
    N -->|FAIL| F
    E -.->|impediment on approved ground| P["RISK GATE<br/>Blockchain Lead judges the vector<br/>Gate rules, mirror verifies"]
    P -.-> E`,
  mockSteps: [
    "The job arrives naming its chains: Solana, NEAR, Base, Robinhood Chain.",
    "The trigger fires on its own. Because those names stand in the chain register, the job is routed into the blockchain loop automatically. Nobody has to remember to send it there.",
    "The pair is seated by specialty. The deciding risk in this job is the cross-chain routing, so the NEAR Lead leads. The Solana Lead owns the payment leg; the EVM Lead owns the two settlement legs through the Base and Robinhood Chain specializations; the Full-Stack Lead owns the surrounding product plumbing.",
    "Two standing checks run before building. The skill matrix confirms each specialist's row is proven — a row counts as proven only when a small working artifact on that chain's test ground already exists. The release check confirms the team is building against the newest releases, not last month's.",
    "The builders build, test ground first. The Solana USDC payment leg is built. Where the work crosses chains, a Handoff Ticket is filed with the work — a short record naming exactly what crosses, under what constraints, from where, to where — so the receiving side is never a matter of interpretation.",
    "NEAR Intents carries the route out to the two settlement legs: USDC on Base, USDG on Robinhood Chain.",
    "A separate checker verifies the artifacts and the tickets; a critic reviews the whole against the filed record.",
    "The Gate audits. PASS: the work hands back and the next job is triggered. FAIL: the work re-enters the build cycle — the loop in the picture is literal.",
    "If something blocks on ground the principal already approved, the risk gate handles it inside the loop: the Blockchain Lead judges the risk, the Gate rules, a mirror verifies. It does not park on the principal's desk. The things that are genuinely his — publishing, spending, mainnet writes, tools outside the partner matrix — always stay his.",
  ],
  rulesHeading: "The rules, in plain words",
  rules: [
    "One rule book, one home, pointers everywhere else.",
    "A well-formed job — clear definition, scope, phased plan — automatically engages the model. No substituted process.",
    "Naming a registered blockchain routes the work into this loop, automatically.",
    "Two leads on every job; the blockchain lead sits first; the pair is seated by the chains involved.",
    "A specialist's skill counts only when it has been demonstrated on test ground.",
    "Nobody builds against an outdated release; the check is standing, not occasional.",
    "Work returns by pull request and advances only on the Gate's posted PASS.",
    "Work that crosses chains carries a Handoff Ticket, and both specialists sign off.",
    "Blockages on already-approved ground are resolved inside the loop by risk judgment; the principal's reserved decisions are never touched.",
    "Nothing publishes, sends, or spends without the principal's tap.",
  ],
  homesHeading: "Where it all lives",
  addendumHeading: "Addendum — developer level",
  addendumIntro:
    "This addendum is the technical layer, for developers and agent builders. The explanation above is complete for a non-developer reader; nothing above depends on anything below.",
  addendumMapHeading: "A1. Charter-to-specification map",
  addendumMap: [
    { rule: "R1 The model and the head", substance: "Wonder Team model; GSSMPS coordinates; horizontal repos are peers; leads spawned per repo with tracking issues", spec: "Handbook; GSSMPS MODEL-GOVERNANCE.md" },
    { rule: "R2 Activation trigger", substance: "Definition + scope + multi-spec phased sprints + Mermaid addenda + DeepSeek proofing ⇒ build as specified", spec: "Locked register, 2026-11-28" },
    { rule: "R3 Dynamic chain trigger", substance: "Register = named set + NEAR Intents set + divergent class; collision discipline; dismissal cache; staleness line", spec: "Spec 3" },
    { rule: "R4 Dual lead + specialty seating", substance: "L1 seats (Solana · NEAR · Provenance); EVM Lead with per-L2 specializations; deciding-risk rule; routing targets seat no lead; ≤2 Maker sub-iterations per seat", spec: "Specs 2, 2a" },
    { rule: "R5 Matrices", substance: "Skill matrix (vault source of truth; skill-matrix.yaml generated); row verified only by a sandbox artifact exercising the named stack; EVM family row = baseline only; release-check matrix, chain-specific staleness", spec: "Specs 4, 5" },
    { rule: "R6 The Gate", substance: "PR reporting; deputy merge conditions; multi-chain PR = dual specialty sign-off + Handoff Ticket; verifier is a separate spawned instance; trigger-driven advancement, 5-minute cron as dormancy sweep only", spec: "Specs 1, 8; LOOP.md" },
    { rule: "R7 Risk gate", substance: "Vector judged by the Blockchain Lead → Gate rules → mirror verifies; vector disagreement escalates to the principal; reserved grounds enumerated; no provisional mirror ruling", spec: "Spec 6" },
    { rule: "R8 Phases of the day", substance: "Work 08:00–19:59:59 ET · post-work 20:00–23:59:59 ET · overnight 00:00–07:59:59 ET, 5-minute escalation rule", spec: "Authority Doctrine" },
    { rule: "R9 Bounds", substance: "Tap gate; partner-matrix discipline (Helius of record); Devnet authority ceiling; DFI positioning law; Provenance lane originates no debt (Cayman private debt venture / affiliate)", spec: "Scope §§5–6, 10" },
    { rule: "R10 Evidence standard", substance: "Observable results; test output not narrative; design §6 evidence for surfaces; bug-test items (1)–(10)", spec: "Spec 8" },
  ],
  addendumSeatingHeading: "A2. Seating for the mock commission (worked example)",
  addendumSeating:
    "Deciding risk = cross-chain routing ⇒ NEAR Lead is Blockchain Lead of record. Solana leg: Solana Lead (specialty seat, sign-off on the Solana artifact). Settlement legs: EVM Lead through EVM-with-Base (USDC) and EVM-with-Robinhood Chain (USDG). Tempo, if a route touched it, would seat no lead; its release-check entry is owned by the NEAR Lead. Because the PR is multi-chain, Gate merge requires both the NEAR and EVM specialty sign-offs (Solana sign-off on its artifact) and the Handoff Tickets.",
  addendumSeatingSeats:
    "Human seats of record (charter §4, unconfirmed): Solana — Shradesh Jain · EVM — Nithin Mengani (DFI Chain 3, DEALFi AccessKP) · NEAR-first — Dipanshu Singh.",
  addendumTicketHeading: "A3. Handoff Ticket — required fields",
  addendumTicket:
    "Asset pair · constraints (including slippage and expiry where applicable) · source artifact reference · destination lane. Filed in the PR. Absence on a multi-chain PR is bug-test item (8): the audit must FAIL.",
  addendumFilingHeading: "A4. Filing references (all verified live 2026-11-29)",
  addendumFiling: [
    "Charter: DEVBUILDSTACK/L2LAUNCH-GOVERNANCE-SWARM-MANAGEMENT, BLOCKCHAIN-PROJECT-LOOP-CHARTER.md @ d7e22a9",
    "Scope v0.2 / Specification v0.3: DEVBUILDSTACK/DFI, launch-team/swarm/ @ b7c6d75",
    "Loop state and audit trail: DEVBUILDSTACK/DFI, launch-team/work/LOOP-STATE.md",
    "Doctrine: Obsidian vault — Autonomous Loops — Orchestration (§4a risk gate), Swarm Multi-Agent Team and Sub-Teams Model — L2Launch Project Wonder Team Model, Blockchain Project Loop — Charter and Placement; mirrored in GSSMPS obsidian/.",
  ],
  addendumOpenHeading: "A5. Open rulings and non-adoptions (carried, not resolved)",
  addendumOpen:
    "Charter §4 stands open: the scope approval tap · Arc and Provenance in the three-chain representation · LOOP.md for non-blockchain scopes · approval of the Spec 6 risk-gate text · human seats and backups · the L3 tier and routing trio proposals. Not adopted, with reasons recorded: the mirror-as-provisional-ruler fallback (the ruling is the Gate's; absence is governed by R8) and the intake narrowing (the principal's trigger covers build-bearing messages). DeepSeek's role throughout is proofing: it audits text carried to it, opens no URL, and its agreement is support, not verification.",
};

/** The Learn2Launch verbalization of the same charter. On the
 *  DevPartner subdomain the charter reads as the developer's
 *  required gating document; in the Learn2Launch appearance it is
 *  framed as what it fundamentally is — the multi-agent swarm,
 *  Wonder model framework, the operating model of Learn2Launch.
 *  Same charter, same body; the framing differs. */
export const L2LAUNCH_FRAMING = {
  title: "Learn2Launch — The Multi-Agent Swarm · Wonder Model Framework",
  kicker: "Learn2Launch · The Wonder Model Framework",
  h1: "The fundamental multi-agent Wonder model",
  status:
    "This is the multi-agent swarm, Wonder model framework — the fundamental operating model of Learn2Launch. The Blockchain Project Loop charter below is that framework at work: how its teams are seated by specialty, checked by a separate instance, and gated before anything advances. Every developer introduced through Learn2Launch reads it before contributing work.",
};
