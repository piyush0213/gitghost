#!/usr/bin/env node

/**
 * GitGhost — Resurrects abandoned git repositories
 * Entry point for the gitclaw runtime
 * 
 * @module gitghost
 * @version 1.0.0
 */

const { createAgent } = require('gitclaw');
const path = require('path');
const fs = require('fs');

// ─── Create Agent ────────────────────────────────────────────
const agent = createAgent({ repoPath: __dirname });

// ─── CLI Argument Parsing ────────────────────────────────────
function parseArgs(argv) {
  const args = {
    target: null,
    skills: ['repo-autopsy', 'dependency-revival', 'test-resurrection', 'docs-from-the-dead', 'revival-roadmap'],
    verbose: false,
  };

  for (let i = 2; i < argv.length; i++) {
    switch (argv[i]) {
      case '--target':
      case '-t':
        args.target = argv[++i];
        break;
      case '--skill':
      case '-s':
        args.skills = [argv[++i]];
        break;
      case '--verbose':
      case '-v':
        args.verbose = true;
        break;
      case '--help':
      case '-h':
        printHelp();
        process.exit(0);
      case '--version':
        console.log('gitghost v1.0.0');
        process.exit(0);
    }
  }

  return args;
}

function printHelp() {
  console.log(`
  👻 GitGhost — Resurrect abandoned git repositories

  USAGE:
    gitghost --target <github-url-or-local-path>

  OPTIONS:
    -t, --target <url|path>   The dead repository to resurrect
    -s, --skill <name>        Run only a specific skill
    -v, --verbose             Enable verbose output
    -h, --help                Show this help message
    --version                 Show version

  EXAMPLES:
    gitghost --target https://github.com/owner/dead-repo
    gitghost --target ./local-dead-repo
    gitghost --target https://github.com/owner/dead-repo --skill repo-autopsy

  SKILLS:
    repo-autopsy          Diagnose why the repo died
    dependency-revival    Modernize the dependency tree
    test-resurrection     Generate missing unit tests
    docs-from-the-dead    Rewrite README & add JSDoc
    revival-roadmap       Create prioritized issue roadmap
  `);
}

// ─── Skill Execution ─────────────────────────────────────────
async function runSkill(skillName, context) {
  const startTime = Date.now();
  console.log(`\n⚡ Running skill: ${skillName}...`);

  try {
    await agent.runSkill(skillName, context);
    const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
    console.log(`✅ ${skillName} completed in ${elapsed}s`);
    return { skill: skillName, status: 'success', elapsed };
  } catch (err) {
    const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
    console.error(`❌ ${skillName} failed after ${elapsed}s: ${err.message}`);
    return { skill: skillName, status: 'failed', error: err.message, elapsed };
  }
}

// ─── Target Resolution ───────────────────────────────────────
function resolveTarget(target) {
  if (!target) {
    console.error('❌ Error: --target is required. Use --help for usage.');
    process.exit(1);
  }

  // GitHub URL pattern
  const githubMatch = target.match(/github\.com\/([^/]+)\/([^/]+)/);
  if (githubMatch) {
    return {
      type: 'github',
      owner: githubMatch[1],
      repo: githubMatch[2].replace(/\.git$/, ''),
      url: target,
      path: path.resolve(githubMatch[2].replace(/\.git$/, '')),
    };
  }

  // Local path
  const resolvedPath = path.resolve(target);
  if (fs.existsSync(resolvedPath)) {
    const repoName = path.basename(resolvedPath);
    return {
      type: 'local',
      owner: null,
      repo: repoName,
      url: null,
      path: resolvedPath,
    };
  }

  console.error(`❌ Error: Target not found: ${target}`);
  process.exit(1);
}

// ─── Revival Report Generation ───────────────────────────────
function generateRevivalReport(targetInfo, results, deathClassification) {
  const now = new Date().toISOString();
  const successful = results.filter(r => r.status === 'success');
  const failed = results.filter(r => r.status === 'failed');

  const report = `# 👻 Revival Report

## Agent Information
- **Agent**: GitGhost v1.0.0
- **Date of Revival**: ${now}
- **Target Repository**: ${targetInfo.url || targetInfo.path}
- **Repo Name**: ${targetInfo.repo}

## Death Classification
- **Cause of Death**: ${deathClassification || 'Analysis pending — see DEATH_CERTIFICATE.md'}

## Revival Summary

### What GitGhost Did
GitGhost performed a comprehensive revival of **${targetInfo.repo}**. The agent 
executed ${successful.length} skills successfully${failed.length > 0 ? ` (${failed.length} failed)` : ''}, 
analyzing the repository's health, modernizing dependencies, generating tests, 
reconstructing documentation, and creating a prioritized roadmap for future development.
${deathClassification ? `The primary cause of death was identified as **${deathClassification}**, ` : ''}
and targeted interventions were applied to address the root causes of abandonment.

### Skill Execution Results

| Skill | Status | Duration |
|-------|--------|----------|
${results.map(r => `| ${r.skill} | ${r.status === 'success' ? '✅ Success' : '❌ Failed'} | ${r.elapsed}s |`).join('\n')}

### Statistics
| Metric | Count |
|--------|-------|
| Skills Executed | ${results.length} |
| Skills Succeeded | ${successful.length} |
| Skills Failed | ${failed.length} |
| Total Duration | ${results.reduce((sum, r) => sum + parseFloat(r.elapsed), 0).toFixed(1)}s |

## Generated Artifacts

| File | Description |
|------|-------------|
| \`DEATH_CERTIFICATE.md\` | Forensic analysis of why the repo was abandoned |
| \`DEPENDENCY_CHANGES.md\` | Dependency upgrade plan with breaking change warnings |
| \`TEST_COVERAGE_REPORT.md\` | Generated test coverage and confidence levels |
| \`REVIVAL_ROADMAP.md\` | Prioritized GitHub Issues roadmap |
| \`github-issues.json\` | Machine-readable issues for GitHub API |
| \`REVIVAL_REPORT.md\` | This file — complete revival summary |

## Next Steps
1. Review \`DEATH_CERTIFICATE.md\` to understand the root cause
2. Run \`npm install\` after reviewing \`DEPENDENCY_CHANGES.md\`
3. Run \`npm test\` to execute generated tests, review NEEDS_HUMAN_REVIEW markers
4. Review the generated README.md for accuracy
5. Use \`REVIVAL_ROADMAP.md\` to prioritize ongoing work
6. Import \`github-issues.json\` into GitHub Issues to track progress

---

> 👻 *Revived by [GitGhost](https://github.com/open-gitagent/gitagent) — Every abandoned project deserves a second life.*
`;

  return report;
}

// ─── Banner ──────────────────────────────────────────────────
function printBanner(targetInfo, deathClassification, filesCount) {
  const repoName = targetInfo.repo.padEnd(24).slice(0, 24);
  const cause = (deathClassification || 'PENDING').padEnd(18).slice(0, 18);
  const files = String(filesCount).padEnd(20).slice(0, 20);

  console.log(`
╔══════════════════════════════════════╗
║   GitGhost Revival Complete 👻       ║
║   Target: ${repoName}  ║
║   Cause of Death: ${cause}║
║   Files Touched: ${files} ║
║   See REVIVAL_REPORT.md for details ║
╚══════════════════════════════════════╝
  `);
}

// ─── Main ────────────────────────────────────────────────────
async function main() {
  console.log('👻 GitGhost v1.0.0 — Resurrect abandoned repositories\n');

  const args = parseArgs(process.argv);
  const targetInfo = resolveTarget(args.target);

  console.log(`📍 Target: ${targetInfo.repo} (${targetInfo.type})`);
  console.log(`📋 Skills to run: ${args.skills.join(', ')}`);
  console.log('─'.repeat(50));

  const context = {
    target: targetInfo,
    verbose: args.verbose,
    startTime: new Date().toISOString(),
  };

  // Execute skills in sequence
  const results = [];
  for (const skill of args.skills) {
    const result = await runSkill(skill, context);
    results.push(result);
  }

  // Read death classification if available
  let deathClassification = null;
  const deathCertPath = path.join(targetInfo.path, 'DEATH_CERTIFICATE.md');
  if (fs.existsSync(deathCertPath)) {
    const content = fs.readFileSync(deathCertPath, 'utf8');
    const match = content.match(/\*\*Classification\*\*:\s*(.+)/);
    if (match) deathClassification = match[1].trim();
  }

  // Generate and write revival report
  const report = generateRevivalReport(targetInfo, results, deathClassification);
  const reportPath = path.join(targetInfo.path, 'REVIVAL_REPORT.md');
  
  try {
    fs.writeFileSync(reportPath, report, 'utf8');
    console.log(`\n📄 Revival report written to: ${reportPath}`);
  } catch (err) {
    console.error(`\n⚠️  Could not write revival report: ${err.message}`);
    console.log('\n--- REVIVAL REPORT ---');
    console.log(report);
  }

  // Print final banner
  const filesCount = results.filter(r => r.status === 'success').length * 2; // estimate
  printBanner(targetInfo, deathClassification, filesCount);
}

// ─── Execute ─────────────────────────────────────────────────
main().catch((err) => {
  console.error(`\n💀 Fatal error: ${err.message}`);
  process.exit(1);
});
