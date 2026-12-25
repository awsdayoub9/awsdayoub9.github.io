---
title: "Odoo 20: What Is New, and Should You Upgrade Now?"
description: "The Odoo 20 features that change daily work, what it adds for Saudi companies, the names that changed, and whether to upgrade now or wait."
h1: "Odoo 20: what is new, and should you move now?"
lead: "Odoo 20 came out in September 2026 with a very long list of changes. Here are the ones your staff will notice, the ones that matter in Saudi Arabia, and a plain answer on when to move."
og_alt: "Odoo 20 by Aws Dayoub: the new features by department, what it adds for Saudi companies and when to upgrade."
locale: en
translationKey: insights/odoo-20-new-features
kind: article
updated: 2026-12-25
pubDate: 2026-12-25
tags:
  - Odoo 20
  - New features
  - Upgrade
  - Odoo versions
topic: upgrades
figures: true
breadcrumb: Odoo 20
related:
  - /insights/odoo-migration-14-to-19-lessons/
  - /insights/odoo-zatca-phase-2/
  - /insights/odoo-community-vs-enterprise/
  - /insights/odoo-bank-reconciliation/
  - /services/odoo-migration/
questions:
  - q: "When was Odoo 20 released?"
    a: "In September 2026. Odoo gives each major version three years of standard support, so support for 20 is planned to end in September 2029."
  - q: "Does Odoo 20 have a Community edition?"
    a: "Yes, and its code is public like that of the versions before it. The AI features, the accounting reports and payroll stay in Enterprise."
  - q: "Do I pay extra for AI in Odoo 20?"
    a: "Yes. Every AI feature uses credits that you buy from Odoo, on top of the subscription. Without credits, the rest of the system works as usual."
  - q: "Can I upgrade from Odoo 17 or 18 straight to 20?"
    a: "Yes. Odoo upgrades a database from any version to any version that is still supported, so you do not have to stop at 19. The work is in the custom modules, which must follow every change in between."
cta:
  heading: "Thinking about Odoo 20?"
  body: "Send me your version, your edition and the list of your custom modules. I tell you what has to change, and whether waiting costs you anything."
  whatsapp_label: "Message on WhatsApp"
  email_label: "Send an email"
sources:
  - label: "Odoo 20 release notes"
    url: "https://www.odoo.com/odoo-20-release-notes"
  - label: "Odoo: how long each version is supported"
    url: "https://www.odoo.com/documentation/20.0/administration/standard_extended_support.html"
  - label: "Odoo 20.0 documentation: upgrade"
    url: "https://www.odoo.com/documentation/20.0/administration/upgrade.html"
  - label: "OCA modules for bank matching, Odoo 20.0"
    url: "https://github.com/OCA/account-reconcile/tree/20.0"
  - label: "OCA financial reports, Odoo 20.0"
    url: "https://github.com/OCA/account-financial-reporting/tree/20.0"
  - label: "OCA accounting tools, Odoo 20.0"
    url: "https://github.com/OCA/account-financial-tools/tree/20.0"
---

These are Odoo's release notes, read from beginning to end and cut down to what changes daily work. It is a careful reading, and not a report from a live project.

## What each department gets

| Who | New in Odoo 20 |
|---|---|
| Accountant | A summary of the bank reconciliation up to any date. Matching rules with a tolerance. A warning when a bill differs from its order, and a guard against paying it twice |
| Sales | A dashboard above the quotations. Lines without a product. A down payment as a fixed amount. The margin edited on the line itself |
| Buyer | A clearer comparison of offers. The expected date can change, while the supplier's first promise is kept for the statistics |
| Storekeeper | Stock as it was on any past date. A report on the age of stock. Minimum and maximum levels suggested from past demand |
| Cashier | More than one currency at the till. A service fee. A product paused when it runs out |
| HR | Leave counted in working days or in calendar days. The country's public holidays suggested for the year |
| Everyone | Records created and edited without internet. People in CC on an email. Prices switched between tax included and tax excluded |

## What it adds for Saudi companies

**E-invoicing**

- Sending to ZATCA moves into the normal Send window, with checks before the invoice leaves and a tab that keeps the history. Several invoices can go at once.
- An invoice that meets a timeout or an outage at ZATCA is no longer stuck.
- You state on the invoice itself whether it is a tax invoice or a simplified one.
- The building number accepts exactly four digits, so a wrong address is caught before ZATCA refuses it.

**Payroll, on Enterprise**

- The contribution shares come from GOSI, and Odoo prepares the wage update sheet for its portal.
- End of service follows the Qiwa and ministry rules more closely, including termination under Article 77, with a report of the total owed on any day.
- Lateness can be deducted, and a month can be counted as 30 days.

If ZATCA is your only reason, do not wait for an upgrade. [The connection works on the versions before it](/insights/odoo-zatca-phase-2/).

## AI: useful, and paid apart

You can ask an assistant about your accounts, let it create or update records from a file, or connect an assistant from outside to your database. All of it runs on credits that you buy on top of the Enterprise subscription. So choose one task that takes hours today, run it for a month, and look at what the credits cost before you add another.

## Names that changed

| In Odoo 19 | In Odoo 20 |
|---|---|
| In Process, on a payment | Paid |
| Paid, on a payment | Reconciled |
| Check Availability, on a delivery | Reserve |
| Asset models | Depreciation models |
| Account groups | Parent accounts |
| Field Service, as an app | Part of Planning |

The first two are a trap. "Paid" used to mean that the money had reached the bank. Now it only means that the payment was recorded. Tell your accountant before anyone else.

## Upgrade now, or wait?

| You are on | Standard support | My advice |
|---|---|---|
| 17 or older | Has ended | Move now, straight to 20 |
| 18 | Until September 2027 | Plan it for 2027, straight to 20 |
| 19 | Until September 2028 | No hurry. Move when one of the changes above is worth it to you |
| No Odoo yet | | Start on 20, unless you need one of the free modules below |

**On Community, check your free modules first.** On 25 December 2026 the Odoo Community Association had not yet published these for 20.0: bank matching (`account_reconcile_oca`), financial reports (`account_financial_report`) and assets (`account_asset_management`). If your accountant depends on them, stay on 19 until they arrive.

## Before you upgrade

- [ ] List every custom and free module, and who will bring each one to 20
- [ ] Upgrade a copy first, never the live database
- [ ] Run last month's reports on the copy and compare them with the originals
- [ ] Send test invoices from the copy to ZATCA's simulation, if you are in Phase 2
- [ ] Show each team the names that changed
- [ ] Choose a week without payroll, VAT or a month-end

[Lessons from upgrades between 14 and 19](/insights/odoo-migration-14-to-19-lessons/) explains what breaks in custom modules, and in what order.
