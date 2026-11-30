# Architecture rules

- Keep new NAVA copy in its page-level content object and styles scoped to `.nava-page` and `.nava-dialog`; archive the original as NavaOld with `.nava-old` styles and unchanged assets, so neither layout can affect other pages.
- Serve new NAVA at /nava reached from the Services page program link, not from the shared nav, and retain the old page unlinked at /nava-old with noindex; keep route metadata in useNavaMetadata so navigation restores prior metadata.
- Use PageLayout's optional bare mode only for custom full-width page content and footer; its default rendering must preserve existing pages and shared BSV navigation.
- Define Investments bridge styling with semantic global tokens because the Nava-only stylesheet must not load on other pages.
- Blog posts live in `src/data/blogPosts.ts` and are rendered by the shared `BlogCard` on Insights and BlogPost, so adding a post is one data entry and card rendering stays consistent.
- Resolve optional blog photos with BlogImage's eager asset glob and skip absent section photos; cover placeholders prevent broken images before uploads.
- PageLayout's optional titlePrefix places post navigation and tags before the heading without changing existing page headers.
- A post's optional `feature` config switches BlogPost to BlogPostFeature's full-width hero layout via PageLayout's bareContent mode (shared nav and footer kept), so posts without it keep the standard article layout.
- Keep optional cardCover separate from the article cover so card photo changes preserve hero fallback images; count-up helpers preserve numeric precision and surrounding units for all feature stats.
- Serve the current Services page at /services with scoped services.css and local stat helpers; retain ServicesOld unchanged visually at the unlinked, noindex /services-old route and redirect /services-new to /services, so the archive remains restorable.

- Style the scrolled header bar and the mobile menu beneath it with the `--site-header-solid` token only, so the bar's purple stays independent of the page gradient tokens.
- NAVA investment forms reuse the restored ServicesNewForm and servicesNewForms helpers with the existing submit-inquiry function; include form type, investor type and phone in the message because the handler persists only its original fields.
- Keep NAVA sample deals in navaDealsSample and investment limits in navaInvestmentOptions so content replacement and rule tests remain independent of rendering.

- Keep NAVA process tabs, range-counting numerals and reduced-motion reveals local to Nava, with semantic band tokens scoped to its stylesheet, so interactive editorial styling cannot affect the shared header or other pages.
