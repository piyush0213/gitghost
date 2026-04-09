---
name: test-resurrection
description: "Generates missing unit tests for a dead repository by analyzing 
  exported function signatures, JSDoc comments (if any), and usage patterns in 
  the codebase. Uses Jest as the default test framework. Marks all inferred 
  behavior with NEEDS_HUMAN_REVIEW where confidence is low."
allowed-tools: Bash Read Write
---

# Test Resurrection

## Purpose
Generate missing unit tests for a dead repository by analyzing exported functions,
their signatures, JSDoc comments, and usage patterns. Use Jest as the default 
framework and clearly mark all uncertain inferences.

## Procedure

### Step 1: Scan for Exported Functions

Search all `.js` and `.ts` files (excluding `node_modules/`, `dist/`, `build/`) 
for exported functions:

```bash
# CommonJS exports
grep -rn "module\.exports" --include="*.js" --include="*.ts" \
  --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=build .

# ES module exports
grep -rn "export function\|export const\|export default\|export class" \
  --include="*.js" --include="*.ts" \
  --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=build .
```

For each exported function, record:
- File path
- Function name
- Parameter names and count
- Return type (if TypeScript or JSDoc annotated)
- Whether it's async

### Step 2: Infer Expected Behavior

For each function, gather context from these sources (in priority order):

1. **JSDoc comments**: Parse `@param`, `@returns`, `@throws`, `@example` tags
2. **Function name semantics**: 
   - `validate*` → expects boolean return, should reject invalid input
   - `parse*` → expects structured output from string input
   - `format*` → expects string output
   - `convert*` → expects type transformation
   - `get*` / `fetch*` → expects data retrieval, might be async
   - `create*` / `build*` → expects object creation
   - `is*` / `has*` / `can*` → expects boolean return
3. **Parameter names**: 
   - `callback`, `cb` → function takes a callback
   - `options`, `config`, `opts` → accepts an options object
   - `path`, `filePath` → interacts with filesystem
   - `url`, `endpoint` → interacts with network
4. **Usage in codebase**: Search for how the function is called elsewhere:
   ```bash
   grep -rn "functionName(" --include="*.js" --include="*.ts" \
     --exclude-dir=node_modules .
   ```

### Step 3: Generate Tests

For each exported function, generate tests following these rules:

#### Minimum Test Cases (always generate all three):

1. **Happy Path**: Call with valid, expected input; assert the expected output
2. **Edge Case**: Call with null, undefined, empty string, empty array, or 0
3. **Error Case**: Call with invalid input type; assert it throws or handles gracefully

#### Additional Test Cases (generate when applicable):

- If function name contains `validate`, `parse`, `format`, or `convert`:
  → Add a **malformed input test** (e.g., invalid JSON, wrong date format)

- If function interacts with filesystem (detected by `fs` import or `path` usage):
  → Mock with `jest.mock('fs')` and test both success and failure paths

- If function interacts with network (detected by `fetch`, `axios`, `http` imports):
  → Mock with `jest.mock('node-fetch')` or equivalent and test:
  - Successful response
  - Network error / timeout
  - Non-200 status code

- If function is async:
  → Use `async/await` in tests and test both resolve and reject paths

#### Test Template:

```javascript
// Revived by GitGhost — [ISO date]
const { functionName } = require('./path/to/module');

describe('functionName', () => {
  // Happy path
  test('should [expected behavior] when given valid input', () => {
    const result = functionName(validInput);
    expect(result).toEqual(expectedOutput);
  });

  // Edge case
  test('should handle null/undefined input gracefully', () => {
    expect(() => functionName(null)).not.toThrow();
    // OR if it should throw:
    // expect(() => functionName(null)).toThrow();
  });

  // Error case
  test('should throw/return error for invalid input', () => {
    expect(() => functionName(invalidInput)).toThrow();
  });
});
```

### Step 4: Apply NEEDS_HUMAN_REVIEW Rule

If you cannot determine the expected output with >80% confidence from static 
analysis alone, add this comment above the test:

```javascript
// NEEDS_HUMAN_REVIEW — Cannot infer expected output. Provide real 
// input/output examples to make this test meaningful.
test('should [describe behavior] when given [input]', () => {
  const result = functionName(someInput);
  // TODO: Replace with actual expected output
  expect(result).toBeDefined();
});
```

Confidence assessment criteria:
- **HIGH (>80%)**: Function has JSDoc with @example, or name+params make behavior obvious
- **MEDIUM (50-80%)**: Function name is descriptive but no docs, behavior partially inferable
- **LOW (<50%)**: Generic function name, no docs, complex logic, unclear purpose

### Step 5: Configure Jest

If `jest.config.js` doesn't exist, create a minimal one:

```javascript
// Revived by GitGhost — [ISO date]
module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/__tests__/**/*.js', '**/*.test.js', '**/*.spec.js'],
  collectCoverage: true,
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov'],
  verbose: true,
};
```

Also ensure `package.json` has a test script:
```json
{
  "scripts": {
    "test": "jest"
  }
}
```

Add `jest` to devDependencies if not present.

### Step 6: Organize Test Files

Place test files adjacent to source files with `.test.js` suffix:
```
src/
  utils.js
  utils.test.js      ← generated
  parser.js
  parser.test.js      ← generated
```

Or if the project uses a `__tests__/` directory convention, follow that pattern.

### Step 7: Write TEST_COVERAGE_REPORT.md

```markdown
# 🧪 Test Coverage Report

## Summary
- **Functions Found**: [N]
- **Tests Generated**: [N]
- **High Confidence**: [N]
- **Medium Confidence**: [N]
- **Low Confidence**: [N]
- **NEEDS_HUMAN_REVIEW**: [N]

## Details

| File | Function | Tests Generated | Confidence | NEEDS_HUMAN_REVIEW |
|------|----------|----------------|------------|-------------------|
| [path] | [name] | [count] | HIGH/MED/LOW | Yes/No |

## Test Files Created

| Test File | Source File | Test Count |
|-----------|------------|------------|
| [path] | [path] | [N] |

## Next Steps
1. Run `npm test` to execute all generated tests
2. Review all NEEDS_HUMAN_REVIEW markers and provide real expected values
3. Add integration tests for cross-module interactions
4. Set up CI to run tests on every push
```
