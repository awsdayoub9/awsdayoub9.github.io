---
title: "Odoo VAT Return in Saudi Arabia: Boxes, Dates and Steps"
description: "The Saudi VAT return in Odoo 19: which tax feeds each box, the deadline setting to change first, the steps from review to payment, and how to fix an error."
h1: "The Saudi VAT return in Odoo, from the first setting to payment"
lead: "A VAT return is only as good as the tax on each invoice line. Here is which Odoo tax feeds which box, the deadline setting to change before anything else, and what to check before you file."
og_alt: "The Saudi VAT return in Odoo 19, by Aws Dayoub: the tax behind each box, the filing dates, the steps and the corrections."
locale: en
translationKey: insights/odoo-vat-return
kind: article
updated: 2027-01-01
pubDate: 2026-12-25
tags:
  - VAT return
  - ZATCA
  - Accounting
  - Saudi Arabia
topic: accounting
figures: true
breadcrumb: VAT return
related:
  - /insights/odoo-month-end-closing/
  - /insights/odoo-zatca-phase-2/
  - /insights/progress-claim/
  - /insights/odoo-bank-reconciliation/
  - /guides/odoo-invoicing/
  - /services/odoo-support/
questions:
  - q: "Does Odoo send the VAT return to ZATCA?"
    a: "No. Odoo prepares the figures and you enter them in your return at ZATCA. The Submit button in Odoo only records the day you filed. E-invoicing is different: there Odoo does send every invoice to ZATCA."
  - q: "What is the fine for filing a VAT return late in Saudi Arabia?"
    a: "ZATCA states a fine between 5% and 25% of the tax that should have been declared. It repeats this in its reminder before each deadline, so check its latest notice for the current rule."
  - q: "Do I have to file a VAT return if I had no sales?"
    a: "Yes. The regulations ask for a return for each tax period for as long as you are registered. If you had no sales and no purchases, the boxes are simply zero."
  - q: "Why is an invoice missing from the VAT return in Odoo?"
    a: "Usually for one of three reasons: it is still a draft, its line has no tax, or its date falls in another period. If the period was already closed when you confirmed the invoice, Odoo moved its tax to the next return."
cta:
  heading: "Is your return never the same as your books?"
  body: "Send me the box that does not agree and the Odoo version you use. I trace the difference to the taxes, the drafts or the dates behind it, and set the taxes up so that it does not come back."
  whatsapp_label: "Message on WhatsApp"
  email_label: "Send an email"
sources:
  - label: "ZATCA: who files monthly, who files quarterly, and the late filing fine (October 2026)"
    url: "https://zatca.gov.sa/en/MediaCenter/News/Pages/Submit-VAT-Return-for-Oct-andQ3-2026.aspx"
  - label: "ZATCA: Implementing Regulations of the VAT Law (PDF, English text)"
    url: "https://zatca.gov.sa/en/RulesRegulations/Taxes/Documents/Implmenting%20Regulations%20of%20the%20VAT%20Law_EN.pdf"
  - label: "Odoo 19.0 documentation: tax return"
    url: "https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/tax_returns.html"
  - label: "Odoo 19.0 documentation: Saudi Arabia"
    url: "https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/saudi_arabia.html"
  - label: "OCA financial reports for Odoo 19.0, with a VAT report"
    url: "https://github.com/OCA/account-financial-reporting/tree/19.0/account_financial_report"
---

Every step was tried on a test company in Odoo 19 Enterprise, and the rules come from the ZATCA texts listed at the end. This is not tax advice: for an unusual case, ask ZATCA or your tax adviser.

## When to file

| Your taxable supplies in a year | You file for | Last day to file and pay |
|---|---|---|
| Above SAR 40 million | Each month | The last day of the following month |
| SAR 40 million or less | Each quarter | The last day of the month after the quarter |

In 2027 the quarterly dates are 31 January (for the last quarter of 2026), 30 April, 31 July and 31 October.

## Change this setting first

Odoo creates a card for each tax period and shows a deadline on it. For a new Saudi company it assumes a monthly return, due seven days after the month ends. For most companies both halves of that are wrong.

Open Accounting > Configuration > Settings and find Tax Return Periodicity:

- **Periodicity:** Quarterly, or Monthly if your supplies are above SAR 40 million.
- **Reminder:** 30 days after the period if you file quarterly. The test company then showed 30 April, 30 July, 30 October and 30 January, which is never later than ZATCA's date.
- **If you file monthly,** set 28 days. With 30, the return for January would show a date in March, after the real deadline.

## The tax on the line decides the box

You do not fill in the return in Odoo. You choose a tax on each line of an invoice or a bill, and that tax carries the amount to its box. These are the names Odoo 19 gives to the Saudi taxes:

| Box of the return | Tax to choose in Odoo |
|---|---|
| 1. Standard rated sales | 15% |
| 2. Private healthcare, private education and first house sales to citizens | 15% PH PE HS |
| 3. Zero-rated sales inside the Kingdom | 0% |
| 4. Exports | 0% EX |
| 5. Exempt sales | 0% EXT |
| 7. Standard rated purchases | 15% |
| 8. Imports, VAT paid at customs | 15% EX ONLY B for the goods, 15% EX ONLY for the VAT on the customs declaration |
| 9. Imports under the reverse charge | 15% R C |
| 10. Zero-rated purchases | 0% |
| 11. Exempt purchases | 0% EXT |

Boxes 6, 12, 13 and 16 are totals that Odoo works out. Boxes 14 (corrections from an earlier period) and 15 (credit carried forward) are fed by none of the standard taxes, so they stay at zero in Odoo. Take them from your account at ZATCA.

A sale without any tax lands in no box at all. That is why an exempt sale still needs its own 0% EXT tax.

## A small example

In one quarter a company issues two invoices, SAR 1,150 and SAR 2,875 including VAT, and receives a bill of SAR 920 including VAT. This is what the return showed:

| Box | Amount | VAT |
|---|---|---|
| 1. Standard rated sales | 3,500.00 | 525.00 |
| 7. Standard rated purchases | 800.00 | 120.00 |
| 13. VAT due for the period | | 405.00 |
| 16. Net VAT due | | 405.00 |

## Check these before you file

- [ ] Every sales invoice of the period is confirmed, and accepted by ZATCA if you are in Phase 2
- [ ] No invoice, bill or credit note of the period is still a draft
- [ ] Every bill whose VAT you deduct has the supplier's tax invoice attached
- [ ] No VAT is deducted on entertainment, restaurant and hotel catering, or cars that are also used privately, with their fuel and repairs: the regulations do not allow it
- [ ] Exempt and zero-rated sales carry their own tax
- [ ] Imports match the customs declarations
- [ ] The bank is reconciled up to the last day of the period, so no bill is missing
- [ ] The sales in boxes 1 to 5 agree with the sales accounts in your profit and loss

## File it, step by step

1. Open Accounting > Accounting > Tax Returns and click the card of the period.
2. Odoo runs its own checks: bank matching, bills without an attachment, company data, drafts, and taxes that do not match the customer's country. Open each one, then correct it or mark it as reviewed.
3. Click VAT Return (SA) to see the boxes. Keep a copy with the PDF or XLSX button.
4. Click Validate. Odoo posts the closing entry and locks the tax period. From here on, a document dated inside the period goes to the next return.
5. Enter the figures in your return at ZATCA, file it and pay.
6. Back in Odoo, click Submit, and Mark Paid once the money has left the bank.

Withholding tax has a card of its own, so do not be surprised to see two for the same month.

## Without Enterprise

Odoo Community records the same taxes on the same lines, but it has no return and no closing. There are two ways to get the numbers. You can list the journal items of the period grouped by tax and copy the totals. Or you can install the free financial reports of the Odoo Community Association (OCA), which exist for 19.0 and include a VAT report. [Community or Enterprise](/insights/odoo-community-vs-enterprise/) covers the rest of the choice.

## You filed, then found an error

| The error | What the regulations ask |
|---|---|
| You declared too little, by SAR 5,000 or more | Correct that return within 20 days of finding the error |
| You declared too little, by less than SAR 5,000 | You may correct it in the next return, in box 14 |
| You declared too much | You may adjust it in a later return, up to five years after the end of that calendar year |

The text used here includes amendments up to 2021, and the Arabic text prevails, so confirm a large correction with ZATCA before you file it.

In Odoo, do not reopen the old period to repair an invoice. Issue a credit note, or correct the bill, with today's date. The tax goes to the current return, and the old one stays exactly as you filed it. [The month-end article](/insights/odoo-month-end-closing/) explains the locks that protect it.
