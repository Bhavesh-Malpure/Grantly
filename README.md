# GRANTLY — Rethinking the Scholarship Experience

> **The Outpost Hackathon Submission**
> *Transforming a fragmented, anxiety-inducing scholarship search into an intuitive, high-clarity digital journey.*
> *Note : This Project I have created only to demonstrate my Typescript Learning into practical Experience , This Project is open for contributions if anyone want to enhance it's functionality.*

---

## Table of Contents
1. [Overview](#1-overview)
2. [Problem Statement & Scope Alignment](#2-problem-statement--scope-alignment)
3. [Core Features](#3-core-features)
4. [Tech Stack](#4-tech-stack)
5. [Architecture](#5-architecture)
6. [User Journey & Information Architecture](#6-user-journey--information-architecture)
7. [Design System — Glassmorphism (Slate & Grey)](#7-design-system--glassmorphism-slate--grey)
8. [Creativity & Differentiation](#8-creativity--differentiation)
9. [Getting Started](#9-getting-started)
10. [Submission Self-Check Rubric](#10-submission-self-check-rubric)
11. [Possible Future Enhancements](#11-possible-future-enhancements)

---

## 1. Overview

**Grantly** is a frontend-only scholarship discovery and management copilot built for The Outpost hackathon. It takes a problem that is usually solved with a dozen disconnected browser tabs — scholarship search engines, eligibility PDFs, spreadsheets, sticky-note deadlines — and collapses it into a single, coherent, glass-paneled workspace.

The product is built around one core belief: **the hardest part of winning a scholarship isn't writing the essay — it's knowing which scholarships are actually worth your time, and what specifically stands between you and qualifying.** Every surface in Grantly exists to answer that question faster and with more clarity than a static list ever could: a match engine that explains *why* a scholarship is a 96% fit, a visual pipeline that turns "I should apply to that" into a tracked commitment, an essay copilot that scores a draft against the exact rubric a committee uses, and a ledger that turns "I got a scholarship" into a concrete, felt reduction in student debt.

Because the hackathon scope is frontend-only, Grantly is built as a fully client-side experience on realistic mock data — every interaction (filtering, matching, dragging a card through the pipeline, running the rubric evaluator) is live and functional in the browser, with no backend required to demonstrate the product experience end-to-end.

---

## 2. Problem Statement & Scope Alignment

### Problem Restatement
Accessing higher education financial aid is plagued by fractured scholarship databases, cryptic eligibility requirements, and chaotic deadline tracking that overwhelm students with unnecessary cognitive friction. Grantly reimagines this journey as an intelligent, high-clarity copilot that cuts through bureaucratic opacity with algorithmic match transparency and structured milestone execution. By pairing transparent qualification criteria with proactive application sprint workflows, Grantly transforms educational financing from an anxiety-inducing scavenger hunt into an achievable, structured roadmap.

### Primary User & Core Job-To-Be-Done
- **Primary User:** College students (undergraduate & graduate, including first-generation and underrepresented scholars) facing rising tuition costs who are overwhelmed by ambiguous requirements and fragmented scholarship portals.
- **Core Job-to-be-Done (JTBD):** *"When I need to fund my degree, help me quickly discover scholarships I am actually qualified for, understand the exact gaps I must close, and manage the end-to-end application workflow so that I never miss an opportunity or deadline."*

### Why Depth Over Breadth
Grantly deliberately does **not** try to be a generic scholarship search engine. It commits to four features, built deep rather than wide, because a half-built dashboard with ten shallow features helps a student less than four features that fully close the loop from *discovery → qualification clarity → execution → financial outcome.*

---

## 3. Core Features

### 3.1 Explainable Match Engine & Criteria Matrix
Every scholarship displays a calculated **Match Score** (e.g. 96%) instead of a flat list entry. Opening a scholarship reveals an unambiguous qualification breakdown — each requirement tagged **Met**, **Gap**, or **Optional** — comparing the student's actual profile values against the scholarship's stated benchmarks, paired with an actionable tip on how to close any gap.

### 3.2 Application Sprint (Kanban Pipeline)
A stage-managed workflow across five stages — **Saved → Drafting → In Review → Submitted → Awarded** — with interactive checklist milestones per card, deadline-urgency countdowns, and live funding statistics that update as cards move through the pipeline.

### 3.3 Essay Readiness & Rubric Copilot
An interactive draft workshop where a student pastes or writes an essay draft and tests it against the real evaluation dimensions a committee uses — **Prompt Alignment, Word Target, Technical Rigor, Tone & Polish** — receiving a real-time readiness score and concrete, dimension-by-dimension diagnostic feedback.

### 3.4 Financial Aid Impact Simulator & Ledger
A live ledger that connects external scholarship awards to a student's existing institutional aid, calculates the remaining tuition gap, and models student-loan debt avoidance over a 10-year repayment trajectory — turning an abstract "you won $2,000" into a concrete, felt financial outcome.

---

## 4. Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | [Next.js](https://nextjs.org/) (App Router, React 18, TypeScript) | Mandatory modern framework requirement; file-based routing keeps the IA simple for a single-page-feeling app |
| Styling | [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling makes a consistent glass/slate design token system fast to enforce across every component |
| Visual System | Glassmorphism — Slate & Grey monochrome base, single desaturated Sky accent | Reads premium and calm rather than noisy; appropriate for a finance-adjacent, trust-sensitive product |
| Icons | [Lucide React](https://lucide.dev/) | Lightweight, tree-shakeable, consistent stroke-style icon set |
| Micro-interactions | Canvas Confetti (celebratory award burst), animated glass toasts, live rubric evaluator | Reinforces the one "memorable moment" per section 8 without relying on heavy animation libraries |
| Language | TypeScript throughout | End-to-end type safety across mock data, component props, and state |

**Stack justification:** built strictly on the mandatory hackathon stack with no unnecessary external dependencies, prioritizing fast client-side renders, full type safety, and zero backend latency since no server round-trip is required.

---

## 5. Architecture

### 5.1 High-Level Component Architecture

```mermaid
graph TD
    A["Next.js App Router"] --> B["app/layout.tsx<br/>Root Shell + Theme Tokens"]
    B --> C["app/page.tsx<br/>Main Composition"]

    C --> NAV["components/layout/Navbar.tsx"]
    C --> DISC["Discovery Module"]
    C --> PIPE["Pipeline Module"]
    C --> LEDG["Ledger Module"]
    C --> PROF["Profile Module"]
    C --> COPI["Copilot Module"]
    C --> UI["components/ui/Toast.tsx"]

    DISC --> D1["FilterBar.tsx"]
    DISC --> D2["ScholarshipCard.tsx"]
    DISC --> D3["ScholarshipDetailModal.tsx"]

    PIPE --> P1["ApplicationKanban.tsx"]
    LEDG --> L1["FinancialAidLedger.tsx"]
    PROF --> PR1["ProfileModal.tsx"]
    COPI --> CO1["EssayCopilot.tsx"]

    MD["lib/mockData.ts"] --> DISC
    MD --> PIPE
    MD --> LEDG
    UT["lib/utils.ts"] --> DISC
    UT --> PIPE
    UT --> LEDG
    UT --> COPI

    TS1["types/scholarship.ts"] -.type contract.-> DISC
    TS2["types/application.ts"] -.type contract.-> PIPE
    TS2 -.type contract.-> LEDG

    style A fill:#0f172a,stroke:#38bdf8,color:#f1f5f9
    style MD fill:#131f37,stroke:#94a3b8,color:#e2e8f0
    style UT fill:#131f37,stroke:#94a3b8,color:#e2e8f0
    style TS1 fill:#1e293b,stroke:#94a3b8,color:#e2e8f0
    style TS2 fill:#1e293b,stroke:#94a3b8,color:#e2e8f0
```

The app is intentionally flat: there is **no backend, no database, no API layer**. `lib/mockData.ts` acts as the single source of truth for both scholarships and applications, typed against `types/scholarship.ts` and `types/application.ts`, and consumed directly by the feature modules via React state. `lib/utils.ts` centralizes shared logic (formatting, filtering/sorting, match-score math) so no component reimplements its own version.

### 5.2 Component Responsibility Table

| Component | Path | Responsibility |
|---|---|---|
| `Navbar` | `src/components/layout/Navbar.tsx` | Global navigation, branding, responsive mobile menu |
| `FilterBar` | `src/components/discovery/FilterBar.tsx` | Search, category filters, match-score threshold controls |
| `ScholarshipCard` | `src/components/discovery/ScholarshipCard.tsx` | Compact scholarship summary + match score, grid-responsive |
| `ScholarshipDetailModal` | `src/components/discovery/ScholarshipDetailModal.tsx` | Full criteria matrix, gap analysis, "Open in Copilot" entry point |
| `ApplicationKanban` | `src/components/pipeline/ApplicationKanban.tsx` | 5-stage drag-and-track pipeline, milestone checklists, urgency countdowns |
| `FinancialAidLedger` | `src/components/ledger/FinancialAidLedger.tsx` | Tuition gap math, debt-avoidance simulation over 10 years |
| `ProfileModal` | `src/components/profile/ProfileModal.tsx` | Editable student profile (GPA, major, hours, first-gen status) that drives match recalculation |
| `EssayCopilot` | `src/components/copilot/EssayCopilot.tsx` | Draft input, rubric evaluation engine, diagnostic feedback |
| `Toast` | `src/components/ui/Toast.tsx` | Transient glass-styled feedback (saved, submitted, awarded) |

### 5.3 Folder Structure

```
grantly/
├── .gitignore
├── next.config.mjs
├── next-env.d.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── README.md
├── tailwind.config.ts
├── tsconfig.json
└── src/
    ├── app/
    │   ├── globals.css        # slate/glass theme tokens, base reset
    │   ├── layout.tsx         # root shell
    │   └── page.tsx           # main composition
    ├── components/
    │   ├── copilot/
    │   │   └── EssayCopilot.tsx
    │   ├── discovery/
    │   │   ├── FilterBar.tsx
    │   │   ├── ScholarshipCard.tsx
    │   │   └── ScholarshipDetailModal.tsx
    │   ├── layout/
    │   │   └── Navbar.tsx
    │   ├── ledger/
    │   │   └── FinancialAidLedger.tsx
    │   ├── pipeline/
    │   │   └── ApplicationKanban.tsx
    │   ├── profile/
    │   │   └── ProfileModal.tsx
    │   └── ui/
    │       └── Toast.tsx
    ├── lib/
    │   ├── mockData.ts        # scholarships + applications + user profile
    │   └── utils.ts           # formatting, filter/sort, match-score helpers
    └── types/
        ├── application.ts
        └── scholarship.ts
```

### 5.4 Data Flow
Since there is no backend, "data flow" means **client-side state flow**:
1. `mockData.ts` seeds the initial scholarships, applications, and student profile into React state at the page level.
2. `ProfileModal` edits write back to that profile state; every dependent view (match scores on `ScholarshipCard`, the criteria matrix in `ScholarshipDetailModal`) recalculates from the updated profile on the next render — this is what powers the "what if I raise my GPA?" simulation.
3. Moving a card in `ApplicationKanban` updates that application's `stage` field, which the `FinancialAidLedger` reads to decide whether an award counts toward the tuition-gap calculation.
4. `EssayCopilot` is self-contained — it reads a draft string and scores it against a fixed rubric definition, with no dependency on the scholarship/application state.

---

## 6. User Journey & Information Architecture

### 6.1 Primary Flow

```mermaid
flowchart LR
    A["Discover & Match<br/>search · filter · thresholds"] --> B["Inspect Criteria<br/>Met / Gap / Optional"]
    B --> C["Track in Sprint<br/>5-stage Kanban"]
    B --> E["Essay Copilot<br/>rubric evaluator"]
    C --> F["Aid Impact Ledger<br/>tuition gap + debt avoidance"]
    E --> F
    A --> D["Profile Tuner<br/>recalculates match scores"]
    D -.feeds back into.-> A

    style A fill:#0f172a,stroke:#38bdf8,color:#f1f5f9
    style C fill:#0f172a,stroke:#38bdf8,color:#f1f5f9
    style F fill:#0f172a,stroke:#38bdf8,color:#f1f5f9
```

1. **Discover & Match** — Browse opportunities with instant search, category filtering, match-score thresholds, and urgency indicators.
2. **Criteria Inspection (Detail Modal)** — Uncover why a scholarship is a 96% match by reviewing every prerequisite against the student's credentials.
3. **Application Sprint** — Progress cards through *Saved → Drafting → In Review → Submitted → Awarded*; completing checklist tasks updates milestone meters, and reaching *Awarded* triggers celebratory confetti and updates the ledger.
4. **Essay Copilot** — Write or load a draft, monitor word targets in real time, and run the rubric evaluator.
5. **Aid Impact Ledger** — Visualize net tuition cost reduction and simulate what-if winning scenarios.
6. **Profile Tuner** — Adjust GPA, major, volunteer hours, or first-gen status to watch the entire database recalculate match indices dynamically.

### 6.2 Application Sprint — Stage Transitions

```mermaid
stateDiagram-v2
    [*] --> Saved
    Saved --> Drafting : start application
    Drafting --> InReview : submit for internal review
    InReview --> Submitted : finalize & submit
    Submitted --> Awarded : scholarship granted 🎉
    Submitted --> Drafting : revisions requested
    Awarded --> [*]
```

Reaching **Awarded** is the one state transition in the whole app wired to a celebratory payoff (confetti burst + ledger update) — deliberately, so the one moment that matters most to the user is the one moment the UI makes unmistakably felt.

---

## 7. Design System — Glassmorphism (Slate & Grey)

Defined and strictly maintained across every surface, modal, card, and navigation component:

```css
/*
 Base Slate & Grey Palette:
   - Deep Void Base: #070b14 (slate-950)
   - Primary Dark Canvas: #0f172a (slate-900)
   - Structural Glass Fill: #131f37 (slate-850)
   - Subtle Dividers / Pills: #1e293b (slate-800)
   - High Contrast Body Text: #94a3b8 (slate-400)
   - Subheadings & Labels: #e2e8f0 (slate-200)
   - Primary Headings: #f1f5f9 (slate-100) — >10:1 WCAG contrast

 Opacity & Blur Recipe:
   - Standard Glass Panel:
       bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.35)]
   - Elevated Modal / Drawer:
       bg-slate-900/90 backdrop-blur-2xl border border-white/15 rounded-3xl shadow-[0_16px_48px_rgba(0,0,0,0.45)]

 Single Desaturated Accent:
   - Desaturated Sky / Cyan: #38bdf8 (sky-400), hover #0ea5e9

 Muted Semantic Colors:
   - Success / Met: Muted Emerald (#34d399, bg-emerald-500/10, border-emerald-500/20)
   - Warning / Action Needed: Muted Amber (#fbbf24, bg-amber-500/10, border-amber-500/20)
   - Deadline Urgent: Muted Rose (#f87171, bg-rose-500/10, border-rose-500/20)
*/
```

---

## 8. Creativity & Differentiation

Rather than presenting static scholarship cards, Grantly delivers **The Eligibility Decoder & Live Gap Closer** — the one memorable moment the product is built around:
- Evaluates student criteria against institutional minimums.
- Categorizes criteria into **Met** (e.g. GPA 3.84 vs 3.50), **Action Needed** (e.g. 48 vs 50 volunteer hours logged), or **Optional** (e.g. Capstone portfolio).
- Delivers a concrete **Pro-Tip** on how to close each gap within days to reach the committee's top evaluation tier.
- Pairs with the **Interactive Profile Tuner**, letting students simulate *"what if I raise my GPA to 3.9?"* or *"what if I log 2 more service hours?"* with instantaneous recalculations.

---

## 9. Getting Started

### Prerequisites
- Node.js 18+ (tested on Node v24)
- npm 9+

### Quick Start
```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev

# 3. Open in your browser
http://localhost:3000
```

### Production Build Verification
```bash
# Verify typecheck and production bundling
npm run build
npm start
```

---

## 10. Submission Self-Check Rubric

- [x] **Zero Console / Build Errors** — builds cleanly via `next build` (Next.js App Router).
- [x] **Responsive Across Breakpoints** — tested from mobile (375px) to tablet (768px) and desktop (1024px, 1440px).
- [x] **Micro-Interactions** — hover, active, and focus rings on every button, card, and tab.
- [x] **State Handling** — deliberate empty states (search empty, pipeline empty, rubric unrun) and loading states.
- [x] **Accessibility (WCAG AA)** — semantic elements (`<header>`, `<nav>`, `<main>`, `<article>`, `<button>`), `aria-label`s, visible focus rings, high-contrast text on blurred glass surfaces.
- [x] **Problem Alignment** — 100% focused on student scholarship discovery and management; zero tangential bloat.

---

## 11. Possible Future Enhancements

These are intentionally **out of scope** for this frontend-only submission but noted for context on where the product could go next:
- A real backend (auth, persistent user profiles, a live scholarship database) to replace `mockData.ts`.
- Server-side matching so the match engine can run against thousands of scholarships, not an in-memory mock set.
- Collaborative features — counselor/mentor view into a student's pipeline.
- Exportable application packets (resume, transcript, essays) bundled per scholarship.
