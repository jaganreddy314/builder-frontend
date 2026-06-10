# React Best Practices For Coding Agents

Use this guide when Codex, GPT-5.5, or another coding LLM builds, reviews, refactors, or debugs React in this repository.

## Core Principle

Write React code that is clear, predictable, accessible, testable, and easy to change. Prefer boring, composable code over clever abstractions. Inspect the existing project conventions first and follow them unless there is a strong reason not to.

## Project Fit

Check the project before editing:

- Framework: Vite, Next.js, Remix, or other.
- Language: TypeScript or JavaScript.
- Styling: CSS modules, Tailwind, styled-components, vanilla CSS, or design system.
- Routing: React Router, framework routes, or custom.
- Data fetching: React Query, SWR, loaders/actions, tRPC, GraphQL, REST, or local mock data.
- Tests: Vitest, Jest, Testing Library, Playwright, Cypress, or none.

Do not introduce a new library if the project already has a reasonable existing pattern.

## Component Design

Prefer small, focused components.

Good components:

- Have one clear responsibility.
- Receive data through explicit props.
- Keep side effects out of render.
- Avoid hidden global dependencies.
- Are named after domain meaning, not implementation detail.

Prefer:

```tsx
<ProjectHealthSummary project={project} />
<AttentionQueue items={items} />
<InvoiceStatusBadge status={status} />
```

Avoid:

```tsx
<Card data={data} type="health" />
<GenericList variant="attention" />
```

## File Structure

Follow the existing repo first. If creating structure from scratch, prefer feature-based organization:

```txt
src/
  app/
  components/
  features/
    projects/
      components/
      hooks/
      api/
      types.ts
      utils.ts
  lib/
  styles/
```

Keep shared components truly shared. If a component is only used by one feature, keep it inside that feature.

## Props

Use explicit props.

Prefer:

```tsx
type ProjectRowProps = {
  project: Project;
  onSelect: (projectId: string) => void;
};
```

Avoid vague props:

```tsx
type Props = {
  data: any;
  config: any;
};
```

Use booleans carefully. If multiple visual states exist, prefer a variant union:

```tsx
type BadgeVariant = "success" | "warning" | "danger" | "neutral";
```

## State Management

Keep state as local as possible.

Use:

- Local component state for UI-only state.
- URL state for filters/search/sort that should be shareable.
- Server cache tools for remote data.
- Context for stable app-level state.
- Reducers for complex local state transitions.
- External stores only when state is truly shared and interactive across distant parts of the app.

Avoid duplicating derived state.

Prefer:

```tsx
const completedTasks = tasks.filter((task) => task.status === "done");
```

Avoid:

```tsx
const [completedTasks, setCompletedTasks] = useState([]);
```

## Hooks

Follow hooks rules strictly.

Use hooks for reusable behavior, not just to hide code.

Good hook names describe behavior:

```tsx
useProjectFilters()
useDebouncedSearch()
useInvoiceSummary()
```

Avoid hooks that return huge bags of unrelated values.

Use `useMemo` and `useCallback` only when computation cost or reference stability matters. Do not wrap everything by default.

## Effects

Use `useEffect` only for synchronizing with external systems:

- Subscriptions
- Browser APIs
- Timers
- Analytics
- Imperative third-party widgets
- Manual network calls when no data library exists

Avoid:

```tsx
useEffect(() => {
  setFullName(firstName + " " + lastName);
}, [firstName, lastName]);
```

Prefer:

```tsx
const fullName = `${firstName} ${lastName}`;
```

Always clean up subscriptions, timers, and event listeners.

## Data Fetching

Use the project's existing data layer.

Handle:

- Loading
- Empty
- Error
- Success
- Refetching or stale data where relevant

Avoid firing requests from many deeply nested components if route-level loading or query composition is cleaner. Keep API transformation close to the data boundary.

## Forms

Prefer accessible, semantic forms.

Every input should have:

- Label
- Validation
- Error message
- Disabled/loading state where needed
- Keyboard usability

Avoid storing every keystroke globally. Use controlled inputs when needed; uncontrolled or form-library approaches are fine for larger forms if the project already uses them.

## Accessibility

Accessibility is required.

Always check:

- Semantic HTML first.
- Buttons for actions, links for navigation.
- Labels for inputs.
- Keyboard navigation.
- Focus states.
- Sufficient color contrast.
- ARIA only when semantic HTML is not enough.
- Modals trap focus and close predictably.
- Icon-only buttons have accessible labels.

Bad:

```tsx
<div onClick={save}>Save</div>
```

Good:

```tsx
<button type="button" onClick={save}>Save</button>
```

## Styling

Follow the project styling system.

Prefer design tokens over hardcoded values:

```css
color: var(--text);
background: var(--surface);
```

Avoid scattered magic values unless the local design requires them.

For this Builder frontend:

- Preserve dark/light theme parity.
- Keep the premium builder SaaS mood: graphite, brass, eucalyptus green, amber, muted red.
- Keep dense dashboard layouts readable.
- Avoid cards inside cards, decorative filler, and generic admin-template visuals.
- Define stable dimensions for tables, sidebars, toolbars, charts, and icon buttons.

## Performance

Start with simple code. Optimize where it matters.

Watch for:

- Large lists needing virtualization.
- Expensive computations in render.
- Unstable object/function props causing unnecessary renders.
- Over-fetching data.
- Large images without sizing.
- Unnecessary global state updates.

Use `memo`, `useMemo`, and `useCallback` selectively.

## TypeScript

When TypeScript is used, prefer precise domain types.

Avoid:

```ts
any
object
Record<string, any>
```

Prefer discriminated unions for complex states:

```ts
type LoadState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };
```

Do not silence type errors unless there is a documented reason.

## Error Handling

User-facing errors should be understandable.

Include:

- Error boundaries for route/page failures.
- Inline errors for forms.
- Retry actions for recoverable data failures.
- Logging for unexpected failures.

Avoid swallowing errors silently.

## Testing

Test behavior, not implementation details.

Prefer tests that prove:

- User sees important content.
- User can click, type, submit, open, close, filter, and navigate.
- Loading, empty, and error states work.
- Accessibility-critical controls have labels and keyboard support.

Add tests when:

- Logic branches are non-trivial.
- A bug is fixed.
- A component handles an important user workflow.
- Shared utilities or hooks are changed.

For visual or flow-heavy work, use Playwright or Cypress when available.

## Code Review Checklist

Before finishing:

- Does it match existing project patterns?
- Is the component split sensible?
- Is state minimal and correctly owned?
- Are effects necessary and cleaned up?
- Are loading, empty, and error states handled?
- Is the UI accessible by keyboard and screen reader?
- Does it work responsively?
- Are types precise if TypeScript is used?
- Are tests added or updated where risk justifies it?
- Does the build/typecheck/lint/test command pass where available?

## Anti-Patterns

Avoid:

- `useEffect` for everything.
- Duplicated server state in local state.
- `any` as a default escape hatch.
- Overly generic components.
- New global stores for local UI state.
- Inline anonymous business logic spread through JSX.
- Hidden side effects during render.
- Ignoring accessibility.
- Huge files with unrelated concerns.
- Refactoring unrelated code during a focused task.

## Default Finish

Run the relevant available checks before handoff:

```bash
npm run build
npm run typecheck
npm run lint
npm run test
```

Run only commands that exist in the project. If a check cannot run, say why.
