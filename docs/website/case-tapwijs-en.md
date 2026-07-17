# Case: Tapwijs — the party venue that didn't know its margin

*A prototype that never needed to become a project.*

## What was heard

A party venue owner sells drink packages: one fixed price per guest, unlimited
drinks. After every event, the same question lingered: *did I actually make money
on this?* Purchase prices lived on supplier invoices, package prices lived in his
head, and what a party actually drank was written down nowhere. Pricing decisions
were made on gut feeling — [FILL IN: how did the question reach you, and what did
the owner literally say about his problem?]

## What was built

Tapwijs: an application that adopts the owner's entire way of reasoning, in his
own language.

- **His prices, his units.** Purchasing the way he purchases — per unit, per
  bottle, per keg (with empty weight, loss and keg price; glasses per keg are
  calculated, not guessed).
- **His packages.** For each drink package the app shows the reference price, the
  most expensive drink in it, and how many drinks per guest he can pour before
  dropping below his margin floor.
- **His parties.** After the event he registers what was consumed, and the
  *Result* screen shows the realized margin — with the full calculation behind
  it, never a black box.
- **His history.** Saving a party stores a price snapshot. Later price changes
  never rewrite the past. Across all parties, *Insights* draws conclusions: which
  drinks weigh on the margin, which crowds drink more than expected, which
  packages hit their floor.

No login, no cloud, no subscription: everything runs on his own computer, in one
data file he can copy himself. The manual is a single page in plain language. It
holds no personal data it doesn't need — privacy as a design choice, not an
appendix.

## What happened

The owner uses Tapwijs for his events today. [FILL IN: since when, and what did
he say the first time he saw the result screen? One quote is gold.]

And that is the point of this case: **no follow-up project came — because none
was needed.** For a business this size, the prototype itself was the answer.
Understand first, then build; sometimes that is all it takes.

## What this case proves

- Listening translates directly into software: the app calculates the way the
  owner thinks, not the way an accounting package thinks.
- A prototype can run inside a real business without ever being called a
  "product" — provided the boundaries are honest: fictional demo data at
  delivery, data kept locally with the owner, and robustness as an explicit next
  step, not a promise.

---

*Status: prototype, in daily use at one venue · Data: local with the user, no
cloud · Next step if ever wanted: multi-user, reporting, accounting integration —
a delivery decision, not a sales promise.*
