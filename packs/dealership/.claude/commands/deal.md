---
description: Work a deal from quote to delivery - open it, take the deposit (CIN gate), deliver it (PPSR, WoF and cash-ban gates). The gates cite their sources and have no force flags; do not work around them, satisfy them.
---

1. Open: `node scripts/dealer.mjs deal open VEHICLE CUSTOMER --sales= [--price=] [--trade= --allowance=]`.
2. Deposit: `deal deposit REF --amount= [--method=]`. If the CIN gate refuses, record the CIN first (`vehicle cin`); that is the law working, not an error. Record how the deposit was paid (`--method=cash|eft|card|finance`): a cash deposit counts toward the cash ban.
3. Deliver: `deal deliver REF [--method=] [--as-is]`. If the gate asks for PPSR, run the search and record it. If it asks for a WoF, book one (`ro book ... --type=wof`) or record a written as-is acknowledgment with `--as-is`. If the cash gate refuses, the customer pays by bank transfer, card or finance: since 11 May 2023 a New Zealand dealer cannot take NZ$10,000 or more in cash for a vehicle (deposit and balance together), whatever checks are done (AML/CFT Act 2009 s 67A).
4. Lost: `deal lost REF --reason=` - the reason goes on the record, always.
5. After delivery, `npm run docs` renders the offer and sale agreement for signing.
