# ExpenseTracker Legal

Shared Markdown source for TeleExpense and TakoFin. The websites retain their existing /privacy-policy and /terms-and-condition URLs, branding, canonical metadata and navigation. Website analytics are covered by the separate /website-privacy notice. No runtime API is needed.

## Current release

Version **2.0.0** · Effective date and last updated: **27 November 2026** (Singapore).

The release manifest is in versions.json. Use the full immutable Git commit SHA for LEGAL_RELEASE_REF in both frontend deployments. Publication in this repository does not itself deploy the websites, obtain user consent or make revised terms binding before required notice or agreement.

## Content

- shared/privacy.md and shared/terms.md: common clauses and brand-specific placeholders.
- teleexpense/ and takofin/: product-specific content. Empty files are intentional where a clause does not apply.
- shared/website-privacy.md: website browsing and analytics notice.
- versions.json: release state, last-updated date, effective date and individual document versions.
- scripts/render.mjs: dependency-free Node.js renderer (Node 18+).

Run `node scripts/render.mjs --preview` to assemble review documents. Run `node scripts/render.mjs` for the published documents. Generated output is not the source of truth.

## Publishing and frontend integration

1. Review changes and operational privacy obligations before approving a new version. Confirm the operator, DPO contact, actual data practices, billing and consent basis.
2. Set the revision and effective dates, update all applicable versions, mark the manifest published, remove any draft label from the website notice and commit the release.
3. Configure the same full 40-character approved commit SHA as LEGAL_RELEASE_REF in both frontend projects. Build-time validation must reject drafts, future-effective releases and incomplete content. Existing policy pages remain the fallback when no release is selected.
4. Redeploy both sites and verify the privacy, terms and website notice routes and displayed dates and versions. Give any required notice and obtain consent or agreement before applying changes to existing users or enabling new processing purposes. The shared recommendation rollout has its own consent and privacy assessment requirements.
5. Preserve previous legal versions in immutable snapshots and retain historical acceptance records.

Do not commit credentials, customer information or internal approval records. Automatic cross-repository deployment hooks are not configured.
