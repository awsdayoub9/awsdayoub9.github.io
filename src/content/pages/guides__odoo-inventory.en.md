---
title: "Odoo Inventory Tutorial: Receive and Count | Aws Dayoub"
description: "Learn the Odoo 19 Inventory app by clicking: receive a short delivery, create a backorder, then count the shelf and correct the stock. Nine steps."
h1: "Odoo Inventory tutorial: receive goods and count stock in Odoo 19"
lead: "A practice screen with the same buttons as Odoo 19. In nine steps you receive a delivery with two chairs missing, keep the missing ones on the list, then count the shelf and correct the number."
og_alt: "Interactive Odoo Inventory tutorial by Aws Dayoub: receipt, backorder and physical inventory, step by step."
locale: en
translationKey: guides/odoo-inventory
kind: guide
updated: 2026-12-25
pubDate: 2026-12-25
breadcrumb: "Inventory"
related:
  - /services/odoo-implementation/
  - /services/odoo-support/
  - /services/odoo-pos/
questions:
  - q: "How do I receive products in Odoo?"
    a: "Open the Inventory app, click To Receive and open the receipt that matches the delivery. Change the quantity to what you counted, then click Validate. The stock goes up at that moment, not when the purchase order is confirmed."
  - q: "What is a backorder in Odoo?"
    a: "A second receipt or delivery that holds the part still missing. Odoo offers to create it when you validate less than was ordered. Choose No Backorder if the rest is never going to come."
  - q: "Why does a delivery stay in Waiting?"
    a: "Because Odoo cannot reserve enough stock for it. Click Check Availability first. If nothing changes, the product is out of stock or another order has reserved it."
  - q: "How do I correct a wrong stock quantity in Odoo?"
    a: "In the Inventory app, open Operations, then Physical Inventory. Type the number you counted and click Apply. Before you do, look for receipts and deliveries that nobody validated, because they are the usual cause."
cta:
  heading: "Want the numbers in Odoo to match your shelves?"
  body: "I set up locations, routes and counting for your warehouse, and train the storekeepers on your own products."
  whatsapp_label: "Message on WhatsApp"
  email_label: "Send an email"
draft: false
sources: []
---

## What the Inventory app is for

The **Inventory** app knows where your goods are and how they got there. Its numbers change only through a validated movement: a receipt, a delivery, a transfer between two shelves, a return or a count.

So a wrong number always has a movement behind it. Either somebody forgot to validate one, or somebody validated one that never happened. Finding that movement is worth more than correcting the number. How the value of the stock reaches the accounts is part of [closing the month](/insights/odoo-month-end-closing/).

## Deliveries work the same way in the other direction

A confirmed sales order creates a delivery. Open it from **To Deliver**, enter what you really load on the truck and click **Validate**. Send less than was ordered and Odoo asks the same question about a backorder.

There is one difference. A delivery becomes **Ready** only when the goods are reserved for it. While it says **Waiting**, click **Check Availability**. If that changes nothing, the goods are not there, or another order reserved them first.

## What each status means

| Status on the screen | What it means | What to do |
|---|---|---|
| **Draft** | Somebody started it and did not finish. | Add the products and confirm it |
| **Waiting Another Operation** | An earlier step is still open, such as picking before packing. | Finish that step first |
| **Waiting** | Not enough free stock for this delivery. | Click **Check Availability**, or buy more |
| **Ready** | The goods are reserved, or the truck is on its way. | Count, then click **Validate** |
| **Done** | The stock has changed. | Use **Return** if something comes back |

## Settings to check before the first receipt

- **Storage Locations** let you record the shelf and not just the building. Turn them on if people spend time looking for things.
- **Multi-Step Routes** split a receipt or a delivery into stages, such as unloading, checking and storing. Leave them off unless different people really do those stages, because every stage is one more screen to validate.
- **Lots & Serial Numbers** follow a batch or a single item. You need them for expiry dates and warranties. After turning them on, set the tracking on each product too.
- **Reordering Rules** hold a minimum for each product. When the stock falls below it, the product appears under **Replenishment** with a quantity to buy.

## Common mistakes

- Correcting a number by counting while a receipt still waits to be validated. When someone validates it the next day, the stock is too high by the whole delivery. Look in **To Receive** first.
- Leaving backorders open for goods that will never come. The overview fills with late work and people stop reading it. Open the old ones and click **Cancel**.
- Counting while goods are moving. Validate the deliveries of the day, count, and only then let the next truck in. There is a free count sheet in [the document cycle](/insights/document-cycle/#count-sheet).

## If your buttons have different names

In Odoo 16 a receipt has two columns, "Reserved" and "Done", and you type what you counted under "Done". Since Odoo 17 there is one **Quantity** column. The menu **Physical Inventory** was called "Inventory Adjustments" in Odoo 16. The [Odoo guide](/guides/) has a table of all the renamed buttons.
