# Conversion UX

Conversion is the visitor taking the next step because the page made it clear, credible, and easy. It is not trickery. Every rule here must pass the honesty test in § Ethics.

Sources: Nielsen Norman Group [homepage design principles](https://www.nngroup.com/articles/homepage-design-principles/) (value proposition, "why choose this over others"), Baymard Institute [homepage and category usability](https://baymard.com/research/homepage-and-category-usability) (visitors judge value and trust from the first page), W3C / EU guidance on consent, FTC guidance on reviews and dark patterns.

## Value proposition

A visitor should answer three questions from the first mobile screen:

| Question | Where it is answered |
| -------- | -------------------- |
| What is it? | Headline, with a product noun ("agent platform", "evaluation tool") |
| Who is it for / what do I get? | Headline or subhead: audience or outcome |
| Why this over others? | Subhead, proof strip, or the first section |

Formula to start from (then rewrite in plain words): *[Outcome] for [audience] — [how / differentiator].*

| Weak | Better |
| ---- | ------ |
| "The future of work, reimagined" | "Build, test, and ship AI agents your support team can trust" |
| "Supercharge your workflow" | "Evaluate every agent change against real conversations before it ships" |

Five-second test: show the first screen to someone outside the team for five seconds; they should repeat what it is and who it is for. Run it before launch.

## Calls to action

| Rule | Detail |
| ---- | ------ |
| One primary per page | Same label everywhere it appears (hero, middle, end) |
| Label | Verb + what they get: "Start building free", "Book a 20-min demo". Not "Submit", "Learn more", "Click here" |
| Commitment ladder | Pair a high-commitment CTA (Book demo) with a low one (See how it works, Read docs) |
| Visual weight | Primary filled with the brand color; secondary outline or text; never two filled primaries side by side |
| Microcopy | Remove the main fear under the button: "No credit card · 2-minute setup" |
| Destination | The CTA lands on the promised thing (signup form, calendar), not a generic page |
| Placement | First screen, after the key proof, and at the end; sticky mobile CTA only on long pages (pricing, S3) and never covering content |

## Trust and proof

Order of strength: measured customer results > named testimonials with photo and role > customer logos > review ratings > certifications > generic claims.

- Use only real, permitted proof; mark incentivized reviews; date metrics.
- Put proof next to the claim it supports (security badge near the signup form, case study next to the feature it proves).
- Security and privacy: link to a security page (certifications, data handling, subprocessors) from pricing and footer; enterprise buyers look for it.
- Visible company facts: who you are, contact, address or registration where required.

## Pricing

| Rule | Detail |
| ---- | ------ |
| Show prices | Publish prices for self-serve tiers; "Contact sales" only for enterprise, which still lists what it adds |
| Clarity | Currency, per seat / per usage unit, billing period, taxes noted; usage pricing has a calculator or worked example |
| Plans | 2–4; each with "best for" line; recommended plan labelled in text |
| Toggle | Monthly/annual toggle shows the real amounts; default to the period you actually bill most |
| Free tier / trial | Limits stated up front; what happens at the end of a trial (no surprise charge) |
| Comparison | Full table below the plans; grouped; plain-language feature names |
| FAQ | Billing, limits, overages, cancellation, refunds, discounts (startup, education, non-profit) |
| Anchoring | Allowed only with real plans; no fake "was $99" prices |

## Forms

Every field costs conversions. For each field ask: do we need it now, to deliver what the CTA promised?

| Rule | Detail |
| ---- | ------ |
| Fields | Signup: email (+ password or SSO). Demo: name, work email, company, optional one-question context. Ask the rest later, in product |
| SSO | Offer Google / Microsoft / GitHub sign-up above the email form when supported |
| Labels | Visible labels, not placeholders; mark optional fields, not required ones, when most are required |
| Autofill | Correct `autocomplete` and `type` on every field (`email`, `name`, `organization`, `new-password`) |
| Validation | Inline after blur; specific messages; never clear the form on error (`@fe-ui` [forms-validation-ux](../../fe-ui/references/forms-validation-ux.md)) |
| Password | Show/hide toggle; rules shown up front; allow paste and password managers |
| Bot protection | Invisible or low-friction (honeypot, managed challenge); no puzzle CAPTCHA by default (WCAG 3.3.8 accessible authentication) |
| Consent | Marketing opt-in unticked; terms acceptance stated near the button |
| After submit | Clear next step (check email, pick a slot), resend option, and an expectation of time |

Implementation: `@fe-forms`. Analytics on form steps: `@fe-observability` [product-events](../../fe-observability/references/product-events.md).

## Interruptions: banners, pop-ups, chat

| Element | Rule |
| ------- | ---- |
| Cookie consent | Required where law applies. Accept and Reject equally prominent on the first layer; no pre-ticked categories; "Cookie settings" link in the footer; no tracking before consent. Banner does not cover the CTA on mobile and is keyboard reachable. Gating logic: `@fe-observability` [consent-and-privacy](../../fe-observability/references/consent-and-privacy.md) |
| Announcement bar | One line, dismissible, remembered; one at a time |
| Pop-ups / modals | No entry pop-ups. Exit-intent at most once per visitor, easy to close, never on S7 docs or S6 mid-read |
| Chat widget | Loaded after interaction or idle; does not cover CTAs or the consent banner; launcher labelled |
| Sticky CTAs | Max one sticky element on mobile besides the header |

## Experiments

- Test one change at a time with a stated hypothesis and a primary metric (signup started, signup completed, demo booked).
- Run through `@fe-flags`; assign server-side or at the edge to avoid flicker and CLS; respect consent for tracking.
- Decide sample size and run time before starting; do not stop on the first good day.
- Keep a log of tests and results in the repo or wiki so wins are not re-tested.

## Ethics

Do not ship these (several are illegal under consumer-protection and privacy law in many markets):

| Dark pattern | Instead |
| ------------ | ------- |
| Fake urgency or countdowns that reset | Real deadlines only |
| Fake scarcity ("3 seats left") | Real limits only |
| Confirmshaming ("No, I don't like saving money") | Neutral decline ("No thanks") |
| Pre-ticked add-ons or marketing consent | Unticked by default |
| Hidden costs revealed at checkout | All costs on the pricing page |
| Hard-to-cancel trials | Cancel as easy as sign-up |
| Fake reviews or social proof | Real, attributed, dated |
| Reject cookies hidden behind "Settings" | Equal Accept / Reject |

## Measuring

| Metric | Meaning |
| ------ | ------- |
| CTA click rate per page | Message and CTA clarity |
| Form start → submit rate | Form friction |
| Signup → activated | Whether the promise matched the product |
| Bounce from S2 | Message match with the ad |
| Search query → landing page | Intent match (`@fe-seo`) |

Event names and consent: `@fe-observability`.

## Checklist

- [ ] What / who / why answered on the first mobile screen
- [ ] One primary CTA with a specific label, repeated consistently
- [ ] Proof is real, attributed, and next to the claim
- [ ] Prices visible for self-serve tiers; limits and trial end stated
- [ ] Forms ask only what the CTA needs; SSO first; autofill works
- [ ] Consent banner with equal Accept/Reject; no tracking before consent
- [ ] No dark patterns from § Ethics
