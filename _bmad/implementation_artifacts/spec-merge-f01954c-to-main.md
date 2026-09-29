---
title: 'Merge Figma capture branch and clean up assets'
type: 'chore'
created: '2026-09-29'
status: 'done'
route: 'one-shot'
context: []
---

# Merge Figma capture branch and clean up assets

## Intent

**Problem:** Commit f01954c containing Figma capture script, new components, and configuration changes needed merging into main, but included a large 65.8MB MP3 file that shouldn't be loaded and had incorrect audio references.

**Approach:** Merge the commit into main with a regular merge commit, then remove the large MP3 asset and update audio references to use the correct path.

## Suggested Review Order

**Merge changes (Figma integration)**

- Added Figma capture script for design-to-code workflow
  [`index.html:15`](../../index.html#L15)

- Expanded Claude permissions for Figma asset downloads and screenshot capture
  [`.claude/settings.local.json:9`](../../.claude/settings.local.json#L9)

- Added 23 new icon and logo components for enhanced UI
  [`src/components/icons/ChessIcon.tsx:1`](../../src/components/icons/ChessIcon.tsx#L1)

- New Experience and Freelance sections for portfolio content
  [`src/components/sections/ExperienceSection.tsx:1`](../../src/components/sections/ExperienceSection.tsx#L1)

**Asset cleanup**

- Removed 65.8MB Boris_Brejcha_Minimal_Techno.mp3 from repository
  [`public/Boris_Brejcha_Minimal_Techno.mp3`](../../public/Boris_Brejcha_Minimal_Techno.mp3)

- Updated audio reference to correct Everlast.mp3 file path
  [`src/components/ui/GridWave.tsx:228`](../../src/components/ui/GridWave.tsx#L228)

- Fixed error message to reference correct audio file location
  [`src/components/ui/GridWave.tsx:234`](../../src/components/ui/GridWave.tsx#L234)

- Added *.mp3 to .gitignore to prevent future accidental commits
  [`.gitignore:25`](../../.gitignore#L25)