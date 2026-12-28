# Launch Audit

Audit date: 2026-12-28
Project: Vite + React single-page portfolio
Production URL checked: https://siddhardhportfolio.vercel.app/

## Executive Summary

The portfolio has no production build failure, but it is not ready for a robust Google indexing and production SEO launch. The main blockers are the generic browser title, missing description/canonical/Person schema/social metadata, missing robots and sitemap files, missing custom 404 UI, and project CTAs that do not point to live demos or repositories.

No application source files were modified during this audit.

## Audit Findings

### BLOCKER

1. **Incorrect browser title**
   - Local `index.html` and deployed production HTML both use `Modern Portfolio Website`.
   - Required title: `V S Siddhard Sai portfolio`.

2. **No metadata or Person structured data**
   - No meta description, canonical tag, Open Graph tags, Twitter Card tags, or JSON-LD `Person` schema is present.
   - No high-resolution OG preview image or favicon/web manifest is configured.

3. **Search discovery files are missing**
   - Deployed `/robots.txt` returns 404.
   - Deployed `/sitemap.xml` returns 404.
   - No canonical domain environment variable is present.

4. **No custom 404 page**
   - `/not-a-real-page` returns 404 at the Vercel/CDN level, but the application does not provide a branded custom 404 experience.

5. **Project live-demo and GitHub actions are non-functional**
   - Project cards contain visual External Link and GitHub buttons with no `href`/click handler.
   - The four project records do not include live demo or repository URLs.
   - No project link verification can be completed until URLs are supplied.

6. **No resume download**
   - No resume PDF or resume download link was found.

### SHOULD FIX

1. **.gitignore coverage is incomplete for `.env*`**
   - `.gitignore` ignores `.env` and several named local variants.
   - It does not use a general `.env*` rule, so other secret-bearing environment files could be committed accidentally.
   - `node_modules` and `dist` are ignored.

2. **Secret scan found one embedded third-party beacon token in unused demo source**
   - `src/shaders/neuform-isolated/sources/flow-field.html` contains a Cloudflare beacon `token` and surrounding analytics configuration.
   - It also loads Cloudflare Insights remotely.
   - Because this demo HTML appears not to be part of the main React entry point, it may be unused; it should still be removed or reviewed before deployment.
   - No `NEXT_PUBLIC_*`, `VITE_*`, private key, common API-key pattern, or confirmed secret was found in tracked source or recent Git history.
   - Git history was scanned for common key formats; this is not a guarantee against novel or removed credentials.

3. **Production build emits dependency compatibility warnings**
   - Build completes successfully.
   - Rollup warnings report that `sRGBEncoding` and `LinearEncoding` exports are missing from the installed Three.js build and originate in `@designcodeio/threeui`.
   - This is a dependency/API compatibility risk.

4. **Bundle-size warnings**
   - `NeuformIsolatedEffects` and `NeuformBatchEffects` produce large chunks.
   - The largest chunk is reported at 505.14 kB, above the 500 kB warning threshold.
   - Heavy shader/3D code should be split or lazy-loaded.

5. **External project images are not self-hosted**
   - Four Unsplash URLs are used for project cards.
   - They lack explicit dimensions and modern-format/size guarantees.
   - External availability and image optimization are not controlled by this deployment.

6. **Portrait image lacks explicit dimensions**
   - `/sid.jpeg` uses the Figma `ThreeDCard` wrapper and has no `width` or `height` attributes.
   - Dimensions and intrinsic aspect ratio are not enforced.

7. **Accessibility and navigation gaps**
   - Social icons do not expose visible text, but the destination anchors need a checked accessible name.
   - Mobile navigation open/close button lacks an explicit `aria-label`/`aria-expanded`.
   - The page uses many animated and low-opacity elements; focus visibility and contrast need explicit verification.

8. **Heading hierarchy should be reviewed**
   - The page appears to have one `h1` in `Hero.tsx`.
   - Section titles use `h2`, with content names and cards using `h3`/`h4`.
   - The contact section uses `h4` for “Follow Me” after `h3`, but no intervening structural issue is present for the page snapshot.

9. **Contact flow is mailto-only**
   - There is no submitted contact form or on-site form backend.
   - End-to-end form delivery, honeypot, and Turnstile checks are not applicable.
   - Mail, phone, and location are publicly exposed in source.

10. **No visible resume/download link**
    - The navigation has no Resume item.

11. **Project descriptions lack measurable outcomes**
   - Emotion Lens, AI Chat Interface, Portfolio Website, and Vtasks App describe features or intent but provide no metrics, users, performance gains, accuracy, uptime, or delivery outcomes.

12. **Legal and analytics status needs follow-up**
   - No React application analytics or consent script was found.
   - Cloudflare Insights is present only in a demo HTML source file.
   - If it is deployed or analytics is later added, add a privacy policy and consent handling/Consent Mode v2 as appropriate.

13. **Security and server configuration**
   - The Vite dev server allows `Access-Control-Allow-Origin: *`; this is not a serverless/API secret risk but should not be assumed appropriate for future endpoints.
   - There is no backend/database/auth/payment API detected; server-side secret isolation, rate limiting, and auth checks are N/A for the current static implementation.

### NICE TO HAVE

1. Improve project card semantics with real anchors for external links and repositories.
2. Add image fallback/loading behavior and convert/host project assets as AVIF/WebP.
3. Add a privacy policy and terms page if on-site forms or collected personal data are introduced.
4. Add skip-navigation, landmark, focus, reduced-motion, and keyboard-state testing.
5. Add Lighthouse/Playwright mobile smoke tests for indexability and Core Web Vitals.

## Page-Level SEO Summary

| Page | Route | Existing title | Existing meta description | H1 | Canonical | Sitemap | Status |
|---|---|---|---|---|---|---|---|
| Portfolio | `/` | `Modern Portfolio Website` | Missing | One H1 in Hero | Missing | Missing | BLOCKER |

The site is currently one indexable SPA route with hash navigation only. No additional application routes were found.

## Image and Link Audit

| Surface | Finding |
|---|---|
| Hero/LCP | No image is used in the hero; the largest visual element is text plus shader/background effects. |
| About portrait | `/sid.jpeg`; meaningful alt text exists; explicit width/height and modern format conversion are missing. |
| Project images | 4 Unsplash remote images; alt text is the project title; explicit dimensions/loading strategy/WebP or AVIF self-hosting are missing. |
| GitHub profile | https://github.com/vs-siddhard checked: HTTP 200. |
| LinkedIn profile | https://www.linkedin.com/in/vssiddhardsai/ could not be validated as 200 by automated HEAD; it may reject automated checks. Manual browser verification is recommended. |
| Instagram profile | URL present; live status not verified. |
| Certificate links | 7 URLs are configured, including 1 VaultofCodes item with no URL. Live HTTP status was not validated in this phase. |
| Project links | 0 live-demo URLs and 0 repository URLs. |
| Resume | No PDF or download link found. |

## Build and Hygiene Audit

- Git initialized: Yes.
- Tracked `.gitignore`: Yes.
- Ignored: `node_modules`, `dist`, and named `.env*.local` variants.
- General `.env*` rule: Missing.
- `.env.example`: Not present.
- Build command: `npm run build`
- Build result: Success.
- Build errors: None.
- Build warnings: Three.js encoding export mismatches and bundle-size threshold warning.
- Lighthouse: Not run during the read-only audit.
- TypeScript/lint script: No `lint` or `typecheck` script is configured.
- Backend: N/A for the current React-only site.

## Broken and Missing Surface Checks

| Check | Result |
|---|---|
| Deployed root | HTTP 200 |
| Deployed `/robots.txt` | HTTP 404 |
| Deployed `/sitemap.xml` | HTTP 404 |
| Deployed random route | HTTP 404 |
| Custom 404 UI | Missing |
| Internal application routes | Hash anchors only |
| `localhost`/`127.0.0.1` in application source | No matches |
| `console.log`/TODO/FIXME | No matches in application source |
| External test/dummy data | Project entries appear to be sample/portfolio content; live-demo and repository URLs are missing |

## Performance and Core Web Vitals Planning

- **LCP:** Hero text and 3D/background visual are rendered after a 1.5-second loading overlay, so LCP timing may be delayed. Avoid meaningful visual-delay logic and preload critical assets.
- **INP:** Large 3D effects, multiple `motion/react` animations, mouse tracking, and heavy chunks may increase interaction cost. Defer/lazy-load nonessential effects.
- **CLS:** The loading overlay may shift layout, and the portrait/project images lack dimensions. Explicit image dimensions and stable containers are required.
- **Fonts:** Montserrat is locally bundled, but font preload and `font-display` behavior should be verified.

## Indexing and Canonical Recommendations for Review

Before fixes, confirm:
- Preferred canonical domain (for example, a custom portfolio domain or the existing Vercel domain).
- Whether https://siddhardhportfolio.vercel.app/ should remain the primary deployment URL or be redirected to a custom domain.
- AI training bot policy. This audit does not propose blocking or allowing `GPTBot`, `ClaudeBot`, or `Google-Extended` until explicitly decided.
