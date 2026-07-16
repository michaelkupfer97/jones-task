# Billing Widget — QA Analysis

## a. Problems found in the UI mock-up

**Security**
- **No CVV/CVC field.** A card payment form with no CVV is the single biggest issue on this screen — it means the merchant can't verify the person actually holds the physical card, which is a major fraud/chargeback risk. It's also a strong signal the card data isn't going through a proper tokenized payment flow (e.g. Stripe/Braintree Elements), which raises a PCI-DSS compliance concern for a global SaaS company.
- Card Number is a plain text input with no visible masking/formatting and no client-side format validation shown — raises risk of malformed or invalid data reaching the backend, and no indication of input sanitization.
- No CAPTCHA / rate-limiting indication — a raw card form like this is a classic target for "carding" (automated card-testing) attacks.

**Usability**
- **No Country field**, only "State or Province." For a *global* SaaS company this is a real gap — without a country selector, "State or Province" and "Postal Code (no dashes)" are ambiguous for most non-US customers.
- Card Type defaults to "VISA" — if the user has a different card, they may miss changing it, or the value should auto-detect from the card number and not be pre-selected at all.
- "MI" (Middle Initial) is unlabeled/unclear at a glance and is oddly placed between First and Last Name, breaking the natural reading flow.
- Two "Credit Card Billing Street Address" lines are shown but only the first is marked required — unclear whether the second line (apt/suite) is optional, and that isn't communicated.
- "Continue" and "Cancel" buttons have similar visual weight, making it easy to misclick the destructive action.

**Performance**
- No client-side validation is visible on the fields, which implies validation happens only after a full server round-trip — this creates noticeably slower, worse feedback for the user on every mistake (e.g., an invalid card number or an expired date wouldn't be caught until submission).

## b. Sample test cases

1. **Valid payment submission** — Enter a valid card number, a future expiration date, cardholder name, a valid CVV, and a complete billing address; click Continue. *Expected:* payment is authorized/processed and the user proceeds to the next step.
2. **Expired card rejected** — Enter a valid-format card number with an expiration date in the past. *Expected:* an inline validation error appears before/at submission, and the form does not submit.
3. **Required field enforcement** — Leave "Card Number" or "Postal Code" empty and click Continue. *Expected:* the field is flagged with a clear inline error, focus moves to it, and no request is sent to the backend.

## c. Product solution for the most severe bug

**Most severe bug: missing CVV field.**

Recommendation: add a required CVV/CVC input (3–4 digits, masked) next to Card Number, and route card data through a PCI-compliant tokenizing payment element (e.g., Stripe Elements/Braintree Hosted Fields) instead of raw form fields — so the CVV/PAN never touch the merchant's own servers. This closes both the fraud gap (no card-verification) and the underlying PCI-DSS exposure in one change, and it's the standard pattern for any SaaS billing form at this scale.
