# GRANTLY — Rethinking the Scholarship Experience
> **The Outpost Hackathon Submission**  
> *Transforming a fragmented, anxiety-inducing scholarship search into an intuitive, high-clarity digital journey.*

---

## 1. Problem Statement & Scope Alignment

### Problem Restatement (2–3 Sentences)
Accessing higher education financial aid is plagued by fractured scholarship databases, cryptic eligibility requirements, and chaotic deadline tracking that overwhelm students with unnecessary cognitive friction. Grantly reimagines this journey as an intelligent, high-clarity copilot that cuts through bureaucratic opacity with algorithmic match transparency and structured milestone execution. By pairing transparent qualification criteria with proactive application sprint workflows, Grantly transforms educational financing from an anxiety-inducing scavenger hunt into an achievable, structured roadmap.

### Primary User & Core Job-To-Be-Done
- **Primary User**: College students (undergraduate & graduate, including first-generation and underrepresented scholars) facing rising tuition costs who are overwhelmed by ambiguous requirements and fragmented scholarship portals.
- **Core Job-to-be-Done (JTBD)**: *"When I need to fund my degree, help me quickly discover scholarships I am actually qualified for, understand the exact gaps I must close, and manage the end-to-end application workflow so that I never miss an opportunity or deadline."*

### 4 Core Features (Depth Over Breadth)
1. **Explainable Match Engine & Criteria Matrix**: Every scholarship displays a calculated Match Score (e.g. 96%) paired with an unambiguous qualification breakdown (Met, Gap, or Optional) showing student values vs. required benchmarks, complete with actionable tips to close qualification gaps.
2. **Application Sprint (Kanban Pipeline)**: A stage-managed workflow across 5 stages (*Saved, Drafting, In Review, Submitted, Awarded*) featuring interactive checklist milestones, deadline urgency countdowns, and real-time funding statistics.
3. **Essay Readiness & Rubric Copilot**: An interactive draft workshop where students test their essay drafts against real scholarship evaluation dimensions (*Prompt Alignment, Word Target, Technical Rigor, Tone & Polish*), receiving real-time readiness scores and concrete diagnostic feedback.
4. **Financial Aid Impact Simulator & Ledger**: A real-time ledger connecting external grants to institutional aid, calculating the remaining tuition gap and modeling student loan debt avoidance over a 10-year repayment trajectory.

---

## 2. Tech Stack & Justification

- **Framework**: [Next.js](https://nextjs.org/) (App Router, React 18, TypeScript)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Visual System**: Glassmorphism (Slate & Grey monochrome base with Desaturated Sky accent)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Micro-Interactions & Feedback**: Canvas Confetti (celebratory award burst) + animated glass toasts + live rubric evaluator
- *Stack Justification*: Built strictly on the mandatory hackathon stack without unnecessary external dependencies, guaranteeing high-performance 60fps renders, full type safety, and zero server-side rendering latency.

---

## 3. Design System — Glassmorphism (Slate & Grey)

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

## 4. Information Architecture & User Flow

```
[ Discover & Match ] ────► [ Inspect Criteria ] ────► [ Track in Sprint ]
        │                             │                         │
        │ (Filter / Search)           │ (Gap Analysis)          │ (Kanban 5-Stage)
        ▼                             ▼                         ▼
[ Real-Time Profile Tuner ]   [ Open in Copilot ] ───► [ Aid Impact Ledger ]
(Recalculates match scores)   (AI Rubric Analysis)     (Debt Avoidance Model)
```

1. **Discover & Match**: Browse verified opportunities with instant search, category filtering, match score thresholds, and urgency indicators.
2. **Criteria Inspection (Detail Modal)**: Uncover why a grant is a 96% match, reviewing every prerequisite against student credentials.
3. **Application Sprint**: Progress cards through *Saved &rarr; Drafting &rarr; In Review &rarr; Submitted &rarr; Awarded*. Completing tasks updates milestone meters; reaching *Awarded* triggers celebratory confetti and updates the ledger.
4. **Essay Copilot**: Write or load exemplar excerpts, monitor word targets in real time, and execute the objective rubric evaluator.
5. **Aid Impact Ledger**: Visualize net tuition cost reduction and simulate what-if winning scenarios.
6. **Profile Tuner**: Adjust Alex Rivera's GPA, major, volunteer hours, or first-gen status to watch the entire database recalculate match indices dynamically.

---

## 5. Creativity & Differentiation ("The Memorable Moment")

Rather than presenting static scholarship cards, Grantly delivers **The Eligibility Decoder & Live Gap Closer**:
- Evaluates student criteria against institutional minimums.
- Categorizes criteria into **Met** (e.g. GPA 3.84 vs 3.50), **Action Needed** (e.g. 48 vs 50 volunteer hours logged), or **Optional** (e.g. Capstone portfolio).
- Delivers a concrete **Pro-Tip** on how to close each gap within days to reach the committee's top evaluation tier.
- Pairs with the **Interactive Profile Tuner**, allowing students to simulate "what if I raise my GPA to 3.9?" or "what if I log 2 more service hours?" with instantaneous recalculations.

---

## 6. How to Run Locally

### Prerequisites
- Node.js 18+ (tested on Node v24)
- npm 9+

### Quick Start
```bash
# 1. Install dependencies (already prepared)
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

## 7. Submission Self-Check Rubric

- [x] **Zero Console / Build Errors**: Built cleanly via `next build` (Next.js 14 App Router).
- [x] **Responsive Across Breakpoints**: Tested from mobile (375px) to tablet (768px) and desktop (1024px, 1440px).
- [x] **Micro-Interactions**: Hover, active, and focus rings on every button, card, and tab.
- [x] **State Handling**: Deliberate empty states (search empty, pipeline empty, rubric unrun) and loading states.
- [x] **Accessibility (WCAG AA)**: Semantic elements (`<header>`, `<nav>`, `<main>`, `<article>`, `<button>`), `aria-label`, visible focus rings, high-contrast text on blurred glass surfaces.
- [x] **Problem Alignment**: 100% focused on student scholarship discovery and management; zero tangential bloat.
