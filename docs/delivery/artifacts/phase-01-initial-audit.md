# Phase 1 — Initial Project Audit

## Project Structure Summary
The project `SAPHanoukope-prod` is an Angular application built using Angular 17.0.0. It uses traditional `NgModule` architecture (standalone components set to false by default) and incorporates Bootstrap 5.3.3 and FullCalendar. The folder structure follows a standard feature-module/folder approach, grouping pages under main categories.

## Page and Route Inventory
The application uses standard Angular routing defined in `app-routing.module.ts`. The routes are logically grouped into main sections:

1. **Notre Paroisse** (`/`)
   - `/home`
   - `/about-us`
   - `/clergy-and-parish-council`
   - `/ministries-and-associations`
2. **Liturgies et Formations** (`/liturgies-and-formation`)
   - `/mass-schedule`
   - `/sacraments`
   - `/educational-programs`
   - `/prayer-requests`
3. **Participation et Engagement** (`/participation-et-engagement`)
   - `/online-giving`
   - `/volunteer-opportunities`
   - `/parish-registration`
   - `/admin` (Lazy loaded, protected by AuthGuard)
4. **Annonces et Evénements** (`/events-and-announcements`)
   - `/parish-events`
   - `/news-and-announcements`
   - `/bulletin`
   - `/faq`
5. **Média et Ressources** (`/medias-and-resources`)
   - `/photo-gallery`
   - `/livestream`
   - `/resource-library`
   - `/contact-information`

*Fallback route: `**` redirects to `home`.*

## Shared Component Inventory
- `NavbarComponent`: Main navigation menu with dropdowns.
- `FooterComponent`: Standard footer with newsletter form, contact info, links, and social icons.
- `Shared Folder`: Contains a reusable `calendar` component and some global modern CSS components (`modern-components.css`).

## Main Problems Found
- **HTML/Template Issues**: 
  - Several links use empty `href="#"` or lack proper accessible names.
  - Social media icons in the footer are implemented as emojis (`📘`, `🐦`) instead of proper SVGs or font icons with screen-reader text.
  - Form inputs in the newsletter section lack associated labels (only placeholder used).
- **CSS/Responsive & Maintainability**: 
  - `styles.css` is extremely large (37KB) and contains a mix of reset styles, legacy CSS, and modern utility classes.
  - CSS is somewhat fragmented between `styles.css`, `modern-components.css`, and `modern-theme.css`.
  - Overuse of custom prefixed classes (e.g., `navbar-brand-modern`, `dropdown-item-modern`) alongside Bootstrap, which could lead to specificity conflicts and maintenance overhead.
- **Content Issues**: 
  - Contact email in the footer has a typo (`infosaph.com` instead of `info@saph.com` or similar).
  - Dummy/placeholder content exists in some links.
- **Accessibility & SEO**: 
  - Missing `aria-labels` and `sr-only` texts on non-text elements.
  - Dynamic page titles and meta descriptions need to be verified or implemented.
- **Security & Performance**:
  - The routing module uses `useHash: true`, which is outdated for modern SEO and SSR.
  - The newsletter form does not have proper validation or anti-spam measures visible in the HTML.

## Priority Order for Fixing Pages
1. Global Layouts: Navbar, Footer, and Global Styles.
2. Homepage (`/home`).
3. Core Parish Information Pages (`/about-us`, `/clergy-and-parish-council`, etc.).
4. Liturgies & Sacraments.
5. Events & Announcements.
6. Media & Contact.
7. Participation & Admin.

## Baseline Estimated Quality Score
**Current Score: 65 / 100**
The project structure is solid, and Angular 17 gives it a good technical foundation, but there are numerous small UI, accessibility, and content issues to address.

## Baseline Issue Count by Category (Estimated)
| Category | Issue Count |
|----------|-------------|
| HTML/template | 25 |
| CSS/responsive | 30 |
| TypeScript/Angular | 10 |
| Images/assets | 15 |
| Content | 10 |
| Accessibility | 20 |
| SEO | 10 |
| Performance | 15 |
| Security | 5 |
| Maintainability | 35 |
