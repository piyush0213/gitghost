---
name: dependency-revival
description: "Modernizes the dependency tree of a dead repository. Reads 
  package.json (Node) or requirements.txt (Python-style if transpiled to Node). 
  Identifies deprecated, vulnerable, and unmaintained packages. Resolves the 
  minimum breaking upgrade path. Writes DEPENDENCY_CHANGES.md explaining every 
  bump with its reason and any breaking change warnings."
allowed-tools: Bash Read Write
---

# Dependency Revival

## Purpose
Modernize the dependency tree of a dead repository using the minimum breaking 
upgrade path. Identify deprecated, vulnerable, and unmaintained packages. 
Produce a detailed DEPENDENCY_CHANGES.md explaining every change.

## Procedure

### Step 1: Audit Current Dependencies

Read `package.json` and run:

```bash
npm outdated --json 2>/dev/null
```

Parse the JSON output. Each entry contains:
- `current`: currently installed version
- `wanted`: max version satisfying the semver range in package.json
- `latest`: latest published version on npm
- `type`: "dependencies" or "devDependencies"

Create a list of all dependencies with their current, wanted, and latest versions.

### Step 2: Run Security Audit

```bash
npm audit --json 2>/dev/null
```

Parse the JSON to extract:
- Each vulnerability's `severity` (info, low, moderate, high, critical)
- The `cvss` score if available
- The affected package name and version range
- The recommended fix version

Prioritize any vulnerability with CVSS score >= 7.0 as requiring immediate action.

### Step 3: Apply Upgrade Decision Logic

For each outdated dependency, apply this decision tree:

```
IF patch update available (e.g., 1.0.0 → 1.0.1):
  → ALWAYS apply patch. Reason: "Security/bug fix"
  
ELSE IF minor update available (e.g., 1.0.0 → 1.1.0):
  → Apply minor ONLY IF:
    - There is a known CVE in the current version, OR
    - The current version is explicitly deprecated on npm
  → Reason: "CVE fix" or "Deprecated version"
  
ELSE IF major update available (e.g., 1.0.0 → 2.0.0):
  → Apply major ONLY IF:
    - The package is End of Life (EOL), OR
    - There is a CVE with CVSS score >= 7.0
  → ⚠️ WARNING: Flag as breaking change
  → Reason: "Package EOL" or "Critical CVE (CVSS X.X)"
  
ELSE:
  → Keep current version
  → Reason: "No actionable update"
```

### Step 4: Handle Peer Dependency Conflicts

After determining the upgrade plan, check for peer dependency conflicts:

```bash
npm install --dry-run 2>&1
```

If peer dependency errors occur:
1. First, try to resolve by adjusting version ranges
2. If unresolvable, use `--legacy-peer-deps` as a **last resort**
3. Add a ⚠️ WARNING in the output:
   ```
   ⚠️ WARNING: Used --legacy-peer-deps to resolve conflicts between 
   [package-a]@[version] and [package-b]@[version]. Manual verification 
   of compatibility is recommended.
   ```

### Step 5: Detect Zombie Packages

For each dependency, check if it's a "zombie" — a package that is effectively dead:

Indicators of a zombie package:
- Last publish date on npm is >2 years ago
- Weekly downloads are <100
- GitHub repo (if linked) has no commits in >2 years
- Marked as deprecated on npm

For each zombie package found:
1. Identify a modern alternative (e.g., `request` → `node-fetch` or `undici`)
2. Note the migration effort (S/M/L)
3. Flag it in the dependency changes table

### Step 6: Write DEPENDENCY_CHANGES.md

Create the output file with this structure:

```markdown
# 🔧 Dependency Changes

## Summary
- **Total Dependencies**: [N]
- **Updated**: [N]
- **Major Upgrades**: [N] ⚠️
- **Security Fixes**: [N]
- **Zombie Packages Found**: [N]

## Changes

| Package | Old Version | New Version | Reason | Breaking Change? | Risk Level |
|---------|-------------|-------------|--------|-----------------|------------|
| [name]  | [old]       | [new]       | [why]  | Yes/No          | Low/Med/High |

## Security Fixes

| Package | CVE ID | Severity | CVSS | Fixed In |
|---------|--------|----------|------|----------|
| [name]  | [CVE]  | [level]  | [score] | [version] |

## Zombie Packages

| Package | Last Published | Weekly Downloads | Recommended Alternative | Migration Effort |
|---------|---------------|-----------------|------------------------|-----------------|
| [name]  | [date]        | [count]         | [alternative]          | S/M/L           |

## Peer Dependency Notes
[Any peer dependency conflicts and how they were resolved]

## Post-Update Verification
Run the following commands to verify the updates work:
\`\`\`bash
npm install
npm test
npm run build  # if build script exists
\`\`\`
```

### Step 7: Apply Changes

1. Update `package.json` with the new version numbers
2. Do NOT run `npm install` — leave that for the user
3. Add a comment at the top of `package.json`:
   ```
   // Revived by GitGhost — [ISO date]
   ```

Note: Since JSON doesn't support comments, add the revival credit as a 
`_revivalCredit` field in package.json instead:
```json
{
  "_revivalCredit": "Revived by GitGhost — 2024-01-15T00:00:00Z",
  ...
}
```
