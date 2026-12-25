---
title: "Odoo Bank Reconciliation: Steps, Entries, Free Form"
description: "Reconcile the bank step by step: a worked example on paper, the entries that follow, the same work in Odoo 19, and a free form in Excel and PDF."
h1: "Bank reconciliation: first on paper, then in Odoo"
lead: "The bank shows one number and your books show another, and both can be right. Here is how to explain the difference line by line: on a free form first, then in Odoo, where part of the work does itself."
og_alt: "Bank reconciliation by Aws Dayoub: a worked example, the journal entries, the steps in Odoo 19 and a free Excel and PDF form."
locale: en
translationKey: insights/odoo-bank-reconciliation
kind: article
updated: 2026-12-25
pubDate: 2026-12-25
tags:
  - Bank reconciliation
  - Accounting
  - Month-end
  - Free forms
topic: accounting
figures: true
breadcrumb: Bank reconciliation
related:
  - /insights/odoo-month-end-closing/
  - /insights/odoo-vat-return/
  - /insights/odoo-opening-balances/
  - /guides/odoo-invoicing/
  - /services/odoo-support/
questions:
  - q: "What is a bank reconciliation statement?"
    a: "A one-page proof that your books and the bank agree on a given day. It starts from the two balances, lists every item that only one side knows about, and must reach the same corrected balance from both ends."
  - q: "Do outstanding cheques need a journal entry?"
    a: "No. You recorded the cheque when you wrote it, and the bank will record it when it is cashed. It only appears on the reconciliation, as a deduction from the bank's balance. Write an entry only if you cancel the cheque."
  - q: "Does Odoo Community have bank reconciliation?"
    a: "Not as a screen. Community records payments and bank statements, while Bank Matching and the import of statement files belong to Enterprise. The Odoo Community Association publishes free modules for both, and they exist for version 19.0."
  - q: "How do I undo a wrong reconciliation in Odoo?"
    a: "Open the transaction in Bank Matching and remove the matched line with the trash icon. The invoice goes back to unpaid and the transaction waits to be matched again. Nothing else in the books changes."
cta:
  heading: "Months of bank lines still waiting?"
  body: "Tell me how many months are open, how the statements reach you, and your Odoo version. I set up the import and the matching rules on a copy, and we clear the first month together."
  whatsapp_label: "Message on WhatsApp"
  email_label: "Send an email"
sources:
  - label: "Odoo 19.0 documentation: bank reconciliation"
    url: "https://www.odoo.com/documentation/19.0/applications/finance/accounting/bank/reconciliation.html"
  - label: "Odoo 19.0 documentation: transactions and statement import"
    url: "https://www.odoo.com/documentation/19.0/applications/finance/accounting/bank/transactions.html"
  - label: "OCA modules for reconciliation, Odoo 19.0"
    url: "https://github.com/OCA/account-reconcile/tree/19.0"
  - label: "OCA modules for importing statements, Odoo 19.0"
    url: "https://github.com/OCA/bank-statement-import/tree/19.0"
  - label: "Odoo 20 release notes"
    url: "https://www.odoo.com/odoo-20-release-notes"
---

The numbers in this article belong to one small example. It was worked on the form, and the same statement was entered in a test company on Odoo 19 Enterprise.

## Why the two balances differ

| Reason | Example | Who corrects it |
|---|---|---|
| The bank does not know yet | Cash deposited on the last evening, a cheque nobody has cashed | Nobody. It clears by itself |
| You do not know yet | Bank charges, a customer's transfer, a returned cheque | You, with an entry |
| Someone made a mistake | 540 typed as 450, a line recorded twice | Whoever made it |

## On paper: start from both ends

Take the bank's balance and your own, correct each with what it does not know, and the two must meet.

| From the bank statement | SAR | From your books | SAR |
|---|---|---|---|
| Closing balance | 3,082.00 | Balance on the same day | 3,605.00 |
| Add deposits not on the statement yet | 1,000.00 | Add money received, not recorded | 0.00 |
| Less cheques not cashed yet | 500.00 | Less bank charges not recorded | 23.00 |
| Corrected balance | 3,582.00 | Corrected balance | 3,582.00 |

The difference is zero, so the month is explained. One entry is left to write: the charges of 23.

The form is free, in [Excel](/downloads/bank-reconciliation-en.xlsx) and [PDF](/downloads/bank-reconciliation-en.pdf). The Excel version does the sum and shows the difference as you type.

## The entries that follow

| On the statement but not in your books | Debit | Credit |
|---|---|---|
| Bank charges | Bank charges, plus input VAT if the bank gave you a tax invoice | Bank |
| A customer's transfer | Bank | The customer |
| A customer's cheque, returned | The customer | Bank |
| A standing order, such as rent or a loan instalment | The expense or the loan | Bank |
| Income credited by the bank | Bank | Other income |

Items that only wait for the bank get no entry at all.

## In Odoo: one transaction at a time

Odoo turns the work around. You do not compare two totals at the end of the month. You take each transaction on the statement and say what it was, and when none is left the bank is reconciled.

1. **Bring the statement in.** On the Accounting dashboard, open the menu of the bank journal and choose Import File. Odoo reads Excel, CSV, OFX, QIF and CAMT.053. You can also type the lines, or synchronise the account if your bank is supported.
2. **The first time only,** add one opening transaction with the balance on the day you start. Without it your totals will never agree with the statement.
3. **Open Bank Matching** by clicking the name of the bank journal. The link "to reconcile" shows only the lines that are left.
4. **Give each line its other half:** an invoice, a bill, or an account.

These were the four lines of the example, and what Odoo offered for each:

| Transaction | Odoo offered | What to do |
|---|---|---|
| 1,150.00 received, the invoice named in the label | Reconcile, 2 candidates | Pick the invoice |
| 2,875.00 received, no name | Set Partner, Set Account | Set the customer, then pick the invoice |
| 23.00 bank charges | Set Account | Choose the bank charges account |
| 920.00 paid to a supplier | Reconcile, 1 candidate | Tick the bill and click Select |

The balance in Odoo was then SAR 3,082.00, the same as the bank's.

If the money received is less than the invoice, the rest stays open on the invoice. You can leave it, or edit the line and mark the invoice as fully paid.

## Let Odoo do the repeat work

- **Help it to match.** Without a partner, Odoo searches the label for an invoice number or a payment reference. With a partner, it compares amounts. So ask customers to write the invoice number on the transfer.
- **Make a button of what returns every month.** Charges, card fees and rent each deserve a reconciliation model. Create it once under Manage Models, and it appears as a button on the line.
- **Do a little every day.** Ten lines take minutes, and you still remember what they were.

## Is the month really finished?

- [ ] The balance in Odoo equals the closing balance of the statement on the same day
- [ ] Nothing of the month is left "to reconcile"
- [ ] The Bank Suspense Account is at zero
- [ ] Outstanding Receipts and Outstanding Payments hold only deposits and cheques still on their way
- [ ] Old cheques that nobody cashed have been followed up
- [ ] The PDF of the statement is attached in Odoo

Finish this before [the VAT return](/insights/odoo-vat-return/): a payment without a bill usually means that a bill is missing.

## Without Enterprise

If you have one account and few lines, the form above is enough. For more, look at two free OCA modules: `account_reconcile_oca` for the matching, and `account_statement_import_sheet_file_xlsx` for statements in Excel. They come from the community without a guarantee, so try them on a copy of your database.

## What changes in Odoo 20

- A bank reconciliation summary report lists what is matched and what is not, up to the date you choose.
- Entries on a bank account must come from bank transactions. A manual entry can no longer push your balance away from the statement.
- Two payment statuses get clearer names: "In Process" becomes "Paid", and "Paid" becomes "Reconciled".
