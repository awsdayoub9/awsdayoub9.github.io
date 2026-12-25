---
title: "Odoo Time Off Tutorial: Request to Approval | Aws Dayoub"
description: "Learn the Odoo 19 Time Off app by clicking: grant a leave balance, request three days and approve the request. Nine steps for employees, managers and HR."
h1: "Odoo Time Off tutorial: from leave balance to approval in Odoo 19"
lead: "A practice screen with the same buttons as Odoo 19. In nine steps you play three people: HR grants the balance, the employee asks for three days and the manager approves them."
og_alt: "Interactive Odoo Time Off tutorial by Aws Dayoub: leave allocation, request and approval, step by step."
locale: en
translationKey: guides/odoo-time-off
kind: guide
updated: 2026-12-25
pubDate: 2026-12-25
breadcrumb: "Time Off"
related:
  - /services/odoo-implementation/
  - /services/odoo-customization/
  - /services/odoo-support/
questions:
  - q: "How do I give employees their annual leave balance in Odoo?"
    a: "Open Allocations in the Time Off app and click New. Choose the employee, enter the days, save and click Validate. For a whole department or company at once, use New Group Allocation in the same list."
  - q: "How can Odoo add leave days every month?"
    a: "Create a plan under Accrual Plans and set how many days each month brings. Then choose Accrual Allocation on the employee's allocation and select the plan. Odoo adds the days by itself on the dates of the plan."
  - q: "Are weekends and public holidays deducted from the leave balance in Odoo?"
    a: "No. Odoo deducts only the days on which the employee should work, according to their working hours. Public holidays count as days off once you have entered them under Public Holidays."
  - q: "Can a leave request need two approvals in Odoo?"
    a: "Yes. Open the time off type and choose By Employee's Approver and Time Off Officer. After the first person agrees, the status is Second Approval, and the leave is granted when the second one agrees too."
cta:
  heading: "Want leave balances that nobody has to argue about?"
  body: "I set up leave types, accrual rules, holidays and approvals to match your contracts, and train HR and the managers on them."
  whatsapp_label: "Message on WhatsApp"
  email_label: "Send an email"
draft: false
sources: []
---

## What the Time Off app is for

The **Time Off** app answers two questions without a phone call: how many days does someone have left, and who is away next week? It can do so only if every request passes through it. A day that was agreed in a chat is a day that the balance does not know about.

## Two ways to grant a balance

| | **Regular Allocation** | **Accrual Allocation** |
|---|---|---|
| How the days arrive | All at once | Bit by bit, for example every month |
| Suits | Annual leave given at the start of the year | Contracts in which leave is earned over time |
| What you prepare first | Nothing | A plan under **Accrual Plans** |

## What each status means

| Status on the screen | What it means |
|---|---|
| **To Approve** | The request has been sent, and its days are already set aside. |
| **Second Approval** | The first of two people has agreed. |
| **Approved** | The leave is granted, and colleagues see it in the **Overview**. |
| **Refused** | The days are back in the balance. |

## Settings to check before the first request

- **Time Off Types** decide who approves: **By Employee's Approver**, **By Time Off Officer**, or both one after the other. Choose this for each type, because sick leave and annual leave rarely follow the same rule.
- **Working Hours** tell Odoo which days count. It starts with a week from Monday to Friday. If yours runs from Sunday to Thursday, change it first, or a Friday will be deducted and a Sunday will not.
- **Public Holidays** have to be entered every year. Eid dates move, so correct them once they are announced.

## Common mistakes

- An employee without a manager and without an approver. When the leave type needs the approver, Odoo has nobody to ask, and the request waits. Open the employee and check the name under **Approvers**.
- Granting a balance with no end in its **Validity Period** when your policy says that unused days expire. They pile up, and two years later there is an argument.
- Agreeing on leave in a chat and entering it later. The day is forgotten, and the balance is wrong by exactly that day.

## If your buttons have different names

In Odoo 16 and 17 a new request began with the status "To Submit" and needed one more click on "Confirm". Since Odoo 18 it goes straight to **To Approve**. The other steps are the same, and the [Odoo guide](/guides/) has a table of the buttons that were renamed.
