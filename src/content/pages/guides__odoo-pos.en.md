---
title: "Odoo POS Tutorial: Open, Sell and Close | Aws Dayoub"
description: "Learn the Odoo 19 Point of Sale by clicking: count the opening cash, sell a product, give change and close the register with no difference. Thirteen steps."
h1: "Odoo POS tutorial: open the till, sell and close in Odoo 19"
lead: "A practice till with the same buttons as Odoo 19. In thirteen short steps you open the register, sell a lamp for cash, give the change and close the day with nothing missing."
og_alt: "Interactive Odoo POS tutorial by Aws Dayoub: opening cash, sale, change and closing, step by step."
locale: en
translationKey: guides/odoo-pos
kind: guide
updated: 2026-12-25
pubDate: 2026-12-25
breadcrumb: "Point of Sale"
related:
  - /services/odoo-pos/
  - /services/pos-retail/
  - /services/pos-restaurants/
  - /services/pos-hardware/
questions:
  - q: "How do I refund a customer in Odoo POS?"
    a: "On the till, open Orders and look among the paid ones. Choose the order, select the product and the quantity that came back, and click Refund. Odoo opens a new order with a negative amount, which you pay out in cash or on the card."
  - q: "What do I do if the cash does not match when closing the register?"
    a: "Enter what you counted and not what Odoo expects. Then check Cash In/Out and the last orders, because a payment recorded as cash instead of card is a common cause. If the difference stays, write the reason in the closing note and close."
  - q: "Why is a product missing from the Odoo POS?"
    a: "Open the product and check that Point of Sale is ticked at the top. In Odoo 16 and 17 the option is called Available in POS. Then choose Reload Data in the menu of the till."
  - q: "How do I see yesterday's sales in Odoo POS?"
    a: "In the Point of Sale app, open the Orders menu and choose Sessions. Open a session to see who ran it, when it was closed and the total of its payments. The single receipts are in the same menu under Orders."
cta:
  heading: "Opening a shop or a café with Odoo?"
  body: "I set up the till, the products and the payment methods, connect the printer and the scanner, and train the cashiers before opening day."
  whatsapp_label: "Message on WhatsApp"
  email_label: "Send an email"
draft: false
sources: []
---

## What happens after you close

During the day every sale takes its products out of stock. When you close the register, Odoo writes the sales of the whole session into the accounts: what was sold, the tax, and how much came in by cash and by card. If the cash does not match, the difference goes to an account of its own, where the accountant can see it.

The orders stay available. The status of the session becomes **Closed & Posted**, and you find it in the **Orders** menu under **Sessions**.

## When something goes wrong at the till

| What happened | What to do |
|---|---|
| A customer brings something back | Open **Orders**, choose the paid order and click **Refund** |
| Money has to leave the drawer | Record it with **Cash In/Out** and write the reason |
| A new product does not show | Tick **Point of Sale** on the product, then choose **Reload Data** in the menu |
| The register does not close | An order is still open. Click **Review Orders** and have it paid, or cancel it |

## Settings to check before opening day

- **Point of Sale**, a tick on each product. Without it the product never reaches the till.
- **Payment Methods**. Each till needs a cash method of its own, because Odoo does not let two tills share one.
- **Set Maximum Difference**. Above this amount only a manager can close the register, so a large difference cannot pass unseen.
- **Log in with Employees**. Each cashier signs in with a badge or a PIN, and every order carries a name.

## Common mistakes

- Leaving one session open for days. The sales reach the accounts late, and a missing amount can no longer be traced to a day.
- Taking cash from the drawer and mentioning it later. Record it at once with **Cash In/Out**, or the evening count will not match.
- Two cashiers under one login. When money is missing, both are under suspicion. Turn on **Log in with Employees**.

## If your buttons have different names

In Odoo 16 and 17 a till is opened with "New Session" and closed with "Close Session". Since Odoo 18 the buttons are **Open Register** and **Close Register**. The [Odoo guide](/guides/) has a table of all the renamed buttons.
