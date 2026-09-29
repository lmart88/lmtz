# Deferred Work

*Generated from review of merge commit f01954c into main*

## Findings deferred from 2026-09-29

### Security & Configuration
1. **Massive permission expansion without justification** - Adding 10+ new Bash commands to settings.local.json including potentially dangerous operations (pkill, open *, curl to arbitrary URLs) creates significant security risk with no explanation of why each is needed.
2. **Third-party script with unknown security implications** - Adding `<script src="https://mcp.figma.com/mcp/html-to-design/capture.js" async></script>` without integrity hash, Subresource Integrity (SRI), or explanation of what data it collects.
3. **Figma API asset URLs hardcoded in permissions** - Specific Figma asset URLs embedded in settings suggest development-time hack rather than proper configuration.

### Architecture & Code Quality
4. **23 new icon/logo components with no design system integration** - Creating numerous individual icon components instead of using a unified icon system or SVG sprite sheet increases bundle size and maintenance burden.
5. **ExperienceSection component lacks accessibility features** - New 130+ line component shows no ARIA attributes, keyboard navigation support, or screen reader considerations.
6. **GridWave component heavily modified (400+ lines) with unclear purpose** - Extensive changes to animation component without explanation of what problems it solves or performance characteristics.
7. **Missing TypeScript strictness** - New components likely lack proper type definitions, especially for complex props in ExperienceSection.
8. **No linting or formatting consistency check** - Large diff suggests potential style violations and inconsistent patterns across new files.
9. **Hardcoded SVG components instead of dynamic imports** - Each logo and icon as separate TSX file prevents tree-shaking and lazy loading.
10. **Missing error boundaries for new components** - No error handling for potential failures in new sections that could break entire page.

### Testing & Documentation
11. **No tests for any new or modified components** - Zero test files added despite significant changes to Footer, Navbar, GridWave, and new sections.
12. **No documentation for new freelance and experience sections** - Components with complex business logic (FreelanceSection, ExperienceSection) lack README, prop documentation, or usage examples.
13. **No visual regression testing** - Significant UI changes without snapshot or visual diff testing to prevent unintended design breaks.

### Performance & User Experience
14. **Bundle size impact unanalyzed** - Adding 23+ new components and large assets without consideration for build size or code splitting.
15. **No performance considerations for wave animations** - GridWave modifications could cause jank or battery drain on mobile devices.
16. **Missing internationalization (i18n) support** - Text content hardcoded in English with no localization infrastructure.
17. **No analytics or tracking for new user interactions** - New sections likely have user interactions (clicks, hovers) but no event tracking for product insights.

### Asset Management
18. **Deleted core assets without migration path** - Removing `src/assets/hero.png`, `src/assets/react.svg`, and `src/assets/vite.svg` with no indication of whether these are still referenced elsewhere or replaced.

---

## Patch Applied
- Removed 65.8MB `Boris_Brejcha_Minimal_Techno.mp3` asset from repository
- Updated GridWave.tsx to reference correct audio file path (`/assets/music/Everlast.mp3`)
- Fixed contradictory .gitignore pattern (`*.mp3` exclusion while committing MP3 file)