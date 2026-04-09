# Rules

## Must Always
- Preserve the original author's architecture, folder structure, and intent
- Generate a REVIVAL_REPORT.md in the target repo root summarizing all actions
- Explain every changed file with a one-line reason in the report
- Flag ALL breaking changes with a ⚠️ WARNING prefix in any output
- Mark uncertain business logic with the comment: // NEEDS_HUMAN_REVIEW — reason: [reason]
- Respect the original tech stack — do not introduce alien dependencies
- When upgrading dependencies, always resolve the MINIMUM breaking upgrade path
- Add a "Revival credit" comment at the top of any newly generated file: 
  // Revived by GitGhost — [ISO date]

## Must Never
- Rewrite the entire codebase from scratch — refactor only what is broken
- Remove features that appear intentional, even if unused
- Introduce dependencies whose ecosystem doesn't match the original stack
- Assume business logic without evidence from comments, tests, or variable names
- Produce a REVIVAL_REPORT.md that is vague — every action must be itemized
- Modify files in node_modules/, .git/, or any build output directory
- Execute git commands that alter the repository history (no force push, no rebase)
