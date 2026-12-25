# Testing Requirements

## Scale Testing to Risk

- **Non-trivial logic** (branches, parsers, auth, money, data writes): write the test first (TDD below).
- **Trivial edits** (copy, styling, renames, config values): no new test needed.
- **E2E tests** (Playwright): only for critical user flows.
- **How often**: run the tests for what changed once, and the full suite once at the end. Do not re-run passing tests. For hard-to-reproduce bugs and risky changes, check as much as needed.
- Coverage target 80%+ on the code that has tests; do not add tests only to raise the number.

## Test-Driven Development

For non-trivial logic:
1. Write test first (RED)
2. Run test - it should FAIL
3. Write minimal implementation (GREEN)
4. Run test - it should PASS
5. Refactor (IMPROVE)

## Troubleshooting Test Failures

1. Check test isolation
2. Verify mocks are correct
3. Fix implementation, not tests (unless tests are wrong)
4. If still stuck, offer the **tdd-guide** agent (ask first, see agents.md)

## Agent Support (ask before spawning)

- **tdd-guide** - write-tests-first specialist for new features and bug fixes
- **e2e-runner** - Playwright E2E testing specialist
