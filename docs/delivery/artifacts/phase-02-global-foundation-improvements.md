# Phase 2 — Global Foundation Improvements

## Overview
In this phase, we established a stronger and more accessible global foundation for the application. We improved the `index.html` structure, enhanced keyboard accessibility by introducing skip-links and focus styles, and refactored global components to rely on Angular state rather than direct DOM manipulation.

## Files Modified
- `src/index.html`
- `src/app/app.component.html`
- `src/app/app.component.ts`
- `src/styles.css`
- `src/app/navbar/navbar.component.html`
- `src/app/navbar/navbar.component.ts`
- `src/app/footer/footer.component.html`

## Global Styles & Accessibility
- **`index.html`**:
  - Updated `lang` attribute to `fr`.
  - Added a global `meta name="description"` tag.
  - Added a `.skip-to-content` anchor for keyboard navigation.
  - Removed leading `./` from asset links to fix resolution paths.
- **`app.component.html`**:
  - Added `id="main-content"` to the `<main>` tag to serve as the target for the skip link.
- **`styles.css`**:
  - Added `.skip-to-content` styles.
  - Added `*:focus-visible` styles to ensure keyboard users can clearly see the currently focused element.
  - Cleaned up `@import` statements for internal CSS files.

## Navbar
- **TypeScript (`navbar.component.ts`)**:
  - Removed direct DOM manipulation (`document.querySelectorAll`, `classList.add/remove`) which violates Angular best practices.
  - Implemented an `activeDropdown` state variable to track the open dropdown.
- **HTML (`navbar.component.html`)**:
  - Bound the `.show` class to the `activeDropdown` state for dynamic rendering.
  - Added `[attr.aria-expanded]` dynamically based on the state to inform screen readers of the dropdown's status.

## Footer
- **HTML (`footer.component.html`)**:
  - Fixed email typo from `infosaph.com` to `info@saph.com` (using `&#64;` to avoid Angular 17 syntax errors).
  - Added a visually hidden `<label>` for the newsletter email input.
  - Added `aria-label`s to all social media links (Facebook, Twitter, Instagram, YouTube) to replace the inaccessible emoji content.
  - Added `rel="noopener noreferrer"` to external social links.

## Routing
- Verified that all paths in `app-routing.module.ts` are logically structured.
- Verified that the fallback route correctly redirects `**` to `home`.

## Build Verification
- Build successfully completed (`npm run build`).
- Exit code 0, confirming no syntax or template compilation errors.

## Next Steps
We are now ready to begin **Phase 3: Page-by-Page Iterative Improvement**, starting with the core pages (e.g., Home, About Us).
