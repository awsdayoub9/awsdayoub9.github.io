---
title: "Odoo Sales Tutorial: Quotation to Invoice | Aws Dayoub"
description: "Learn the Odoo 19 Sales app by clicking: create a quotation, send it, confirm the sales order and invoice it. Ten steps, each with its reason."
h1: "Odoo Sales tutorial: from quotation to invoice in Odoo 19"
lead: "A practice screen with the same buttons as Odoo 19. In ten steps you take one order from an empty quotation to a posted invoice, and see why each step is there."
og_alt: "Interactive Odoo Sales tutorial by Aws Dayoub: quotation, sales order and invoice, step by step."
locale: en
translationKey: guides/odoo-sales
kind: guide
updated: 2026-12-25
pubDate: 2026-12-25
breadcrumb: "Sales"
related:
  - /services/odoo-implementation/
  - /services/odoo-support/
  - /insights/configuration-before-customisation/
questions:
  - q: "What is the difference between a quotation and a sales order in Odoo?"
    a: "They are the same document at two stages. A quotation is an offer you can change freely. Clicking Confirm turns it into a sales order, which creates the delivery and can be invoiced."
  - q: "Can I change a sales order after confirming it?"
    a: "Yes. You can change quantities and prices and add products. You cannot delete a product line, so set its quantity to 0 instead. If your company locks confirmed orders, a sales manager has to click Unlock first."
  - q: "How do I ask for a deposit before delivery in Odoo?"
    a: "On the confirmed order, click Create Invoice and choose a down payment, either as a percentage or as a fixed amount. When you create the final invoice, Odoo deducts the deposit by itself."
  - q: "How can a customer accept a quotation online?"
    a: "The email that carries the quotation includes a link. The customer opens it, reads the offer and signs on the page, and Odoo confirms the order. The option is called Online Signature in the Sales settings."
cta:
  heading: "Want your sales team trained on your own quotations?"
  body: "I set up Odoo Sales for companies and train the people who use it, on their real products and customers rather than on demo data."
  whatsapp_label: "Message on WhatsApp"
  email_label: "Send an email"
draft: false
sources: []
---

## What the Sales app is for

The **Sales** app holds the agreement with your customer: what they want, at what price and by when. It does not move goods and it does not record money. It tells the other apps to do that. Confirming an order creates the delivery in **Inventory**, and the invoice it produces lives in **Invoicing**.

This is why one document can serve the salesperson, the storekeeper and the accountant. A company that writes its quotations in Word and its invoices in Odoo loses exactly that link, and someone has to retype it.

## What each status means

| Status on the screen | What it means | What you can still do |
|---|---|---|
| **Quotation** | An offer. Nobody is committed. | Change anything, or cancel |
| **Quotation Sent** | The offer has gone out by email. | Change anything, then send it again |
| **Sales Order** | The customer accepted, and the warehouse has work. | Change quantities and prices, not delete product lines |
| **Cancelled** | The deal is off. The document stays on record. | Click **Set to Quotation** to use it again |

## Settings to check before the first quotation

- **Invoicing Policy**, on each product. **Invoice what is ordered** lets you invoice as soon as the order is confirmed. **Invoice what is delivered** makes you wait for the warehouse. It is the first thing to look at when an order refuses to be invoiced.
- **Default Quotation Validity** fills the **Expiration** date for you, so an old price does not come back months later.
- **Quotation Templates** keep the products and terms of an offer you repeat.
- **Pricelists** hold different prices for different customers or quantities. Turn them on before you start typing discounts by hand.

## Common mistakes

- Adding the tax to the price by hand. The tax is then charged twice. Enter the price of the product and let the **Taxes** column do the rest.
- Creating the invoice by hand in the accounting app. The order never learns about it, stays in the list **Orders to Invoice**, and sooner or later is invoiced a second time.
- Confirming an order to hold the goods before the customer has agreed. The warehouse starts preparing something nobody ordered. Leave it as a quotation and plan a call instead.

## If your buttons have different names

In Odoo 16, 17 and 18 the button that emails the quotation is called "Send by Email". Since Odoo 19 it is just **Send**. In the invoice window, **Create Draft** was "Create Draft Invoice" in Odoo 17 and "Create and View Invoice" in Odoo 16. The order of the steps has not changed. The [Odoo guide](/guides/) has a table of all the renamed buttons.
