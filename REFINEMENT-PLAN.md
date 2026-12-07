# Red Land Masala website refinement plan

Prepared 8 December 2026. Repository `rafeywaleed/redlandmasala`. Branch `design/refinement-plan`. Source baseline `dbb6cb800cba8bd2de6a62f3b41419a5fd5416eb` on `redesign`.

## 1. Implementation brief

Create a visually refined, professional, minimal, responsive product website for Red Land Masala. Make product discovery and enquiries feel clear, reassuring and fast. Retain the brand's Telangana identity, English and Telugu experiences, authentic packaging, ginger garlic paste emphasis, catalogue and wholesale journeys. Preserve the existing mobile interaction in which cards receive their hover treatment when they approach the middle of the screen.

The user requested a detailed plan before implementation so a smaller model can execute the work economically. This document is the deliverable for the planning phase. Visual implementation and prototype construction are future tasks described below.

Use this document as the primary design specification for the refinement. Existing source code remains authoritative for product data, URLs and working business behavior. `DESIGN.md` describes an older serif-based design and conflicts with the current tokens and later entries in `DECISIONS.md`. Reconcile that document during implementation. Preserve relevant factual decisions in `DECISIONS.md` and unresolved content questions in `OPEN-QUESTIONS.md`.

### Completion outcomes

- Visitors recognize the brand, product range and regional origin immediately.
- Ginger garlic paste receives a prominent, identifiable product presentation.
- Visitors reach a product, select a pack size, and open an accurate WhatsApp enquiry easily.
- Retailers, distributors, hotels and caterers can find the appropriate wholesale route.
- Each template feels like part of one visual system in English and Telugu.
- Product imagery has consistent framing, scale and clear space.
- Motion feels deliberate, responds to input and settles quickly.
- Mobile centre activation remains visible, stable and lightweight.
- Reduced motion, keyboard use, zoom, small screens and JavaScript failure have usable outcomes.
- A future implementer can resume from a checkpoint without rereading the whole repository.

## 2. Evidence and limits of this plan

The planning review examined the actual Astro components, shared CSS, motion code, product template, catalogue, routing, configuration, prototype generator and existing reports. The full repository and assets were cloned. A new local and GitHub branch was created.

This is a source-based design review. Fresh visual browser inspection and performance measurements were unavailable during planning. The local dev server exited before becoming ready, and the Playwright browser download returned HTTP 403. The existing `REPORT.md` records earlier home mobile performance around 51–64 and LCP around 4.7 seconds. Those are historical observations, not current measurements. The first implementation phase must establish a fresh baseline.

`npm ci` succeeded during planning. The baseline `npm run check` reported two existing errors in `src/scripts/app.ts`, an optional `mm` used without a guard near line 95 and a `window.setTimeout` fallback narrowed to `never` near line 244. Address these in Phase 0 using the actual initialization flow and a TypeScript-compatible browser feature check. The chained build did not execute because the check failed. These findings are recorded for the implementing model and were left for implementation when the user confirmed the current task was planning only.

### Findings tied to the current code

| Area | Observed implementation | Planned response |
| --- | --- | --- |
| Hero | Seven slides, 4.5-second autoplay, large masked photographs, moving pack, coloured chips, progress and pause | Prototype a calmer paste-first composition and a simplified manual carousel |
| Typography | Anek Latin with compressed widths and heavy headings, Hanken Grotesk body, Anek Telugu | Use Hanken for English hierarchy and Anek Telugu for Telugu, compare an Anek heading variant in prototypes |
| Colour | Warm paper, dark brown hero, saturated product panels, white bordered cards, red and green actions | Give neutral surfaces more space and confine stronger colour to purposeful areas |
| Cards | Border, shadow, inner stage, pigment tint, mask bloom, translated and rotated pack | Reduce simultaneous treatments while retaining the recognizable product response |
| Homepage | Categories, eight featured products, six-spice grid, large statement, format rail, wholesale band, recipes, video, stores | Reorder and consolidate into fewer distinct decision points |
| Mobile effects | `centerActive()` uses viewport or rail IntersectionObservers | Preserve contract, add rail visibility gating, predictable row behavior and teardown |
| Hero accessibility | Warmed inactive slides remain displayed with opacity zero | Make inactive interactive descendants unfocusable and unavailable to assistive technology |
| Hero lifecycle | Secondary warming timeout is not stored for cleanup | Track all timers if carousel remains |
| Hero gestures | Horizontal distance alone decides a swipe | Track both axes and cancellation to preserve vertical scrolling |
| Menu | Full-screen dialog, inert background, Escape and focus return | Verify focus containment, viewport changes, route navigation and cleanup |
| Product page | Large mobile image block precedes the details, bottom order bar exists | Bring name and key choices forward and verify bar visibility and safe-area behavior |
| Page transitions | Full-root vertical wipe | Prototype a restrained crossfade with reduced-motion fallback |
| Global texture | Fixed full-screen filtered SVG texture overlay | Remove from the recommended design to reduce visual noise and compositing work |
| Documentation | Multiple historic design directions coexist | Explicitly update current design contract and progress ledger |
| Existing prototypes | Frozen A/B/C builds in `public/prototypes`, produced from historical commits | Preserve comparison history and add a scoped new source-based comparison |

These findings describe source structure and likely improvement opportunities. Confirm visible symptoms in the baseline screenshots before treating them as measured defects.

## 3. Audience and marketing priorities

Audience assumptions come from the current bilingual site and its wholesale pages. They should guide design without inventing customer research.

| Audience | Main question | Design response | Main action |
| --- | --- | --- | --- |
| Home cook | Which product and size suit my cooking? | Recognizable pack, clear name, cooking uses, sizes | Browse products, then enquire on WhatsApp |
| Repeat buyer | Where is the product I already know? | Visible search, category navigation, familiar packaging | Open product or marketplace listing |
| Kirana retailer or distributor | What can I stock and how do I contact the supplier? | Pack formats, supply information, retailer route | Wholesale enquiry |
| Hotel or catering buyer | Are suitable bulk formats available? | Bulk paste and catering routes, precise enquiry fields | Bulk enquiry or call |
| Telugu reader | Can I comfortably read and navigate? | Prominent language switch, adequate Telugu type size and line height | Equivalent product and enquiry journey |

Prioritize comprehension, product identification and contact confidence. Use the established brand mark and actual packs. Preserve the repository's contact details and existing business facts. Treat claims such as `133+`, family-run since 1994, and FSSAI status as existing supplied claims, not newly verified marketing evidence. Do not add awards, testimonials, ratings, delivery promises, discount percentages, certification seals, health benefits or sourcing guarantees without supporting information.

Keep the current distinction between online catalogue and ordering channels clear. There is no cart or checkout in this project. Use “Explore products” for catalogue navigation and “Enquire on WhatsApp” where price or availability needs confirmation. Preserve existing product-specific Flipkart destinations.

## 4. Recommended art direction

Use warm off-white surfaces, deep red accents, dark readable text, disciplined spacing, strong authentic packaging and a small amount of spice colour. The brand should feel established, approachable and carefully presented to everyday buyers and trade customers.

Visual hierarchy should come from scale, spacing and alignment. Keep decorative washes as occasional supporting elements. A page should offer one dominant visual focus per viewport. Give the hero and one spice feature room to be expressive, and keep search, forms, product facts and navigation quiet.

### Default decisions for the implementing model

1. Use a light, paste-first hero as the recommended prototype.
2. Use Hanken Grotesk for English headings and body copy. Use Anek Telugu for Telugu text.
3. Retain deep red as the main brand action colour and green specifically for WhatsApp actions.
4. Use 12px card corners, 10px action corners and pill-shaped size or filter chips.
5. Use a 1280px main content width with consistent responsive gutters.
6. Keep static essential content visible immediately.
7. Keep native touch scrolling. Prototype native desktop scrolling as the default and compare with the current Lenis behavior only if needed.
8. Use small image movement and colour response for cards, with matching keyboard and touch states.
9. Give uncertain hero and typography decisions a small comparison prototype before propagating them across templates.
10. Preserve data, route paths, enquiry destinations, language counterparts and structured data relationships.

## 5. Design tokens and typography specification

### Candidate colour tokens

These are design values to implement and contrast-check, not pre-certified combinations.

| Token | Proposed value | Purpose |
| --- | --- | --- |
| `--paper` | `#FCF9F4` | Main page surface |
| `--paper-2` | `#F3ECE2` | Soft section and image stage surface |
| `--card` / `--white` | `#FFFFFF` | Cards, inputs and focused surfaces |
| `--ink` | `#241A15` | Main text |
| `--ink-muted` | `#66594F` | Supporting text |
| `--laterite` | `#A92D20` | Brand actions and selected accents |
| `--red-deep` | `#842217` | Red interaction state |
| `--leaf` | `#285438` | WhatsApp actions |
| `--haldi` | `#E8AD38` | Small accents and decorative spice colour |
| `--rule` | Ink at approximately 14% over surface | Subtle decorative boundaries |

Keep per-product pigment values in `src/data/products.ts`. Test actual text on every product pigment using `scripts/check-contrast.mjs`. Use stronger explicit borders for controls where a subtle decorative rule does not provide sufficient identification. Validate normal text at 4.5:1, large text at 3:1, and meaningful UI boundaries/focus indicators at 3:1 against adjacent colours.

### Typography

The repository already includes the chosen font families, so start with those local resources. The proposed Hanken heading treatment reduces the dense appearance of the current compressed Anek headings. Anek Telugu gives the regional language a coherent, legible system.

| Role | Phone | Desktop | Weight | Line height |
| --- | --- | --- | --- | --- |
| Hero heading, English | 38–44px | 60–72px | 650–700 | 1.08–1.12 |
| Interior H1, English | 34–40px | 48–56px | 650–700 | 1.12 |
| Section heading, English | 28–32px | 36–44px | 600–650 | 1.18 |
| Card heading, English | 18–20px | 20–22px | 600 | 1.25 |
| Body | 16px | 17–18px | 400 | 1.6 |
| Buttons/navigation | 15–16px | 15–16px | 500–600 | 1.3 |
| Supporting text | 14px | 14px | 400–500 | 1.5 |

Use fluid sizes within these bounds. Avoid fixed-width text blocks that force poor line breaks. Target roughly 12–18 characters per line in the hero headline and 55–65 characters per line for long body copy. Apply only subtle negative letter spacing to large English headings, approximately -0.02em. Use normal width and normal tracking for body copy.

For Telugu, use 32–38px phone hero text, 46–56px desktop hero text, 26–30px section headings and 17–18px body text. Start with heading line height 1.35 and body line height 1.7. Use normal tracking and width. Check actual long product names and translated action labels. Allow Telugu text to grow vertically. Keep Telugu glyphs out of line masks that clip marks above or below the baseline.

Font loading must match actual use. Inspect the generated font requests and `@font-face` weights. Replace the unconditional Anek Latin preload if Hanken becomes the main English face. Preload at most the primary above-the-fold face needed by that locale. Avoid downloading duplicate subsets. Retain Anek Telugu on English pages where product names use it. Match fallback metrics where practical and confirm that font swap does not move actions or cause heading clipping.

### Layout tokens

- Content width 1280px. Long text width about 720px.
- Gutters 16px at 320–359px, 20px at 360–639px, 28px at 640–1023px, 40–48px above 1024px.
- Spacing scale 4, 8, 12, 16, 24, 32, 48, 64, 80 and 104px.
- Section spacing 56–64px phone, 72–80px tablet, 88–104px desktop.
- Main header approximately 64px phone and 76px desktop, growing if content needs it.
- Cards use a subtle boundary and minimal resting shadow. Hover shadow belongs on a pseudo-element whose opacity changes, when that provides a cheaper effect than animated shadow blur.
- Buttons have at least 44px target height, normally 48–52px. Inputs use at least 16px text.
- Define consistent z-index roles for content, header, product action bar, floating action, notice and menu. Check overlapping fixed elements as one system.

## 6. Homepage structure and content

Recommended sequence is hero, categories, featured products, spice discovery, compact company/wholesale story, recipes, purchase routes and footer. Retain useful content from sections that are consolidated by placing it in the appropriate destination page.

### 6.1 Header

Keep the logo recognizably faithful, with sufficient clear space. Use one light header surface in the recommended design. Main desktop navigation remains Products, Wholesale, Our story, Recipes and Where to buy, mapped to the existing routes and localized labels. Keep Contact in the mobile menu and footer. Show an obvious language switch. The desktop WhatsApp action should feel secondary to browsing the products.

On mobile, use logo, language switch and menu button. Ensure all three fit at 320px with real Telugu labels. Keep the header visible initially. Any scroll-away behavior must retain keyboard visibility, avoid jitter on small direction changes, and return when scrolling upward. Prototype a continuously visible header if the auto-hide behavior feels distracting.

Mobile menu should prioritize search and simple navigation. Retain category shortcuts but reduce decorative imagery if it adds clutter or weight. Use one clear bottom WhatsApp action with call/email links. The menu body scrolls independently in short landscape viewports. Handle Escape, close button, focus return, focus containment, route changes and body scroll restoration. Provide a usable navigation fallback when JavaScript is unavailable.

### 6.2 Hero, recommended prototype D

Desktop uses a two-column composition with approximately 46% text and 54% product art. Keep the copy column aligned to the page grid. Use a warm light background, a subtle tinted product stage, one actual ginger garlic paste pack and an optional existing ingredient photograph. Maintain clear space around the pack and avoid enlarging low-resolution packaging beyond a convincing size.

Candidate English copy is “Everyday flavour. Rooted in Telangana.” Supporting text is “Ginger garlic paste, spice powders and masalas from Red Land, made in Kohir since 1994.” This is proposed copy for review against the supplied business facts. If translations are unavailable, retain equivalent existing bilingual copy while implementing layout. Avoid silently publishing placeholder Telugu.

Primary action is “Explore products”, linked to `/spices/`. Secondary action is “Wholesale enquiry”, linked to `/wholesale/`. The featured pack links to its existing product route, with a visible product name. WhatsApp remains accessible through the header or menu. Use one short origin line with existing supplied facts instead of a cluster of promotional badges.

Phone order is heading, supporting sentence, product visual, actions and compact origin line. At 390px width, target a 220–280px product art area. Use normal document flow and content-based height. Short viewports and zoom may scroll naturally. Do not hide the supporting sentence merely because viewport height is short. Ensure the real pack remains prominent and the main action follows directly after it.

Set intrinsic image dimensions and an intentional aspect ratio. Prioritize the likely LCP image only. Keep the hero text, pack and actions visible at initial paint. Any entrance effect should be limited to a short transform on secondary decoration.

### 6.3 Alternative hero, prototype E

Keep the existing darker product stage as a comparison, with improved type, calmer spacing and a manual product selector. Show ginger garlic paste first. Limit the comparison to three featured products for this prototype. Allow longer product discovery through the catalogue.

Default to manual selection. If an autoplay version is retained for explicit comparison, use at least six seconds per slide, stop on user selection or focus, pause when offscreen or hidden, expose a correctly labelled pause/resume control and disable autoplay under reduced motion or data-saving mode. Inactive slides must be inert and hidden from assistive technology. Image warming must be bounded and fully cleaned up.

Desktop controls should look like a small product navigation group. Phone controls should fit or scroll with a visible affordance. Preserve vertical touch scrolling and only interpret a swipe when horizontal movement is dominant. Handle `pointercancel`. A swipe must suppress only its resulting click, then clear that suppression.

### 6.4 Category discovery

Place four category links below the hero with positive spacing. Use two columns on phone and four on desktop. Each card has a category name, real product count derived from `inCategory`, and a disciplined pack composition. Prefer one or two packs where three become indistinct. Use a quiet tinted stage and a small arrow affordance.

Retain the existing category routes. Keep card height flexible. Give Telugu labels room to wrap. The image response should be a 3–4px lift with a mild tint change. Match the treatment for keyboard focus and mobile centre activation.

### 6.5 Featured products

Use the heading “Find your everyday favourites” or the existing translated equivalent until reviewed. This avoids asserting measured popularity. Lead the set with ginger garlic paste, followed by the existing representative products. Recommend four products on the homepage, with a clear “View all products” link. Keep the rest available through the catalogue.

Use a two-column phone grid, three-column tablet grid where appropriate and four columns on desktop. At very narrow widths, keep names and actions readable before optimizing the number of visible cards. Each card includes image, main name, optional secondary language name, concise size summary and WhatsApp enquiry. Preserve product-specific marketplace access as a secondary text action where it exists.

The main product link should have a clear full image/name target. Keep enquiry and marketplace actions as sibling links, never nested inside it. Keep actions visible at rest. Avoid showing every pack-size label if this turns into a paragraph. Show a short summary and expose the complete sizes on the product page.

### 6.6 Spice discovery

Retain `SpiceShelf.astro` as one expressive section. Reduce large blocks of saturated colour by using lighter tinted surfaces around the spice imagery, or retain the existing colour fields only in prototype E for comparison. Use one consistent image treatment and pack position across all six spices.

The label and cooking uses remain legible before interaction. Use a 1.025 image scale and at most a 4px pack lift. On phone, evaluate a two-column grid at 390px and a single column if the English or Telugu labels cannot fit comfortably at 320px. Preserve all six products. The product link remains a normal one-tap action.

### 6.7 Company and wholesale section

Combine the oversized statement, format rail and wholesale band into one compact composition. Present supplied origin facts in a readable paragraph, show representative verified pack formats, and provide links for home-size and bulk enquiries. If format imagery is schematic, label it as an illustration in prototypes and avoid implying it is an actual package photograph.

Use a clear heading such as “For home kitchens and busy kitchens.” Include a concise route to wholesale supply and the existing retailer/caterer pages. Keep detailed pack formats and supply explanations on `/wholesale/`. Preserve the brand story link.

If the horizontal format rail survives testing, use native scrolling, visible next-item space, keyboard access and centre activation gated by vertical visibility. Remove mandatory scroll snapping if it interferes with ordinary scrolling. Use proximity snapping by default.

### 6.8 Recipes and purchase routes

Keep three recipe cards with consistent 4:3 imagery. Use a 1.025 image zoom, visible title and associated product. On phone, a horizontal rail can show approximately 86% of one card with part of the next card visible. Ensure keyboard access and labelled controls if arrows are provided.

Move the standalone video into Our story, or place it as a secondary preview inside the company section if it earns its space in review. Keep click-to-load video behavior and a meaningful poster. Provide a normal channel link as fallback.

Purchase routes should clearly distinguish WhatsApp enquiry, product-specific Flipkart links where available, general marketplace search, and physical locations. Do not create new marketplace availability claims. Use the existing `Stores.astro` data and links.

## 7. Shared product card specification

Keep the existing `PackCard.astro` and `Pack.astro` structure where possible. Establish a consistent image stage with object containment and optical alignment. Tall cartons and wide jars should feel balanced without distorting their aspect ratios. Use small per-format layout adjustments only when repeated asset shapes justify them.

Resting state has a light stage, readable text and one subtle boundary. Interaction state changes tint and border emphasis, raises the pack 4px and optionally rotates it by at most 1 degree. Use one treatment across hover, `:focus-within` and `.is-active`. Keep the card container stable on touch to preserve target positions.

Reserve image space before loading. Use actual responsive `sizes` based on the grid rather than the generic existing default for every context. Do not enlarge low-resolution assets to giant widths. Where an image is missing, use a clearly labelled neutral product placeholder. The existing fabricated carton fallback should not imply that it depicts real packaging.

Selected, focused, pressed and loading states must be visually distinct. Keyboard focus gets an outline independent of animation. Keep click destinations and enquiry text intact, including product slug and localized name.

## 8. Interior page specifications

### Catalogue and category pages

Keep `/spices/` and current category routes. Reduce `PageHead.astro` height so search and initial products appear sooner. Keep a persistent search label, visible category choices and a result count. Search must still match English, Telugu, Hindi names and slug data already provided.

Add a clear-search button when a query is present and a useful empty state with a reset action. Announce result count politely without announcing every keystroke excessively. Preserve query from `?q=` and update URL state without generating a history entry per keystroke. Verify back navigation returns the expected query. Normalize Unicode consistently if normalization is added. Keep whitespace-only queries equivalent to an empty query.

Treat category links as navigation to category pages. Do not imply they are live in-place filters unless that behavior is implemented completely. If carrying a search query across categories, define and test it deliberately. Hidden cards must be removed from tab order and from centre activation. Refresh layout-dependent animation only after results change, with one update per event burst.

### Product detail

At desktop use a calm two-column layout, approximately 45% image and 55% information. Start sticky image behavior below the header and stop at the section boundary. Keep product image inside a restrained tinted surface.

On phone, show breadcrumb and name before or alongside a compact image stage. Aim for a 240–300px stage at 390px width, subject to packaging proportions. Then show summary, sizes and enquiry action. Avoid letting the image consume nearly an entire viewport before identification and choices.

Pack selection remains an `aria-pressed` button group. A selection must update every product order link and analytics pack value, including the mobile action bar. No-selection or unknown-size cases use the existing enquiry fallback. Check the initial selection and message before any click.

Verify the existing bottom `.bar` placement and sticky behavior in a real browser. If replacing it with a fixed bar, reserve content clearance, respect safe areas, and suppress conflicting floating actions. It must not cover the last content, footer or focused form controls. Show the selected size where it fits, with an accessible equivalent when it does not. External links retain meaningful labels.

Use readable sections for uses, supplied ingredients, storage, recipes and related products. Preserve the “check pack” note. Keep uncertain ingredient facts marked for owner review. Avoid duplicating the same summary immediately in multiple sections.

### Wholesale hub and audience pages

Retain the existing hub and three child routes. Lead with who is served, supplied format information and an enquiry action. Use clearly differentiated links for retailers/distributors, hotels/caterers and bulk ginger garlic paste. Preserve existing business copy until factual edits are reviewed.

Enquiry forms should use visible labels, required indicators and appropriate autocomplete/input modes. Collect only details already needed for the enquiry. Keep validation next to the field and an accessible status region. Preserve entered information on a network failure. Disable duplicate submission only while a request is genuinely pending and restore controls after failure.

Review the current `form()` logic because a configured Web3Forms key can determine the submission route even when the user selects a specific channel. Ensure the visible label accurately describes the chosen behavior. Default WhatsApp and mailto handoffs must not claim a message was successfully delivered. Preserve the existing configuration approach and destinations.

### Our story

Use a compact opening, supplied family/business history, authentic product/process assets where available, and the existing video preview. Keep generated scenery separate from factual representations of a factory or staff. Use normal paragraphs and a small set of supplied facts. Avoid manufacturing a timeline with unsupported milestones.

### Recipe index and detail

Reuse `RecipeCard.astro` across related contexts where it matches the required information. Keep photo ratio, title size and spacing consistent. Recipe details prioritize title, cooking time, ingredients, ordered steps and the associated products. Preserve recipe schema and supplied quantities. Provide a simple print style if already present, and only add one if needed to make the recipe usable.

### Where to buy and contact

Make phone, WhatsApp, email and both existing locations easy to scan. Distinguish the Kohir works from the Hyderabad sale depot using current source content. Preserve map URLs and existing uncertainty about the Kohir location. Use maps as links or click-to-load embeds to limit initial third-party work.

### FAQ, legal and 404

Apply shared type, spacing and header/footer refinements. Keep semantic FAQ controls and keyboard operation. Legal text gets a readable narrow column. The 404 page provides useful home and catalogue links. Confirm locale behavior for any localized route and retain current status/routing behavior.

### Footer

Use a clear grid of brand/contact, products, company and trade links. Keep legal details and language switching available. Use headings that identify useful groups, avoid repeating promotional sections, and preserve social URLs. On phone stack groups in a sensible reading order with ample tap spacing.

## 9. Motion and microinteraction contract

### Motion values

| Interaction | Duration | Movement | Behavior |
| --- | --- | --- | --- |
| Button press | 100–140ms | Scale to 0.98 | Restore on release |
| Link underline | 160–200ms | Transform scale | Visible keyboard focus separately |
| Card response | 200–260ms | Pack up to 4px, rotation up to 1 degree | Shared hover, focus and touch styling |
| Recipe image | 260–320ms | Scale up to 1.025 | Container clips overflow |
| Section reveal | 320–420ms | Up to 12px and opacity | Once, below fold only |
| Small group reveal | 35–45ms stagger | Same as section reveal | Total sequence under 600ms |
| Menu open/close | 180–240ms | Opacity and up to 8px | Focus management takes priority |
| Page change | 140–180ms | Short crossfade | Preserve navigation and scroll semantics |
| Manual hero change | 240–320ms | Crossfade, small pack movement | Active state and focus remain correct |

Use the existing ease-out curve or `cubic-bezier(.22,1,.36,1)`. Prefer CSS for hover, focus and press states. Use GSAP only for effects that benefit from its lifecycle or sequencing. Retain one coordinated clock if Lenis remains. Avoid creating another permanent animation loop.

Remove full-page grain, pointer-following product movement, continuous zoom and long text scrub effects from the recommended design. Keep essential headings and the hero product visible at first paint. Large catalogue grids should not animate every item in one long sequence. Render products normally and use local interactions.

Use transform and opacity as primary animated properties. Treat masks, clip paths, filters and shadow blur as effects to profile before retaining. Never animate layout properties to move a card. Limit temporary `will-change` to elements actively animating and remove it afterward.

### Reduced motion

Maintain visible selected states, tint changes and focus indicators while eliminating lift, rotation, zoom, auto-advance, scroll interpolation, masked text reveals and page wipes. Changes should be immediate or near-immediate. Respond when the preference changes during a session. Mobile centre activation may continue changing colour to communicate state without movement.

### Lifecycle corrections in `src/scripts/app.ts`

- Store and cancel every hero timer, including deferred image warming.
- Dispose observers, per-page event listeners, pending animation frames and delayed callbacks on `astro:before-swap`.
- Ensure `document.fonts.ready` callbacks cannot refresh an obsolete page after navigation. Use a page-generation check or equivalent simple ownership guard.
- Explicitly retain and revert SplitText instances when used, or remove splitting where ordinary text gives the desired result.
- Do not hide readable text if animation setup fails.
- Keep menu cleanup responsible for overflow, inert state and focus ownership.
- Reset swipe state after cancellation and after the handled click.
- Debounced catalogue tracking timers must be canceled on teardown.
- Verify any click delegation runs once for the application and page-specific handlers run once per page.
- Keep page transitions compatible with back/forward navigation, anchors, form inputs and the skip link.

## 10. Mobile centre activation specification

This behavior is a required part of the redesign. Retain `data-center` and `.is-active` as the existing interface where practical.

### Vertical grids and cards

Use a central activation band approximately 40–60% down the usable viewport. Account for fixed header and bottom controls when calculating the usable area. For cards in a two-column row, both cards can activate together when that row crosses the band. This is intentional and more stable than picking an arbitrary left or right winner.

IntersectionObserver margins expressed in percentages are resolved against root width. Therefore the existing `-40% 0px -40% 0px` is not a reliable 20%-high viewport band on all aspect ratios. Compute vertical margins in pixels from the viewport height and rebuild the observer after meaningful viewport changes. Validate after device rotation and browser toolbar resizing. Prefer a debounced resize update over rebuilding on every small visual-viewport event.

Activate cards intersecting the band. Remove state when they leave it. Add a small hysteresis zone if testing exposes flicker at the boundary. Do not trigger navigation, focus, selection, announcements or auto-scroll from centre activation. Essential text and actions remain visible throughout.

### Horizontal rails

The existing rail observer uses the scroller as root. Add an outer viewport observer so cards do not remain actively animated while their rail is offscreen. The rail must be vertically visible in the useful viewport area before its horizontal centre state is applied.

Within a visible rail, select the card nearest its horizontal centre. IntersectionObserver can narrow candidates. If a scroll listener is necessary, use one passive listener per rail and at most one queued `requestAnimationFrame` measurement. Read all rectangles before writing classes. Update only if the winner changes. Include a small hysteresis threshold, such as 12px, before switching between almost-equidistant candidates.

When a rail becomes a desktop grid, use the grid behavior rather than a stale horizontal observer. Recompute at the layout breakpoint. Cancel queued work and clear active classes on navigation.

### Input modes

Fine-pointer hover uses CSS hover, keyboard focus uses `:focus-within` or `:focus-visible`, and touch uses the centre state. Use capability media queries and input events thoughtfully on hybrid devices. A narrow desktop window still needs mouse hover. A tablet with a trackpad must support both keyboard and touch. Avoid testing mobile behavior using viewport width alone.

### Required interaction checks

- Centre a category row, featured product row and spice row on a touch-emulated phone.
- Confirm the expected art/tint state while names and actions stay fixed and visible.
- Scroll away and confirm state clears.
- Swipe a recipe or format rail and confirm the centred card receives the effect.
- Move that rail offscreen and confirm its active motion stops.
- Filter the catalogue and confirm hidden items cannot remain active.
- Rotate the viewport and cross responsive breakpoints.
- Enable reduced motion and confirm static tint/focus feedback remains.
- Navigate away and return repeatedly without accumulating observers or listeners.

## 11. Performance and asset plan

### Working budgets

Budgets are implementation targets and require measurement on a production build.

| Measure | Target |
| --- | --- |
| Mobile Lighthouse performance | At least 90 on home and catalogue, preserve strong interior results |
| Lab LCP | Aim for 2.5 seconds or less under the recorded test profile |
| CLS | 0.1 or less |
| Field INP, when sufficient real data exists | 200ms or less |
| Lab interaction responsiveness | No repeated long tasks or visible input lag in the tested journeys |
| Initial compressed application JS | Aim for 90KB or less, document baseline and justified exceptions |
| Initial mobile hero image transfer | Aim for 150KB or less for the dominant image |
| Total initial mobile transfer before scrolling | Aim for 700KB or less, excluding user-initiated video |
| Fonts requested for the first screen | Aim for 150KB or less combined |

Lighthouse is a diagnostic signal. Do not claim field Core Web Vitals success from a local report. Compare three runs under the same browser version, viewport, throttling, cache and build conditions. Record median values and the LCP element.

### Image work

Inventory source dimensions and generated variants before changing quality. Use `src/lib/images.ts`, `Pack.astro` and Astro's existing image pipeline. Hero `sizes` must reflect its actual layout, replacing the existing 130vw phone declaration if the new composition is narrower. Keep one high-priority LCP candidate and avoid eager-loading every hidden slide or menu pack.

Use AVIF/WebP with a compatible fallback through the existing pipeline. Give every image a stable slot. Lazy-load below-fold assets. Preserve packaging logos and lettering exactly. Generated ingredient imagery may support atmosphere but must not replace authentic product labels. Review existing AI watermarks and content origin before final visual approval. Prefer an existing suitable crop when it meets quality requirements.

Reduce repeated costly drop shadows on pack images. Use a restrained static shadow or a simple stage shadow when it gives equivalent depth. Verify edge quality against both light and coloured backgrounds.

### JavaScript and scrolling

Inspect the production bundle before removing dependencies. Dynamically load optional animation code only if it produces an actual initial-load benefit. If native scrolling passes visual review, remove Lenis initialization and then remove its dependency only when no code or prototype needs it. Avoid broad dependency upgrades during visual refinement.

Review `prefetchAll: true` against actual generated behavior and network requests. Scope prefetching if it creates unnecessary work across many catalogue links. Keep third-party media behind a user action. Respect data-saving preferences for speculative image loads and optional media.

Static prototype files consume deployment size even when they do not load on ordinary pages. Keep them out of sitemap and production navigation. Decide their deployment treatment explicitly at release. Do not delete them during this planning or comparison phase.

## 12. Prototype plan for uncertain decisions

Build a small comparison surface only during implementation. Keep existing A/B/C snapshots intact for historical reference. Add a new source-based prototype route, for example `src/pages/prototypes/refinement.astro`, with `noindex`, English/Telugu examples and realistic viewport sizes. Exclude new prototype routes from sitemap generation.

Prototype D presents the recommended light paste-first hero, Hanken hierarchy, clean category cards and one row of refined product cards. Prototype E presents the calmer dark manual hero using identical content and assets. Include an Anek heading toggle only on the comparison surface if the typography choice still needs review. Change one design variable at a time so the comparison is meaningful.

Include one interactive centre-activation sample and one product detail first screen. Show the actual mobile menu and a long Telugu label. Provide direct full-page preview links. Desktop preview frames alone are insufficient for testing phone scrolling and focus.

Use shared components with narrowly scoped variant props where that avoids duplication. Keep the variant surface small. Do not introduce a site-wide theme framework solely for two comparisons. Do not run `scripts/prototypes.mjs` blindly because it rebuilds historic versions and rewrites the existing comparison index.

Choose D unless review shows weaker pack visibility or readability. If owner feedback is pending, continue implementing shared, reversible improvements and keep the unchosen treatment in the prototype. Record the chosen direction and rationale in the checkpoint.

## 13. File-by-file implementation map

| File or area | Work |
| --- | --- |
| `src/styles/tokens.css` | Proposed palette, scale, spacing, radii, typography and motion tokens |
| `src/styles/base.css` | Heading/body hierarchy, focus, controls, reduced motion, remove global grain, refine page transition |
| `src/layouts/Base.astro` | Font imports/preloads, shared action clearance, locale behavior, prototype metadata support |
| `src/components/Header.astro` | Cleaner header/menu, navigation hierarchy, focus and small-screen behavior |
| `src/components/Footer.astro` | Compact grouped links, contact clarity, responsive layout |
| `src/components/Hero.astro` | Paste-first composition and scoped comparison variant |
| `src/pages/[...lang]/index.astro` | Revised section order, fewer repetitions, product selection and consolidation |
| `src/components/Pack.astro` | Context-aware image sizes, placeholder honesty, optical consistency |
| `src/components/PackCard.astro` | Refined card surfaces, names, size summary, actions and shared states |
| `src/components/CardGrid.astro` | Grid widths/gaps and appropriate image sizing context |
| `src/components/SpiceShelf.astro` | Consistent art scale, reduced movement, readable bilingual labels |
| `src/components/RecipeCard.astro` | Match recipe presentation and interaction states |
| `src/components/PageHead.astro` | Compact interior-page opening and breadcrumbs |
| `src/components/Stores.astro` | Clear purchase destinations and labels |
| `src/components/EnquiryForm.astro` | Labels, validation, pending/failure states and route clarity |
| `src/components/Faq.astro` | Accessible disclosure styling and focus states |
| `src/pages/[...lang]/spices/index.astro` | Search, count, reset, grid and empty state |
| `src/pages/[...lang]/spices/[category]/index.astro` | Category hierarchy and consistent cards |
| `src/pages/[...lang]/spices/[category]/[slug].astro` | Product layout, size controls, facts and mobile order bar |
| `src/pages/[...lang]/wholesale/[...page].astro` | Trade hierarchy and shared enquiry treatment |
| Other localized page templates | Apply shared hierarchy while preserving their distinct content purpose |
| `src/scripts/app.ts` | Centre activation, menu lifecycle, carousel if retained, search and motion cleanup |
| `src/i18n/index.ts` | New functional labels and corresponding Telugu strings |
| `src/data/*.ts` | Preserve product facts, adjust only presentation selections when needed |
| `src/lib/links.ts`, `src/lib/schema.ts` | Reuse existing helpers, verify behavior after template changes |
| `astro.config.mjs` | Exclude prototype routes and review prefetch only when measured |
| `scripts/check-contrast.mjs` | Validate revised tokens and pigments |
| `scripts/matrix.mjs`, `scripts/axe.mjs` | Reuse existing checks, add targeted missing interaction checks |
| `DESIGN.md` | Replace stale design contract with the implemented current system |
| `DECISIONS.md` | Append decisions with reason and date |
| `REPORT.md` | Update measured results and unresolved limitations after implementation |

## 14. Execution phases for a smaller model

Work sequentially. Keep each phase independently reviewable. Commit coherent phases and record the next task. Avoid rereading all source files for each phase.

### Phase 0 — Establish baseline

Read this plan, `package.json`, `DESIGN.md`, recent `DECISIONS.md`, `OPEN-QUESTIONS.md` and relevant repository instructions. Confirm branch and clean status. Compare the current branch head to the baseline SHA. Record intervening changes before editing.

Install with `npm ci`. Run `npm run check`, `npm run build`, then the production preview server. Diagnose environment or dependency issues separately from design. Capture English and Telugu homepage, catalogue, one paste product, one masala product, wholesale, recipe and mobile menu at 390px and 1440px. Record image requests, JS transfer, initial console errors and representative performance.

Create `REFINEMENT-PROGRESS.md` with phase state, current commit, decisions, files changed, checks run, known failures and next exact task. A short ledger is sufficient.

Done when the existing experience is documented and limitations are explicitly recorded. If browser tooling is blocked, complete source-based preparation and keep visual validation marked pending.

### Phase 1 — Tokens and comparison prototype

Implement proposed typography, spacing and colour in the new prototype surface first. Build D and E using real assets. Include one product card, category row and Telugu example. Keep production templates usable while comparing.

Check 320px, 390px, 768px and 1440px, keyboard focus, reduced motion and contrast. Record the recommended prototype. Proceed with D under the documented assumption if feedback is pending.

Suggested commit subject `design: add refinement prototype and visual tokens`.

### Phase 2 — Shared foundation

Apply chosen tokens and type hierarchy across base styles and layouts. Update fonts/preloads. Refine header, menu, footer, controls and page transitions. Resolve focus, safe-area and navigation behavior. Keep content data and route helpers shared.

Run type/build checks, inspect English and Telugu navigation, 200% zoom and short landscape menu. Update `DESIGN.md` to match the source.

Suggested commit subject `design: refine typography navigation and shared controls`.

### Phase 3 — Homepage

Implement the selected hero, category layout, featured product set, spice section and consolidated company/wholesale section. Refine recipe and purchase sections. Preserve route destinations and clear product identification.

Check first paint, image priority, reading order, mobile height, long translated labels and the full page rhythm. Compare full-page screenshots against baseline. Verify every main action.

Suggested commit subject `design: simplify homepage and feature ginger garlic paste`.

### Phase 4 — Catalogue and product pages

Refine cards, grid and product detail. Implement search count/reset/state behavior. Verify size selection updates all WhatsApp links. Validate missing-photo, missing-marketplace and unknown-size cases using existing data examples.

Check 320px through desktop, keyboard order, search in all supported scripts, link semantics and mobile action-bar clearance.

Suggested commit subject `design: improve catalogue discovery and product enquiries`.

### Phase 5 — Motion and touch parity

Implement the centre-activation rules, observer lifecycle and reduced-motion behavior. Simplify optional animation. Fix retained hero timers and gestures. Check rails, grids, filter changes, navigation cycles and hybrid inputs.

Use targeted automated checks for inactive hero focusability, repeated page transitions and selected-size URLs where existing scripts do not cover those regressions. Avoid broad test-framework changes.

Suggested commit subject `fix: make touch effects and animation lifecycle consistent`.

### Phase 6 — Remaining templates

Apply the shared system to wholesale, story, recipe, contact, stores, FAQ, legal and 404 templates. Verify forms and third-party handoffs without sending real enquiries during tests. Confirm supplied factual content remains accurate to the source.

Suggested commit subject `design: align trade and supporting pages`.

### Phase 7 — Performance, accessibility and delivery

Run the production checks below. Diagnose regressions using request, trace and layout evidence. Optimize the largest actual bottleneck first. Update the progress ledger, design decisions and report. Include screenshots or a working review preview, measured results and unresolved issues.

Confirm release treatment for prototypes before deployment. Finish the authorized implementation on its branch and provide a reviewable diff. Deployment or merge should follow the user's current instructions.

Suggested commit subject `perf: tune assets and verify responsive redesign`.

## 15. Validation matrix

### Existing commands

```sh
npm ci
npm run check
npm run build
node scripts/audit-dist.mjs
node scripts/check-schema.mjs
npm run preview -- --host 0.0.0.0
```

With the preview server available on port 4321, use the existing scripts in another terminal.

```sh
node scripts/matrix.mjs
node scripts/axe.mjs
node scripts/shoot.mjs /tmp/redland-review / /te/ /spices/ /spices/masalas/chicken/ /te/spices/pastes/ginger-garlic-paste/ /wholesale/
```

`npm run build` already runs the contrast prebuild step. Read script output carefully because several audit scripts print findings without necessarily failing the process. Record and resolve findings explicitly. If the preview uses another port, set `BASE` to that URL.

### Screen and input coverage

| Dimension | Cases |
| --- | --- |
| Widths | 320, 360, 390, 430, 768, 1024, 1280, 1440, 1920px |
| Short screens | 667×375 and a short desktop viewport |
| Language | English and Telugu, including long names and action labels |
| Input | Mouse hover, keyboard-only, touch emulation, hybrid device if available |
| Motion | Default and reduced motion, including a runtime preference change |
| Zoom | 200%, plus text reflow inspection at narrow width |
| Loading | Cold cache, slow network profile, unavailable image and delayed font |
| Navigation | Direct entry, internal transition, back/forward, hash link, reload with query |
| Resilience | JavaScript disabled, empty search, missing optional data, form failure |

### Acceptance checklist

- [ ] Actual logo and pack lettering are faithful and readable at intended sizes.
- [ ] Hero has one clear focus and usable main action.
- [ ] No text, product names, buttons or Telugu marks are clipped.
- [ ] No horizontal page overflow or content hidden to mask layout defects.
- [ ] Header, menu, notice, floating button and mobile order bar coexist correctly.
- [ ] All interactive controls have visible keyboard focus and usable targets.
- [ ] Menu focus stays within the open dialog and returns to its trigger on close.
- [ ] Inactive hero slides have no reachable links or duplicated announcements.
- [ ] Touch centre effects work on category, product, spice and recipe treatments.
- [ ] Rail effects stop offscreen and recover after rotation or layout changes.
- [ ] Reduced motion preserves content and clear states.
- [ ] JavaScript failure leaves content, product links and contact navigation usable.
- [ ] Search matches supported names, handles empty results and restores query state.
- [ ] Selected pack appears correctly in every relevant WhatsApp URL.
- [ ] Form status accurately describes a handoff versus a successful submission.
- [ ] Repeated navigation produces no duplicate listeners, timers or stale active cards.
- [ ] Internal links, canonicals, hreflang, schema and redirects remain correct.
- [ ] Prototype pages are excluded from sitemap and clearly marked for review.
- [ ] Production performance is measured, compared and documented.
- [ ] Remaining content uncertainties are listed rather than filled with invented facts.

## 16. Efficient handoff and resume instructions

Give the implementing model this prompt with repository access.

> Work on branch `design/refinement-plan` in `rafeywaleed/redlandmasala`. Read `REFINEMENT-PLAN.md` and follow its phases. Begin with Phase 0, then implement the recommended design in reviewable commits. Use the existing Astro architecture, bilingual data, assets and enquiry helpers. Preserve the required centre-screen touch effects with the rules in section 10. Build the scoped prototypes for uncertain hero and typography decisions. Maintain `REFINEMENT-PROGRESS.md` after each phase with the exact next task, files changed and test results. Use the defaults in the plan for reversible choices. Complete each phase's checks before proceeding and report any genuine tooling or content blocker accurately.

For a short session, assign one phase with this prompt.

> Read `REFINEMENT-PROGRESS.md` and the relevant phase and component sections of `REFINEMENT-PLAN.md`. Complete the next unfinished phase, run its checks, commit the coherent changes, and update the checkpoint with the next exact action. Preserve prior completed work and record any deviation with a concrete reason.

The checkpoint should contain only concise operational information.

```md
## Current state
- Branch and latest commit
- Completed phase
- Current task

## Decisions
- Selected prototype and reason
- Any approved change to the plan

## Verification
- Commands and results
- Screenshot or preview locations
- Outstanding failures and their exact symptoms

## Next task
- Exact files to read
- Concrete change to make
- Acceptance checks to run
```

Read source files in the phase being implemented. Reuse existing components before adding wrappers. Keep prototypes limited to decisions that materially change the design. Finish functional and responsive work before spending time on decorative polish. Record unresolved visual validation honestly when the browser is unavailable.

## 17. Planning delivery state

- [x] Repository cloned with source and assets.
- [x] Current components, motion implementation and historic design notes reviewed.
- [x] New branch `design/refinement-plan` created locally and on GitHub.
- [x] Detailed design, interaction, performance and implementation plan written.
- [ ] Baseline rendered screenshots and fresh performance results, to be completed in Phase 0.
- [ ] Prototype implementation, to be completed in Phase 1.
- [ ] Production redesign, to be completed in Phases 2–7.

The light hero, Hanken English headings, calmer homepage structure and reduced motion amplitudes are proposed design decisions made for this plan. Validate their rendered result in the scoped prototypes before applying final polish.
