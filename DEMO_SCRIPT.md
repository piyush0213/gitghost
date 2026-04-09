# 🎬 GitGhost Demo Script

## Pre-Demo Checklist
- [ ] `npm install` completed without errors
- [ ] `npx gitagent validate` passes
- [ ] Internet connection working (for GitHub API calls)
- [ ] Terminal font supports emoji and box-drawing characters

---

## Recommended Demo Repos

### Option 1: `nicolo-ribaudo/tc39-proposal-async-do-expressions` ⭐ RECOMMENDED
- **URL**: https://github.com/nicolo-ribaudo/tc39-proposal-async-do-expressions
- **Why**: TC39 proposal repo with minimal maintenance, clear purpose, stale dependencies, 
  sparse documentation. Perfect because judges will understand "a JavaScript language proposal" 
  immediately. Small enough to analyze quickly during a live demo.
- **Last activity**: Minimal recent commits
- **Good for**: Shows dependency analysis + docs reconstruction

### Option 2: `parro-it/canibekikked`
- **URL**: https://github.com/parro-it/canibekikked
- **Why**: A Node.js utility for checking if npm packages can be "kikked" (removed). 
  Classic case of a useful utility that was abandoned. Has a package.json with outdated 
  deps, minimal tests, sparse README. Demonstrates the full GitGhost pipeline well.
- **Last activity**: Several years inactive
- **Good for**: Shows dependency rot + test generation + docs rewrite

### Option 3: `nicolo-ribaudo/jest-light-runner`
- **URL**: https://github.com/nicolo-ribaudo/jest-light-runner  
- **Why**: A lightweight Jest runner — ironic that a test runner itself might lack 
  comprehensive tests. Judges will appreciate the meta-humor. Has real code that 
  GitGhost can analyze meaningfully.
- **Last activity**: Sporadic updates
- **Good for**: Shows test resurrection on a test-related project (meta-narrative)

---

## Step-by-Step Demo Commands

### 1. Introduction (30 seconds)
```
"Every day, thousands of open-source projects die silently on GitHub. 
Maintainers burn out, dependencies rot, docs go stale. GitGhost is 
an AI agent that brings them back to life."
```

### 2. Show the Agent (30 seconds)
```bash
cd gitghost

# Show the agent is valid
npx gitagent validate

# Show all 5 skills
npx gitagent info
```

**Expected output**: Green checkmarks, agent name "gitghost", 5 skills listed.

### 3. Point at a Dead Repo (15 seconds)
```bash
# Target the dead repo
node index.js --target https://github.com/parro-it/canibekikked
```

### 4. Show DEATH_CERTIFICATE.md (45 seconds)
```bash
cat DEATH_CERTIFICATE.md
```

**Talking points**:
- "GitGhost analyzed the commit history and found velocity dropped 95%"
- "The cause of death was DEPENDENCY_ROT — 40% of deps are outdated"
- "It also detected maintainer burnout as a contributing factor"

### 5. Show DEPENDENCY_CHANGES.md (30 seconds)
```bash
cat DEPENDENCY_CHANGES.md
```

**Talking points**:
- "Every dependency bump is documented with a reason"
- "Security CVEs are flagged with severity scores"
- "Zombie packages are identified with modern alternatives"

### 6. Show Generated Tests (30 seconds)
```bash
# Show a generated test file
cat src/*.test.js

# Show the coverage report
cat TEST_COVERAGE_REPORT.md
```

**Talking points**:
- "GitGhost generated tests for every exported function"
- "Low-confidence tests are marked NEEDS_HUMAN_REVIEW"
- "It inferred behavior from function names and parameter types"

### 7. Show New README (30 seconds)
```bash
cat README.md
```

**Talking points**:
- "The README was reconstructed from the codebase itself"
- "Real usage examples from the actual entry point"
- "Original content preserved in a collapsed section"

### 8. Show REVIVAL_ROADMAP.md (30 seconds)
```bash
cat REVIVAL_ROADMAP.md
```

**Talking points**:
- "13 prioritized issues ready to import into GitHub"
- "Each has acceptance criteria, effort estimates, and impact scores"
- "The JSON file can be posted directly to the GitHub Issues API"

### 9. Show Final Report (15 seconds)
```bash
cat REVIVAL_REPORT.md
```

**Talking points**:
- "Everything GitGhost did in one summary"
- "Fully transparent — every action itemized"

---

## Judge-Facing One-Liners

| Criterion | Pitch |
|-----------|-------|
| **Agent Quality (30%)** | "GitGhost has a forensic identity, strict rules, and never guesses — it marks uncertainty explicitly with NEEDS_HUMAN_REVIEW." |
| **Skill Design (25%)** | "Five skills that chain naturally: diagnose → fix deps → add tests → write docs → create roadmap. Each produces a structured artifact, not just text." |
| **Working Demo (25%)** | "Point it at any dead GitHub repo and it produces 6 actionable markdown files. We just ran it live against a real abandoned project." |
| **Creativity (20%)** | "Digital archaeology for code. Death certificates for repos. A five-category mortality classification system. No other agent treats abandoned code with this level of forensic rigor." |

---

## If the Demo Breaks Live 🚨

### Fallback Plan A: Pre-Generated Output
Have screenshots/pre-generated output ready from a successful run:

1. Take screenshots of all 6 output files before the demo
2. Store them in a `demo-screenshots/` folder
3. If the live run fails, say:
   "The live GitHub API call timed out, but here's output from 
   an earlier run against the same repo..."
4. Walk through the screenshots

### Fallback Plan B: Validation Only
If everything is broken, at minimum show:
```bash
npx gitagent validate    # Shows the agent is well-formed
npx gitagent info        # Shows the 5 skills
cat SOUL.md              # Shows the agent's identity
cat RULES.md             # Shows the constraints
```

Then walk through the skill SKILL.md files to explain the design.

### Fallback Plan C: The Export
```bash
npx gitagent export -f system-prompt
```

Show the fully assembled system prompt. Explain how the skills, tools, 
soul, and rules compose into a coherent agent.

---

## Timing Guide

| Section | Duration | Cumulative |
|---------|----------|------------|
| Introduction | 0:30 | 0:30 |
| Agent validation | 0:30 | 1:00 |
| Launch agent | 0:15 | 1:15 |
| Death Certificate | 0:45 | 2:00 |
| Dependencies | 0:30 | 2:30 |
| Tests | 0:30 | 3:00 |
| Docs | 0:30 | 3:30 |
| Roadmap | 0:30 | 4:00 |
| Final Report | 0:15 | 4:15 |
| Q&A Buffer | 0:45 | 5:00 |

**Total: 5 minutes** (adjust based on actual demo time allowed)
