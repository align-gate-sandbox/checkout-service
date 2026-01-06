# checkout-service

Builds a cart total and captures payment through the payment gateway.

- `src/money.ts` - money as integer minor units
- `src/cart.ts` - cart totals
- `src/charge.ts` - payment capture with idempotency keys
- `docs/adr/` - decision records

Pricing rules live in the `pricing-rules` repository. Fictional sandbox project.
