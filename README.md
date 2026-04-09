```
         ██████╗ ██╗████████╗ ██████╗ ██╗  ██╗ ██████╗ ███████╗████████╗
        ██╔════╝ ██║╚══██╔══╝██╔════╝ ██║  ██║██╔═══██╗██╔════╝╚══██╔══╝
        ██║  ███╗██║   ██║   ██║  ███╗███████║██║   ██║███████╗   ██║   
        ██║   ██║██║   ██║   ██║   ██║██╔══██║██║   ██║╚════██║   ██║   
        ╚██████╔╝██║   ██║   ╚██████╔╝██║  ██║╚██████╔╝███████║   ██║   
         ╚═════╝ ╚═╝   ╚═╝    ╚═════╝ ╚═╝  ╚═╝ ╚═════╝ ╚══════╝   ╚═╝   
                    👻 Every abandoned project deserves a second life.
```

<p align="center">
  <strong>An AI agent that resurrects abandoned git repositories.</strong>
  <br />
  Built on the <a href="https://github.com/open-gitagent/gitagent">gitagent</a> standard | 
  Powered by <a href="https://github.com/open-gitagent/gitclaw">gitclaw</a> &amp; 
  <a href="https://github.com/open-gitagent/clawless">clawless</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/spec-gitagent%200.1.0-blue" alt="gitagent spec" />
  <img src="https://img.shields.io/badge/runtime-gitclaw-green" alt="gitclaw" />
  <img src="https://img.shields.io/badge/serverless-clawless-purple" alt="clawless" />
  <img src="https://img.shields.io/badge/model-claude--sonnet--4--5-orange" alt="model" />
  <img src="https://img.shields.io/badge/license-MIT-brightgreen" alt="license" />
</p>

---

## What is GitGhost?

GitGhost is an AI agent that diagnoses why a git repository was abandoned, modernizes its dependencies, generates missing tests, rewrites documentation, and creates a prioritized revival roadmap. It produces a complete `REVIVAL_REPORT.md` that any developer can follow to bring the project back to life. It conforms fully to the [open gitagent standard](https://github.com/open-gitagent/gitagent).

## The Problem

GitHub hosts **over 100 million repositories**, and a significant portion of them are abandoned. Research shows that [over 70% of open-source projects](https://arxiv.org/abs/2103.14716) are maintained by a single developer — and when that developer moves on, the project dies.

The symptoms are always the same:
- 📉 **Maintainer burnout**: Commit frequency drops to zero, issues pile up unanswered
- 🧟 **Dependency rot**: `npm audit` screams with CVEs, packages are deprecated or EOL
- 📭 **Documentation collapse**: README says "TODO" and inline comments don't exist
- 💔 **Broken builds**: CI has been red for months, nobody noticed because nobody's watching

These aren't just dusty repos — they're **utility libraries** still depended on by thousands, **CLI tools** people install daily, and **starter templates** tutorials still link to. They deserve better.

## How It Works

```
┌──────────┐    ┌─────────────┐    ┌──────────────┐    ┌───────────────┐    ┌──────────────┐    ┌─────────────┐
│ Dead Repo │───▶│ 1. Autopsy  │───▶│ 2. Dep Fix   │───▶│ 3. Tests Gen  │───▶│ 4. Docs Write│───▶│ 5. Roadmap  │
│           │    │             │    │              │    │               │    │              │    │             │
│ 💀        │    │ Diagnose    │    │ Modernize    │    │ Jest tests    │    │ README +     │    │ 10-15 GitHub│
│           │    │ cause of    │    │ deps, fix    │    │ for all       │    │ JSDoc for    │    │ Issues with │
│           │    │ death       │    │ CVEs         │    │ exports       │    │ all funcs    │    │ priority    │
└──────────┘    └─────────────┘    └──────────────┘    └───────────────┘    └──────────────┘    └─────────────┘
                       │                  │                   │                    │                   │
                       ▼                  ▼                   ▼                    ▼                   ▼
               DEATH_CERTIFICATE   DEPENDENCY_CHANGES   TEST_COVERAGE      Updated README     REVIVAL_ROADMAP
                    .md                 .md              _REPORT.md         + JSDoc comments     .md + .json
                                                                                                      │
                                                                                                      ▼
                                                                                              REVIVAL_REPORT.md
                                                                                              (Final Summary)
```

## Quickstart

```bash
# Clone GitGhost
git clone https://github.com/your-username/gitghost.git
cd gitghost

# Install dependencies
npm install

# Resurrect a dead repo
node index.js --target https://github.com/owner/dead-repo

# Run a single skill
node index.js --target https://github.com/owner/dead-repo --skill repo-autopsy

# Validate the agent
npx gitagent validate

# See agent info
npx gitagent info
```

## The 5 Skills

### 🔬 1. Repo Autopsy (`repo-autopsy`)
Performs forensic analysis of the repository to determine *why* it died. Analyzes commit velocity decline, dependency age, open issue ratios, contributor dropout, and documentation state. Classifies death into one of five categories (DEPENDENCY_ROT, MAINTAINER_BURNOUT, SCOPE_CREEP, BREAKING_API_CHANGES, DOCUMENTATION_COLLAPSE) and produces a structured `DEATH_CERTIFICATE.md`.

### 💊 2. Dependency Revival (`dependency-revival`)
Modernizes the dependency tree using the **minimum breaking upgrade path**. Runs security audits, detects zombie packages (0 downloads, unmaintained), resolves peer dependency conflicts, and produces `DEPENDENCY_CHANGES.md` with a table of every change, its reason, and risk level.

### 🧪 3. Test Resurrection (`test-resurrection`)
Generates missing unit tests by analyzing exported function signatures, JSDoc comments, and codebase usage patterns. Creates happy path, edge case, and error tests for every export. Uses Jest as default. Marks low-confidence tests with `NEEDS_HUMAN_REVIEW` comments. Produces `TEST_COVERAGE_REPORT.md`.

### 📖 4. Docs from the Dead (`docs-from-the-dead`)
Rewrites the README.md with all essential sections (What, Why, Install, Usage, Architecture, Contributing, Revival Notice). Adds JSDoc comments to every undocumented public function with `@param`, `@returns`, `@example`. Matches the tone of any existing documentation fragments.

### 🗺️ 5. Revival Roadmap (`revival-roadmap`)
Creates 10-15 prioritized GitHub Issues by mining existing open issues, unmerged PRs, and insights from previous skills. Uses an impact vs effort matrix with four priority levels (🔴 CRITICAL → ⚪ LOW). Outputs both human-readable `REVIVAL_ROADMAP.md` and machine-readable `github-issues.json` for the GitHub Issues API.

## Sample Output

Here's what `REVIVAL_REPORT.md` looks like after GitGhost processes a dead repo:

```markdown
# 👻 Revival Report

## Agent Information
- **Agent**: GitGhost v1.0.0
- **Date of Revival**: 2026-04-09T18:00:00.000Z
- **Target Repository**: https://github.com/example/dead-lib

## Death Classification
- **Cause of Death**: DEPENDENCY_ROT

## Revival Summary

### What GitGhost Did
GitGhost performed a comprehensive revival of **dead-lib**. The agent 
executed 5 skills successfully, analyzing the repository's health, 
modernizing 12 dependencies (3 major upgrades, 2 CVE fixes), generating 
47 unit tests across 8 modules, reconstructing the README with full 
installation and usage docs, and creating 13 prioritized GitHub Issues.

### Statistics
| Metric              | Count |
|---------------------|-------|
| Skills Executed     | 5     |
| Dependencies Updated| 12    |
| Tests Generated     | 47    |
| Docs Written        | 9     |
| Roadmap Issues      | 13    |
| CVEs Fixed          | 2     |
| NEEDS_HUMAN_REVIEW  | 5     |
```

## Judging Alignment

| Criterion | Weight | How GitGhost Excels |
|-----------|--------|---------------------|
| **Agent Quality** | 30% | Rich SOUL.md with forensic archaeologist identity. Strict RULES.md with 7 must-always and 7 must-never constraints. Handles edge cases (no tests, no docs, broken deps). Transparent uncertainty marking with NEEDS_HUMAN_REVIEW. |
| **Skill Design** | 25% | 5 specialized skills with clear separation of concerns. Each produces a structured artifact. Skills chain naturally: autopsy → deps → tests → docs → roadmap. Complete YAML frontmatter with allowed-tools declarations. |
| **Working Demo** | 25% | Runs against any public GitHub repo. Produces 6+ markdown artifacts. CLI with `--target` flag for instant execution. Full validation with `npx gitagent validate`. |
| **Creativity** | 20% | Forensic "death certificate" concept. Five-category death classification system. Impact vs effort prioritization matrix. Tone-matching documentation generation. Machine-readable GitHub Issues export. The entire concept of "digital archaeology" for code. |

## Built With

- **[gitagent](https://github.com/open-gitagent/gitagent)** — Open standard for AI coding agents
- **[gitclaw](https://github.com/open-gitagent/gitclaw)** — Runtime SDK for gitagent agents
- **[clawless](https://github.com/open-gitagent/clawless)** — Serverless runtime (WebContainer compatible)
- **[GitHub REST API v3](https://docs.github.com/en/rest)** — Repository analysis (no auth needed)
- **[Claude Sonnet](https://anthropic.com)** — Preferred AI model

## Project Structure

```
gitghost/
├── agent.yaml                    # gitagent manifest (spec 0.1.0)
├── SOUL.md                       # Agent identity & personality
├── RULES.md                      # Hard constraints
├── README.md                     # This file
├── REVIVAL_REPORT_TEMPLATE.md    # Template for revival reports
├── package.json                  # npm package definition
├── index.js                      # gitclaw entry point
├── skills/
│   ├── repo-autopsy/             # Diagnose cause of death
│   │   └── SKILL.md
│   ├── dependency-revival/       # Modernize dependency tree
│   │   └── SKILL.md
│   ├── test-resurrection/        # Generate missing tests
│   │   └── SKILL.md
│   ├── docs-from-the-dead/       # Rewrite README & JSDoc
│   │   └── SKILL.md
│   └── revival-roadmap/          # Create issue roadmap
│       └── SKILL.md
├── tools/
│   ├── github-fetch.yaml         # GitHub API tool
│   ├── fs-read.yaml              # File read tool
│   └── fs-write.yaml             # File write tool
└── DEMO_SCRIPT.md                # Hackathon demo instructions
```

## License

MIT © 2026 GitGhost

---

> 👻 *Every abandoned project deserves a second life.*
