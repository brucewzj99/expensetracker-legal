# ExpenseTracker Legal

Shared Markdown source for TeleExpense and TakoFin. The website projects retain their existing /privacy-policy and /terms-and-condition URLs, styling, canonical metadata and navigation. No runtime API is needed.

## Content

- `shared/privacy.md` and `shared/terms.md`: common clauses, with explicit placeholders for brand-specific sections.
- `teleexpense/` and `takofin/`: product-specific content. Empty files are intentional where a clause does not apply.
- `versions.json`: release state, last-updated date, effective date and separate document versions per brand.
- `shared/website-privacy.md`: separate draft notice for website browsing and analytics; publish alongside the bot privacy policy when integrating the websites.
- `scripts/render.mjs`: dependency-free Node.js renderer. Node 18+.

Run `node scripts/render.mjs --preview` to assemble four review documents in `preview/`. A production render (`node scripts/render.mjs`) deliberately fails until the release is approved and marked published with an effective date. Generated files are not source files.

## Publishing and frontend integration (not yet configured)

1. Review and approve the documents and operational privacy requirements; confirm the operator, privacy contact, billing policies and consent basis.
2. Set the effective date and approved version for each document, mark the manifest published and commit the release. Use an immutable Git commit or release tag as the input to both frontend builds. Never source an unapproved draft in production.
3. Each frontend can fetch the same approved repository snapshot at build time, run the renderer, then render the correct brand's Markdown using its own React/Next.js components. Disable raw HTML execution and validate placeholders, links, versions and expected brand. Use normal HTML headings, lists and links. Avoid fetching raw documents on every visit.
4. Trigger the existing frontend deployments for an approved release only; confirm both deployed versions and the current legal URLs. If any deployment fails, keep the last working production deployment and coordinate release before the effective date.
5. Preserve earlier legal versions, including previous brand-specific policies, in immutable snapshots accessible by version. A new version does not overwrite historic acceptance records.

Do not commit credentials or customer information. Keep private approval notes outside a public repository. Draft release 1.0.0-draft.2, revised 26 November 2026, is not approved for publication. Confirm the effective date and publish the separate website privacy notice before replacing the existing website legal pages. Verify notice/consent requirements for recommendation processing before rollout.
