---
title: "Odoo Pros and Cons, Compared with ERPNext and Zoho"
description: "The strong points and the real weak points of Odoo, what to do about each one, how it compares with ERPNext and Zoho Books, and how to test it first."
h1: "Odoo pros and cons, and when to choose something else"
lead: "I make my living from Odoo, so read this with that in mind. It is also why I would rather you met its weak points here than six months after you signed."
og_alt: "Odoo pros and cons by Aws Dayoub: the strong points, the weak points and a comparison with ERPNext and Zoho Books."
locale: en
translationKey: insights/odoo-pros-and-cons
kind: article
updated: 2027-01-01
pubDate: 2026-12-25
tags:
  - Odoo
  - ERP comparison
  - ERPNext
  - Zoho Books
topic: choosing
figures: true
breadcrumb: Pros and cons
related:
  - /insights/how-to-choose-erp/
  - /insights/erp-cost-saudi-arabia/
  - /insights/odoo-community-vs-enterprise/
  - /insights/odoo-freelancer-or-partner/
  - /insights/configuration-before-customisation/
  - /guides/
  - /services/odoo-implementation/
questions:
  - q: "Is Odoo easy to use?"
    a: "For daily work, yes: confirming an order, receiving goods or recording a payment takes a few clicks. The setup is another matter, because accounts, taxes, access rights and opening balances need someone who has done them before. You can try the daily part in the practice screens of the guides on this site."
  - q: "What are the main disadvantages of Odoo?"
    a: "Three matter most. The accounting reports belong to the paid edition, the subscription grows with every user, and each custom module has to be carried to every new version. All three can be managed if you know about them before you sign."
  - q: "Is ERPNext better than Odoo?"
    a: "On licence cost, yes: all of it is open source and nobody pays per user. Odoo's connection to ZATCA comes from Odoo itself, while ERPNext relies on a free app from another company. If you have a technical team, test both with your own data."
  - q: "Is Odoo suitable for a small business?"
    a: "Yes, once you have stock, branches or a team that passes work from one person to the next. If one person writes the invoices and the bank moves a few times a week, an accounting program is enough, and cheaper."
cta:
  heading: "Want an answer for your own case?"
  body: "Describe what you sell, how many people work on it and what goes wrong today. If you do not need Odoo, I will tell you so."
  whatsapp_label: "Message on WhatsApp"
  email_label: "Send an email"
sources:
  - label: "Odoo: plans, prices and support"
    url: "https://www.odoo.com/pricing"
  - label: "Odoo: hosting and backups on its cloud"
    url: "https://www.odoo.com/cloud-sla"
  - label: "Odoo: how long each version is supported"
    url: "https://www.odoo.com/documentation/20.0/administration/standard_extended_support.html"
  - label: "ERPNext, and the price of hosting it at its maker"
    url: "https://frappe.io/cloud/pricing"
  - label: "KSA Compliance, the ZATCA app for ERPNext"
    url: "https://github.com/lavaloon-eg/ksa_compliance"
  - label: "Zoho Books: plans and prices in Saudi Arabia"
    url: "https://www.zoho.com/sa/books/pricing/"
---

## What Odoo does well

- **You enter things once.** A quotation becomes an order, then a delivery, an invoice and a journal entry, and nobody types it again. [The sales guide](/guides/odoo-sales/) shows the whole path.
- **You can start small.** Begin with sales or invoicing, and add stock or payroll to the same database when you need them.
- **It has a free edition, and its code is open.** Any developer can read it and extend it.
- **It knows Saudi Arabia.** The chart of accounts, the VAT taxes and [the connection to ZATCA](/insights/odoo-zatca-phase-2/) are standard modules.
- **You are not tied to one supplier.** Many companies and freelancers work with it, so you can change the one who serves you and keep your system.

## Where it disappoints, and what to do

| The weak point | What to do about it |
|---|---|
| The free edition has no balance sheet, no bank matching and no VAT return | Price Enterprise from the start, or plan for free modules. [Community or Enterprise](/insights/odoo-community-vs-enterprise/) has the list |
| The subscription grows with every user, and one custom module moves all of them to the dearer plan | Count your users three years ahead, and use [standard settings first](/insights/configuration-before-customisation/) |
| A new version comes every year, and each one is supported for three | Keep custom modules few, and plan [an upgrade](/services/odoo-migration/) before support ends |
| It has many screens, and a team left alone with them goes back to Excel | Train each role on the few tasks it does every day, before the first day |
| Odoo's own support answers in English, French, Spanish or Dutch, and not in Arabic | Settle who will answer your staff in Arabic |
| On Odoo's cloud, backups are copied to data centres in Europe and Canada, and you cannot restrict that | If your data has to stay in the Kingdom, use your own server there |

## Odoo, ERPNext or Zoho Books

| | Odoo | ERPNext | Zoho Books |
|---|---|---|---|
| What it is | A full business system, free or paid | A full business system, all of it open source | An accounting program, with stock in the higher plans |
| Price | Community is free. Enterprise is US$16.90 or US$32 per user a month | No licence and no price per user. Hosting from US$10 a month | Free for one user and an accountant, then SAR 69 to SAR 799 a month per company |
| ZATCA Phase 2 | Standard modules, in both editions | A free app from another company | From the Standard plan |
| Several warehouses | Yes | Yes | From the Elite plan |
| Manufacturing, point of sale | Yes | Yes | Not listed in its plans |
| Fitting it to your process | Settings, Studio, custom modules | Settings, no-code tools, custom apps | Custom fields, rules and functions |

All prices are before tax. Odoo's are those its page showed in Saudi Arabia in autumn 2026, after the first year. The others are from the makers' own pages in December 2026.

## Which one I would choose

| Your situation | My choice |
|---|---|
| You invoice, follow the bank and file VAT, with little or no stock | Zoho Books, or any accounting program that is ready for Phase 2. You do not need an ERP yet |
| You have a technical team and many users, and do not want to pay for licences | ERPNext or Odoo Community. Try both |
| You buy, store and sell in more than one place, and want one system for all of it | Odoo |
| Your accountant should work in the same system as sales and stock | Odoo Enterprise |
| One department has a process that no general system covers | A specialised program for it. Ask first how it will connect to the rest |

## Test it before you pay

These steps are fair to any of the three:

- [ ] Write down five things your team does every day
- [ ] Do each of them on a trial database, with the people who will do them later
- [ ] Let your accountant issue a tax invoice and a credit note, and read a VAT report
- [ ] Print an invoice in Arabic and check every line of it
- [ ] Ask for the price in the third year, with the number of users you expect by then
- [ ] Ask who owns the code of a custom module, and where it is kept
- [ ] Export your customers and products to Excel, to be sure that you can leave
