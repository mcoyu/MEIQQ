# MEIQQ architecture decision and recovery review — 2026-11-30

**Status:** Proposed direction for review. This document is not authorization to replace the application or launch integrations. The current app and saved files remain unchanged.

## Executive finding

MEIQQ was originally requested as an **offline, hypothetical simulator** for a boutique marketing agency. That request was legitimate. The subsequent expansion into Studio, Planner and Jobs now mixes four different products: a business experiment, a planning workbook, manually recorded operations, and a potential marketing research workspace. The problem is **product scope and evidence**, not that every existing module is defective.

**Decision:** Preserve the existing offline experiment. Stop treating additional simulation complexity as the default development path. Validate a real marketing/research workflow first. Use existing tools or file interchange whenever they solve that workflow; implement a custom interface or API integration only after a specific need is demonstrated.

This is deliberately **not** a decision to create a generic integrated marketing dashboard.

## Verified current architecture

Read directly from the repository at the `main` branch on 2026-11-30:

| Current subsystem | Evidence in repo | Reality / restriction |
| --- | --- | --- |
| Single-file offline distribution | `build.cjs`, `index.template.html`, generated `MEIQQ.html` | Build inlines CSS and JavaScript into an approximately 2.2 MB HTML artifact; there is no conventional server deployed by this repository. |
| Hypothetical business engine | `engine.js`, `presets.js`, `preset-evidence.js`, `app.js` | Simulates assumptions and scenarios. Scenarios are **not** observed client demand or a validated forecast. |
| Service ideas and research notes | `studio.js`, `studio-view.js`, `studio-session.js`, `studio-seeds.js` | Independent browser-local records and backups. This is a credible reusable base for documenting work, not a statistical analysis engine. |
| Planning and cost estimates | `planner.js`, `planner-view.js`, `planner-bridge.js` | Useful for explicitly hypothetical price, hours, and capacity estimates. These values must not be presented as market demand. |
| Manual client work records | `jobs.js`, `jobs-view.js`, `jobs-controller.js` | Manual records, not a client-facing CRM, payment processor, multi-user ERP, or synchronized task service. |
| Persistence and recovery | `storage.js`, `studio-session.js`, `workspace.js` | Browser localStorage / IndexedDB, independent backup formats, with documented conflicts and limitations. No shared cloud records or account authorization. |
| Build/tests | `build.cjs`, `*.test.cjs`, `STAGE-C.md` | Repository includes Node built-in tests and documented browser checks. **No tests have been executed as part of this review.** |

The examined application/model/build files contain no implemented HTTP `fetch()`, XMLHttpRequest, or WebSocket integrations. Existing `Import` actions concern MEIQQ backups and local workspace objects, not third-party research APIs. This is a review of code structure and documentation; it is not a runtime security audit.

The existing README documents a historical **252/252 automated checks** milestone. That historical statement is **not** a new test result.

## Build / reuse / integrate / defer matrix

| Capability | Decision now | Why |
| --- | --- | --- |
| Studio records, scoped idea notes, simple evidence/source links | **Keep custom** | These hold work specific to QQ; retain the backup/export behavior. |
| Basic estimates from explicit price/cost/hours | **Keep custom, label as estimates** | They answer concrete questions without pretending to predict demand. |
| Scenario engine, 720 possible recipe combinations, replay/fictional clients | **Preserve as optional sandbox; pause expansion** | Valuable for exploration, not evidence of real customer economics. Do not delete user scenarios or save data. |
| Job logs, cash entries, agreements | **Keep but do not expand yet** | Re-evaluate only after real projects demonstrate what recordkeeping is actually needed. |
| Survey collection and question design | **Use existing tools** | 问卷星/Qualtrics and alternatives already support this; choose by the research team's actual workflow. |
| Excel/XLSX/CSV working datasets | **Use file interchange first** | Low cost, simple to test, no vendor authentication or API subscription required. Do not assume a MEIQQ JSON backup is a dataset import. |
| Statistical calculations | **Reuse open-source tools outside MEIQQ first** | Python/R/SPSS as applicable; do not invent bespoke statistics or quietly misrepresent model confidence. A backend is needed only if a later proven workflow requires server-side computation. |
| Charts/reports | **Use existing software or libraries** | Existing BI tools / libraries; embedding is optional, not a requirement. |
| Live third-party APIs | **Defer pending demonstrated need** | Must confirm API availability, terms, authorization, rate limits, cost, and data handling. Embedding access != ability to extract data. |
| Multi-user collaboration, authentication, server storage | **Defer** | Requires a separate security/privacy architecture and a proven multi-user use case. |
| Decorative scenes / sky themes / secondary simulators | **Freeze, preserve** | May remain as presentation or sandbox, but no evidence that they improve QQ's marketing delivery. |
| A new all-in-one marketing platform | **Do not build** | Undefined users, unvalidated need, high duplication with established services. |

## Product boundary

**QQ is the prospective service business.** MEIQQ is an experimental software project. Neither should depend on the other existing.

MEIQQ should not be described as a survey system, SPSS alternative, marketing BI platform, or client portal unless it actually implements and validates those functions. Avoid implying integration merely because a source link or export button exists.

Prefer a single evidenced research workflow over an umbrella product roadmap. Plausible first test: a QQ Bakery competitor observation sheet or a partner's *authorized, de-identified* class research dataset. This is a **candidate for discussion**, not an approved feature request or a claim that users need it.

## Rules before new code

A new feature request must identify:

1. **User and real task:** Who will use it, how often, and what current task is difficult?
2. **Current workaround:** Can the same task be completed with Excel, Python, SPSS, 问卷星, or another existing tool?
3. **Measured improvement:** What would make the workflow better? Time, fewer errors, clearer output, repeat use, or actual client value.
4. **Data contract:** What input exists, who owns it, permissions to process it, expected format, output, and how errors are shown.
5. **Build vs integrate:** Existing-tool workflow, manual import/export, open-source library, API, or genuinely custom code—with maintenance and licensing costs.
6. **Reversibility:** How to preserve backups, old scenarios, and offline usage; no silent migration of records.
7. **Test/acceptance:** One real representative example, an expected output checked outside MEIQQ, and regression coverage for data handling.

**If these are unknown, do discovery, not implementation.** "We have unused model tokens" is not evidence of a software need.

## Integration constraints

- `file://` HTML is appropriate for a portable sandbox but problematic for authenticated API requests, file-origin rules, and shared collaboration.
- No API keys or sensitive client credentials in the static HTML, version control, localStorage, or browser-visible JavaScript.
- Prefer exports/imports on a local prototype. Use a backend and proper identity/permission design only for proven multi-user or vendor API access.
- Read API terms and commercial embedding rights **for the specific tier**. Do not assume a vendor's website/dashboard license grants REST API access or resale/embedding rights.
- Do not upload unconsented customer information, private student research responses, or identifiable research records to third parties.
- Be explicit about missing values, small samples, sampling bias, assumptions, and uncertainty. Separate *observed data*, *analytical estimates*, and *simulation outputs* on every surface.

## Change order

**Now — no destructive migrations**
- Keep current code, backups, and build behavior intact.
- Treat Simulator as an experimental sandbox rather than the default direction for new work.
- Read this document before expanding simulator features.
- No vendor integration is approved yet.

**First real pilot — no platform dependency**
- Carry out one bounded research or marketing task in existing tools.
- Record the input, steps, actual duration, handoffs, findings, and pain points.
- Decide whether a custom function is still warranted after observing use.

**Only if a gap is confirmed**
- Prototype the smallest *reversible* import, transformation, or report; do not implement multiple integrations simultaneously.
- Validate it against the existing workflow and protect original data.
- Decide whether to host an authenticated service after the file-only approach has been shown insufficient.

## Non-goals of this review

This review does not remove the simulator, change local saved records, introduce live third-party connections, claim accuracy for hypothetical predictions, or certify existing tests. The review is based on repository source, not an end-to-end runtime execution. Follow-up code changes should be a small, independently tested PR motivated by a validated user task.

## Decision acceptance

Accept this change of direction only if:
- The agency remains free to operate without MEIQQ.
- The simulator stays accessible as a labeled experiment and never becomes a presumed business requirement.
- Every proposed integration has documented user need, service entitlement, input/output contract, privacy considerations, and maintenance cost.
- No new speculative module ships merely because an implementation is possible.
