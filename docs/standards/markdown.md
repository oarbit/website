# Markdown standard

How markdown in this repository is written.

> [!IMPORTANT]
> Exempt from the rules below: agent-specific markdown — [`AGENTS.md`](../../AGENTS.md), every document in this directory, and every `SKILL.md` under [`.claude/skills/`](../../.claude/skills). Also exempt: the templates sent verbatim to a model. A table of contents and numbered headings would change a model's behaviour, and these are instructions and data rather than documentation.

## Conventions

- *DO NOT* add manual wraps to markdown files.
- All files *MUST* have a table of contents after a title and, if included, the description:

```markdown
---

### Table of contents

- [1. Overview](#-1-overview)
  - [1.1. Architecture](#11-architecture)
```

- All headings *SHOULD* use numbering: `## 1. ...`, `### 1.1. ...`, `#### 1.1.1. ....`.
  - After the fourth level, avoid using numbering.
  - Avoid using this numbering style if the headings are connected, i.e. `### Step 1: Do this`, `### Step 2: Do that`.
- Lean into appropriate emojis for second level headings.

```markdown
## 🔭 1. Overview
```
