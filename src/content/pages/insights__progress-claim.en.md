---
title: "Progress Claim Form in Excel, with the Saudi VAT Rules"
description: "A free progress claim form for contractors in Excel and PDF, and a live claim that works out advance recovery, retention, VAT and the net amount payable."
h1: "The progress claim: how it is worked out, and a form in Excel"
lead: "A progress claim turns work on site into money in the bank, and three of its lines cause most of the arguments: the advance payment, the retention and the VAT. Try them on a live claim, then download the form."
og_alt: "The progress claim by Aws Dayoub: how it is worked out, the VAT rules and a free Excel form."
locale: en
translationKey: insights/progress-claim
kind: article
updated: 2027-01-01
pubDate: 2027-01-01
tags:
  - Progress claim
  - Construction
  - VAT
  - Excel forms
topic: operations
figures: true
breadcrumb: Progress claim
related:
  - /services/odoo-construction/
  - /insights/document-cycle/
  - /insights/odoo-zatca-phase-2/
  - /insights/erp-cost-saudi-arabia/
  - /work/construction-project-suite/
questions:
  - q: "What is the difference between a progress claim and a tax invoice?"
    a: "A claim asks for approval of the value of the work done, and the consultant or the owner signs it. The tax invoice is a legal document issued after it for the approved value. ZATCA states that a progress report is not treated as a tax invoice, so neither replaces the other."
  - q: "Is VAT due on the retention?"
    a: "Yes, with the invoice it was held back from. VAT is worked out on the full value of the work even though part of it is paid later, and no new VAT is charged when the retention is released."
  - q: "What is the difference between an interim claim and the final claim?"
    a: "An interim claim is issued while the work is going on, usually every month, for the percentage completed. The final claim follows completion and handover: it closes the final quantities, the variation orders and whatever is left of the advance, and opens the way to claiming the retention."
  - q: "What percentage is the retention?"
    a: "Whatever the contract says. No single rate fits every contract, and many hold back a fixed percentage of each claim up to a ceiling. Enter the rate of your contract in the live claim above and the net amount changes with it."
cta:
  heading: "Do your claims take days every month?"
  body: "Tell me how many projects you run and who collects the quantities today, and I will tell you how the claim and its invoice would come out of Odoo, and what has to be built."
  whatsapp_label: "Message on WhatsApp"
  email_label: "Send an email"
  whatsapp_prefill: "Hello Aws, I read your article on progress claims and would like to ask about issuing ours from Odoo."
sources:
  - label: "ZATCA: guideline for the contracting sector, VAT (in Arabic; sections 4.1, 4.2 and 5.2)"
    url: "https://zatca.gov.sa/ar/HelpCenter/guidelines/Documents/%D8%A7%D9%84%D8%AF%D9%84%D9%8A%D9%84%20%D8%A7%D9%84%D8%A5%D8%B1%D8%B4%D8%A7%D8%AF%D9%8A%20%D8%A7%D9%84%D8%AE%D8%A7%D8%B5%20%D8%A8%D9%82%D8%B7%D8%A7%D8%B9%20%D8%A7%D9%84%D9%85%D9%82%D8%A7%D9%88%D9%84%D8%A7%D8%AA.pdf"
  - label: "Umm al-Qura: implementing regulations of the Government Tenders and Procurement Law, articles 131 and 132 (in Arabic; published 4 December 2026)"
    url: "https://www.uqn.gov.sa/decisions-and-regulations/4002573"
---

A progress claim is the document in which a contractor tells the owner or the consultant: this much of each item is complete as of today, and this is what we are owed for it. Once it is approved, the tax invoice is issued from it, and the payment follows.

## How a progress claim is worked out, line by line

Every claim is worked out from the start of the project, and then what was certified before is taken off. The month is never worked out on its own. That way each claim corrects the mistakes of the one before it.

An example: a contract of one million riyals, 40% complete, SAR 250,000 certified earlier, an advance of 10% and a retention of 10%.

| Line | Working | Amount |
|---|---|---|
| Work completed to date | 1,000,000 × 40% | 400,000 |
| Less: certified earlier | | 250,000 |
| Work in this claim | 400,000 − 250,000 | 150,000 |
| Less: recovery of the advance | 150,000 × 10% | 15,000 |
| Taxable amount | 150,000 − 15,000 | 135,000 |
| VAT | 135,000 × 15% | 20,250 |
| Total of the tax invoice | 135,000 + 20,250 | 155,250 |
| Less: retention | 150,000 × 10% | 15,000 |
| **Net payable now** | 155,250 − 15,000 | **140,250** |

The costliest mistake is the order of the last steps. Whoever takes the retention off before working out the VAT issues an invoice that is too small, and finds out at the VAT return.

## VAT in a claim: three cases that differ

This is what ZATCA's guideline for the contracting sector says:

- **The advance payment** is taxed when it is paid, on its own tax invoice. Because its VAT has been paid, each claim is taxed after the recovery percentage is taken off.
- **The retention** is part of the value of the work. Its VAT is charged in full with the invoice although it has not been paid, and no new invoice is issued when it is released.
- **The tax date** in private contracts is the date the claim is issued, up to the amount in it. So do not put off the invoice until the payment arrives.

Contracts with a government body under the procurement law have a rule of their own: VAT falls due when the payment order is issued or the money is received, whichever comes first. The difference matters for your cash, because you do not pay the VAT of a claim that has not moved.

## Claims to a government body: the deadlines you are entitled to

On 4 December 2026 the official gazette published the implementing regulations of the Government Tenders and Procurement Law. They apply from the date the law takes effect, so check which regulations govern your contract. What matters most for claims:

| What happens | Time in the regulations |
|---|---|
| A faulty claim is returned with the reason | 15 working days from receipt |
| A correct claim is approved and the payment order submitted | 25 working days from receipt |
| The payment order is paid | 22 working days from its arrival |
| Advance payment | Up to 10% of the contract, against a guarantee of the same value |
| Recovery of the advance | From every claim at the same percentage, starting with the first |

If you and the government body disagree about part of a claim, it has to pay the part that is not in dispute.

## Before you send the claim

Most claims that come back do so because an attachment is missing, not because the work is wrong. Tick what is ready:

- [ ] Quantities measured on site and signed by the consultant's engineer
- [ ] Every item with its number, description and unit as in the contract's bill of quantities
- [ ] The earlier total equals the last approved claim exactly
- [ ] Approved variation orders in items of their own, and those not approved left out
- [ ] The advance recovered at the percentage in the contract
- [ ] Test results and work acceptance records attached
- [ ] Materials on site, if the contract allows them, on a line of their own
- [ ] The claim number and the period it covers written on every page

## What is in the form

The file has two sheets: a [blank form in Excel](/downloads/progress-claim-en.xlsx) with twenty items, where you type the quantity, the price and the percentage completed and the rest is worked out, and a solved example beside it. The three rates (recovery, retention and VAT) sit in cells you change once. If you prefer paper, there is a [PDF to print](/downloads/progress-claim-en.pdf). The form is free and does not ask for an email address.

The live claim at the top of the page gives you the same file with your own numbers: change the values and rates, then download the claim.

## When Excel is no longer enough

Excel is enough for a project or two. It starts to hurt when these three keep happening: quantities arrive from the site in WhatsApp messages and are typed again, a subcontractor is paid for a quantity the owner has not approved, and nobody knows the total held back across all the projects.

From there the claim should be a result, not a document somebody writes: the quantity is entered once on site, and the owner's claim, the subcontractor's claim and the tax invoice all come out of it. Standard Odoo does not ship a claim with retention and advance recovery. It is built as a customisation, and [Odoo for contractors](/services/odoo-construction/) lists what comes ready and what is built.

This page is for explanation. It does not replace your tax adviser or the text of your contract.
