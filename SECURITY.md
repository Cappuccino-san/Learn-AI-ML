# Security Policy & Vulnerability Reporting

## Supported Versions

Only the active release line on `main` receives security updates and dependency patches:

| Version | Supported          | Severity Classes Accepted |
| ------- | ------------------ | ------------------------- |
| 1.x     | :white_check_mark: | Critical, High, Medium    |
| < 1.0   | :x:                | None (End of Life)        |

---

## Reporting a Vulnerability

If you discover a security vulnerability in the **AI & LLM Engineering Education Center** web application, curriculum verification harnesses, or CI/CD workflows, please **do not open a public GitHub issue**.

### Coordinated Disclosure Procedure

1. **Private Reporting Channel**:
   - Use **GitHub Private Vulnerability Reporting** (`Security` -> `Advisories` -> `Report a vulnerability` on [Cappuccino-san/Learn-AI-ML](https://github.com/Cappuccino-san/Learn-AI-ML/security/advisories/new)), or contact the repository maintainer via their GitHub profile (`@Cappuccino-san`).
   - Subject: `[SECURITY] Learn-AI-ML - <Component> - <Brief Summary>`

2. **Required Information in Report**:
   - **Component Affected**: e.g. `src/` (Next.js App Router UI), `01-foundations/` through `05-career-and-projects/` (Python verification harnesses), `Dockerfile`, or `.github/workflows/`.
   - **Vulnerability Class**: XSS / DOM injection, dependency CVE, container privilege escalation, or CI workflow injection.
   - **Reproduction Steps**: Minimal proof-of-concept steps, affected route or script, and observed vs. expected behavior.
   - **Suggested Remediation**: Optional patch or mitigation recommendation.

3. **Response SLAs**:
   - **Initial Acknowledgement**: Within 48 hours.
   - **Triage & Severity Assessment**: Within 5 business days.
   - **Remediation & Patch Release**: Within 7 business days for Critical/High findings; within 30 days for Medium findings.

4. **Public Disclosure**:
   - Coordinated disclosure occurs after a fix is merged and released.
   - Reporter credit is provided in release notes unless anonymity is requested.

---

## Secure Engineering Practices

- **Automated Secret Scanning**: Full git-history Gitleaks scans execute on every push and pull request in `.github/workflows/ci.yml`, reinforced locally by `.pre-commit-config.yaml`.
- **Automated Dependency Updates**: Dependabot monitors `npm`, `github-actions`, and `docker` ecosystems weekly.
- **Least-Privilege Containers**: Production Docker images run under a non-root `nextjs` user with multi-stage builds excluding development artifacts and secrets.
- **Zero-Secret Static Architecture**: The education center runs client-side with zero required API keys or server-side secrets.
