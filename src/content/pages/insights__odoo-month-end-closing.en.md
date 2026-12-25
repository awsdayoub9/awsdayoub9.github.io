---
title: "Odoo Month-End Closing: Checklist, Entries, Lock Dates"
description: "Close the month in Odoo 19: the order of work, the entries for accruals, prepaid rent and stock, a checklist to tick, and the lock dates that protect it."
h1: "Close the month in Odoo, and keep it closed"
lead: "A month is closed when nothing is missing, nothing sits in the wrong month, and nobody can change it afterwards. Here are the order of work, the entries month-end needs, and the locks."
og_alt: "Month-end closing in Odoo by Aws Dayoub: the order of work, the closing entries, a checklist and the lock dates."
locale: en
translationKey: insights/odoo-month-end-closing
kind: article
updated: 2026-12-25
pubDate: 2026-12-25
tags:
  - Month-end
  - Accounting
  - Closing entries
  - Lock dates
topic: accounting
figures: true
breadcrumb: Month-end closing
related:
  - /insights/odoo-bank-reconciliation/
  - /insights/odoo-vat-return/
  - /insights/document-cycle/
  - /insights/odoo-opening-balances/
  - /services/odoo-support/
questions:
  - q: "How long should a month-end close take?"
    a: "For a small company, one working week is a fair first target. What shortens it is not speed at the end, but work done during the month: bills entered when they arrive, and bank lines matched every day."
  - q: "What is the difference between Lock Everything and Hard Lock in Odoo?"
    a: "Lock Everything closes the period, but an accounting administrator can open an exception for a limited time. Hard Lock closes it for good: the date can only move forward. Keep it for a year your auditor has finished."
  - q: "Do I write closing entries for income and expenses in Odoo?"
    a: "No. Odoo starts income and expense accounts at zero in the new year by itself. The only entry left is the one that allocates the year's profit, once the owners have decided."
  - q: "What happens to an entry dated in a locked month?"
    a: "Odoo does not post it there. The document keeps its own date, but its accounting date moves to an open day, so the closed month keeps its figures."
cta:
  heading: "Does your month never really close?"
  body: "Tell me which step holds it up: missing bills, the bank, stock, or entries that change after the report went out. I look at the setup, and we close one month together."
  whatsapp_label: "Message on WhatsApp"
  email_label: "Send an email"
sources:
  - label: "Odoo 19.0 documentation: year-end closing and lock dates"
    url: "https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/year_end.html"
  - label: "Odoo 19.0 documentation: inventory valuation and accrual entries"
    url: "https://www.odoo.com/documentation/19.0/applications/finance/accounting/get_started/inventory_valuation.html"
  - label: "Odoo 19.0 documentation: deferred expenses"
    url: "https://www.odoo.com/documentation/19.0/applications/finance/accounting/vendor_bills/deferred_expenses.html"
  - label: "OCA accounting tools, Odoo 19.0"
    url: "https://github.com/OCA/account-financial-tools/tree/19.0"
  - label: "OCA financial reports, Odoo 19.0"
    url: "https://github.com/OCA/account-financial-reporting/tree/19.0"
---

The entries below were tried on a test company in Odoo 19 Enterprise. Where Community differs, the text says so.

## The order that saves a second pass

1. **Sales and purchases.** Confirm or delete every draft, and ask suppliers for the bills that have not come.
2. **Bank and cash.** [Reconcile the bank](/insights/odoo-bank-reconciliation/) to the last day, and count the cash.
3. **Entries that no document brings.** Costs without a bill, prepaid rent, depreciation.
4. **Stock.** Bring its value into the accounts.
5. **Reports.** Read them as if they belonged to someone else.
6. **Locks.** Close the month so that it stays as you read it.

Each step relies on the one before. A bill found at the end changes the VAT, the stock and the profit, so look for it first.

## The entries month-end needs

| What happened | Debit | Credit | How Odoo writes it |
|---|---|---|---|
| Goods or a service received, no bill yet | The cost | Accrued expenses | On the purchase order: Actions > Accrued Expense Entry |
| Delivered, not invoiced yet | Accrued income | Sales | On the sales order: Actions > Accrued Revenue Entry |
| One month of a rent paid in advance | Rent | Prepaid expenses | Start Date and End Date on the line of the bill (Enterprise) |
| One month of an asset's life | Depreciation | Accumulated depreciation | The asset's own schedule (Enterprise) |
| The month's share of leave and end of service | Staff costs | The provision | A journal entry |

Two of them with figures, as Odoo wrote them:

- **Cleaning for SAR 600, done in November, no bill yet.** Odoo posted 600 on 30 November and the reverse on 1 December. When the bill comes in December, the cost is not counted twice.
- **Rent of SAR 12,000 for twelve months.** Once the bill was confirmed, Odoo moved the 12,000 to prepaid expenses and prepared twelve entries of 1,000, one for the last day of each month. The two date columns are hidden at first: show them from the column menu of the bill lines.

On Community the two accrual entries work the same way. For rent and depreciation, write one journal entry and set Auto-post to Monthly, with an end date. Date the first one on the 31st, and Odoo keeps to the last day of every month, February included.

## Stock needs two entries, not one

In Odoo 19, receiving or counting goods writes nothing in the accounts. The value moves when you open Accounting > Review > Inventory Valuation and click Generate Entry. So when goods are in the store and their bill has not come, you need both of these:

| Entry | Debit | Credit |
|---|---|---|
| 1. The accrual on the purchase order | Cost of sales 800 | Accrued expenses 800 |
| 2. The stock entry | Stock 800 | Cost of sales 800 |

Together they say what is true: you hold 800 of goods, and you owe 800 for them. Post only the second, and your profit looks 800 higher than it is.

Odoo opens the stock entry as a draft. Check that its date is the last day of the month before you post it, because on the test company it was today's date.

## Ready to lock?

- [ ] No invoice, bill or journal entry of the month is still a draft
- [ ] Every bank account is reconciled to the last day, and the Bank Suspense Account is at zero
- [ ] The cash was counted and equals the cash account
- [ ] The accruals, the prepaid expenses and the depreciation of the month are posted
- [ ] Stock in the accounts equals the total in Inventory Valuation
- [ ] Aged Receivable adds up to the customers account, and Aged Payable to the suppliers account
- [ ] The [VAT return](/insights/odoo-vat-return/) is validated, if a period ends this month
- [ ] Profit and Loss, next to the last three months, holds nothing you cannot explain

## Lock the month

Open Accounting > Accounting > Lock Dates. The date you enter is closed, and so is everything before it. Odoo accepts no date in the future, and only an accounting administrator can change the locks.

| Lock | What it closes | When to use it |
|---|---|---|
| Lock Sales, Lock Purchases | Sales or purchase documents only | In the first days, while the accountant still posts accruals |
| Lock Tax Return | Entries that carry VAT | It sets itself when you validate the return |
| Lock Everything | Every entry | When the month is finished |
| Hard Lock | Every entry, with no way back | Once a year at most, after the audit |

**To correct something later,** clear the date in the same window. Odoo asks who may go in, for how long (from 5 minutes to 24 hours, or forever) and why. Five minutes for yourself is enough for most corrections, and the reason stays on record.

## Close the year

You do not empty income and expenses by hand. Odoo starts them at zero on the first day of the new year, and shows last year's result on a line of its own, Result Brought Forward.

One entry is left for you, once the owners decide what happens to the profit. Date it the last day of the year, debit 999999 Undistributed Profits/Losses, and credit retained earnings, the reserve or the dividends.

## Without Enterprise

Community has no Lock Dates window, no asset schedules, no stock entry button and no balance sheet. Free OCA modules fill most of the gap, and these exist for 19.0: `account_lock_date_update` for the locks, `account_asset_management` for depreciation, and `account_financial_report` for the trial balance, the ledger and the aged balances. The rest of the choice is in [Community or Enterprise](/insights/odoo-community-vs-enterprise/).
