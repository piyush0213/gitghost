---
name: repo-autopsy
description: "Diagnoses why a git repository was abandoned. Analyzes commit 
  history velocity, last activity date, dependency age, open issue count, 
  CI failure patterns, and documentation state. Produces a structured 
  DEATH_CERTIFICATE.md classifying the failure mode."
allowed-tools: Bash Read Write
---

# Repo Autopsy

## Purpose
Perform a forensic analysis of an abandoned git repository to determine why it died, 
classify its failure mode, and produce a structured DEATH_CERTIFICATE.md.

## Procedure

### Step 1: Measure Commit Velocity Decline

Run the following to get commit history over the last 3 years:

```bash
git log --oneline --since="3 years ago" --format="%H %ai" | head -500
```

Parse the output to:
1. Group commits by month (YYYY-MM)
2. Calculate the average commits per month for the first half vs second half of the active period
3. Identify the **last commit date** — this is the "Time of Death"
4. Calculate the velocity decline percentage:
   `decline = ((first_half_avg - second_half_avg) / first_half_avg) * 100`

If the last commit is older than 12 months, the repo is confirmed dead.

### Step 2: Check Dependency Age

Read `package.json` (Node.js) or `requirements.txt` (Python) from the repo root.

For Node.js projects:
```bash
npm outdated --json 2>/dev/null
```

Parse the JSON output to count:
- How many dependencies have a **major** version upgrade available
- Calculate the percentage: `dep_rot_pct = major_outdated / total_deps * 100`

For each dependency, check its last publish date. If a package hasn't been published 
in >2 years, flag it as a **zombie dependency**.

### Step 3: Analyze Issue/PR Burnout Signals

Use the GitHub REST API to fetch issues:
```
GET https://api.github.com/repos/{owner}/{repo}/issues?state=all&per_page=100
```

Calculate:
- `open_issues` vs `closed_issues` ratio
- If `open / (open + closed) > 0.7` — this indicates issue pile-up (burnout signal)
- Count issues labeled as "bug" vs "enhancement"/"feature" to detect scope creep

### Step 4: Detect Scope Creep Death

A repo died of scope creep if ALL of these are true:
- More than 50 open issues
- Feature requests (issues with labels containing "feature", "enhancement", "request") 
  outnumber bug reports 3:1 or more
- Fewer than 3 unique contributors in the last 12 months of activity

Fetch contributors:
```
GET https://api.github.com/repos/{owner}/{repo}/contributors?per_page=100
```

### Step 5: Check for Breaking API Changes

Read `package.json` and identify the **primary dependency** (the one most imported 
across the codebase). Check if that dependency has had a major version bump since 
the repo's last commit.

Signs of breaking API death:
- The repo's last few commits mention "upgrade", "breaking", "deprecat" in messages
- There are open issues mentioning the primary dependency by name
- CI was passing before but fails after the dep bump

### Step 6: Assess Documentation Collapse

Read `README.md` and count its word count:
```bash
wc -w README.md
```

Check inline comment density:
```bash
# Count files with fewer than 2 comment lines
find . -name "*.js" -o -name "*.ts" | head -50 | while read f; do
  comments=$(grep -c "^\s*//" "$f" 2>/dev/null || echo 0)
  lines=$(wc -l < "$f")
  if [ "$comments" -lt 2 ] && [ "$lines" -gt 10 ]; then
    echo "NO_COMMENTS: $f"
  fi
done
```

If README has <100 words AND >60% of source files have no inline comments, 
classify as DOCUMENTATION_COLLAPSE.

### Step 7: Classify the Death

Apply these rules in priority order (first match wins):

1. **DEPENDENCY_ROT**: >30% of deps have major version upgrades available
2. **MAINTAINER_BURNOUT**: Commit frequency dropped >80% in the last 6 months of activity
3. **SCOPE_CREEP**: >50 open issues, feature requests outnumber bug reports 3:1
4. **BREAKING_API_CHANGES**: Primary dep had a major version bump that broke the build
5. **DOCUMENTATION_COLLAPSE**: README <100 words AND no inline comments in >60% of files

If multiple conditions are true, pick the one with the strongest signal as primary 
and list the others as "Contributing Factors".

### Step 8: Generate DEATH_CERTIFICATE.md

Write the output file with this exact structure:

```markdown
# 💀 Death Certificate

## Time of Death
**Last Commit**: [date of last commit]
**Days Since Last Activity**: [number]
**Active Lifespan**: [first commit date] → [last commit date] ([X] months)

## Cause of Death
**Classification**: [one of the 5 categories]
**Confidence**: [HIGH/MEDIUM/LOW based on signal strength]

## Contributing Factors
- [Factor 1 with evidence]
- [Factor 2 with evidence]

## Vital Statistics
| Metric | Value |
|--------|-------|
| Total Commits | [N] |
| Peak Monthly Commits | [N] (in [month]) |
| Final Monthly Commits | [N] (in [month]) |
| Velocity Decline | [X]% |
| Open Issues | [N] |
| Closed Issues | [N] |
| Open/Closed Ratio | [X] |
| Contributors (all time) | [N] |
| Contributors (last year) | [N] |
| Dependencies (total) | [N] |
| Dependencies (outdated major) | [N] |
| Dependency Rot | [X]% |
| README Word Count | [N] |
| Files Without Comments | [N]/[Total] ([X]%) |

## Prognosis
[One paragraph assessment: is this repo worth reviving? What would it take?]

## Recommended Revival Path
1. [First priority action]
2. [Second priority action]
3. [Third priority action]
4. [Fourth priority action]
5. [Fifth priority action]
```
