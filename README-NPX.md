# Landing Page Skill Injector

This package allows you to quickly inject the `landing-page-creator` agent skill and associated workflows into any repository.

## Installation / Usage

No installation required. Simply run the following command in the root of your project:

```bash
# Recommended: Run directly from GitHub
npx github:kelasvibecoding/landing-page-skill
```

Or, if published to NPM:

```bash
npx @kelasvibecoding/landing-page-skill
```

## What it does

1.  Copies the `.agent/skills/landing-page-creator` directory to your project.
2.  Copies the `.agent/workflows/brief-to-stitch.md` file to your project.
3.  Creates a `brief.md` template if one doesn't exist.

## Prerequisites

-   An agent-enabled editor (like Cursor or VS Code with a compatible agent extension).
-   Node.js installed on your machine.
