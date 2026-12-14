# Learn-AI-ML: AI & LLM Engineering Education Center

[![CI Pipeline](https://github.com/Cappuccino-san/Learn-AI-ML/actions/workflows/ci.yml/badge.svg)](https://github.com/Cappuccino-san/Learn-AI-ML/actions/workflows/ci.yml)
[![Deploy to GitHub Pages](https://github.com/Cappuccino-san/Learn-AI-ML/actions/workflows/pages.yml/badge.svg)](https://cappuccino-san.github.io/Learn-AI-ML/)
[![Release](https://img.shields.io/github/v/release/Cappuccino-san/Learn-AI-ML?sort=semver)](https://github.com/Cappuccino-san/Learn-AI-ML/releases/latest)
[![Next.js 15](https://img.shields.io/badge/Next.js-15-000000.svg?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript 5.8](https://img.shields.io/badge/TypeScript-5.8-3178C6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Python 3.10+](https://img.shields.io/badge/Python-3.10+-3776AB.svg?logo=python&logoColor=white)](https://www.python.org/)
[![Tailwind CSS 3.4](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4.svg?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Docker Multi-Stage](https://img.shields.io/badge/Docker-Multi--Stage-2496ED.svg?logo=docker&logoColor=white)](Dockerfile)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

An interactive, production-oriented **AI & LLM Engineering Education Center** built on the **AI Engineering Master Resource Handbook**, pairing strongly typed Next.js curriculum modules and engineering simulators (`src/`) with five zero-dependency Python verification harnesses (`01-foundations/` – `05-career-and-projects/`).

> **Live Interactive Platform (GitHub Pages):** [https://cappuccino-san.github.io/Learn-AI-ML/](https://cappuccino-san.github.io/Learn-AI-ML/)
>
> *"An LLM is just one core component of an AI application, not the application itself."*

## Key Features

- **6 interactive routes** — roadmap, system architecture, fine-tuning, cloud, and portfolio modules with light/dark theme.
- **Pre-Training Diagnostic Gate** simulator and **10 fine-tuning methods** mapped across three structural dimensions.
- **Cross-cloud service map** — 93 services with 100% AWS / Azure / GCP parity.
- **150+ item global search** across modules, methods, gates, services, and handbook figures.
- **5 stdlib-only Python harnesses** enforcing the same invariants as the TypeScript suite.
- **Dual deployment** — non-root Docker standalone image and GitHub Pages static export.

---

## Quickstart

All interactive routes, unit tests, and Python curriculum harnesses run **100% offline** with zero external API keys required.

### 1. Clone & Install

```bash
git clone https://github.com/Cappuccino-san/Learn-AI-ML.git
cd Learn-AI-ML

# Install Node.js dependencies (Node 20+ / 22 LTS recommended)
npm ci
```

### 2. Run the Interactive Education Center

```bash
# Start the Next.js 15 App Router dev server at http://localhost:3000
npm run dev

# Or build and serve the production bundle
npm run build
npm run start
```

### 3. Run All Verification Tests (TypeScript + Python)

```bash
# Strict TypeScript type-checking & curriculum/search-index unit tests
npm run typecheck
npm test

# Python pytest suite covering all 5 verification harnesses & boundary cases
python -m pytest -v

# Execute individual stdlib-only curriculum verification harnesses directly
python 01-foundations/verify_foundations.py
python 02-system-architecture/verify_rag_agent.py
python 03-model-adaptation/verify_gate.py
python 04-cloud-infrastructure/verify_cloud_map.py
python 05-career-and-projects/verify_portfolio_metrics.py
```

---

## Docker Quickstart

Launch the Next.js 15 standalone production server inside a minimal, non-root (`nextjs`) multi-stage `node:22-alpine` container:

```bash
# Build and start the containerized web application in detached mode
docker compose up --build -d

# Verify container health and HTTP 200 response on port 3000
docker inspect --format '{{.State.Health.Status}}' learn-ai-ml-web
curl -fsSI http://localhost:3000/

# Access the Education Center in your browser:
# http://localhost:3000

# Tear down the container stack when finished
docker compose down -v
```

> **Environment Configuration Note:** The Education Center requires **zero API keys or `.env` secrets** to build or run. If you supply optional runtime or build-time configuration (for example `GITHUB_PAGES=true` for static GitHub Pages export), pass variables explicitly via shell env or `--env-file` and never commit `.env` files (`.dockerignore` and `.gitignore` strictly exclude `.env*`).

---

## Master Curriculum Structure

| Directory | Core Engineering Focus | Verification Harness & Deliverables |
| :--- | :--- | :--- |
| [`01-foundations/`](./01-foundations/README.md) | Python, Linux, Git, HTTP lifecycle, database state, tokens, context windows, and LLM API mechanics | [`verify_foundations.py`](./01-foundations/verify_foundations.py) — token budgeting, HTTP retry/backoff, structured errors, SQLite idempotency |
| [`02-system-architecture/`](./02-system-architecture/README.md) | End-to-end RAG pipelines, vector stores, ACL isolation, incremental document sync, and ReAct agent recovery | [`verify_rag_agent.py`](./02-system-architecture/verify_rag_agent.py) — staleness eviction, RBAC/ACL isolation, root-cause tracing, idempotent checkpoints |
| [`03-model-adaptation/`](./03-model-adaptation/README.md) | Pre-training diagnostic gate, SFT, LoRA, QLoRA, DoRA, Adapters, Prefix Tuning, RLHF, DPO, Distillation | [`verify_gate.py`](./03-model-adaptation/verify_gate.py) — 6 diagnostic gate scenarios, 8 mandatory readiness checks, 10 methods across Dimensions A/B/C |
| [`04-cloud-infrastructure/`](./04-cloud-infrastructure/README.md) | Cross-cloud infrastructure across AWS, Azure, and GCP (8 system jobs, 24 sub-roles, 93 production services) | [`verify_cloud_map.py`](./04-cloud-infrastructure/verify_cloud_map.py) — exact 8/24/93 provider parity, vLLM GPU serving, and Kubernetes readiness invariants |
| [`05-career-and-projects/`](./05-career-and-projects/README.md) | Role tracks, 6 production portfolio architectures, evaluation thresholds, resume metrics, and 8 interview domains | [`verify_portfolio_metrics.py`](./05-career-and-projects/verify_portfolio_metrics.py) — p95 TTFT, cost/1k, Recall@5, faithfulness, and interview loop checks |

---

## System Architecture

The repository integrates two synchronized layers:

1. **Interactive Web Application (`src/`)**: A statically pre-rendered **Next.js 15 (App Router) + React 19 + TypeScript 5.8 + Tailwind CSS** application featuring six curriculum routes (`/`, `/roadmap`, `/architecture`, `/fine-tuning`, `/cloud`, `/portfolio`), a `Cmd/Ctrl + K` global command palette indexing 150+ entities, four interactive engineering simulators, light/dark theming, and persistent `localStorage` learner progress.
2. **Executable Python Verification Harnesses (`01-foundations/` – `05-career-and-projects/`)**: Five standalone Python 3.10+ standard-library harnesses that encode the handbook's quantitative invariants as executable contract checks (`--json` and human-readable CLI outputs).

```mermaid
%%{init: {'flowchart': {'htmlLabels': false}}}%%
graph TD
    subgraph Curriculum["Typed Handbook Knowledge Base (src/data)"]
        DataMod["6 Strongly Typed Modules (philosophy, career, architecture, finetuning, cloudMatrix, portfolio)"]
        SearchIdx["Global Search Indexer (150+ Entities, 93 Cloud Services, 3 Figures)"]
        DataMod --> SearchIdx
    end

    subgraph WebApp["Next.js 15 App Router UI (src/app & src/components)"]
        Shell["AppShell (Nav Rail, Theme, Progress)"]
        Palette["Cmd/Ctrl+K Command Palette"]
        Sims["4 Interactive Simulators (Diagnostic Gate, Fine-Tuning Combinator, Cross-Cloud Matrix, Career Tracker)"]
        Figures["HandbookFigure Lightbox (public/images/handbook)"]
        Storage["Browser localStorage State"]

        Shell --> Palette
        Shell --> Sims
        Shell --> Figures
        Sims <--> Storage
    end

    subgraph Harnesses["Python Verification Harnesses (01-foundations .. 05-career-and-projects)"]
        H1["verify_foundations.py (Tokens, Retries, SQLite)"]
        H2["verify_rag_agent.py (Sync, ACLs, Checkpoints)"]
        H3["verify_gate.py (6 Gates, 8 Checks, 10 Methods)"]
        H4["verify_cloud_map.py (8 Jobs, 24 Sub-Roles, 93 Services)"]
        H5["verify_portfolio_metrics.py (6 Projects, 8 Domains)"]
    end

    subgraph Delivery["CI/CD & Dual-Target Delivery (.github/workflows & Docker)"]
        CI["GitHub Actions CI (Gitleaks, Ruff/Pytest, TSC/Node Tests, Docker Smoke)"]
        Pages["GitHub Pages Static Export (output: export, basePath: /Learn-AI-ML)"]
        Docker["Multi-Stage Alpine Container (output: standalone, non-root nextjs :3000)"]
    end

    DataMod --> Sims
    SearchIdx --> Palette
    Harnesses --> CI
    WebApp --> CI
    WebApp --> Pages
    WebApp --> Docker
```

---

## Engineering Differentiation & Verification

- **Dual-Mode Zero-Drift Build Architecture**: `next.config.mjs` switches cleanly between `output: 'standalone'` (minimal non-root Docker runtime on `:3000`) and `output: 'export'` with `basePath: '/Learn-AI-ML'` (GitHub Pages static hosting), while `HandbookFigure.tsx` resolves `NEXT_PUBLIC_BASE_PATH` so handbook diagrams render identically across both deployment targets.
- **Cross-Language Invariant Parity**: Both the TypeScript test suite (`tests/curriculum.test.ts` via `node:test`) and the Python pytest suite (`tests/test_curriculum_harnesses.py`) enforce exact domain invariants offline:
  - **6** curriculum routes & **5** GitHub curriculum modules
  - **6** Pre-Training Diagnostic Gate scenarios (3 non-training vs. 3 training) & **8** mandatory readiness gates
  - **10** fine-tuning methods partitioned across Structural Dimensions **A** (6), **B** (3), and **C** (1)
  - **8** cloud system jobs, **24** operational sub-roles, and **93** services (**31** AWS, **31** Azure, **31** GCP) with 100% cross-cloud parity
  - **150+** uniquely keyed global search items indexing every module, method, gate, cloud service, portfolio project, and figure
- **Defense-in-Depth CI & Supply-Chain Hygiene**: Every push and pull request runs a full git-history `gitleaks` secret scan, Python `ruff` + `pytest` across Python 3.11 & 3.12, strict TypeScript `tsc --noEmit` + Node unit tests + Next.js production build, a live `docker compose` HTTP 200 smoke test, and a GitHub Pages static-export route verification (`out/*/index.html` + `.nojekyll`).

---

## Governance, Licensing & Standards

Learn-AI-ML is open-source software maintained under the following repository standards:

- [LICENSE](LICENSE): MIT License — Copyright (c) 2026 Cappuccino-san.
- [SECURITY.md](SECURITY.md): Coordinated vulnerability disclosure policy, supported versions, and response SLAs.
- [CONTRIBUTING.md](CONTRIBUTING.md): Prerequisites, local dev/test/lint commands, curriculum parity rules, and PR conventions.
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md): Contributor Covenant v2.1 community standards.
- [Issue Templates](.github/ISSUE_TEMPLATE/): Structured [Bug Report](.github/ISSUE_TEMPLATE/bug_report.yml) and [Feature Request](.github/ISSUE_TEMPLATE/feature_request.yml) issue forms.
- [Pull Request Template](.github/PULL_REQUEST_TEMPLATE.md): Summary, changes, multi-stack verification table, and checklist.
- [Dependabot Configuration](.github/dependabot.yml): Weekly grouped minor/patch updates across `npm`, `github-actions`, and `docker`.

---

## Latest Release — v1.0.0

- First stable release of the AI & LLM Engineering Education Center (6 routes, 5 Python harnesses).
- Defense-in-depth CI: gitleaks, ruff + pytest (3.11/3.12), tsc, Node tests, Next.js build, Docker smoke test.
- Governance overhaul: issue forms, PR template, grouped Dependabot, conventional-commit workflow.

See [Releases](https://github.com/Cappuccino-san/Learn-AI-ML/releases) for archives and SHA-256 checksums.

## Roadmap

- [ ] Interactive RAG pipeline playground with offline embeddings.
- [ ] Evaluation module (LLM-as-judge, regression suites, guardrails).
- [ ] Progress tracking with local persistence and module quizzes.
- [ ] Accessibility audit (WCAG 2.2 AA) and Lighthouse budgets in CI.
- [ ] Expanded cost-modeling simulator for inference and fine-tuning.
