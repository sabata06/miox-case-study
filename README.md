# AI-Powered Claim Orchestrator

A production-oriented insurance claim tracking dashboard built for the Miox case study.

The goal of the project is not only to render the provided JSON, but to turn a heterogeneous and partially dirty claim-process payload into a resilient, type-safe, user-facing experience with clear information hierarchy, defensive validation, and a scalable frontend architecture.

## Overview

This application focuses on four problems that are central to the case study:

- Showing the claim status, remaining time, and required user action within the first few seconds.
- Rendering heterogeneous process nodes without relying on large `if/else` or `switch` chains.
- Sanitizing dirty source data before it reaches the UI.
- Simulating AI-assisted interactions without depending on a real LLM or document-analysis service.

## Tech Stack

- Next.js App Router
- TypeScript
- TanStack React Query
- Zustand
- Zod
- Tailwind CSS
- shadcn-style UI primitives built on Radix UI

## Key Product Features

- A summary header that surfaces:
  - claim file number
  - current claim status
  - estimated remaining time
  - whether an immediate action is required
- A mobile-first process timeline with a sticky desktop summary panel
- Dynamic timeline insertion for:
  - Information Note
  - Additional Attachment
- Simulated AI term explanations with delayed feedback
- Simulated AI document review with loading states and success/error toasts

## Architecture

### 1. Schema-first data modeling

`src/lib/schemas/claim.ts` is the main data contract layer.

- `z.discriminatedUnion("title", [...])` is used for known process node types.
- Inserted timeline records are modeled separately from source records.
- All source-data intake paths use `safeParse`, not `parse`, to avoid crashing the application on malformed payloads.

### 2. Defensive sanitization pipeline

`src/services/claim-service.ts` performs the sanitization flow before the UI consumes the data.

- The top-level payload is validated with `safeParse`.
- Each `processDetails` item is sanitized independently.
- Invalid objects are converted to `null` and filtered out instead of breaking the whole screen.
- Empty objects and incomplete nodes are dropped safely.
- Placeholder dates such as `dd/mm/yyyy 00:00` are converted to `null`.
- Unknown process titles are mapped to a safe fallback node instead of throwing runtime errors.

### 3. Polymorphic UI via Registry Pattern

`src/components/claim/process-node.tsx` dispatches node rendering through a registry.

- Each node type has its own component under `src/components/nodes/`
- The registry maps `title` to a dedicated component
- Unknown titles render a safe fallback card

This keeps rendering logic modular, extendable, and aligned with SOLID/DRY principles.

### 4. State separation

- React Query manages server-style async state for the claim payload
- Zustand manages local UI orchestration state such as:
  - add-node dialog visibility
  - insertion position
  - locally inserted timeline records

## Data Sanitization Rules

The provided payload contains intentionally dirty or inconsistent values. The application handles them defensively.

### Date sanitization

- Empty strings and placeholder values like `dd/mm/yyyy 00:00` are normalized to `null`
- UI components render safe business-friendly fallbacks such as `Bekleniyor` or `Devam Ediyor`

### Invalid node filtering

- If a node fails schema validation, only that node is discarded
- The rest of the claim timeline still renders

### Unknown node fallback

- If a `title` is not part of the known discriminated union, the record is transformed into a safe `Unknown` node
- The UI renders a neutral fallback card instead of failing

### UI normalization for dirty values

Raw values are not always shown as-is.

Examples:

- `0 days` for extra duration -> `İlave süre bulunmamaktadır`
- `0 TL` for non-damage amount -> `Bulunmamaktadır`
- multiple phone numbers in one string -> rendered as separate clickable contact items

## Folder Structure

```text
src/
  app/
  components/
    ai/
    claim/
    nodes/
    providers/
    ui/
  lib/
    formatters.ts
    schemas/
    translations.ts
  services/
  stores/
```

## Design Decisions

### Visual direction

The theme is inspired by Hepiyi Sigorta's brand direction:

- primary action color: fuchsia / magenta
- background tone: deep navy / slate
- white card surfaces for readability

The primary color is intentionally reserved for actions and emphasis, while status colors communicate process state:

- completed: green
- in progress: amber
- pending: gray
- inserted/local additions: fuchsia

### Responsive behavior

- Mobile: vertically stacked cards, full-width interaction targets, simplified flow
- Desktop: timeline on the left, sticky summary panel on the right

## Mocked AI Features

No real AI service is connected.

### Explain with AI

- Triggered from complex insurance terms
- Uses an artificial delay of 1.5 seconds
- Returns a plain-language explanation in a popover

### AI document analyzer

- Triggered after a file is selected
- Uses an artificial delay of 2 seconds
- Shows loading, success, and rejection states

Important note:

- The UI intentionally presents this flow as document review
- The internal acceptance heuristic is filename-based only for demo purposes
- This implementation detail is not exposed in the interface

## How To Run

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

If PowerShell execution policy blocks `npm`, use `npm.cmd` instead.

## Testing Guide

### 1. Initial page load

Verify that the dashboard answers the primary business questions immediately:

- What is the current stage of the claim?
- How much time is left?
- Is there an action required from the user?

### 2. Timeline rendering

Verify that:

- all valid nodes render correctly
- invalid or empty nodes do not crash the application
- status badges use the correct color semantics

### 3. Dynamic node insertion

Use the insert action between timeline nodes and verify:

- the dialog opens correctly
- Information Note can be added
- Additional Attachment can be added
- inserted nodes appear in the timeline without breaking existing nodes

### 4. AI term explanation

Click an AI explanation trigger and verify:

- loading feedback appears
- the explanation opens after the delay
- the interaction does not block the rest of the page

### 5. AI document analyzer

Upload a file and verify:

- a loading state is shown
- a success or rejection toast appears
- the surrounding UI remains responsive

For demo testing:

- filenames containing `certificate`, `sertifika`, or `belge` trigger the success path
- other filenames trigger the rejection path

### 6. Responsive layout

Check at minimum:

- mobile width around `375px`
- tablet width around `768px`
- desktop width around `1280px`

Focus on:

- readability
- timeline alignment
- touch target sizes
- sticky sidebar behavior on desktop

## Verification

Type-check the project with:

```bash
node ./node_modules/typescript/bin/tsc --noEmit
```

This command passes in the current environment.

## Known Environment Issue

`next build` reaches successful compilation of the application code, but the current local Windows environment throws a `spawn EPERM` process error during Next's build worker phase.

This appears to be an environment/process-permission issue rather than a TypeScript or application-code failure.

## What I Would Improve Next

Given more time, the next improvements would be:

- automated UI and interaction tests
- stronger internationalization structure instead of local translation helpers
- richer timeline event analytics
- more explicit accessibility auditing for keyboard-only flows and screen readers

## AI Assistance Disclosure

AI-assisted tooling was used during implementation for development support and documentation lookup. Final architecture, code structure, validation rules, and UI decisions were applied and verified within the codebase.
