<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# CSC landing page — shared agent context

- Scope: CyberSlayerCorpz landing page only. Do not introduce AdminDesk or unrelated projects.
- Brand: CyberSlayerCorpz (CSC); tagline: “We build webpages that slay the others”. Preserve existing brand identity unless asked to change it.
- Attribution, when needed: `tanzeemrockz`. Do not add AI assistant names to code, comments, or artifacts.
- Workspace is shared between Antigravity (AGY) and Codex. Inspect current files, git status, and diffs before editing. Preserve uncommitted work and avoid destructive git commands.
- Current stack: Next.js 16.3.1, React 19.2.8, TypeScript, Tailwind CSS 4, Framer Motion, Lucide React, OGL. Verify package.json for changes. Preserve the existing CSS build pipeline.
- Prefer standalone, maintainable solutions. Avoid introducing heavy BaaS dependencies or unnecessary frameworks.
- Preserve existing visual design, responsive behavior, and functionality unless the task explicitly changes them. Favor clean, intentional UI over generic templates.
- Development environment: Windows and PowerShell. Provide compatible commands.
- When teaching, explain one small step at a time. For implementation requests, make focused changes and report what changed, tests run, and any blockers or assumptions.
- Use existing lint and build scripts to validate changes when feasible. Do not claim tests passed unless executed.
- Never store personal conversation history, secrets, credentials, or unrelated account memory in this public repository.
