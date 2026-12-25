---
title: "Odoo CRM Tutorial: From Lead to Won Deal | Aws Dayoub"
description: "Learn the Odoo 19 CRM app by clicking: write down a request, move it through the pipeline, send a quotation and win the deal. Nine steps, each explained."
h1: "Odoo CRM tutorial: from the first call to a won deal in Odoo 19"
lead: "A practice screen with the same buttons as Odoo 19. In nine steps a phone call becomes a card, the card moves through the pipeline and the deal is won. You also learn when a card should move and when it should stay."
og_alt: "Interactive Odoo CRM tutorial by Aws Dayoub: opportunity, pipeline, quotation and won deal, step by step."
locale: en
translationKey: guides/odoo-crm
kind: guide
updated: 2026-12-25
pubDate: 2026-12-25
breadcrumb: "CRM"
related:
  - /services/odoo-implementation/
  - /services/odoo-customization/
  - /services/odoo-support/
questions:
  - q: "What is the difference between a lead and an opportunity in Odoo?"
    a: "A lead is a contact nobody has checked yet, such as a business card or a form from the website. An opportunity is a possible sale that somebody has checked, with an expected amount and a stage in the pipeline. Leads are switched off until you turn them on in the CRM settings."
  - q: "How do I add or rename a stage in the Odoo CRM?"
    a: "To rename a stage, point at its title in the pipeline, click the gear and choose Edit. To add one, click the small arrow after the last stage, which older versions show as a plus sign. Only a sales administrator can do either, because everybody shares the same stages."
  - q: "Can incoming emails create opportunities in Odoo?"
    a: "Yes. Open the sales team and give it an email alias, for example sales@ your domain. Every message sent to that address then becomes a card with the text inside. Your Odoo has to be able to receive email for this to work."
  - q: "What happens to a lost opportunity in Odoo?"
    a: "It leaves the pipeline but is not deleted. Choose the filter Lost to see the lost deals again. If the customer changes their mind, open the deal and click Restore."
cta:
  heading: "Want a pipeline that matches how you really sell?"
  body: "I set up the stages, teams and email addresses of the CRM around your sales, and train the people who work with it on their own deals."
  whatsapp_label: "Message on WhatsApp"
  email_label: "Send an email"
draft: false
sources: []
---

## What the CRM app is for

The **CRM** app answers one question: which deals are open, and what happens next with each of them? It is not a list of customers, because that is what **Contacts** is for. A card is one possible sale, with an expected amount and one person who looks after it.

The totals above the columns are what a manager looks at. They are only as good as the cards below them. A card without an amount counts as zero, and a deal that died in spring still counts in full until somebody closes it.

## What each stage says about the customer

| Stage | What is true for the customer | What you do next |
|---|---|---|
| **New** | They have asked for something. | Call and ask about the need, the budget and the date |
| **Qualified** | They have a need, a budget and a date. | Prepare the quotation |
| **Proposition** | They have your offer in their hands. | Follow up until they answer |
| **Won** | They said yes. | Confirm the order |

Odoo starts with these four. Change them if your customers decide in another way, but keep the list short. A stage that nobody can describe in one sentence is one too many.

## Leads or opportunities?

Many companies never need leads. If a person answers every request that comes in, start with opportunities, as in this guide.

Turn on **Leads** in the settings when requests arrive faster than anybody can call back. They then wait in a list of their own, somebody sorts them, and **Convert to Opportunity** moves the good ones into the pipeline.

## Settings to check before the first card

- **Sales Teams** decide who sees which deals. Give a team an **Email Alias**, and every message to that address becomes a card. It needs incoming email to be set up.
- **Lost Reasons** should be few and clear. Odoo brings three, among them "Too expensive". With twenty reasons on the list people pick the first one, and you learn nothing from it.

## Common mistakes

- Leaving a card without a next **Activity**. Nobody forgets a customer on purpose, it happens because no date was set. Give each open deal a next step and a name.
- Keeping dead deals open because the total looks better. Click **Lost**, and the total becomes a number that you can plan with.
- Creating stages such as "Called" or "Email sent". Those are things that you did, and they belong in activities.

## If your buttons have different names

The buttons in this guide, **New Quotation**, **Won** and **Lost**, have kept their names from Odoo 16 to Odoo 20. Only the short form for a new card asks for slightly different details in each version. Other apps have changed more, and the [Odoo guide](/guides/) lists the renamed buttons in one table.
