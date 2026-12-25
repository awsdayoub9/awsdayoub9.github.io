---
title: "Odoo Opening Balances: Import Steps and Common Errors"
description: "How to enter opening balances in Odoo 19: the date, the lists to bring, the import in Enterprise, the screen in Community and the errors to avoid."
h1: "Opening balances in Odoo: how to enter them without counting twice"
lead: "Opening balances are a photo of your old books on the last day before Odoo. Get that photo right once, and every report after it is right. Here are the order to follow, an example with numbers, and the errors that came up in a trial run."
og_alt: "Opening balances in Odoo 19, by Aws Dayoub: the date, the lists to prepare, a worked example, stock, open invoices and common errors."
locale: en
translationKey: insights/odoo-opening-balances
kind: article
updated: 2026-12-25
pubDate: 2026-12-25
tags:
  - Opening balances
  - Accounting
  - Data migration
  - Inventory
topic: accounting
figures: true
breadcrumb: Opening balances
related:
  - /insights/odoo-bank-reconciliation/
  - /insights/odoo-month-end-closing/
  - /guides/odoo-inventory/
  - /services/odoo-migration/
  - /services/odoo-implementation/
questions:
  - q: "What date should opening balances have in Odoo?"
    a: "The day before you start working in Odoo. Odoo sets it for you once you choose the opening date. The cleanest choice is the last day of a financial year, because the income and expense accounts then start from zero."
  - q: "Can I start working in Odoo before the opening balances are final?"
    a: "Yes. The opening entry stays a draft until you post it, so you can invoice, buy and pay while the old year is still with the auditor. The bank, customer and supplier balances are only complete once it is posted."
  - q: "Is there an Excel template for opening balances in Odoo?"
    a: "Enterprise gives you one in the import window: a row for each account with its code, its name and its opening balance. Community needs no file, because you type the balances straight into two columns of the chart of accounts, Opening Debit and Opening Credit."
  - q: "What is the account 999999 Undistributed Profits/Losses in Odoo?"
    a: "It is where Odoo keeps profits that have not been moved to another equity account yet. In the opening entry it also receives the difference that makes debits equal credits. Do not type a balance on it: Odoo fills it, and refuses the entry if you try."
cta:
  heading: "Moving to Odoo and unsure about the numbers?"
  body: "Tell me which system you are leaving, the date you want to start, and roughly how many invoices are still open. I prepare the import files, try them on a copy, and we compare the two trial balances before anything is posted."
  whatsapp_label: "Message on WhatsApp"
  email_label: "Send an email"
sources:
  - label: "Odoo 19.0 documentation: chart of accounts"
    url: "https://www.odoo.com/documentation/19.0/applications/finance/accounting/get_started/chart_of_accounts.html"
  - label: "Odoo 19.0 documentation: inventory valuation"
    url: "https://www.odoo.com/documentation/19.0/applications/finance/accounting/get_started/inventory_valuation.html"
  - label: "Odoo 19.0 documentation: year-end closing"
    url: "https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/year_end.html"
---

Everything below was tried on Odoo 19 with a Saudi test company. The labels and the numbers come from that trial.

## Pick the date first

The opening date is the first day you work in Odoo. Odoo dates the opening entry one day earlier.

| You start on | You bring |
|---|---|
| The first day of a financial year | Balance sheet accounts only. The old profit is already in retained earnings |
| Any other day | Balance sheet accounts, plus income and expenses since the year began. Otherwise the profit of the year is split between two systems |

If you cannot wait for the new year, start on the first day of a VAT period. Each return then comes from one system only.

## What to take out of the old system

- [ ] The trial balance on the last day, after all adjustments
- [ ] Unpaid customer invoices: customer, number, date, due date, amount left
- [ ] Unpaid supplier bills, with the same details
- [ ] The bank statement and the bank reconciliation of that day
- [ ] The stock list: product, warehouse, quantity, unit cost
- [ ] Fixed assets: cost, depreciation so far, remaining life
- [ ] Advances and deposits, given and received
- [ ] The last VAT return, and any credit carried forward

## Two ways to enter the balances

**Import, in Enterprise.** Open Accounting > Configuration > Settings and find Accounting Import, then Initial Setup. Choose Review Manually if you start from year-end balances, or Import if you bring the full history. Import the contacts first, then the chart of accounts. Its file has three columns: `code`, `name` and `opening_balance`, which is positive for a debit and negative for a credit.

**Type, in Community or with few accounts.** On the Invoicing dashboard, start the step Review Chart of Accounts. The list opens with two extra columns, Opening Debit and Opening Credit.

Either way Odoo writes a single draft called Opening Journal Entry. You can come back and change it until you post it.

## An example, and the line that checks your work

Enter three balances, and Odoo writes four lines:

| Account | Debit | Credit |
|---|---|---|
| Bank | 50,000 | |
| Customers | 20,000 | |
| Suppliers | | 12,000 |
| Automatic Balancing Line | | 58,000 |

An entry has to balance, so Odoo adds the last line itself, on Undistributed Profits/Losses. The 58,000 is what the company is worth according to the numbers entered so far. Add the capital, 50,000 in credit, and the line falls to 8,000: the retained profit.

This line is the best check you have. When everything is in, it must equal the retained earnings of the old trial balance. If it does not, an account is missing or a sign is wrong.

## Customers and suppliers: one line for each open invoice

A total is not enough. You need to know which invoice a customer is paying, and how late it is.

- **In Enterprise,** use Import Journal Items for the unpaid invoices and bills only, one line each, and leave the customer and supplier accounts at zero in the chart file. If you fill both, everything is counted twice.
- **In Community,** put the total on a temporary account called "Opening clearing". Then write one journal entry of the same date that moves it to the customers, one line per invoice. When the clearing account is back at zero, nothing was lost on the way.

Do not retype old invoices as new ones. Their revenue and VAT were declared long ago and would be declared again. A company connected to [ZATCA](/insights/odoo-zatca-phase-2/) would even send them a second time.

## Stock: enter it twice, on purpose

In Odoo 19 a stock count writes no journal entry. In the trial, a count of 100 units at a cost of 10 put nothing in accounting. The books meet the warehouse later, when you close the period: Odoo compares the value in Inventory with the stock account and posts the difference.

| Opening entry | What the first closing posted |
|---|---|
| Nothing on the stock account | 1,000 added to stock and taken off the cost of sales: a profit nobody made |
| 1,000 on the stock account | Nothing. The two sides agree |

So enter the quantities and costs in Inventory > Operations > Physical Inventory, and put the same total on the stock account in the opening entry. The Saudi test company had no stock account at all, so choose one before the first closing: in Enterprise under Inventory Valuation in the accounting settings, in Community in the Stock Account field of the product category.

## Check, post, then lock

- [ ] Each account in Odoo's trial balance equals the old one
- [ ] Open customer invoices add up to the customer account, and open bills to the supplier account
- [ ] The bank agrees with the statement, after the cheques that have not cleared
- [ ] The balancing line equals the old retained earnings
- [ ] The stock account equals the value shown in Inventory
- [ ] The clearing account, if you used one, is at zero

Post the entry once all six agree, then lock the old period so that nobody can write in it. [The month-end article](/insights/odoo-month-end-closing/) shows where the locks are.

## Errors you may meet, and what fixes them

| What happens | Why | What to do |
|---|---|---|
| "The entry is not balanced" | A balance was typed on Undistributed Profits/Losses | Clear it. Odoo fills that account by itself |
| There is no account for the capital | Odoo 19 installs the Saudi chart without one | Create an account of type Equity before you begin |
| The entry sits in the Tax Adjustments journal | Odoo chose it on the Saudi test company | Change the journal to Miscellaneous Operations while the entry is a draft |
| A balance cannot be changed any more | The opening entry is posted | Reset it to draft, correct it, post it again |
| Customers owe twice what they should | The total and the open invoices were both imported | Clear the customer account in the chart of accounts |
