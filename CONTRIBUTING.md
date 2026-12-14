# Contributing to Learn-AI-ML

Thank you for your interest in contributing to **AI & LLM Engineering Education Center (`Learn-AI-ML`)**! This repository pairs a strongly typed **Next.js (App Router) + TypeScript + Tailwind CSS** interactive learning platform with **five stdlib-only Python verification harnesses** covering production AI/LLM engineering fundamentals, RAG/agent orchestration, fine-tuning diagnostic gates, cross-cloud infrastructure, and portfolio benchmarks.

---

## Code of Conduct

All contributors are expected to uphold the [Contributor Covenant v2.1](CODE_OF_CONDUCT.md).

---

## Local Development Setup

### Prerequisites

- **Node.js**: >= 20.x (Node 22 LTS recommended, with `npm`)
- **Python**: >= 3.10 (Python 3.11+ recommended; verification harnesses use Python standard library only)
- **Docker & Docker Compose** *(optional)*: For containerized production parity testing
- **pre-commit** *(recommended)*: `pip install pre-commit && pre-commit install` for local Gitleaks secret protection

### Quick Environment Setup

```bash
git clone https://github.com/Cappuccino-san/Learn-AI-ML.git
cd Learn-AI-ML

# Install Node.js dependencies
npm ci

# Start the interactive Next.js web application at http://localhost:3000
npm run dev
```

---

## Building, Linting, and Testing

All automated checks run 100% offline with zero external API keys:

### Next.js & TypeScript Checks

```bash
# Strict TypeScript type-checking
npm run typecheck

# Run curriculum data & global search index unit tests
npm test

# Production build check
npm run build

# Static GitHub Pages export build check
GITHUB_PAGES=true npm run build
```

### Python Curriculum Harnesses & Pytest Suite

```bash
# Run pytest suite covering all 5 harnesses + boundary edge cases
python -m pytest -v

# Execute all 5 standalone verification harnesses directly
python 01-foundations/verify_foundations.py
python 02-system-architecture/verify_rag_agent.py
python 03-model-adaptation/verify_gate.py
python 04-cloud-infrastructure/verify_cloud_map.py
python 05-career-and-projects/verify_portfolio_metrics.py

# Lint Python code (requires ruff)
ruff check 01-foundations 02-system-architecture 03-model-adaptation 04-cloud-infrastructure 05-career-and-projects tests
```

---

## Code Standards & Invariants

1. **Curriculum Data Parity**: Whenever updating cloud services, fine-tuning methods, diagnostic gate scenarios, or portfolio projects in `src/data/*.ts`, keep the corresponding Python verification harness (`01-foundations/` through `05-career-and-projects/`) and `tests/curriculum.test.ts` synchronized.
2. **Strict TypeScript**: Code must pass `npm run typecheck` with zero errors under `"strict": true`.
3. **Zero External Python Runtime Dependencies**: The 5 curriculum verification scripts (`verify_*.py`) must remain runnable using only the Python 3 standard library.
4. **Static Export Compatibility**: Web routes and assets (`public/images/...`) must work cleanly both at root (`/`) and under the GitHub Pages base path (`/Learn-AI-ML`).
5. **No Secrets**: Never commit real API keys, tokens, or `.env` files.

---

## Pull Request Guidelines

1. **Branch Naming** (always branch off an up-to-date `main`):
   - `feat/<topic>` for new curriculum modules, simulators, or labs
   - `fix/<topic>` for bug fixes or data corrections
   - `chore/<topic>` for CI, Docker, dependencies, or tooling
   - `docs/<topic>` for documentation-only changes
2. **Commit Messages** — [Conventional Commits](https://www.conventionalcommits.org/):
   - Format: `<type>(<scope>): <imperative summary>` (e.g. `feat(fine-tuning): add QLoRA gate scenario`).
   - Types: `feat`, `fix`, `chore`, `docs`, `test`, `refactor`, `ci`, `perf`.
   - PRs are squash-merged; the PR title must follow the same format.
3. **Verification**:
   - Ensure `npm run typecheck`, `npm test`, `npm run build`, and `pytest -v` all exit `0`.
   - Complete the checklist in [`.github/PULL_REQUEST_TEMPLATE.md`](.github/PULL_REQUEST_TEMPLATE.md).
