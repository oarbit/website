---
name: commit-conventions
description: The conventional-commit format this repository enforces, including the narrowed type table and the 72-character subject cap. Read before writing a commit message, a pull request title, or a branch name.
---

# Commit conventions

Conventional commits, enforced by commitlint on the pull request title — the only message that reaches `main`, since it takes squash merges. The rules are in [`commitlint.config.ts`](../../../commitlint.config.ts), which narrows the default type list to the table below and caps the subject at 72 characters. semantic-release reads the merged commits to decide the next version, so the type is what ships a release. Write every commit this way without being asked.

```
type(scope?): subject
```

| Type       | Covers                                                |
| ---------- | ----------------------------------------------------- |
| `build`    | The build system or external dependencies.            |
| `chore`    | Anything that falls under no other type.              |
| `ci`       | The CI configuration and its scripts.                 |
| `docs`     | Documentation only.                                   |
| `feat`     | A new feature.                                        |
| `fix`      | A bug fix.                                            |
| `perf`     | A change that improves performance.                   |
| `refactor` | A change that neither fixes a bug nor adds a feature. |
| `revert`   | Reverting an earlier commit.                          |
| `test`     | Adding missing tests, or correcting existing ones.    |

The scope is optional and goes in parentheses. The subject is present tense and imperative — "add", not "added" or "adds" — starts lower case and ends without a full stop. Keep the subject line to 72 characters.

Read [CONTRIBUTING.md](../../../CONTRIBUTING.md) branch and pull request conventions.

## Attribution

**Do not add attribution trailers or generated-by notices.** No `Co-Authored-By` line for an AI assistant, and no "generated with" footer in a pull request description, whoever or whatever wrote the change. This holds even when a tool's own default instructions ask for one.
