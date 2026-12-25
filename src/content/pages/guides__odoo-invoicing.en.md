---
title: "Odoo Accounting Tutorial: Invoice to Paid | Aws Dayoub"
description: "Learn invoicing in Odoo 19 by clicking: create a customer invoice, send it, record the payment and read the journal entry behind it. Nine steps, each explained."
h1: "Odoo accounting tutorial: from invoice to payment in Odoo 19"
lead: "A practice screen with the same buttons as Odoo 19. In nine steps you invoice a service, record the bank transfer and look at the journal entry behind it. You do not have to be an accountant to follow."
og_alt: "Interactive Odoo accounting tutorial by Aws Dayoub: customer invoice, payment and journal entry, step by step."
locale: en
translationKey: guides/odoo-invoicing
kind: guide
updated: 2026-12-25
pubDate: 2026-12-25
breadcrumb: "Invoicing"
related:
  - /services/odoo-implementation/
  - /services/odoo-support/
  - /faq/
questions:
  - q: "How do I correct an invoice after posting it in Odoo?"
    a: "If the customer has not received it, click Reset to Draft, correct it and confirm it again. If they have it, click Credit Note to cancel it and issue a correct invoice. In Saudi Arabia only the second way is open once the invoice has been reported to ZATCA."
  - q: "What does In Payment mean on an Odoo invoice?"
    a: "You recorded the payment, but it has not been matched with the bank statement yet. The status appears in the Enterprise edition and changes to Paid after the match. In the Community edition the invoice goes straight to Paid."
  - q: "How do I record a partial payment in Odoo?"
    a: "Open the invoice and click Pay. Type the amount you received and choose Keep open. The invoice becomes Partially Paid, and the rest stays due until you record it."
  - q: "Is Odoo accounting free?"
    a: "In part. The Invoicing app of the Community edition is free and covers invoices, bills, payments and taxes. Bank synchronisation and the full financial reports come with the Accounting app, which belongs to the Enterprise edition."
cta:
  heading: "Want your books in Odoo to be right from the first day?"
  body: "I set up accounts, taxes, journals and opening balances with your accountant, then train the people who invoice and collect."
  whatsapp_label: "Message on WhatsApp"
  email_label: "Send an email"
draft: false
sources: []
---

## Invoicing or Accounting?

The same work has two names in Odoo, depending on the edition. **Invoicing** comes with both. It holds customer invoices, vendor bills, payments, taxes and the journal entries behind them.

**Accounting** belongs to the Enterprise edition. It adds the connection to your bank, the matching of bank statements and the financial reports. Every step in this guide works in both. The rest of the difference is in [Community or Enterprise](/insights/odoo-community-vs-enterprise/).

## What each status means

| Status on the screen | What it means | What to do |
|---|---|---|
| **Draft** | It has no number and no effect on the accounts. | Check it, then click **Confirm** |
| **Posted** | It is in the accounts and waits for the money. | Send it, and remind the customer after the due date |
| **Partially Paid** | Part of the money has arrived. | Record the rest when it comes |
| **In Payment** | Enterprise only. The payment is recorded, and the bank has not confirmed it. | Match it with the bank statement |
| **Paid** | Nothing is due any more. | Nothing |
| **Reversed** | A credit note has cancelled it. | Issue a correct invoice if one is needed |

## Settings to check before the first invoice

- **Fiscal Localization** loads the accounts and the taxes of your country. Choose it before anything else, because Odoo locks it once there are entries in the books.
- **Default Taxes** go on every new product, so nobody has to remember them.
- **Payment Terms** set the due date, and the due date decides who gets a reminder. Put them on the customer and each new invoice picks them up.
- **Journals** separate the money. Give each bank account a journal of its own, or its balance in Odoo will never match the statement.

## Common mistakes

- Resetting an invoice to draft after the customer has received it. Two versions with the same number are now in circulation. Use **Credit Note**, and both companies can explain what happened.
- Entering a payment on its own, without opening the invoice. The money is in the books and the invoice still says that it is due. Start from the invoice and click **Pay**.
- Leaving the **Invoice Date** empty at the end of a month. Odoo fills in the day on which you confirm. A December invoice confirmed in January lands in January, and so does its tax.

## When the invoices are running

Then the accountant's part begins. Each step has an article of its own:

- [Opening balances](/insights/odoo-opening-balances/): bring in the old books without counting anything twice.
- [Bank reconciliation](/insights/odoo-bank-reconciliation/): explain every line of the statement, on paper and then in Odoo.
- [Month-end closing](/insights/odoo-month-end-closing/): what to post, what to check and how to lock the month.
- In Saudi Arabia, [the VAT return](/insights/odoo-vat-return/) and [the connection to ZATCA](/insights/odoo-zatca-phase-2/).

## If your buttons have different names

**Pay** was called "Register Payment" in Odoo 16 and 17. **Send** was "Send & Print" in the same two versions and "Print & Send" in Odoo 18. **Credit Note** was "Add Credit Note" in Odoo 16. The [Odoo guide](/guides/) has a table of all the renamed buttons.
