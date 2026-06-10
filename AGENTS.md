# Prototype Instructions

Run the local server yourself and open the preview in the in-app browser. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

# React Coding Instructions For Codex And GPT Models

Use `docs/react-best-practices-for-agents.md` as the house style when building, reviewing, or refactoring React in this repo.

Key rules:

- Follow the existing Vite + React structure before adding new patterns.
- Keep components small, named by product/domain meaning, and easy to scan.
- Keep state as local as possible; do not duplicate derived state.
- Use effects only for external synchronization, not for ordinary derived values.
- Prefer semantic HTML, keyboard-accessible controls, labels, focus states, and readable contrast.
- Preserve the design system in `src/styles.css`: theme tokens, dark/light parity, compact dashboard rhythm, and premium builder SaaS styling.
- Do not introduce a new state, styling, data-fetching, or form library unless the existing structure cannot reasonably support the task.
- Before handoff, run the relevant available checks, especially `npm run build`.
