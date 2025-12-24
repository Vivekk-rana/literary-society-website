# Section Architecture Rules

## Purpose
Sections represent page-specific content blocks.
They are not reusable across different pages.

## Allowed
- Tailwind styling
- Section-level layout
- Importing components
- Local state (UI only)

## Not Allowed
- Routing
- Global state
- API calls
- Cross-page reuse

## Naming
- Must end with `Section`
- One section per file

## Composition
- Pages decide section order
- Sections do not know about pages
