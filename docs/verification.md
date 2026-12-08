# DiskPress website verification

## Storage Saver Trio download panels on December 8, 2026

Added a shared Storage Saver Trio panel beside the final download choices on the homepage and iOS product page. It names App Archiver, DiskPress, and DiskPress for Files and describes their respective platforms. Updated the shared Trio URL to the supplied `ct=diskpress.app` attribution, including the existing comparison, FAQ, and terms links. Added four directly authored messages in all six supported languages. Published changelog posts are unchanged.

TypeScript, JavaScript syntax, changelog preservation, and whitespace checks passed. The plain-JavaScript source preview structurally checked all 70 page variants and 56 sitemap URLs. Browser geometry checks covered both product pages in all seven languages at a 320 pixel CSS viewport, with no page or panel overflow. Desktop review confirmed the panel's 24 pixel padding and gap, equal platform-card heights, and the correct bundle destination. Light and dark desktop views were visually reviewed. No browser console errors were observed.

Verification used current templates and CSS through the source preview. It does not validate a fresh Astro production bundle or Cloudflare deployment output.

## Official store badges on November 2, 2026

Replaced both custom Setapp download buttons with the supplied official badge using app ID 2085, vendor ID 1651, and the dark theme. Its async script loads once per homepage, including localized homepages. Setapp stays below the primary App Store actions with the existing one-time purchase explanation. The badge reserves 150 by 60 pixels and supplies a normal link if the script is unavailable. The homepage's narrow layout centers the badge when it wraps above its explanation.

Copied the supplied Mac App Store SVG unchanged into `public/images` and used it for Mac downloads in both homepage purchase areas and the application recovery page. Its proportions and accessible link names are preserved. Store destinations and their existing campaign parameters are unchanged. The privacy policy now discloses the external Setapp badge request and referral identifiers, with six directly authored translations. Existing changelog posts and their translations are unchanged.

TypeScript, JavaScript syntax, source rendering, changelog preservation, and whitespace checks passed. The source preview structurally verified all 70 page variants and all 56 public sitemap URLs. Badge checks confirm the official Setapp script, app and vendor IDs, fallback destinations, and secondary placement. The copied Mac badge matches the supplied source byte for byte.

Browser review covered dark and light appearances and widths from 320 to 1280 pixels. The badges retain their dimensions, App Store click targets match in size, desktop platform cards share a height, and no horizontal overflow was observed. The Mac badge and Setapp badge are keyboard accessible. The official Setapp destination contains the expected vendor and app attribution. With the Setapp script omitted, the fallback remains usable and the download groups retain the same dimensions. The privacy page does not load the badge script. No browser console errors were observed.

Verification used the plain-JavaScript source preview with current templates, CSS, and original assets. No unsigned native build tools were run. This check does not validate a fresh Astro production bundle, generated WebP assets, or Cloudflare deployment output.

## Folded iPhone Duo captures on October 30, 2026

Replaced 35 inner-display captures with current native outer-display captures across all seven website languages. Together with the existing file-copy captures, all 42 iOS images now show the folded Duo at 1398 by 2034 pixels. Fastline captured the same screenshot app and localized sample data as the existing 1.2.0 media. Pixel checks confirmed that the prepared PNGs preserve the native captures, and the website source manifest records their paths, dimensions, and hashes.

The enlarged homepage preview keeps its proportional column layout. Its largest WebP variant now uses the source width of 1398 pixels to avoid upscaling. The modes caption and alternative text were updated directly in all seven languages because the folded screen requires scrolling through the complete list. Media checks now require outer-display sources for every iOS capture.

The production build, TypeScript check, Cloudflare deployment dry run, built-site checks, source catalog checks, language-routing checks, changelog checks, and whitespace checks passed. Built-output verification covered 71 routes, 3,459 internal links, 1,043 asset references, and all 98 native image hashes. Browser checks passed 36 layout cases across both product pages and all seven languages, including mobile and desktop layouts and breakpoint edges. They confirmed original image proportions, equal screenshot-card heights, full-width homepage preview images, desktop top alignment, and no horizontal overflow. The Ukrainian preview was also visually inspected after its image loaded. No browser console errors were observed.

## Larger homepage iPhone preview on October 30, 2026

Replaced the fixed 280 pixel media column and 240 pixel image with proportional columns and an image that fills its column. Removed the separate copy-width limit that left unused horizontal space. Text and media now align at the top with a 32 pixel gap. At a 1440 pixel desktop viewport the screenshot is about 457 pixels wide, compared with 240 pixels before. The image retains its full original proportions.

The panel stacks at 1050 pixels. The stacked preview uses the available width up to 560 pixels, including on phones where the old 200 pixel cap is removed. Responsive image hints follow the new layout, with WebP variants through 1440 pixels for sharp display on high-density screens. No wording, translations, native captures, or changelog posts changed.

Browser checks passed 40 cases across all seven languages at 320, 780, 1050, 1051, and 1440 pixels, plus English checks at 600, 601, 781, 1280, and 1920 pixels. They verified column fill, desktop top alignment, the 32 pixel desktop gap, natural stacking, and absence of horizontal overflow. The production build, TypeScript check, Cloudflare deployment dry run, built-site checks, source rendering checks, and whitespace checks passed. All 98 original localized captures retain their source hashes.

## Optimization focus and screenshot alignment on October 30, 2026

The Mac and iOS product pages now lead with native compression and deduplication. The copy explains that duplicate files remain available and share identical data on the same compatible APFS volume, while file metadata still takes some space. Optional cleanup follows the core feature explanation and includes automatic log removal through Mac monitoring or scheduled iOS Shortcuts.

Removed the screenshot cards' stretched caption row. Paired Mac columns now use the captures' actual aspect ratios, so full images share a height without cropping or a large empty caption area. Content-sized shared rows align the captions and image tops. Stacked cards retain their natural heights. Responsive image size hints use the same proportions. Removed unused comparison-card styles and 38 obsolete catalog entries.

Directly authored six translations for all 27 new source messages. Structural checks passed for all 1,010 active source messages and 70 page variants, covering catalog presence, placeholders, markup, localized links, and metadata. No tool was used to generate or judge translated wording. Published changelog posts and their translations are unchanged.

The production build, TypeScript check, Cloudflare deployment dry run, built-site verification, language-routing tests, changelog checks, and whitespace checks passed. Built output verification covers 71 served routes, 3,459 internal links, 1,036 asset references, and all 98 unchanged localized native captures. Verification used the existing local official WebAssembly compiler backends described below.

Browser geometry checks passed 37 cases across all seven languages on the Mac and iOS pages at 320 and 1440 pixels, plus Mac checks at 780, 781, and 1024 pixels in English, German, and Ukrainian. All screenshot caption gaps were 20 pixels. Side-by-side cards had equal heights and aligned image tops. Paired Mac capture heights matched within one pixel, and stacked cards had their natural 25 pixel bottom inset including the border. No horizontal page overflow occurred. The hero link opens the core optimization section, and a final desktop capture confirms the cleanup panels no longer contain the oversized blank area.

## Version 1.2.0 website update on October 30, 2026

Updated the Mac and iOS product pages, FAQ, CLI guide, and cleanup responsibilities to match the released 1.2.0 apps. The pages describe all seven stage combinations, editable cleanup profiles, removal and keep patterns, recent-file protection, Mac automatic monitoring, iOS Shortcuts, and the limits of iOS Trash support. Both Mac download areas now show a Setapp button and retain the one-time purchase explanation.

Added the approved Fastlane notes for Mac 1.2.0 and iOS 1.2.0, including the existing six localized versions. A source hash fixture confirms all 13 historical release sections are unchanged. The website has 1,021 active source messages with complete six-language catalog coverage. New wording was translated directly. Automated checks validate only structure, coverage, placeholders, routes, and markup, not translated wording.

Replaced 11 old captures with 98 untouched localized Fastlane PNGs, covering 14 screens in each website language. Source paths, hashes, dimensions, and usage are checked. Removed 51 obsolete catalog entries. Astro generated 441 responsive WebP assets and 70 page variants.

Updated Astro to 7.4.4 and Wrangler to 4.156.0 to resolve dependency advisories. The lockfile audit reports zero vulnerabilities. The declared Node minimum now matches Astro's 22.23.4 requirement.

The production build, TypeScript check, and Cloudflare deployment dry run passed. The normal native compiler loader stalled on this Mac, so the successful local build used the matching official WebAssembly backends for Rolldown, Satteri, and the Astro compiler. These local verification packages and environment settings are not committed. No macOS security settings were changed. Cloudflare's existing build and deployment commands remain unchanged.

Built-output checks passed for 71 served routes including the root 404 alias, 3,459 internal links, 1,036 asset references, store and bundle destinations, metadata, sitemap, inline styles, and all localized screenshots. Source checks passed for all 70 page variants, all 56 public sitemap URLs, language routing, placeholders, and error pages.

Browser review covered both product pages in all seven languages at 320, 768, and 1440 pixels. All 42 layout cases had no horizontal page overflow, clipped headings or download labels, or unequal heights within card rows. Light and dark appearances were inspected. Language switching preserved the cleanup anchor and selected the corresponding app screenshot. The iOS cleanup FAQ deep link opened its answer. Both new release entries displayed seven notes. No browser console errors were observed, and the temporary viewport override was reset.

## Setapp one-time purchase correction on October 19, 2026

Corrected the download options, pricing FAQ, support page, and terms to describe DiskPress on Setapp as a standalone one-time purchase, not an app included in a Setapp subscription. The supplied Setapp listing identifies it as a standalone app with a Buy now option. Removed renewal, cancellation, and subscription-expiry guidance. Added the same purchase clarification to the privacy policy without changing its existing activation and usage-reporting disclosures. No fixed price or entitlement to future upgrades was promised.

Updated 14 messages directly in all six language catalogs and removed the obsolete entries. Mac and iOS App Store buttons remain primary, with Setapp as a secondary text link. App screenshots, store URLs, dependencies, and all existing changelog posts and translations remain unchanged.

TypeScript, script syntax, changelog verification, whitespace checks, and structural routing and catalog checks passed. The pure-JavaScript source renderer checked all 70 page variants, their link targets and placeholders, and all 56 sitemap URLs. A shared regression check now validates the English Setapp purchase facts in both source-rendered and built-site output and rejects the former subscription wording.

Browser review covered the homepage, pricing FAQ, support, privacy, and terms at desktop and 320-pixel widths. No horizontal page overflow or browser console errors were observed. The FAQ deep link opened its answer, and the support link reached the Setapp terms section. The primary App Store buttons retained equal dimensions. Styles remain in the document head. The temporary browser viewport was restored after review.

Verification used the existing pure-JavaScript source preview, not a fresh Astro production build. No unsigned native build tools, image processing, security bypasses, or dependency changes were used. Astro bundling and Cloudflare deployment output were not newly verified locally.

## Full website localization on October 19, 2026

Added Simplified Chinese, Traditional Chinese, German, Mexican Spanish, Spanish from Spain, and Ukrainian for all ten page types. This includes the homepage, iOS page, FAQ, CLI guide, changelog, support, both legal pages, direct-only integrity help, and the error page. The separate catalogs contain 987 source messages with six directly authored translations each. Original English changelog posts, executable examples, product identifiers, and app screenshots remain unchanged. Screenshot descriptions and alternative text are localized.

The language selector opens the same page in another language and retains the query string and anchor. First-visit detection respects explicit language URLs, records its visited marker before redirecting, and does not repeat on later visits. Automatic redirection is disabled when browser storage is blocked. The privacy policy explains the new local preferences. Localized HTML is generated during static prerendering, not replaced after rendering in the browser. Inline CSS and system fonts remain in use.

TypeScript, JavaScript syntax, changelog verification, whitespace checks, and structural localization tests passed. Tests cover 19 browser-language combinations, one-time behavior, explicit choices, blocked storage, all route mappings, inline markup preservation, compiler whitespace differences, copyable prose, and localized 404 output. The source preview rendered all 70 English and translated pages with strict catalog coverage, valid placeholders, unique IDs, and valid internal links and anchors. It also checked all 56 indexable URLs, self-referencing canonicals, reciprocal language alternatives, sitemap entries, and the exclusion of integrity help and error pages from indexing.

Browser review covered all six homepage languages at desktop width and all six iOS pages at phone width. All ten German page types were checked at 320 pixels. Additional checks covered Ukrainian CLI controls, Spanish iOS downloads, Traditional Chinese missing-page behavior, keyboard dismissal, mutually exclusive menus, appearance changes, same-page language links, query and anchor preservation, and manual return to English without another redirect. Side-by-side homepage cards had equal heights in every language, and no horizontal page overflow was observed. No browser errors were recorded in the final preview session. Temporary browser overrides were restored after review.

Verification used the plain-JavaScript source preview, not a fresh Astro production build. The preview's missing-file response was fixed during testing. Native build tools, responsive image generation, Astro bundling, and Cloudflare deployment output were not run or newly verified. No security bypass, dependency change, push, or deployment was performed. The commit is local only.

## Storage Saver Trio on October 19, 2026

Added Storage Saver Trio beside Storage Saver Duo in the homepage introduction and bundle section, using the supplied App Store URL without changing its campaign parameters. Equal-height cards distinguish Duo's two Mac apps from Trio's DiskPress for Mac, App Archiver for Mac, and DiskPress for Files for iPhone and iPad. Updated the iOS page, shared availability and pricing answers, and factual bundle access explanation in the terms. Existing changelog posts remain unchanged. Standalone Mac and iOS App Store downloads remain primary, with Setapp secondary.

TypeScript, test-script syntax, changelog verification, whitespace checks, and source-rendered bundle, download, iOS, FAQ, privacy, and terms assertions passed. All four Mac and iOS availability combinations passed, with Trio links hidden whenever either app is unavailable. The released configuration contains six exact Trio listing links and passed 201 internal-anchor checks.

Browser checks passed 14 homepage layout cases at widths from 320 to 1440 pixels in light and dark appearances, including both sides of the stacking breakpoint. Bundle cards have equal heights and aligned titles when side by side, equal padding, equally sized buttons, and centered wrapped button labels. Stacked cards use their own content height. Six additional mobile and desktop checks covered the iOS page, pricing FAQ, and terms. No horizontal overflow or browser errors were observed. Keyboard navigation reached the Trio card and the pricing FAQ deep link opened its answer. Styles remain in the document head with system fonts.

Verification used the plain-JavaScript source preview, not a fresh Astro production build. No unsigned native build tools, dependency changes, push, or deployment were used. The developer-supplied bundle link was checked for exact preservation, but its live App Store listing could not be retrieved by the web lookup tool. No fixed price or discount percentage was added.

## Combined local-change review on October 19, 2026

Reviewed both pending commits together, covering App Store download priority and the iPhone Duo screenshots and Shortcuts update. Corrected the iOS hero image's responsive sizing hint for the stacked tablet layout between 601 and 780 pixels. The image displays at 320 pixels there, but its previous hint advertised 280 pixels. A built-site regression assertion now preserves the correct breakpoint.

Re-ran TypeScript, script syntax, changelog verification, screenshot-source identity, whitespace checks, targeted source-rendered content assertions, all four Mac/iOS availability combinations, and 200 internal-anchor checks. Browser review passed 20 iOS layout cases across ten widths in both appearances, including both sides of the responsive breakpoints, and 12 related-page cases at mobile and desktop widths. Checks covered overflow, equal card heights and padding, accurate hero sizing hints, centered closing downloads, FAQ deep links and keyboard toggling, CSS in the head, and primary Mac/iOS buttons with a secondary Setapp link. No console errors were observed.

The review used the documented plain-JavaScript source preview, not a fresh Astro build. Generated WebP sizes and Cloudflare build output remain unverified because the native toolchain was not run. Existing changelog posts, store URLs, and dependencies remain unchanged. No push or deployment was performed.

## iPhone Duo screenshots and Shortcuts on October 19, 2026

Updated the iOS product page, homepage introduction and download card, shared FAQ, support guidance, Mac CLI cross-reference, and factual iOS privacy and terms descriptions from the supplied English Fastline metadata. The site now distinguishes iOS 16 Shortcuts actions, iOS 26 continuation of app-started work, and iOS 27 background folder actions and Compress File Copy. It explains permissions, system-controlled background execution, unchanged originals, locally retained copy outputs, and the possibility of losing compression when another app saves a copy. Continuous folder monitoring and the CLI remain Mac-only features.

Replaced Overview, Review Selection, and Results with the latest English iPhone Duo outer-display captures. Added the saved-folder Automation and file-copy help captures. All five original PNGs are 1398 by 2034 pixels and remain uncropped. The existing Astro image pipeline is configured for responsive WebP output up to 1080 pixels on the iOS page and 720 pixels on the homepage, without upscaling. Dimensions are reserved, the iOS hero has high fetch priority, and the other captures load lazily.

TypeScript, template syntax, targeted rendered-content assertions, 200 internal-anchor checks, screenshot-source identity checks, and the existing changelog verification passed. The updated assertions cover Shortcuts requirements, copy behavior, authorization, privacy, terms, and removal of outdated manual-only descriptions. Existing changelog posts, store URLs, Mac screenshots, and dependencies are unchanged.

Browser review used a local static preview with the current page source, current CSS, original PNG assets, and the existing layout shell and scripts. Light and dark layout checks covered widths from 320 to 1440 pixels. Side-by-side cards retained equal heights, image proportions were preserved, closing download buttons were centered, and there was no horizontal page overflow. Related FAQ, privacy, terms, support, and CLI pages were checked at 320 pixels. FAQ deep links and keyboard disclosure worked. The Mac and iOS App Store buttons remain equally prominent, with Setapp secondary. No browser console errors were observed. Browser appearance and viewport overrides were restored afterward.

No Astro, Vite, native image processor, or deployment command was run. The preview is not a fresh production build and does not validate generated WebP sizes or Cloudflare output. Production image generation and the complete built-site check remain for the normal build environment. CSS still loads in the document head with the system font stack. This update was prepared for a local commit only, with no push or deployment.

## App Store download priority on October 19, 2026

The homepage hero now gives Mac App Store and iOS App Store equal primary buttons. Setapp remains available as a smaller text link below the buttons and below the Mac platform card's download. Both platform cards retain equal heights on desktop and equally wide primary buttons. The standalone iOS download section keeps its centered alignment. App Store URLs and attribution parameters are unchanged, as are existing changelog posts.

The TypeScript check, component syntax checks, four Mac/iOS availability combinations, targeted rendered-markup assertions, and changelog checks passed. Browser checks of a local static preview covered widths from 320 to 1440 pixels, light and dark appearances, equal button dimensions, platform-card heights, link destinations, keyboard focus, and the iOS page's download alignment. No horizontal overflow or browser errors were observed. Styles remain in the document head and use the system font stack.

The preview reused previously generated page markup and image assets, rendered the updated download components with a plain-JavaScript test renderer, and loaded the current CSS. It was not a fresh Astro production build. No native build tools or deployment commands were run. This change was prepared for a local commit only, with no push or deployment.

## iPhone and iPad release on October 15, 2026

Enabled the released DiskPress for Files download links using the developer-supplied App Store URL and campaign parameters. Apple's public lookup returned the published listing for app ID 6814957268. The homepage and iOS page each offer downloads in their introduction and closing sections. The shared FAQ also links to the listing, and the rendered terms no longer describe a pending release.

The updated copy explains that DiskPress for Files uses the same compression and deduplication engine as DiskPress for Mac, but requires user-started optimization without automatic monitoring or a CLI. It works with supported local files selected through Files, not photo or video optimization, the Photos library, cloud storage, or protected paths. Existing privacy disclosures and platform-specific purchase terms remain in place. Mac downloads, screenshots, dependency versions, and existing changelog posts are unchanged.

The production build, TypeScript check, Cloudflare dry run, and static site checks passed. Checks covered 10 pages, 400 internal links, 6 iOS App Store links, 123 asset references, canonical URLs, sitemap membership, analytics integration, and first-paint styling. New assertions cover the released iOS buttons, campaign parameters, shared-engine explanation, media limitations, FAQ availability, and absence of pending-release terms.

Local browser checks covered the homepage and iOS page at widths of 1280, 900, 390, and 320 pixels in Light appearance, plus the iOS page at 1280 pixels in Dark appearance. Download buttons fit their containers, side-by-side cards had equal heights, and there was no horizontal page overflow. The iOS local-files FAQ deep link opened its answer at 320 pixels. Desktop and mobile views were visually reviewed. The temporary viewport override and appearance choice were restored after testing.

## iPhone and iPad introduction on October 5, 2026

Added a dedicated `/ios/` page, homepage preview, platform-specific download cards, navigation, and sitemap entry for DiskPress for Files. Updated the FAQ, privacy policy, terms, support, and Mac-only CLI and recovery guidance. Existing changelog posts are unchanged. App source and Fastline metadata were inspected read-only. Only Website was modified.

The developer confirmed that the iOS app is awaiting App Store approval. Mac downloads remain active. The separate iOS availability flag stays false, with a non-interactive Available soon status. The future App Store link is prepared for app ID 6814957268. No price, cross-platform purchase entitlement, or iOS inclusion in the Mac bundle is promised.

Three supplied iPhone screenshots retain their full original content and proportions. Responsive WebP variants are generated at build time without upscaling. Image dimensions are reserved, below-the-fold captures are lazy-loaded, and the iOS hero has high fetch priority. Example data is identified as illustrative.

The production build, TypeScript check, and Cloudflare dry run passed. Static checks cover 10 HTML pages, 400 internal links, 123 asset references, independent platform availability, the new FAQ and legal disclosures, canonical URLs, sitemap membership, private-route exclusions, and in-head CSS. The iOS image checks require the expected dimensions, responsive WebP sources, correct loading priorities, and variants below 200 KiB.

Browser checks covered the homepage, iOS page, FAQ, privacy policy, terms, and support at 1280, 900, 390, and 320 pixels in Dark appearance and at 1280, 390, and 320 pixels in Light appearance. No horizontal page overflow or unequal side-by-side card heights was observed. The iOS layout was also checked at 1120 and 780 pixels. FAQ deep links opened their answers. The comparison table scrolled with the keyboard at 320 pixels without widening the page. At 900 by 390 pixels, the navigation menu remained within the viewport and scrolled to its remaining links. No browser console errors were observed.

The existing synchronous appearance initialization, system-font stack, opaque safe-area header, and in-head CSS remain in place. These checks do not claim exhaustive testing on physical iPhones or iPads, and do not validate the app itself, legal compliance in every jurisdiction, or server-side analytics ingestion. Signing, notarization, provisioning, and localization were not tested.

The sections below record earlier website reviews and their state at the time.

Verified on September 7, 2026. All source edits are inside Website. The application source was read, not modified. This report covers the repository and local Cloudflare build. Publishing uses the existing Git-connected Cloudflare pipeline.

## Delivered

- Release homepage with real Overview, one-time review and results, Locations, Exclusions, and menu bar screenshots
- System, Light, and Dark appearances with a saved browser preference applied before paint
- File optimization, cleaner comparison, native compression and deduplication, one-time work, background monitoring, CLI, and developer information
- Dedicated FAQ, CLI guide, privacy policy, and terms of service
- Mac App Store download links with the supplied attribution parameters unchanged
- App Archiver distinction for applications and executables, with developer and blog links
- Shared Plausible analytics, critical in-head CSS, responsive images, system fonts, metadata, sitemap, robots file, and custom 404

## Automated checks

`npm run check` passed the production build, TypeScript check, and Cloudflare dry run. `npm run test:site` passed for six HTML pages, 133 internal links, nine App Store links, 75 asset references including favicons and responsive image variants, canonical URLs, headings, analytics count, first-paint styling, sitemap, and robots file.

Browser checks against the actual local Cloudflare build passed on all five content pages at widths of 320, 390, 768, 1024, and 1440 pixels. Verification covered image loading, light and dark appearances, saved appearance across reloads, system appearance changes, menu navigation and Escape handling, FAQ deep links, command copying, 200% text enlargement, slash redirects, custom 404 behavior, and reading without JavaScript. No page errors or failed local assets were observed. Analytics requests were intercepted during automation to avoid polluting production statistics.

The copy-control test uses an isolated clipboard stub to verify the browser API call and success feedback without overwriting the user's clipboard. The screenshot assets were also inspected visually at desktop and mobile sizes. Temporary browser scripts and screenshots are in the ignored `.wrangler/qa` directory.

## Layout and first-paint review

The follow-up Sites review corrected tablet comparison-card alignment, distributed spacing inside native-feature tiles, and doubled heading spacing in mobile workflow sections. It also relaxed tight heading letter spacing, centered benefit icons beside their text, and improved the comparison copy. Tiles use content-based sizing rather than fixed heights.

The enlarged-text review found additional overflow in long document headings and the narrow header, plus clipped code-block labels. Long text can now wrap, header controls reflow when needed, and code headings accommodate an additional row. All five content pages were checked at 200% text size across six widths from 320 to 1440 pixels.

The appearance selector previously showed System until a deferred script restored a saved choice. Copy buttons also appeared late and increased code-heading heights. Appearance and copy handling now initialize synchronously, the selector restores its label while the header is parsed, and copy controls reserve their final dimensions from the first render. Copy success feedback does not resize the control.

Six first-paint browser cases passed across all five content pages with saved Light, saved Dark, system appearance, an invalid saved value, and blocked browser storage. Holding the final HTML chunk deliberately delayed deferred scripts. Every observed frame had the correct CSS, theme, and appearance label. There were zero observed initial layout shifts and zero font requests. Code-block geometry stayed unchanged before and after deferred scripts, including copy feedback. Tests also confirmed that the sticky header and its overscroll extension paint the same opaque background.

The permanent static checks now inspect the actual production CSS rather than accidentally accepting the small noscript style. They require shared styles in the head, a local font stack, synchronous appearance setup, early selector restoration, and reserved copy controls. They reject late stylesheets, body styles, font imports, and font-face downloads.

The final pre-push review also corrected the selector regression assertion so a missing initialization script cannot pass with an absent-string index. The production build, TypeScript check, Cloudflare dry run, static checks, browser suite, enlarged-text suite, and six first-paint cases all passed again.

Browser automation used local Chrome. This is not a claim of exhaustive testing on every Safari, Firefox, or operating-system version. Analytics was blocked or intercepted during browser tests, so these tests validate resilience and integration behavior, not server-side storage of production analytics events.

## Theme menu styling

The native appearance dropdown was replaced with a site-styled menu that uses the existing surface, border, accent, spacing, and shadow tokens. The trigger visibly says Appearance so its purpose is clear before opening it. System, Light, and Dark remain the only choices. The current mode is checked in the menu and included in the trigger's screen-reader description. Its constant visible label keeps the trigger width stable across selections. The current-setting description and radio state initialize synchronously while the header is parsed. Menu styles remain in the document head.

Local Chrome tests passed all 20 combinations of Light and Dark system appearances, widths of 320, 390, 768, 1024, and 1440 pixels, and 100% and 200% text size. Checks covered arrow keys, Home, End, letter navigation, Enter, Space, Escape, forward and reverse Tab, focus restoration, outside clicks, mobile-navigation interaction, persistence after reload, live system-theme changes, selected-option contrast, 44 pixel targets, and popup containment. Blocked storage and disabled JavaScript were also checked. Desktop and mobile screenshots were visually reviewed in both themes.

The six delayed-final-chunk first-paint cases passed again across all five content routes, including saved and invalid preferences and blocked storage. The new menu was usable before deferred scripts ran. There were zero observed initial layout shifts and no font requests. Analytics was blocked in these tests. The permanent static checks now require the custom trigger, hidden menu, three radio choices, in-head menu styles, and synchronous label initialization.

## Updated app screenshots

All six developer-supplied captures in `../Fastline/generated/screenshots/raw/en-US` are included on the homepage. Overview appears in the hero, one-time review and results appear together in the workflow section, and Locations and Exclusions appear beside the control guidance. The current menu-bar capture appears in the background section. Captions and the FAQ identify screenshot savings as example data. The SSD-write guidance is unchanged, and the example locations do not replace the recommendation to monitor mostly stable folders.

The six source PNGs were refreshed from the supplied batch and recompressed losslessly without changing pixels or dimensions. Image inspection confirmed transparency and the original proportions in every generated WebP variant, with no upscaling. The six captures generate 26 responsive variants. Only Overview is eager and high priority. The remaining images are lazy-loaded and all have reserved dimensions and descriptive alternative text.

The actual local Cloudflare build was browser-tested at 320, 390, 768, 1024, and 1440 pixels in both Light and Dark appearance. All six screenshots loaded at every tested size. The paired figures aligned on desktop and stacked on mobile without clipped captions, horizontal overflow, or distorted images. Desktop and mobile views were visually reviewed, including rounded transparent corners. A mobile reload preserved the chosen appearance and selected a smaller hero asset. The temporary viewport override and appearance choice were restored after testing.

No page errors were observed. The only console warnings reported that Plausible ignored localhost events. The build and permanent static checks passed again, including the existing first-paint CSS assertions. The new screenshot checks require the six captures, expected dimensions and responsive widths, WebP sources, appropriate loading priorities, descriptive alternative text, and the example-data disclaimer. This screenshot-only follow-up did not repeat the earlier full interaction or delayed-chunk browser suites.

The current batch refreshes all six website assets. Overview remains 1622 by 1472 pixels, Locations and Exclusions remain 1622 by 1200 pixels, one-time review is 1280 by 1188 pixels, one-time results is 1280 by 1242 pixels, and the menu-bar capture is 720 by 1178 pixels. Each source keeps its supplied content while the optimized PNGs use lossless compression. The production build, TypeScript check, Cloudflare dry run, static checks, source-file comparisons, and local asset inspection passed. No layout, CSS-loading, or appearance-control behavior changed.

## Favicon compatibility

The favicon compatibility fix preserves the DiskPress SVG artwork and adds a multi-size ICO, 16 and 32 pixel PNGs, and an Apple touch icon. All pages use versioned icon links. macOS image decoding recognized the ICO, and static checks validate its four frames and the PNG dimensions. The previous live site served the SVG but returned 404 for the conventional ICO and touch-icon paths.

## SSD-write guidance

The homepage workflow, FAQ, and CLI guide explain the developer-confirmed write cost of optimization and recommend mostly stable folders. Busy locations, regenerated temporary data, active logs, and download staging folders are discouraged. Recent-file protection is described as a delay, not a way to eliminate writes. CLI examples now target a specific folder of completed data rather than all Documents or Downloads.

The FAQ links to [Kingston's SSD endurance explanation](https://www.kingston.com/unitedkingdom/en/blog/servers-and-data-centers/understanding-ssd-endurance-tbw-dwpd) for the general flash-memory limitation. No SSD lifespan estimate, zero-wear claim, or guaranteed lifespan improvement was added. Regression checks require the warning and FAQ link on the homepage and CLI guide. This content-only follow-up passed the production build, TypeScript check, Cloudflare dry run, static site checks, and a local HTTP response check. It did not repeat the earlier browser test matrix.

## Dependency security

The inherited Astro 5 and Cloudflare adapter dependency tree reported security advisories. The site has no dynamic pages or server features, so the unnecessary server adapter was removed. Astro is pinned to 7.3.1 and Wrangler to 4.129.0. The compatible SVGO security patch is included in the lockfile. The final dependency audit reported zero known vulnerabilities.

Cloudflare still uses the same project name, build command, and deploy command. It now serves the prerendered `dist` directory through Workers Static Assets, without a custom application server or runtime bindings. Node.js 22.12 or later is required. This follows the [Astro static-site guidance](https://docs.astro.build/en/guides/integrations-guide/cloudflare/) and [Cloudflare static-site routing documentation](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/).

## Release note

The supplied [Mac App Store URL](https://apps.apple.com/app/apple-store/id6800504458?pt=127627850&ct=diskpress.app&mt=8) returned HTTP 404 again in the final pre-push check. The URL remains unchanged as requested. The listing must become public before the website's download links can work. This is the outstanding release issue, outside the website repository. No price or trial claim was invented.

The earlier external-request timeouts were resolved during the pre-push check. The supplied Plausible endpoint returned HTTP 200 with JavaScript content. An isolated browser loaded that exact live script against the locally built website using the production origin. It generated the expected pageview and outbound App Store click with the supplied attribution URL preserved. Every event request was intercepted before transmission, so no test events were recorded in production analytics. Server-side ingestion was not tested.

Possible savings of up to 50% are based on the developer's supplied product statement and are qualified throughout the website. They are not represented as a benchmark, guarantee, or prediction for an entire disk. Screenshot totals are described as example results.

The legal pages distinguish the offline app from website analytics and infrastructure. The support address is the developer's published address on App Archiver and App Trust Preview. No unsupported hosting-region, fixed retention-period, pricing, or refund guarantee was added.

Signing, notarization, provisioning, translation completeness, and localization checks were outside the scope of this website work.
