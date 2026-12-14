## Summary

<!-- What does this PR do and why? Title must follow `<type>(<scope>): <imperative summary>`. -->

Closes #

## Changes

- 
- 

## Verification / Tests

| Component | Command | Result |
| :--- | :--- | :--- |
| TypeScript typecheck | `npm run typecheck` | [ ] Pass |
| Curriculum & search unit tests | `npm test` | [ ] Pass |
| Next.js production build | `npm run build` | [ ] Pass |
| Python pytest suite | `python -m pytest -v` | [ ] Pass |
| Python harnesses (01–05) | `python 01-foundations/verify_foundations.py` … | [ ] Pass |
| Docker build *(if applicable)* | `docker compose build` | [ ] Pass |

## Checklist

- [ ] Branch follows `feat/`, `fix/`, `chore/`, or `docs/<topic>` off `main`.
- [ ] Commits follow Conventional Commits (`<type>(<scope>): <imperative summary>`).
- [ ] No secrets, tokens, or `.env` files are included in the diff.
- [ ] `src/data/*.ts` changes stay in parity with the Python harnesses.
- [ ] Static assets work at `/` and under `/Learn-AI-ML` (GitHub Pages).
- [ ] Docs (README / CONTRIBUTING) updated if behavior changed.
