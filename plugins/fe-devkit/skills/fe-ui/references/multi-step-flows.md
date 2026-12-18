# Multi-step flows (wizards and long create)

Ant: [research-form](https://ant.design/docs/spec/research-form), [data-entry](https://ant.design/docs/spec/data-entry), [research-result](https://ant.design/docs/spec/research-result). Form field UX: [forms-validation-ux](forms-validation-ux.md). Implementation: `@fe-forms` [multi-step-and-sections](../../fe-forms/references/multi-step-and-sections.md).

When a create or edit cannot fit one scrollable form (P3), split it into **steps**. Long flows go on a **route**, not in a modal ([overlays-decision-tree](overlays-decision-tree.md)).

## Step, section, or progressive form

| Signal | Pattern |
| ------ | ------- |
| ≤ 15 fields, one phase | One page; group 7–15 fields into sections ([forms-validation-ux](forms-validation-ux.md)) |
| > 15 fields with distinct phases | Stepper |
| Later choices depend on earlier answers (type → config) | Stepper with branching |
| Legal or order dependency between parts | Locked steps until the prior step is valid |
| User needs the whole picture while editing | Sections plus an anchor nav, not steps |
| Entity exists after a minimal create; rest is optional | Short create (P3), then finish on detail (P2) with a setup checklist |

**Prefer create-then-configure** when the backend can save a minimal record. A three-field create followed by a P2 setup checklist beats a seven-step wizard: the record survives a closed tab and each part can be edited later in place.

## Console example: new agent

| Approach | When |
| -------- | ---- |
| P3 create (name, template) → P8 studio | Default. The studio is where the agent is shaped; do not rebuild it as wizard steps |
| Stepper (template → model → tools → knowledge → review) | Only when publishing requires all parts and the API takes one payload |
| Never | A wizard that duplicates the inspector fields of P8 |

Same reasoning for connecting a tool or knowledge source: one step for credentials and test connection, then the detail page.

## Stepper anatomy

```text
+---------------------------------------------+
| Page header: flow title          Cancel     |
| Steps: (1) Basics  (2) Tools  (3) Review    |
+---------------------------------------------+
| Step title                                  |
| Step content, single column                 |
|                                             |
+---------------------------------------------+
| Sticky footer:  Back     [Save draft] Next  |
+---------------------------------------------+
```

| Element | Rule |
| ------- | ---- |
| **Steps** | 3–6 steps. Short noun labels. Numbered; current clear; completed marked; errors marked in text, not color alone |
| **Orientation** | Horizontal for ≤ 5 steps on wide screens; vertical when labels are long or steps branch |
| **Navigation** | Next validates the current step. Back never validates and never loses input |
| **Jumping** | Completed steps are clickable; future steps are not, unless all steps are independent |
| **Primary action** | One per step: Next, then Create/Submit on the review step. Label with the outcome ("Create agent"), not "Finish" |
| **Cancel** | Confirms only if dirty; returns to where the flow started |
| **Save draft** | Only if the backend stores drafts. No fake local draft in regulated domains |

## Validation per step

- Validate the **current step** on Next, not the whole wizard.
- Multiple errors: a summary at the top of the step linking to each field; focus the summary.
- Server rejects on final submit (422): go to the first step with a rejected field, mark that step in the stepper, show field errors ([forms-validation-ux](forms-validation-ux.md), `@fe-forms` [server-errors](../../fe-forms/references/server-errors.md)).
- Async checks (unique name, test connection) run inside their step with a visible pending state; Next waits for the result.

## Branching

- Hide steps that do not apply; renumber the visible steps.
- Changing an earlier answer that removes a later step warns before discarding that step's input.
- The review step shows only the branch taken.

## Review step

- Read-only summary grouped by step, each group with an Edit link back to that step.
- Show consequences in plain words ("This agent will be able to call 3 tools").
- Destructive or costly submits name the cost ([microcopy-voice](microcopy-voice.md)).

## Layout

- Single column for step content ([layout-design](layout-design.md)); max content width for readability.
- Spacing: T2 between step title and content, T1 between field groups ([spacing-hierarchy](spacing-hierarchy.md)).
- Sticky footer with Back on the left, primary on the right.
- Narrow viewport: stepper collapses to "Step 2 of 4: Tools" text with a progress bar.

## Exit, resume, and state

| Case | Rule |
| ---- | ---- |
| Deep link to a step | Only if drafts are saved server-side; step in the URL (`@fe-url-state`) |
| Refresh mid-flow without drafts | Warn before unload if dirty |
| Session expiry | Keep input and re-authenticate in place (`@fe-session`) |
| Success | Route to the created record (P2 or P8) with a success message; P6 result page only for multi-outcome or long-running results |
| Partial failure (some parts saved) | P6 result listing what succeeded and what to retry |
| Long-running submit | Move to background with progress; notify on completion ([notifications-and-messaging](notifications-and-messaging.md)) |

## Accessibility

- Stepper is an ordered list; current step has `aria-current="step"`.
- On step change, move focus to the step heading and announce "Step 2 of 4, Tools".
- Errors per step are announced via the error summary, not only by stepper color.
- Keyboard: Enter in a field does not jump steps unless it is the last field and the action is clear.

## Checklist

- [ ] Steps justified over sections or create-then-configure
- [ ] Routed, not a modal, for long flows
- [ ] Back keeps input; Cancel confirms when dirty
- [ ] Per-step validation; server errors routed to the right step
- [ ] Review step with Edit links; outcome-labeled submit
- [ ] Success lands on the created record
- [ ] Focus and announcements on step change

## Anti-patterns

| Avoid | Prefer |
| ----- | ------ |
| 10-step wizard for a simple catalog row | Single form |
| Modal wizard for 20+ fields | Routed wizard |
| Wizard that rebuilds the studio inspector | Minimal create → P8 |
| Losing data on Back | Back preserves state |
| Validating every step on each Next | Current step only |
| Same fields asked in two steps | Review step references earlier input |
| "Finish" / "Done" as the submit label | "Create agent" |
| Toast-only success with no destination | Route to the new record |
