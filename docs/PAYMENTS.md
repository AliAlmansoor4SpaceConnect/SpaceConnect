# Payments for the Support page

The Support page has three tiers (5, 10, 15 USD). It needs three **payment links**, one per tier. No API and no certification are needed when you use a provider's hosted checkout: card details are entered on the provider's page and never touch this site.

## What I could confirm (December 2026)
- Stripe is not available to businesses in Kuwait (third-party source); Stripe needs a business in a supported country.
- Buy Me a Coffee pays out through Stripe Express; it is unavailable if your country is not listed in its payout setup. Kuwait not confirmed.
- Ko-fi is reported to cover more regions than Buy Me a Coffee. Kuwait not confirmed.
- Tap Payments is licensed in Kuwait. Since the 2023 rules, individuals running commercial activity must hold a commercial license to keep using it; ask them what applies to an individual.
- MyFatoorah is another Kuwait-based gateway (requirements not checked).

## Steps once you choose
1. Check the provider supports your country and bank, and what ID or licence it needs.
2. Create the account and finish identity (KYC) checks.
3. Create three fixed-price payment links (5, 10 and 15 USD), or one "choose an amount" page.
4. Open `content/support.js` and paste each link into `tiers[].url`. Tiers with a link switch from "Coming soon" to a "Support with $X" button.
5. Test with a small real payment. Check the payout reaches your bank.
6. Check tax and licensing rules for this income in Kuwait (ask the provider or a local advisor).
7. If the provider wants a refund or terms note, add it to `secure` in `content/support.js`.

"Visa only" usually cannot be enforced on a hosted link; ask the provider whether it can be limited.
