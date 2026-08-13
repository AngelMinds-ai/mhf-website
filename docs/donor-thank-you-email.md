# Donor thank-you + receipt email

The automatic email Donorbox sends the moment a donation completes. It is a
thank-you and a tax receipt at the same time, and it has to survive being
received by the same monthly donor twelve times a year.

**Why there are no impact numbers in it.** The Foundation publicly commits to
reporting outcomes rather than vanity metrics, and to never using hardship as
leverage. Per-dollar math ("your $50 fed 10 children") would break both, and
donors have learned to discount it. The refusal to claim it is written into the
email on purpose — it is the most persuasive paragraph in the message.

Merge tags used: `{donor_first_name}`, `{donation_details}`. No others.

---

## 1. First-time and one-off donors

**Subject:** Thank you, {donor_first_name} — your receipt from Mental Help Foundation

---

{donor_first_name},

Your gift reached us today. Before the receipt, we want to tell you plainly
what it pays for, because it is quieter than people imagine.

Sometimes mental health support begins with a meal. A safe place to sleep. A
bus ticket to a clinic. A phone call answered without judgment — not a
recording, not a queue, but a trained AngelMinds supporter who stays on the
line without rushing and without fixing, and helps work out one safe next step.
AngelMinds are not clinicians, and we never pretend otherwise: they do not
diagnose, prescribe or provide therapy, and they do not replace emergency
services. What they do is make care reachable for someone who might never have
got to it.

None of that happens by luck. It takes training, supervision, and people
willing to fund the unglamorous work behind a phone being answered at all. That
is where your money goes — across Mental Help America and Mental Help Africa.

Here is what we will not do: tell you that your gift fed a certain number of
families, or saved a particular life. We do not know that, and we would rather
keep your trust than impress you. As we build reporting we can genuinely stand
behind, we will show you the working — including the parts that are not working
yet.

We can't help everyone. Everyone can help someone. You did the second part
today, and we do not take it lightly.

**YOUR RECEIPT**

{donation_details}

Mental Help Foundation is a registered 501(c)(3) nonprofit organization. EIN
99-1899885. No goods or services were provided in exchange for this
contribution. Please keep this email for your tax records.

One invitation, and only one — there is no second ask in this email. If you
would like to see how your gift moves through the work, this page shows how our
six programs connect into a single pathway:

https://mentalhelpfoundation.org/programs#how-it-connects

Thank you, {donor_first_name}.

**Mental Help Foundation**
It's simple. Mental health is health.
info@mentalhelpfoundation.org · mentalhelpfoundation.org

---

## 2. Recurring donors — from the second monthly charge onward

Send this instead of the message above once a donor is on their second or later
monthly charge. The first email should never arrive twelve times; gratitude
repeated verbatim stops reading as gratitude and starts reading as automation.

**Subject:** Your monthly receipt, {donor_first_name} — and thank you for staying

---

{donor_first_name},

Your monthly gift came through. Receipt below.

Monthly giving is the part that lets us plan instead of react — supporters
trained and supervised before they are needed, partners kept in place, a meal
or a bus fare available on the day someone needs it rather than the month
after. It is the least dramatic kind of support and the most useful.

No new ask this month, and no numbers we cannot stand behind. Just: thank you
for staying.

**YOUR RECEIPT**

{donation_details}

Mental Help Foundation is a registered 501(c)(3) nonprofit organization. EIN
99-1899885. No goods or services were provided in exchange for this
contribution. Please keep this email for your tax records.

**Mental Help Foundation**
It's simple. Mental health is health.

---

## Subject lines

Ranked. Run 1 as the control.

1. **Thank you, {donor_first_name} — your receipt from Mental Help Foundation**
2. {donor_first_name}, your gift arrived — here is what it pays for
3. Your receipt, and a word of thanks
4. Thank you for what you did today, {donor_first_name}
5. Your monthly receipt, {donor_first_name} — and thank you for staying *(recurring only)*

**Why #1 wins.** This is a tax document as well as a thank-you. #1 is the only
line that is still true and still useful on the twelfth send, and it is
searchable eleven months later when the donor is doing their taxes ("receipt",
the organisation name). It never over-promises, and the first name carries the
warmth without a hook that goes stale.

**Rejected:** "You removed a barrier today." It is an unevidenced outcome
claim, and worse in a subject line, where it cannot be qualified.

---

## Implementation notes

**Where it goes.** Donorbox dashboard → Receipts → the default receipt / thank-you
template. If the recurring variant cannot be set separately in the plan you are
on, ship version 1 only and revisit when recurring email customisation is
available.

**Formatting.** Keep `{donation_details}` in its own visually separated block
with the tax paragraph directly beneath it. Donors forward these to
accountants; a receipt buried inside prose is worse than plain prose above a
clean receipt. Do not centre the body text, and keep it a single column — most
of these are read on a phone.

**Before switching it on**
- Send yourself a live $1 donation and confirm both merge tags render.
- Check the tax line appears exactly as written — it is the part an auditor reads.
- Confirm the programs link resolves (it currently does:
  `https://mentalhelpfoundation.org/programs#how-it-connects`).
- Read it aloud once. If any sentence makes you wince, cut it — this email is
  the first thing a donor reads after trusting the Foundation with money.

**What to change later.** When real impact reporting exists, replace the
paragraph beginning "Here is what we will not do" with a link to the published
report. Keep the honesty; swap the promise for the evidence. That upgrade is
the entire point of writing the promise this way now.

**If someone at the Foundation can commit to replying personally**, swap the
single invitation for "hit reply and tell us what brought you here". It builds
long-term donor relationships better than any link — but only do it if replies
will genuinely be answered by a person.
