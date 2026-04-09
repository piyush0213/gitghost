# Revival Report

## Agent Information
- **Agent**: GitGhost v{{version}}
- **Date of Revival**: {{date}}
- **Target Repository**: {{repo_url}}

## Death Classification
- **Cause of Death**: {{cause_of_death}}
- **Contributing Factors**: {{contributing_factors}}
- **Prognosis**: {{prognosis}}

## Revival Summary

### What GitGhost Did
{{summary_paragraph}}

### Statistics
| Metric | Count |
|--------|-------|
| Files Modified | {{files_modified}} |
| Dependencies Updated | {{deps_updated}} |
| Tests Generated | {{tests_generated}} |
| Docs Written/Updated | {{docs_written}} |
| Roadmap Issues Created | {{issues_created}} |

## Files Changed

| File | Action | Reason |
|------|--------|--------|
{{#each files}}
| `{{this.path}}` | {{this.action}} | {{this.reason}} |
{{/each}}

## Dependency Changes

| Package | Old Version | New Version | Reason |
|---------|-------------|-------------|--------|
{{#each deps}}
| {{this.name}} | {{this.old}} | {{this.new}} | {{this.reason}} |
{{/each}}

## Generated Tests

| Test File | Functions Covered | Confidence | NEEDS_HUMAN_REVIEW |
|-----------|-------------------|------------|-------------------|
{{#each tests}}
| `{{this.file}}` | {{this.functions}} | {{this.confidence}} | {{this.review_count}} |
{{/each}}

## Revival Roadmap Summary
See `REVIVAL_ROADMAP.md` for the full breakdown of {{issues_created}} prioritized issues.

| Priority | Count |
|----------|-------|
| 🔴 CRITICAL | {{critical_count}} |
| 🟡 HIGH | {{high_count}} |
| 🟢 MEDIUM | {{medium_count}} |
| ⚪ LOW | {{low_count}} |

---

> 👻 *Revived by [GitGhost](https://github.com/open-gitagent/gitagent) — Every abandoned project deserves a second life.*
