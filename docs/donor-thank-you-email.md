# Donor thank-you + receipt email

The automatic email Donorbox sends the moment a donation completes.

**Design rule: short.** Nobody reads a long email after paying. This one is
read in about eight seconds — a hook, a thank-you, the receipt, one link.
Everything else was cut.

**Why there are no impact numbers.** The Foundation commits publicly to
reporting outcomes rather than vanity metrics, and donors have learned to
discount "$50 feeds ten children". The copy names what the money actually buys
instead of inventing arithmetic.

Merge tags used: `{donor_first_name}`, `{donation_details}`. No others.

---

## 1. First-time and one-off donors

**Subject:** Someone will be answered today, {donor_first_name}

---

{donor_first_name},

A meal. A bus fare to a clinic. A call answered without judgment.

That is what your gift pays for. Not slogans — the quiet, practical things that
put help within reach of someone who might never have got to it.

Thank you. Genuinely.

**YOUR RECEIPT**

{donation_details}

Mental Help Foundation · 501(c)(3) · EIN 99-1899885 · No goods or services were
provided in exchange for this contribution. Keep this email for your tax
records.

**→ See how your gift moves through the work**
https://mentalhelpfoundation.org/programs#how-it-connects

**Mental Help Foundation**
It's simple. Mental health is health.

---

## 2. Recurring donors — from the second monthly charge onward

Send this instead once a donor is on their second or later monthly charge. The
first email should never arrive twelve times.

**Subject:** Thank you for staying, {donor_first_name}

---

{donor_first_name},

Your monthly gift came through.

Monthly is the kind that lets us plan instead of react — someone trained before
they are needed, a bus fare available on the day, not the month after.

Thank you for staying.

**YOUR RECEIPT**

{donation_details}

Mental Help Foundation · 501(c)(3) · EIN 99-1899885 · No goods or services were
provided in exchange for this contribution. Keep this email for your tax
records.

**Mental Help Foundation**
It's simple. Mental health is health.

---

## Alternate hooks

Swap the first two lines if you want a different opening. Same length, same job.

**A — the moment (default above)**
> A meal. A bus fare to a clinic. A call answered without judgment.
> That is what your gift pays for.

**B — the direct thank-you**
> You just made help reachable for someone you will never meet.
> That is the whole job, and you just paid for it.

**C — the plain one**
> Most people scroll past. You did not.
> Thank you for helping someone reach support today.

---

## Subject lines

Ranked. Run 1 as the control, test 3 against it.

1. **Someone will be answered today, {donor_first_name}** — curiosity, then the email pays it off in one line
2. Thank you, {donor_first_name} — your receipt inside
3. {donor_first_name}, that meant something
4. Your gift is already at work
5. Thank you for staying, {donor_first_name} *(recurring only)*

**Trade-off worth knowing:** #1 wins opens. #2 wins eleven months later, when
the donor searches their inbox for "receipt" at tax time. If you only ever set
one, and the org values retrievability over open rate, use #2.

---

## Implementation notes

**Where it goes.** Donorbox dashboard → Receipts → default receipt template. If
recurring emails cannot be set separately on your plan, ship version 1 only.

**Formatting.** Keep `{donation_details}` in its own block with the tax line
directly beneath — donors forward these to accountants. Single column, left
aligned, no centred body text. Most of these are read on a phone.

**Before switching it on**
- Send yourself a live $1 donation and confirm both merge tags render.
- Check the tax line appears exactly as written — that is the part an auditor reads.
- Confirm the link resolves: `https://mentalhelpfoundation.org/programs#how-it-connects`

**What to change later.** When real impact reporting exists, point the link at
the published report instead of the programs page. The copy does not need to
change.

**If someone will genuinely reply to donor emails**, change the call to action
to "hit reply and tell us what brought you here". It builds long-term donor
relationships better than any link — but only if a person actually answers.
