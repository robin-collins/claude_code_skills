# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This repository contains Claude Code skills - self-contained folders of instructions, scripts, and resources that Claude loads dynamically to perform specialized tasks. Each skill follows a standardized structure with a `SKILL.md` file containing YAML frontmatter (name, description) and markdown instructions.

## Skill Structure

```
skill-name/
├── SKILL.md           # Required: YAML frontmatter + instructions
├── references/        # Optional: Supporting documentation
└── scripts/           # Optional: Utility scripts (JavaScript)
```

### SKILL.md Format

```markdown
---
name: skill-name
description: Complete description of what the skill does and when to use it
---

# Skill Title

[Instructions, workflows, and guidelines]
```

## Current Skills

- **changelog/** - Maintains CHANGELOG.md, FILETREE.md, and FAILURELOG.md using Keep a Changelog format
- **report-writing/** - Generates synchronized chat summaries and detailed markdown documentation files
- **employment-application/** - Creates tailored cover letters and CVs using the `docx` library with specific styling standards

## Document Generation Scripts

The employment-application skill includes JavaScript scripts using the `docx` library:

```bash
# Run from employment-application/scripts/
node generate_cover_letter.js
node generate_cv.js
```

Scripts require the `docx` npm package and follow specific styling defined in `references/CV_Styling_Guide.md`:
- Brand color: #11217B (navy blue)
- Font: Calibri throughout
- Name: 33pt bold blue
- Section headings: 14pt bold blue with bottom border

## Plugin Installation

This repository is a Claude Code Plugin marketplace. Install via:

```
/plugin marketplace add robin-collins/claude_code_skills
/plugin install reporting-skills@claude-code-skills
```

## Documentation Standards

When modifying skills or adding new ones:
- Update CHANGELOG.md with changes (Keep a Changelog format)
- Update FILETREE.md when adding/removing files or directories
- Follow existing skill structure patterns
