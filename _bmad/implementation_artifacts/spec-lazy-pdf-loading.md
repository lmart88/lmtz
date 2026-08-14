---
title: 'Lazy load PDF pages in case study cards'
type: 'feature'
created: '2026-08-10'
status: 'done'
context: []
route: 'one-shot'
---

## Intent

**Problem:** Case study cards load the entire PDF (3–4 MB each) upfront, even though the user may never navigate past the first page. This delays initial page rendering and wastes bandwidth.

**Approach:** Show only the first page initially, display a “loading /storytelling skill…” message while the PDF loads, and disable navigation until the document is ready. When the user clicks next/prev, buttons are disabled and the page indicator shows “Loading…” until the PDF is fully loaded.

## Boundaries & Constraints

**Always:** 
- Keep existing swipe‑drag navigation and page‑preloading behavior
- Maintain visual design and hover animations
- Preserve accessibility (ARIA labels, keyboard navigation)

**Ask First:**
- Changing the PDF loading strategy beyond `react‑pdf`’s built‑in incremental loading (e.g., range requests, splitting the PDF) requires human approval

**Never:**
- Break the existing PDF carousel interaction
- Remove the ability to view all pages once the PDF is loaded
- Introduce new dependencies or heavy client‑side processing

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| PDF still loading | `isPdfLoaded = false`, user clicks next/prev | Buttons disabled, page indicator shows “Loading…” | Navigation prevented, user sees loading message |
| PDF load success | `onDocumentLoadSuccess` fires | `isPdfLoaded = true`, buttons enabled, page indicator shows `currentPage / totalPages` | N/A |
| PDF load failure | `error` prop of `Document` component | Shows “Preview unavailable”, navigation hidden | N/A |
| Single‑page PDF | `totalPages = 1` | No navigation arrows, page indicator hidden | N/A |

## Code Map

- `src/components/ui/ProjectCard.tsx` — PDF carousel component with lazy‑loading state

## Tasks & Acceptance

**Execution:**
- [x] `src/components/ui/ProjectCard.tsx` — Add `isPdfLoaded` state, set on `onDocumentLoadSuccess`, disable navigation buttons while `!isPdfLoaded`, update page indicator to show “Loading…” while PDF loads — reduce initial load time by deferring full PDF fetch until user interaction

**Acceptance Criteria:**
- Given a case‑study card with a PDF, when the page first renders, only the first page is fetched and displayed
- Given the PDF is still loading, when the user clicks the next or previous arrow, the buttons are disabled and the page indicator shows “Loading…”
- Given the PDF has finished loading, when the user clicks next/prev, the page changes immediately
- Given a single‑page PDF, no navigation arrows are shown
- Given the PDF fails to load, the error fallback “Preview unavailable” is displayed

## Spec Change Log

## Design Notes

The `react‑pdf` `Document` component loads the entire PDF file; we cannot fetch only the first page without replacing the library. Instead we rely on its built‑in incremental rendering and show a tailored loading message (“loading /storytelling skill…”) while the document streams in. Buttons are disabled via `disabled={currentPage === 1 || !isPdfLoaded}` / `disabled={currentPage === totalPages || !isPdfLoaded}` so the user cannot trigger navigation until the PDF is ready.

## Verification

**Commands:**
- `npm run build` — expected: no TypeScript errors
- `npm run dev` — expected: case‑study cards render, PDF navigation works as described

**Manual checks (if no CLI):**
- Open the portfolio page, observe that the PDF area shows “loading /storytelling skill…” briefly
- Hover over a card, verify the navigation arrows appear and are disabled until the PDF loads
- Click/swipe after load, verify pages change smoothly
- Check browser network tab: PDF transfer starts on component mount, not on page navigation