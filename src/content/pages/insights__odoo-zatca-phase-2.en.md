---
title: "Odoo ZATCA Phase 2: Deadlines, Setup Steps and Errors"
description: "Connect Odoo to ZATCA Phase 2: who must do it by 1 February 2027, which free modules you need, the steps in Odoo 19 and what each ZATCA answer means."
h1: "Connecting Odoo to ZATCA for Phase 2, step by step"
lead: "With wave 25, nearly every business registered for VAT in Saudi Arabia has a date for linking its invoicing to ZATCA. Here is what that means in Odoo: the modules, the order of the steps, and the mistakes that stop an invoice."
og_alt: "Connecting Odoo to ZATCA for Phase 2 e-invoicing, by Aws Dayoub: deadlines, free modules, setup steps and common errors."
locale: en
translationKey: insights/odoo-zatca-phase-2
kind: article
updated: 2026-12-25
pubDate: 2026-12-25
tags:
  - ZATCA
  - E-invoicing
  - VAT
  - Saudi Arabia
topic: accounting
figures: true
breadcrumb: ZATCA Phase 2
related:
  - /insights/odoo-vat-return/
  - /guides/odoo-invoicing/
  - /guides/odoo-pos/
  - /insights/odoo-community-vs-enterprise/
  - /services/odoo-implementation/
questions:
  - q: "Is there a Phase 3, 4 or 5 of e-invoicing in Saudi Arabia?"
    a: "No, ZATCA has announced two phases. What people call the third, fourth or fifth phase are the waves of Phase 2: groups of businesses, each with its own date, sorted by annual revenue. In December 2026 the latest one announced is wave 25, due by 1 February 2027."
  - q: "Can Odoo Community connect to ZATCA, or do I need Enterprise?"
    a: "Community can. The module that builds, stamps and sends the invoices is free and part of standard Odoo, and so is the one for the till. Enterprise adds the accounting around it: the VAT return, bank matching and the financial statements."
  - q: "Is Odoo approved by ZATCA?"
    a: "ZATCA does not approve software. Its directory of solution providers says that the list is not an approval, and that a business whose system meets the requirements is compliant even if its provider is not on it. The check that counts is made on your own database: Odoo sends six sample documents during onboarding, and the certificate is issued only if they pass."
  - q: "What should I do when ZATCA's platform does not answer?"
    a: "Keep the invoice and send the same one again. A second invoice with a new number makes the problem bigger. A simplified invoice has 24 hours to reach ZATCA, while a tax invoice goes to the customer only after it is cleared. If the fault lasts, notify ZATCA through its official channels."
cta:
  heading: "Want the connection set up and tested with you?"
  body: "Tell me your Odoo version, how many branches and tills issue invoices, and the date in ZATCA's notice. I set it up through Odoo's standard Saudi modules, on a copy first, in Arabic or English."
  whatsapp_label: "Message on WhatsApp"
  email_label: "Send an email"
sources:
  - label: "ZATCA: roll-out phases of e-invoicing"
    url: "https://zatca.gov.sa/en/E-Invoicing/Introduction/Pages/Roll-out-phases.aspx"
  - label: "ZATCA: who is in wave 25"
    url: "https://zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx"
  - label: "ZATCA: who is in wave 24"
    url: "https://zatca.gov.sa/en/Pages/news-1426.aspx"
  - label: "ZATCA: e-invoicing implementation resolution (PDF)"
    url: "https://zatca.gov.sa/en/E-Invoicing/Introduction/LawsAndRegulations/Documents/20230519_E-Invoicing%20Implementation%20Resolution%20English.pdf"
  - label: "ZATCA: directory of solution providers and its disclaimer"
    url: "https://zatca.gov.sa/en/E-Invoicing/SolutionProviders/Pages/SolutionProvidersDirectory.aspx"
  - label: "ZATCA: VAT registration thresholds"
    url: "https://zatca.gov.sa/en/eServices/Pages/eServices_002.aspx"
  - label: "Odoo 19.0 documentation: Saudi Arabia"
    url: "https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/saudi_arabia.html"
  - label: "Odoo 20 release notes"
    url: "https://www.odoo.com/odoo-20-release-notes"
---

This article is based on the ZATCA and Odoo documents listed at the end, on the source code of the module, and on installing it on a test database. It is not tax advice: for a question about your own date or a fine, ask ZATCA on 19993.

## Who has to connect, and by when

There are two phases. Phase 1 started on 4 December 2021 and ended handwritten invoices: an electronic system has to issue them and keep them. Phase 2 started on 1 January 2023 and links that system to ZATCA's platform, Fatoora. Businesses join it in groups called waves, and ZATCA tells each one its date at least six months ahead.

| Wave | Who is in it | Connect by |
|---|---|---|
| 24 | VAT-able revenue above SAR 375,000 in 2022, 2023 or 2024 | 30 June 2026 |
| 25 | VAT-able revenue above SAR 187,500 in 2022, 2023, 2024 or 2025 | 1 February 2027 |

Registering for VAT is optional between SAR 187,500 and 375,000 a year, so wave 25 reaches even the small shops that registered by choice. If you are registered and have not connected yet, one of these two dates is probably yours. The notice ZATCA sends you is what decides.

## What Phase 2 changes in your day

| | Invoice to a company | Invoice to a person |
|---|---|---|
| Its name | Tax invoice | Simplified tax invoice |
| ZATCA's part | Checks and stamps it before the customer receives it ("clearance") | Receives it within 24 hours of issue ("reporting") |
| Who stamps it | ZATCA | Your own system |
| How Odoo knows | The customer is saved as a company | The customer is saved as a person |

Every invoice also carries the fingerprint of the one before it, and a counter that cannot be turned back. This is why an accepted invoice can no longer be edited, deleted or set back to draft. You correct it with a credit note or a debit note.

## The modules you need are free

| Module | What it adds | Edition |
|---|---|---|
| `l10n_sa` | Saudi chart of accounts, VAT, the Phase 1 QR code | Community |
| `l10n_sa_edi` | Phase 2: the XML file, the stamp, the link to ZATCA | Community |
| `l10n_sa_edi_pos` | The same for the till | Community |
| `l10n_sa_reports` | The VAT return in ZATCA's layout | Enterprise |

In the Apps list the second one is called "Saudi Arabia - E-invoicing". It is part of Odoo 15 and every version after it. Versions 13 and 14 do not have it, so there the choice is a third-party module or [an upgrade](/services/odoo-migration/).

## Before you start

- [ ] Company name of 63 characters at most
- [ ] Company address: region, city, district, street and postal code
- [ ] Building number and plot identification, four digits each. The second one is the secondary number in your national address
- [ ] Company VAT number of 15 digits, the first and the last being 3
- [ ] Commercial registration number in the identification field
- [ ] Company currency set to SAR
- [ ] VAT number and national address on every company you invoice
- [ ] A tax on every product you sell, zero-rated and exempt ones included
- [ ] The person who can log in to Fatoora, available on the day
- [ ] A copy of the database for the trial

## Set it up in Odoo 19

1. Duplicate your database and do steps 2 to 6 on the copy first.
2. In Apps, install "Saudi Arabia - E-invoicing".
3. Open Accounting > Configuration > Settings. Under "Saudi Arabia Electronic Invoicing", set the mode to Simulation (Pre-Production). In Community the app is called Invoicing instead of Accounting.
4. In the Fatoora portal, open the simulation environment and create a one-time password (OTP). It has six digits and lasts 60 minutes.
5. In Odoo open Accounting > Configuration > Journals, then your sales journal, then its ZATCA tab. Click Onboard, type the OTP and confirm. Each sales journal is onboarded separately.
6. Confirm four invoices and click Process now on each: one to a company, one to a person, one with a discount, and a credit note.
7. When all four are accepted, repeat steps 2 to 5 on the live database, in Production mode this time and with an OTP from the live environment.

Two things to know before step 7. From the moment the module is installed, Odoo refuses to confirm a sales invoice until its journal is onboarded, so do it after closing time and not at ten in the morning. And once one invoice has gone to ZATCA in Production mode, that database cannot go back to the simulation.

If you only want to look at the screens, choose Sandbox on a test database and give the company the VAT number 399999999900003. No Fatoora account is needed, and the OTP is filled in for you.

## Reading ZATCA's answer

Odoo writes the answer in the messages of the invoice.

| Answer | What it means | What to do |
|---|---|---|
| Green, code 200 | Accepted | Send it to the customer |
| Yellow, code 202 | Accepted with a warning. The invoice is valid | Send it, then correct the cause: a warning today may become a rejection later |
| Red, code 400 | Rejected. This is not a valid invoice | Read the reason, correct it, click Retry |
| No answer, codes 500, 503 and 504 | ZATCA did not receive it | Send the same invoice again |

An invoice without an answer holds back the ones after it, because each carries the fingerprint of the one before. On a blocked invoice, Odoo replaces the Retry button with a "Blocking Invoice" link. Follow it, clear that invoice, and the others can go.

## Mistakes that stop an invoice

| What Odoo says | The usual cause |
|---|---|
| The journal is not onboarded yet | A new sales journal, or the journal of the till, was forgotten |
| Invoice lines need at least one tax | A line typed by hand, without a tax |
| The VAT number must contain 15 digits | A space, a missing digit, or the commercial registration typed in its place |
| The date must be today or earlier | The invoice was dated ahead |
| The ZATCA Reason is missing | The credit note was made without choosing its reason |
| State or City is missing | The company's address is incomplete |
| The OTP is invalid | It is older than 60 minutes, or it came from the simulation portal while the mode is Production |

## At the till

Install "Saudi Arabia - E-invoicing (Simplified)". Then open Point of Sale > Configuration > Settings, find the journal under Default Journals > Invoices, and onboard it the same way. Until that is done, Odoo does not open the register.

From then on every order is an invoice, so the cashier chooses a customer for each one. A single contact saved as a person, such as "Cash customer", serves the walk-ins. The receipt prints ZATCA's QR code once the invoice is accepted. If ZATCA returns an error, the cashier sees a message that the receipt is not valid yet, with a link to the invoice.

## What Odoo 20 makes easier

- Sending to ZATCA is part of the Send window, and Odoo checks the invoice there before it leaves.
- Several invoices can be sent together from the list.
- A ZATCA tab on the invoice keeps the history of what was sent and answered.
- A timeout no longer blocks the invoices after it.
- You choose Tax or Simplified on the invoice itself.
- The building number and the secondary number accept exactly four digits.

None of this is a reason to wait. If your date is 1 February 2027, connect on the version you have and upgrade later. [What else is new in Odoo 20](/insights/odoo-20-new-features/) has its own article.
