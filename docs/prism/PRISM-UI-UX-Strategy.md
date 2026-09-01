# PRISM App — UI/UX Strategy

> **Status:** Draft v0.1 · **Owner:** MetroSpec NYC · **Last updated:** 2026-06-18
>
> This is a greenfield UX strategy. PRISM does not yet have a codebase; this
> document is intended to align stakeholders and let an engineering/design team
> begin scoping an MVP. Where product details were not yet available, sections
> are written against explicit assumptions — see **§13 Assumptions & Open
> Questions** and correct anything that's wrong before the build team commits.

---

## 1. Overview & Purpose

**PRISM is a field reporting and data-capture platform.** Technicians in the
field capture structured observations — photos, notes, measurements, and form
responses — at a job site; that data syncs back to the office where it is
reviewed, assembled into reports, and delivered to clients.

**The problem it solves.** Today this kind of work is typically fragmented:
notes on paper or in a generic notes app, photos scattered across a phone's
camera roll, measurements transcribed by hand, and reports rebuilt from scratch
in the office. The result is slow turnaround, transcription errors, lost
context (which photo goes with which finding?), and no single source of truth.
PRISM closes that loop: capture once in the field, review and finish in the
office, deliver to the client — with the data structured and connected the
whole way through.

**Brand context.** PRISM is a **sub-brand of MetroSpec** — MetroSpec's
inspection document-management system; this strategy covers its field-capture
front end. Per the *MetroSpec Brand Identity System* (DOC-MS-2026.04, v1.2),
MetroSpec is always the parent mark and "PRISM" appears as the system name, never
as a standalone external brand. All PRISM UI inherits the MetroSpec brand tokens
directly — see **§10**.

**Scope of this document.** This covers UX strategy: who PRISM serves, the core
flows, how information is organized across three platform contexts (mobile,
responsive web, desktop), the principles that should govern field capture, a
screen inventory, a design-system direction, accessibility targets, and a phased
roadmap. It deliberately stops short of visual mockups and final IA — those are
the next deliverables once this direction is approved.

**How to use it.** Read §2–§4 for the "what and why," §5–§9 for the "how it's
shaped," and §12 for sequencing. Treat §13 as a live checklist: every assumption
listed there should be confirmed or corrected, and several will materially change
the design.

---

## 2. Goals, Non-Goals & Success Metrics

### 2.1 Product UX goals

1. **Fast, low-friction capture.** A field user should be able to start
   capturing within seconds of arriving and complete a typical record with
   minimal typing. Speed in the field is the single most important quality.
2. **Trustworthy sync.** Users must never fear losing data. Capture works
   offline; sync is automatic, visible, and recoverable.
3. **Clean field-to-office handoff.** Office staff receive structured, connected
   data (photos tied to findings, measurements typed correctly) — not a pile of
   raw media to reorganize.
4. **Client-ready output.** Reports leave the system looking professional and
   consistent with minimal manual formatting.
5. **One coherent product across devices.** A user moving from phone to desktop
   sees the same data model and mental model, with each surface tuned to its
   context.

### 2.2 Non-goals (for v1)

- Not a general-purpose CRM, accounting, or invoicing system — it integrates
  with those rather than replacing them.
- Not a real-time collaboration/whiteboard tool; concurrent multi-user editing
  of a single record is out of scope for v1 (last-writer-wins with conflict
  surfacing is acceptable — see §6).
- No public/marketing site or self-serve signup in v1 (accounts are provisioned).
- No offline support on the desktop/office surface — offline is a field-mobile
  concern only.

### 2.3 Success metrics

| Metric | Why it matters | Target direction |
| --- | --- | --- |
| **Time-to-capture** (per record / per site) | Field efficiency | ↓ vs. current workflow |
| **Typing ratio** (fields typed vs. picked/defaulted) | Friction in the field | ↓ over releases |
| **Sync failure rate** & **mean time-to-sync** | Data trust | →0 failures; minutes, not hours |
| **Draft-loss incidents** | Data trust | 0 |
| **Report turnaround time** (capture → delivered) | Core value loop | ↓ materially |
| **Office rework rate** (records edited/corrected) | Capture quality | ↓ over releases |
| **Field task completion rate** (assignments closed on first visit) | Operational efficiency | ↑ |
| **Client report views / acknowledgements** | Delivery value | tracked, ↑ |

---

## 3. Personas

> All four user groups are in scope. Field staff are the **primary** design
> driver because their context is the most constrained; the office surface is
> where the most *volume* of structured work happens.

### 3.1 Field staff / inspectors — *primary capture users*
- **Context:** on-site, outdoors or in buildings, frequently with poor or no
  connectivity, bright sunlight or low light, sometimes wearing gloves, often
  holding equipment — effectively **one-handed, glance-and-tap** usage.
- **Devices:** personal or company phone; occasionally a tablet.
- **Goals:** get in, capture everything required, get out — without missing a
  required item and without losing work.
- **Frustrations:** slow forms, tiny tap targets, retyping the same site info,
  losing photos' context, "did it save?" anxiety, dead zones.
- **Key tasks:** see today's assignments, navigate to site, capture
  photos/notes/measurements against a structured checklist, confirm complete,
  submit/sync.
- **What UX must get right:** *speed, one-handed reachability, never losing
  data, working fully offline.*

### 3.2 Office / back-office staff — *review, assemble, dispatch*
- **Context:** at a desk, large screen, often several records open, comparing
  field data against requirements.
- **Devices:** desktop/laptop web; multi-window.
- **Goals:** quickly triage what's come in, QA and correct it, assemble a clean
  report, dispatch it to the client.
- **Frustrations:** data-sparse screens that force endless clicking; not being
  able to see media and fields together; unclear what's ready vs. blocked.
- **Key tasks:** review queue, open record, edit/annotate, flag back to field if
  incomplete, build report, publish.
- **What UX must get right:** *information density, efficient keyboard-friendly
  review, clear status/pipeline visibility.*

### 3.3 Managers / executives — *oversight*
- **Context:** desk or mobile, short sessions, want the headline.
- **Goals:** know workload, throughput, bottlenecks, and who needs help.
- **Key tasks:** view dashboards/KPIs, drill into a team member or project,
  reassign work.
- **What UX must get right:** *glanceable, trustworthy summaries with one-tap
  drill-down.*

### 3.4 External clients — *consume finished work*
- **Context:** outside the organization; low frequency; may be non-technical.
- **Goals:** see the status of their job and read/download the finished report.
- **Key tasks:** open a link/notification, view report, download PDF,
  acknowledge.
- **What UX must get right:** *zero learning curve, read-only clarity, secure
  access, professional presentation.*

---

## 4. Core Jobs-to-be-Done & Primary User Flows

Each flow lists the happy path with **⚠ decision / error / offline branches**
called out, because the branches are where field UX usually fails.

### 4.1 Field capture flow (field staff)
1. Open app → land on **Today's Assignments** (works offline from cached data).
2. Select an assignment → review site details & required items.
3. Travel / arrive → tap **Start capture**.
4. Capture against a structured checklist: photos (with auto-tagging to the
   finding), notes (voice-to-text option), measurements (numeric pickers/units),
   form fields.
   - ⚠ **Offline:** everything above works locally; media stored on-device,
     queued for sync.
   - ⚠ **Required item missing:** review step blocks submit and highlights gaps.
5. **Review** screen summarizes captured vs. required.
6. **Submit** → record enters sync queue.
   - ⚠ **No connectivity:** record marked *Pending sync*; syncs automatically
     when back online; user gets a clear, persistent status, not an error.
   - ⚠ **Sync conflict** (record changed in office meanwhile): surfaced for
     resolution (see §6).

### 4.2 Office review & report flow (office staff)
1. Open **Review queue** → sorted/filterable by status, urgency, client.
2. Open a record → media + fields + map side by side.
3. QA: correct typos, reorder/annotate photos, confirm measurements.
   - ⚠ **Incomplete/incorrect:** flag back to field staff (reopens assignment
     with a note) instead of guessing.
4. **Assemble report** from the record (templated).
5. **Publish/deliver** → client notified; status → *Delivered*.

### 4.3 Oversight flow (managers)
1. Open **Dashboard** → KPIs, pipeline, workload by person/team.
2. Drill into a bottleneck or person.
3. Reassign or escalate.

### 4.4 Client flow (external clients)
1. Receive notification (email/SMS link).
2. Authenticate (secure, low-friction).
3. View report online → download PDF → acknowledge/receipt.

---

## 5. Information Architecture & Navigation

### 5.1 Top-level areas (role-gated)

| Area | Field | Office | Manager | Client |
| --- | :--: | :--: | :--: | :--: |
| **Assignments / Today** | ● primary | ● | ● | — |
| **Capture** | ● primary | (edit) | — | — |
| **Sync / Queue** | ● | — | — | — |
| **Review queue** | — | ● primary | ● | — |
| **Reports** | view own | ● build | view | ● read-only |
| **Dashboard / KPIs** | — | ● | ● primary | — |
| **Clients / Projects** | read | ● | ● | own only |
| **Admin / Settings** | profile | ● | ● | profile |

Navigation is **role-based**: a user only sees the areas relevant to their
role(s); a user may hold more than one role (e.g., a lead who captures *and*
reviews).

### 5.2 Per-platform navigation patterns
- **Mobile (field):** persistent **bottom navigation** (3–4 items max:
  Assignments · Capture · Sync · Profile), thumb-reachable; capture uses a
  focused, full-screen, step-based flow rather than deep menus.
- **Desktop (office):** **left sidebar** with the full area list, a dense
  top bar for search/filters, and multi-pane record views.
- **Responsive web (in-between):** sidebar collapses to a drawer/hamburger;
  multi-pane views stack vertically below the breakpoint.

### 5.3 Entity model at a glance
```
Client ──< Project / Site ──< Assignment (Job) ──< Record ──< Capture
                                                      │           ├─ Photo (+ annotations)
                                                      │           ├─ Note (text / voice)
                                                      │           └─ Measurement (value + unit)
                                                      └──> Report (assembled, delivered)
```
A **Record** is the unit of field work and the unit of sync. A **Report** is the
assembled, client-facing output derived from one or more records.

---

## 6. Cross-Platform Strategy

PRISM is **one product, three contexts.** The data model and core concepts are
identical everywhere; each surface is tuned to its environment.

| Surface | Primary users | Posture | Offline |
| --- | --- | --- | --- |
| **Mobile (PWA / native)** | Field | Capture-first, full-screen flows, large targets | **Offline-first (required)** |
| **Responsive web** | Mixed / on-the-go office & managers | Adaptive, comfortable density | Online |
| **Desktop web** | Office, managers | Data-dense, multi-pane, keyboard-friendly | Online |

### 6.1 Offline-first (the defining field requirement)
- **Local-first capture:** all field input writes to local storage first; the UI
  never blocks on the network.
- **Queued, automatic sync:** records sync when connectivity returns, in the
  background, with retry/backoff.
- **Visible sync state at all times:** every record shows one of *Draft ·
  Pending sync · Syncing · Synced · Conflict · Failed*, plus a global queue view.
- **Conflict handling:** v1 uses **last-writer-wins with surfacing** — if a record
  was changed in the office while a field edit was pending, PRISM does not
  silently overwrite; it flags the conflict and lets the user choose. (Field
  rarely edits a record after office QA, so conflicts should be rare.)
- **Media strategy:** photos captured at a sensible resolution, stored locally,
  uploaded opportunistically (Wi-Fi preferred); upload progress is visible and
  resumable.

### 6.2 Responsive behavior
- Breakpoints (indicative): **mobile < 768px**, **tablet 768–1024px**,
  **desktop > 1024px**.
- **Reflow, don't hide essentials:** multi-pane desktop views stack into a single
  scrollable column on mobile; secondary metadata collapses behind
  expanders rather than disappearing.
- **Density modes:** comfortable (mobile/touch) vs. compact (desktop/mouse) — see
  §10.

### 6.3 Tech posture (UX rationale, not a mandate)
A **PWA** is recommended for the field surface: installable to the home screen,
offline-capable, camera/GPS access, and no app-store friction for a controlled
workforce. A native wrapper can follow if deeper hardware/background-sync needs
emerge. This is stated so design decisions (install prompts, offline UI,
permission flows) can proceed; the engineering team owns the final call.

---

## 7. Key UX Principles for Field Data Capture

1. **Speed over everything in the field.** Minimize steps to first capture;
   pre-fill from the assignment (site, client, date, inspector); remember the
   last-used values.
2. **Minimize typing.** Prefer pickers, steppers, toggles, presets, barcode/QR
   scan, and voice-to-text over free text. Numeric inputs use big steppers with
   explicit units.
3. **One-handed & thumb-reachable.** Primary actions sit in the lower third;
   tap targets ≥ 44–48px; avoid tiny dropdowns and long-press-only actions.
4. **Glanceable status.** Capture progress (e.g., "6 of 9 required done") and
   sync state are always visible without drilling in.
5. **Built for the elements.** High-contrast, sunlight-readable defaults;
   tolerant of imprecise/gloved taps; works in low light.
6. **Never lose data.** Continuous autosave of drafts; crash/restart recovery;
   explicit, reassuring sync feedback. "Did it save?" should never be a question.
7. **Connect data at the source.** Photos auto-tag to the finding/checklist item
   they were taken under; GPS/timestamp captured automatically — so the office
   never has to reassemble context.
8. **Forgiving correction.** Easy to retake a photo, fix a measurement, or undo —
   without restarting the flow.

---

## 8. Screen Inventory

Platform applicability: **M** = mobile/field, **R** = responsive web,
**D** = desktop/office.

| # | Screen | Platform | Primary persona | Notes |
| --- | --- | :---: | --- | --- |
| 1 | Login / role select | M R D | all | SSO-ready; multi-role users pick context |
| 2 | Today's Assignments (list) | M R | field | offline-cached; sorted by schedule/proximity |
| 3 | Assignment detail | M R | field | site info, required items, map, Start capture |
| 4 | Capture flow (stepped) | M | field | photos/notes/measurements/forms per checklist |
| 5 | Media capture & annotate | M | field | camera, retake, draw/markup, auto-tag |
| 6 | Capture review / submit | M | field | gaps highlighted; blocks submit if incomplete |
| 7 | Sync / queue status | M | field | per-record + global queue; retry; conflict entry |
| 8 | Review queue | D R | office | filter/sort by status, client, urgency |
| 9 | Record review (multi-pane) | D R | office | media + fields + map together; flag-to-field |
| 10 | Report editor / templates | D | office | assemble from record(s); branding |
| 11 | Report preview / publish | D R | office | client-ready view; deliver action |
| 12 | Dashboard / KPIs | D R | manager | pipeline, workload, throughput; drill-down |
| 13 | Clients / Projects directory | D R | office/manager | hierarchy; per-client history |
| 14 | Client portal — report view | R D | client | read-only, zero learning curve, download PDF |
| 15 | Notifications / activity | M R D | all | sync results, flags, deliveries |
| 16 | Admin / settings | D R | office/admin | users, roles, templates, checklists |
| 17 | Profile / device & offline status | M R D | all | storage used, pending uploads, sign-out |

---

## 9. Interaction & Component Patterns

- **Forms & validation (field-tuned):** inline, forgiving validation; required
  items summarized at the review step rather than blocking each field; large
  steppers and unit-aware numeric inputs; segmented controls and toggles over
  dropdowns where possible.
- **Photo gallery & annotation:** capture → thumbnail strip → tap to annotate
  (draw, arrow, caption) → auto-tag to the active checklist item; easy retake.
- **Map & location picker:** show site location; capture/confirm GPS; manual
  pin adjustment for accuracy.
- **Sync-state & conflict UI:** a consistent status chip vocabulary (*Draft /
  Pending / Syncing / Synced / Conflict / Failed*) used identically everywhere;
  a dedicated conflict-resolution view (mine vs. theirs).
- **Empty / loading / error states:** every list and pane has designed empty and
  error states; offline is a *first-class state*, never a generic error.
- **Notifications:** in-app activity feed plus push/email for cross-surface
  events (record flagged back to field, report delivered, sync failed).
- **Multi-pane (desktop):** master–detail with a third context pane (map/media);
  keyboard navigation between records for fast review.

---

## 10. Design System Direction

PRISM does **not** invent its own visual language — it inherits the *MetroSpec
Brand Identity System* (DOC-MS-2026.04, v1.2). The tokens below are taken from
that system; the wireframes in `docs/prism/wireframes.svg` already use them.

**Color tokens (from the brand system):**
- **Operational Black** `#0A0A0A` — dark surfaces, headers, field app chrome
- **Signal Green** `#007A32` — accent / active / primary actions (WCAG AA, 5.5:1)
- **Titanium Dark** `#333333` — primary body text
- **Instrument Grey** `#555555` / **Grey Dim** `#767676` — secondary text & labels
- **Depth Green** `#005C25` — tertiary / pressed
- **Surface Light** `#F4F4F4` — cards & panels · **Paper** `#FFFFFF` — base
- **Signal Green tints** (80→10: `#33945B #66AE83 #99C7AC #CCE1D6 #E5F0EB`) —
  hover (80), focus/pressed (60), disabled (40), backgrounds & dividers (20–10)
- **Danger** `#B3261E` — errors/conflicts · **Warning** `#B98900` on `#FFF8E5`

**Sync-state vocabulary mapped to brand color** (replaces the earlier generic
palette — no off-brand blue):

| State | Background | Text |
| --- | --- | --- |
| Draft | Grey-10 `#EEEEEE` | Grey Dim `#767676` |
| Pending | Warning `#FFF8E5` | `#B98900` |
| Syncing | Green-20 `#CCE1D6` | Depth Green `#005C25` |
| Synced | Green-10 `#E5F0EB` | Signal Green `#007A32` |
| Conflict / Failed | `#F7E0DE` | Danger `#B3261E` |

**Typography (brand type system):**
- **Big Shoulders Display** — headings, hero/KPI numerics, all-caps labels
  (display only — never body copy)
- **Geist Mono** — record/document IDs, technical labels, captions, status chips
- **Jura** — long-form body and supporting copy (max line length ~75ch)
- Use the brand's documented fallback stacks.

**Iconography:** the **MetroSpec crosshair** is the PWA/app icon and watermark;
flat variant below 32px, SVG above 256px. It is the only sanctioned lockup
substitute below 96px (brand §07).

**Density modes:** **Comfortable** (touch/field — generous spacing, ≥44px
targets) and **Compact** (desktop/office — denser tables/panes) — spacing tokens
layered over the shared brand palette.

**Starter component list:** app bar / bottom nav / sidebar, status chip, stepper
& numeric input, segmented control, photo thumbnail + annotation canvas, record
card, data table (sortable/filterable), multi-pane layout, map panel,
empty/error/offline state, toast/notification, modal/confirm, form field set.

**Accessibility note:** the brand palette is already WCAG-graded (brand §04) —
Signal Green AA, the dark/grey text colors AAA — so building on these tokens
satisfies §11 contrast targets by default.

**Follow-up:** a Figma library can be generated directly from these brand tokens
(the Figma MCP server is available in this environment) — see §14.

---

## 11. Accessibility & Field Conditions

- **Target:** WCAG **2.1 AA** across all surfaces.
- **Contrast:** meet AA contrast minimums and exceed them on the field surface
  for sunlight readability; never rely on color alone for sync/status (pair with
  icon + label).
- **Touch targets:** ≥ 44×44px on mobile; generous spacing to tolerate gloved,
  imprecise taps.
- **Motion:** respect `prefers-reduced-motion`; keep essential feedback
  non-motion-dependent.
- **Screen readers & keyboard:** full support on the office/client web surfaces
  (semantic structure, focus order, labels); the office review flow should be
  fully operable by keyboard.
- **Input alternatives:** voice-to-text for notes; large-text mode honored.

---

## 12. Phased Roadmap

| Phase | Theme | Key UX deliverables | Entry criteria | Exit criteria |
| --- | --- | --- | --- | --- |
| **0 — Discovery** | Validate assumptions | Confirm §13 items; field shadowing; checklist/report inventory; lo-fi flow sketches | This strategy approved | Assumptions resolved; MVP scope locked |
| **1 — MVP** | Field capture + sync + basic office review | Mobile capture flow (4–7), offline sync (7), office review queue + record view (8–9), auth/roles (1) | Phase 0 done | A field user can capture offline and an office user can review the synced record end-to-end |
| **2 — Reports & oversight** | Turn records into delivered reports | Report editor/preview/publish (10–11), templates/checklists admin (16), dashboards (12) | MVP in use | Reports produced and delivered from PRISM data; managers see KPIs |
| **3 — Clients & analytics** | Close the loop externally | Client portal (14), notifications (15), advanced analytics & drill-downs | Phase 2 stable | Clients self-serve report access; richer analytics live |

Each phase should ship a usable slice; the field-capture + sync core (Phase 1)
is the riskiest and most differentiating, so it leads.

---

## 13. Assumptions & Open Questions

Because PRISM's specifics weren't provided, the strategy above rests on these
assumptions. **Please confirm or correct — several will materially change the
design.**

1. **Industry / report type.** Assumed generic field inspection/reporting. Is
   this **NYC facade / FISP (Local Law 11)**, another inspection regime, or a
   different field domain entirely? Compliance-driven report formats and
   mandatory fields would reshape capture and reporting.
2. **Regulatory/compliance constraints.** Are there required report templates,
   retention rules, audit trails, or e-signatures?
3. **What gets captured.** Confirm the real mix of photos / measurements /
   structured checklist items / free notes, and whether sketches, video, or
   audio are needed.
4. **Connectivity reality.** How often are field users truly offline? (Drives how
   aggressive the offline-first investment must be.)
5. **Auth & provisioning.** SSO? Which identity provider? How are external
   clients authenticated (magic link, portal accounts)?
6. **Integrations.** Scheduling/dispatch, CRM, storage (e.g., cloud drive),
   accounting/invoicing, or GIS systems PRISM must read from or write to?
7. **Multi-role users & org structure.** Do individuals hold multiple roles?
   Single org or multi-tenant (multiple client companies)?
8. **Branding.** Is there existing MetroSpec branding / tokens to inherit?
9. **Volume & scale.** Records/day, team size, media volume — affects sync,
   queue, and table/list design.
10. **Concurrency.** Is last-writer-wins acceptable for v1, or is true concurrent
    editing required?

---

## 14. Notes / Follow-ups (out of scope unless requested)

- **Figma wireframes / mockups** of the key screens (§8) — the Figma MCP server
  is connected in this environment and can generate these from this strategy.
- **A Figma design system / token library** built from §10.
- **Splitting this document** into focused docs (personas, IA, roadmap) if it
  grows.
