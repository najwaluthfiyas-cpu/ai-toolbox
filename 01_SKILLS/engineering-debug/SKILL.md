---
name: engineering-debug
description: Diagnose code defects, plan small changes, regression-test, and review business logic without rebuilding working code.
---

# Engineering Debug

## Workflow
1. Confirm repository, branch, current diff, affected user flow, expected vs observed, and reproduction. Preserve existing work.
2. Look at symbols with rg/git grep and trace data/contracts; use targeted reads instead of scanning entire repos. Prefer existing tests and documented invariants.
3. Identify the smallest coherent change; add failing regression evidence where feasible. Make deterministic calculations, types and error handling explicit. Do not bypass validation or access checks.
4. Run focused tests then relevant integration/build checks; for stock, cash or invoice logic reconcile totals, idempotency, role permissions and concurrent edits.
5. Report actual PASS/FAIL/NOT_TESTED, files changed, remaining risk, and rollback. Never deploy from debugging alone.
## References
obra/superpowers (workflow ideas; audit scripts and entrypoints separately), ast-grep/ast-grep, BurntSushi/ripgrep, vitest-dev/vitest, mswjs/msw. Read pinned registry first; these libraries are not automatically installed.
