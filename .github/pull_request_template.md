## Summary of Changes

Provide a concise overview of the motivation, changes introduced, and impact on the **AI & LLM Engineering Education Center**.

### Type of Change
- [ ] :bug: Bug fix (non-breaking change fixing an issue)
- [ ] :sparkles: New feature (new simulator, curriculum module, or verification check)
- [ ] :zap: Performance or accessibility improvement
- [ ] :books: Documentation or community standards update
- [ ] :hammer_and_wrench: Build, Docker, GitHub Pages, or CI/CD automation

---

## Multi-Stack Verification Checklist

Run all checks locally before requesting review:

| Component | Verification Command | Result |
| :--- | :--- | :--- |
| **TypeScript Typecheck** | `npm run typecheck` | [ ] Pass |
| **Curriculum & Search Unit Tests** | `npm test` | [ ] Pass |
| **Next.js Production Build** | `npm run build` | [ ] Pass |
| **Python Pytest Suite** | `python -m pytest -v` | [ ] Pass |
| **Python Curriculum Harnesses** | `python 01-foundations/verify_foundations.py` (01–05) | [ ] Pass |
| **Docker Compose Build** *(if applicable)* | `docker compose build` | [ ] Pass |

---

## Quality & Security Checks

- [ ] No real secrets, tokens, or `.env` files are included in the diff.
- [ ] Changes in `src/data/*.ts` stay synchronized with the Python verification harnesses (`01-foundations/` – `05-career-and-projects/`).
- [ ] Static asset links work cleanly both at root (`/`) and under `/Learn-AI-ML` (GitHub Pages).

---

## Related Issues

Closes #
