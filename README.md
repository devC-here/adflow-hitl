# AdFlow HITL

Zero-API-cost, client-side **AI Creative Automation Studio** with **Human-in-the-Loop (HITL)** pause, inline override, compliance guardrails, immutable checkpoint rollback, and a closed-loop performance iteration engine.

Runs completely offline (`file://` or static server) and deploys directly to GitHub Pages with zero build step and zero paid API keys.

- **Live Demo:** https://devc-here.github.io/adflow-hitl/
- **Repository:** https://github.com/devC-here/adflow-hitl
- **License:** MIT

## 5-Stage Pipeline

| Stage | Name | Capabilities |
| :--- | :--- | :--- |
| **01** | **Product Research** | Editable product brief, 3 instant presets (*DTC Skincare*, *B2B SaaS*, *Quant Trading Tool*), inline-editable audience pain-points & competitor claims tables, deterministic signal synthesis |
| **02** | **Angles & Hooks** | Seeded deterministic hook generator tied to brief inputs, 0–100 score badges, approve/reject/edit controls, filter pills, `Add Custom Hook` override |
| **03** | **Creative Pack** | Multi-format tabs (**UGC Video Script**, **Static Ad Copy & Layout**, **Short-Form Storyboard**), visual beat/mockup/frame previews, live editable output, **Brand Voice / Urgency / Compliance** sliders, real-time risky-claim scanner + one-click `Auto-Soften` |
| **04** | **Human-in-the-Loop Gate** | `Pause Pipeline`, `Edit & Override`, `Approve to Launch`, `Reject → Return to Stage 2`, live pre-flight checklist, immutable append-only **Checkpoint Audit Log** with automatic diffs & one-click **Rollback** |
| **05** | **Performance Iteration Loop** | Simulated A/B telemetry sliders (**CTR**, **CPA**, **3s Hook Hold Rate**, **Fatigue**), quick bottleneck scenarios, SVG trend chart, variant leaderboard, `Run Iteration Cycle` (`v1 → v2 → v3`) feeding mutated hooks back into Stage 2, `Export JSON Runbook`, `Copy Spec Summary` |

## Live Pipeline State Badges

- `DRAFT` — active authoring or freshly synthesized brief/hooks
- `PAUSED_HITL` — halted at the human approval gate or rejected back to Stage 2
- `OVERRIDDEN` — human edited a hook or committed a gate override
- `APPROVED` — explicitly cleared for launch with immutable checkpoint
- `ITERATED` — closed-loop telemetry mutation cycle executed

## Local Usage

No `node_modules`, bundler, or backend required. Open `index.html` directly in any modern browser, or serve locally:

```bash
python -m http.server 8000
```

Quick syntax check:

```bash
node --check app.js
```

## Architecture

- `index.html` — Semantic dark studio shell, inline SVG icons, interactive DAG navigation bar
- `styles.css` — Responsive dark obsidian design system with custom sliders and accessible focus rings
- `app.js` — Deterministic generation engine (`window.AdFlowEngine` + pure Node-testable exports), compliance scanner, immutable snapshot manager, SVG trend renderer, and `localStorage` persistence
