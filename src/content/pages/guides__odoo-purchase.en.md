---
title: "Odoo Purchase Tutorial: RFQ to Vendor Bill | Aws Dayoub"
description: "Learn the Odoo 19 Purchase app by clicking: send an RFQ, confirm the order, receive the goods and record the vendor bill. Eleven steps, each explained."
h1: "Odoo Purchase tutorial: from RFQ to vendor bill in Odoo 19"
lead: "A practice screen with the same buttons as Odoo 19. In eleven steps one purchase passes through three pairs of hands: the buyer orders, the storekeeper receives and the accountant records the bill."
og_alt: "Interactive Odoo Purchase tutorial by Aws Dayoub: request for quotation, purchase order, receipt and vendor bill, step by step."
locale: en
translationKey: guides/odoo-purchase
kind: guide
updated: 2026-12-25
pubDate: 2026-12-25
breadcrumb: "Purchase"
related:
  - /services/odoo-implementation/
  - /services/odoo-support/
  - /faq/
questions:
  - q: "What is the difference between an RFQ and a purchase order in Odoo?"
    a: "An RFQ (request for quotation) asks a vendor for a price and commits you to nothing. Once you click Confirm Order, the same document becomes a purchase order: you have agreed to buy, and the warehouse expects the goods."
  - q: "Where is the Create Bill button in Odoo 19?"
    a: "It is called Upload Bill now. Click it on a confirmed purchase order and choose the vendor's file, and Odoo opens a draft bill with the lines of the order. To bill several orders at once, tick them in the list and click Create Bills."
  - q: "How do I pay only for the goods I received?"
    a: "Open the product and set its Control Policy to On received quantities. The bill that Odoo prepares from the order then holds only what the warehouse has validated. The rest stays open on the order until it arrives."
  - q: "Can a manager approve large purchases in Odoo?"
    a: "Yes. Turn on Purchase Order Approval in the Purchase settings and enter an amount. From that amount up, the buyer's confirmation is not enough: the order waits until a purchase manager clicks Approve Order."
cta:
  heading: "Want your buyers trained on your own vendors?"
  body: "I set up Odoo Purchase with your products, vendor prices and approval limits, then train the people who order, receive and pay."
  whatsapp_label: "Message on WhatsApp"
  email_label: "Send an email"
draft: false
sources: []
---

## What the Purchase app is for

The **Purchase** app records what you agreed to buy, from whom and at what price. The rest hangs on that order. The warehouse receives against it, and accounting checks the vendor's bill against it.

Three columns on the order answer the questions people usually ring about. **Quantity** is what you ordered, **Received** is what reached the warehouse, and **Billed** is what the vendor has charged for. As long as the three numbers differ, somebody still has something to do.

## What each status means

| Status on the screen | What it means | What you can still do |
|---|---|---|
| **RFQ** | You are asking for a price. | Change anything, or cancel |
| **RFQ Sent** | The vendor has your request. | Enter the price they offer, then confirm |
| **Purchase Order** | You have agreed to buy, and the warehouse expects the goods. | Receive, record the bill, change quantities |
| **Cancelled** | The purchase is off. | Click **Set to Draft** to use it again |

The list of orders shows a second status, for the money. **Waiting Bills** means that goods arrived and nobody has recorded the bill yet. **Fully Billed** means that this side is closed.

## Settings to check before the first order

- **Control Policy**, on each product. **On received quantities** lets you record a bill only for what arrived, and it is the usual choice for goods. **On ordered quantities** accepts the bill as soon as the order is confirmed, which suits services and anything you pay for in advance.
- **Purchase Order Approval** sends orders above an amount to a manager. Decide on the amount before people get used to approving themselves.
- **Lock Confirmed Orders** stops changes to an order after it is confirmed. It is worth having when one person buys and another one pays.
- **3-way matching** is part of the Enterprise edition. It compares the order, the receipt and the bill, and tells accounting which bills should be paid. [The document cycle](/insights/document-cycle/#three-way-match) shows the same comparison by hand, with free forms for every step.
- Prices from your vendors, in the **Purchase** tab of the product. Enter them once and every new request fills in the price by itself.

## Common mistakes

- Typing the vendor's bill in the accounting app without choosing the order. The order goes on **Waiting Bills**, a colleague records the same invoice a week later, and now it can be paid twice.
- Validating the receipt because the driver is in a hurry. Count first. An hour later a missing box is your word against the vendor's.
- Buying by phone and entering the order afterwards. Until it is in Odoo, the warehouse does not know what the truck is bringing and accounting does not know that the money is spent.

## If your buttons have different names

Up to Odoo 18 the button that emails the request was called "Send by Email". It is now **Send RFQ**. "Receive Products" became **Receive**, and "Create Bill" became **Upload Bill**. All the renamed buttons are in one table in the [Odoo guide](/guides/).
