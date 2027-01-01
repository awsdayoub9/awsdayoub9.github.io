---
title: "Document Cycle: Purchasing, Stock and Sales + Free Forms"
description: "The document cycle for purchasing, warehouse and sales: who writes each paper, who signs it, what it proves, and free forms in Excel and PDF."
h1: "The document cycle for purchasing, warehouse and sales, with free forms"
lead: "Each paper in the cycle answers one question: who asked, who agreed, what arrived, what is owed. Click through the three cycles, try the match that stops you overpaying, then take the forms."
og_alt: "The document cycle for purchasing, warehouse and sales, by Aws Dayoub: each document, who signs it, and free Excel and PDF forms."
locale: en
translationKey: insights/document-cycle
kind: article
updated: 2027-01-01
pubDate: 2026-12-25
tags:
  - Document cycle
  - Purchasing
  - Warehouse
  - Internal control
topic: operations
figures: true
breadcrumb: Document cycle
related:
  - /guides/odoo-purchase/
  - /guides/odoo-inventory/
  - /guides/odoo-sales/
  - /insights/progress-claim/
  - /insights/odoo-month-end-closing/
  - /services/odoo-implementation/
questions:
  - q: "What is the difference between a purchase request and a purchase order?"
    a: "A purchase request is internal: a department asks its own company to buy something. A purchase order is external: the company tells the supplier what it will buy, at what price and when. The first one needs a manager's signature, the second one commits you to pay."
  - q: "Is a goods receipt note the same as a delivery note?"
    a: "They describe the same truck from two sides. The seller writes the delivery note and the buyer signs it. The buyer writes the goods receipt after counting. When the two quantities differ, the goods receipt is the one your accounts should pay against."
  - q: "How long do invoices and supporting documents have to be kept in Saudi Arabia?"
    a: "The VAT Implementing Regulations ask for at least six years from the end of the tax period, and longer for capital assets. Records are kept in Arabic, and they must stay accessible inside the Kingdom, on paper or electronically."
  - q: "Do I still need signed paper if I use an ERP system?"
    a: "Inside the company, usually not: the system records who approved what, and when. Keep a signature wherever goods pass to someone outside the company, on the delivery note above all, because that is the document a customer may dispute."
cta:
  heading: "Want this cycle running in Odoo instead of on paper?"
  body: "Tell me how a purchase or a delivery moves through your company today, and where it gets stuck. I will tell you what standard Odoo covers and what it does not."
  whatsapp_label: "Message on WhatsApp"
  email_label: "Send an email"
sources:
  - label: "Control policies and 3-way matching, Odoo 19.0 documentation"
    url: "https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/purchase/manage_deals/control_bills.html"
  - label: "Implementing Regulations of the VAT Law, ZATCA (tax invoice contents, credit notes, records)"
    url: "https://zatca.gov.sa/en/RulesRegulations/Taxes/Documents/Implmenting%20Regulations%20of%20the%20VAT%20Law_EN.pdf"
  - label: "ZATCA: Phase One ended handwritten, text-editor and spreadsheet invoices"
    url: "https://zatca.gov.sa/en/Pages/news-1426.aspx"
  - label: "OCA purchase_request module for Odoo 19.0"
    url: "https://github.com/OCA/purchase-workflow/tree/19.0/purchase_request"
  - label: "OCA stock_request module for Odoo 19.0"
    url: "https://github.com/OCA/stock-logistics-request/tree/19.0/stock_request"
---

A document cycle is the path one transaction takes from the first request to the last payment. At every step someone writes a numbered paper and someone else signs it. The papers point back to each other, so an auditor can start from a payment and walk back to the person who asked for the goods.

## One rule holds every cycle together

No one holds two ends of the same transaction. If the same person can order, receive and pay, the papers may all be perfect and the money can still leave.

| Role | Does this | Must not do this |
|---|---|---|
| Asks | Writes the request | Approve their own request |
| Buys or sells | Agrees price and terms | Receive or deliver the goods |
| Holds the goods | Counts, receives, issues | Correct stock differences alone |
| Records | Matches the papers and books the entry | Sign the payment |
| Pays | Signs the cheque or the transfer | Record it in the books |

A small company cannot fill five roles. Keep at least this split: the person who holds the goods is not the person who records them, and the owner signs the payments.

## Purchasing: what is booked at each step

The first three papers book nothing. They only prove that the purchase was wanted, compared and agreed.

| Document | Entry |
|---|---|
| Purchase request, RFQ, purchase order | None |
| Goods receipt | Debit stock, credit goods received not invoiced (only if you keep stock on a perpetual basis) |
| Supplier's tax invoice | Debit goods received not invoiced (or purchases) and input VAT, credit the supplier |
| Payment voucher | Debit the supplier, credit the bank |

The balance on "goods received not invoiced" is a useful monthly check: it is the goods in your store for which no invoice has come yet. [The month-end article](/insights/odoo-month-end-closing/) shows where it fits.

## Warehouse: the cost follows the paper

| Document | Entry |
|---|---|
| Material request | None |
| Stock issue | Debit the project or cost centre, credit stock |
| Transfer between your own warehouses | None in the total, the goods only change place |
| Return to store | Debit stock, credit the project or cost centre |
| Count sheet | None until the differences are approved |
| Adjustment | Shortage: debit stock differences, credit stock. Surplus: the opposite |

Two habits decide whether a stock count is worth its day. The people who count do not run the store, and they do not see the book quantity. A person who can see "48" will find 48.

## Sales: the invoice comes after the delivery

| Document | Entry |
|---|---|
| Quotation, sales order | None |
| Delivery note | Debit cost of sales, credit stock (perpetual basis) |
| Tax invoice | Debit the customer, credit sales and output VAT |
| Receipt voucher | Debit the bank or cash, credit the customer |
| Credit note | The invoice entry reversed, for the part returned or corrected |

A tax invoice that has been issued is not edited. In Saudi Arabia the regulations ask for a credit note when the invoice was too high, a debit note when it was too low, and either of them must carry the number of the original invoice.

## Download the forms

All eight are free and need no registration. The PDF is for printing. The Excel version adds up on its own: line totals and VAT on the purchase order, accepted quantity on the receipt, the value of the differences on the count sheet.

| Form | Excel | PDF |
|---|---|---|
| Purchase request | [Excel](/downloads/purchase-request-en.xlsx) | [PDF](/downloads/purchase-request-en.pdf) |
| Purchase order | [Excel](/downloads/purchase-order-en.xlsx) | [PDF](/downloads/purchase-order-en.pdf) |
| Goods receipt note | [Excel](/downloads/goods-receipt-en.xlsx) | [PDF](/downloads/goods-receipt-en.pdf) |
| Stock issue note | [Excel](/downloads/stock-issue-en.xlsx) | [PDF](/downloads/stock-issue-en.pdf) |
| Stock transfer note | [Excel](/downloads/stock-transfer-en.xlsx) | [PDF](/downloads/stock-transfer-en.pdf) |
| Delivery note | [Excel](/downloads/delivery-note-en.xlsx) | [PDF](/downloads/delivery-note-en.pdf) |
| Stock count sheet | [Excel](/downloads/stock-count-en.xlsx) | [PDF](/downloads/stock-count-en.pdf) |
| Bank reconciliation statement | [Excel](/downloads/bank-reconciliation-en.xlsx) | [PDF](/downloads/bank-reconciliation-en.pdf) |

There is no invoice form here on purpose. In Saudi Arabia a tax invoice has to come from an electronic system, not from a Word or Excel file: [the ZATCA article](/insights/odoo-zatca-phase-2/) explains what that system must do.

## The same cycle in Odoo

In Odoo you do not write six papers. You write the first one, and each of the others is created from it: the order from the RFQ, the receipt from the order, the bill against the order. The quantities carry over, so nobody types them twice.

- **Who approved it** is recorded on the document with the time, next to every change made to it.
- **A spending limit** is one setting: orders above the amount you choose wait for a manager.
- **Three-way matching** adds a field to the supplier's bill that answers Yes, No or Exception to "should this be paid?". It informs, it does not block the payment, and it is part of Enterprise.
- **Missing papers** show up as numbers on the dashboard: orders received and not billed, deliveries waiting, bills without a receipt.

You can practise it on simulated screens in the [purchasing](/guides/odoo-purchase/), [inventory](/guides/odoo-inventory/), [sales](/guides/odoo-sales/) and [invoicing](/guides/odoo-invoicing/) guides.

## What breaks the cycle in practice

1. The receipt is copied from the supplier's delivery note, so nobody has counted anything.
2. The purchase order is written after the invoice arrives, to complete the file.
3. Signed blank forms are kept in a drawer "for emergencies".
4. Goods move between branches by phone, and the transfer note is written at the end of the month.
5. The storekeeper counts his own store, alone.
6. A form exists for every case and nobody uses them. Four papers that are always written protect you better than twelve that are not.
