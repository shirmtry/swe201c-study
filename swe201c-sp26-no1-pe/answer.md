# swe201c-sp26-no1-pe

> PE — AI solved — 2026-12-05T05:24:23.747Z

6 multiple-choice questions · 10 points. Answers, solutions and notes are written in English.

## Case study

QuickMart Vietnam (QMV) is a fast-growing retail company operating a chain of over 200 convenient stores across major cities in Vietnam. To stay competitive and streamline multi-store operations, QMV's board of directors (BOD) has decided to build a centralized Convenient Store Chain Management System (CSCMS) to replace its fragmented, store-level spreadsheets and manual processes with a unified digital platform.

The CSCMS connects cashiers, store managers, warehouse staff, delivery drivers, and headquarters (HQ) administrators through a single platform. When a customer checks out, the cashier scans products at the point-of-sale (POS) terminal; the system records the transaction, applies any active promotions or loyalty discounts, and issues a printed or digital receipt. Inventory levels at the store are decremented in real time, and when any product falls below its reorder threshold, an automatic replenishment request is sent to the nearest warehouse. Warehouse staff receive pick-and-pack orders on their handheld devices, update dispatch status after delivery, and the system reconciles stock across all locations automatically. Store managers can set shift schedules, log daily cash reconciliation, and track individual staff performance through a dashboard; any cash discrepancy triggers an alert to both the store manager and the HQ finance team. HQ administrators monitor chain-wide sales, margin, and inventory KPIs on a real-time analytics dashboard, configure product catalogues and pricing rules centrally, and push promotional campaigns to selected stores or all locations simultaneously. Suppliers are onboarded into the system and can submit electronic delivery notes that are matched against purchase orders, with discrepancies flagged for review before goods are accepted into stock.

On the security front, all users authenticate via role-based credentials with multi-factor authentication (MFA) enforced for manager and HQ accounts; all data in transit is encrypted with TLS 1.3 and data at rest is encrypted using AES-256; and the system maintains a tamper-evident audit log of every transaction, stock adjustment, and configuration change for at least three years to satisfy regulatory requirements. For scalability, the platform must support at least 200 concurrent store POS sessions without performance degradation; the backend must scale horizontally through container orchestration so that adding new stores requires no manual infrastructure changes; and all inter-service APIs must be stateless and versioned to allow independent deployment of individual modules as the store network grows. Every POS interaction must respond within 1 second under peak load to avoid checkout queues; the web dashboard must load within 2 seconds; and the system must maintain 99.9% uptime with automated failover so that a regional server outage does not halt store operations.

The CSCMS replaces several disconnected legacy tools; each store currently operates independently, so integration requirements are expected to emerge and change incrementally as stores are onboarded one by one. QMV's IT department will lead development with a cross-functional team of 4–5 developers, a business analyst, and store-operations representatives who will continuously provide feedback. Leadership expects the first stores to go live within 2 months and the full chain to be covered within 12 months, with new features delivered and deployed continuously throughout.

## Question 1

*2 points*

**Question:** The team is very experienced; the manager proposes to use the **Kanban model**. Do you agree? List and explain the principles/practices/characteristics of Kanban, then match each of them to the project's characteristics to justify your answer.



**Solution:**

**Agree — Kanban fits CSCMS.**

- **Visualise the workflow:** a board To Do → Dev → Review → Test → Deploy → Done for every feature and every store onboarding wave.
- **Limit WIP:** split the 4–5 developers; cap 2 items per column (dev/test) so the team never onboards 200 stores at once.
- **Manage flow:** measure cycle time per store go-live; deploy continuously instead of in fixed sprints.
- **Make policies explicit:** definition of done, onboarding checklist, POS-integration policy and incident escalation thresholds.
- **Implement feedback loops:** a daily replenishment/review meeting with store-ops representatives; a demo every 2 weeks.
- **Improve collaboratively / evolve experimentally:** use classes of service on the board (urgent POS bug vs. new feature).
- **Project fit:** requirements appear gradually as stores are onboarded, deployment is continuous, and the team is 4–5 developers + BA + store-ops → a **pull system** fits better than fixed sprints.
- **Caveat:** a planning/replenishment cadence and a release plan (2 months → 12 months) are still needed → **Kanban + Scrum (hybrid)** is a valid option.

## Question 2

*1 point*

**Question:** The manager requires testing from the smallest unit up to the integrated system: unit tests focus on program structure; the higher levels are based on functional requirements. (a) Which type/level of testing is this? (0.7) (b) Who performs each level, and why? (0.3)



**Solution:**

**a. Type/level (0.7) — the V-model, four levels:**

- **Unit test** — white-box/structural: checks the program structure (statement/branch coverage).
- **Integration test** — checks the interfaces and communication between modules.
- **System test** — black-box against the **functional requirements**, end to end.
- **Acceptance test (UAT)** — against the customer's business needs.

**b. Who performs each level (0.3):**

- Unit → the **developer** who wrote the code (knows the internals, needs white-box, runs fast in CI).
- Integration → **developer + tester** (understand the interfaces and the build environment).
- System → an **independent tester/QA** (black-box perspective, not biased by the code, driven by the requirements).
- Acceptance → the **customer/product owner + business representatives** (the people who confirm business value).

## Question 3

*2 points*

**Question:** From the project description, list: **5 functional requirements**, **3 security requirements** and **2 scalability requirements**.



**Solution:**

**Functional (5)**

- F1: A cashier scans products at the POS; the system records the transaction, applies promotions/loyalty discounts and issues a printed or digital receipt.
- F2: Store inventory is decremented in real time; below the reorder threshold the system automatically sends a replenishment request to the nearest warehouse.
- F3: Warehouse staff receive pick-and-pack orders on their handheld devices and update dispatch status; the system reconciles stock across the whole chain.
- F4: A store manager sets shift schedules, logs the daily cash reconciliation and tracks staff performance; any cash discrepancy alerts the store manager and HQ finance.
- F5: An HQ admin views a real-time dashboard of sales/margin/inventory KPIs, configures the catalogue and pricing rules and pushes campaigns; suppliers submit electronic delivery notes matched against purchase orders and discrepancies are flagged.

**Security (3)**

- S1: Role-based credentials plus **MFA** are mandatory for store-manager and HQ accounts.
- S2: Data is encrypted with **TLS 1.3** in transit and **AES-256** at rest.
- S3: A **tamper-evident audit log** records every transaction, stock adjustment and configuration change, retained for **≥3 years**.

**Scalability (2)**

- SC1: Support **≥200 concurrent POS sessions** without degrading performance.
- SC2: The backend scales **horizontally** via container orchestration; every inter-service API is **stateless and versioned** so modules can be deployed independently.
- (Related performance: POS <1 s, dashboard <2 s, 99.9% uptime with failover.)

## Question 4

*1.5 points*

**Question:** Write **5 user stories** derived from question 3.



**Solution:**

1. **As a** cashier, **I want** to scan items and apply promotions/loyalty discounts at the POS **so that** checkout completes in under 1 second and the customer gets a receipt.
2. **As a** store manager, **I want** real-time stock levels with an automatic replenishment request below the reorder threshold **so that** fast-moving products never go out of stock.
3. **As a** warehouse staff member, **I want** pick-and-pack orders and dispatch updates on my handheld **so that** stock is reconciled across all locations automatically.
4. **As a** store manager, **I want** to log the daily cash reconciliation and be alerted on any discrepancy **so that** the HQ finance team can act immediately.
5. **As an** HQ administrator, **I want** a real-time KPI dashboard plus central catalogue/pricing configuration and campaign push **so that** I can manage the whole chain consistently.

- (Extra: **As a** supplier, **I want** to submit electronic delivery notes matched against purchase orders **so that** discrepancies are flagged before goods enter stock.)

## Question 5

*1 point*

**Question:** List and describe in detail **2 design patterns** that can be applied to CSCMS.



**Solution:**

**1. Observer (Publish–Subscribe)**

- **Intent:** the Subject changes state and notifies every registered Observer automatically.
- **Applied to CSCMS:** Subject = InventoryService/PromotionService; Observers = POS terminal, HQ dashboard, replenishment service and cash-discrepancy alert.
- **Benefit:** when stock drops below the threshold, the POS, dashboard and warehouse update together without hard coupling.

**2. Adapter (or Facade)**

- **Intent:** an Adapter converts the interface of a legacy POS terminal or supplier (EDI) into the CSCMS standard interface; a Facade exposes several services behind one simple API.
- **Applied to CSCMS:** LegacyPosAdapter and SupplierEdiAdapter (delivery note ↔ PO); a CheckoutFacade wraps scan → promotion → inventory → receipt.
- **Benefit:** 200 stores with different POS models are onboarded without touching the core; changing a supplier means adding an adapter.

```mermaid
flowchart LR
  POS[POS terminal legacy] --> AD[PosAdapter]
  POS2[POS terminal mới] --> AD
  AD --> CK[CheckoutFacade]
  CK --> INV[InventoryService]
  INV --> OB[Observer: Dashboard/Replenishment/Alert]
  SUP[Supplier EDI] --> AD2[SupplierEdiAdapter]
  AD2 --> PO[PurchaseOrderService]
```

## Question 6

*2.5 points*

**Question:** Draw a **Story Map** for the activity "Manage Product Sales" (EOS format: A. Activities & user tasks — B. Releases).



**Solution:**

**A. Activities and user tasks**

1. Sell products at the POS
   - 1.1 Scan a product and record the transaction
   - 1.2 Apply the promotion and loyalty discount
   - 1.3 Issue a printed/digital receipt
2. Control inventory
   - 2.1 Decrement stock in real time
   - 2.2 Trigger the replenishment request
   - 2.3 Reconcile stock across locations
3. Manage store operations
   - 3.1 Set shift schedules
   - 3.2 Log the daily cash reconciliation
   - 3.3 Track staff performance
4. Configure chain-wide sales
   - 4.1 Monitor sales/margin/inventory KPIs
   - 4.2 Configure the catalogue and pricing rules
   - 4.3 Push promotions to the stores

**B. Releases**

- **Release 1** — 1.1.1 scan & record; 1.2.1 apply promotion/loyalty; 1.3.1 issue receipt; 2.1.1 real-time stock decrement; 2.2.1 automatic replenishment request.
- **Release 2** — 3.1.1 shift scheduling; 3.2.1 daily cash reconciliation + discrepancy alert; 4.2.1 central catalogue/pricing config; 2.3.1 cross-location stock reconciliation; 4.3.1 campaign push.
- **Release 3** — 4.1.1 real-time KPI dashboard; 3.3.1 staff performance tracking; supplier delivery note ↔ PO matching; MFA/audit-log compliance.

| Release | User tasks (story) |
|---|---|
| R1 | 1.1.1, 1.2.1, 1.3.1, 2.1.1, 2.2.1 |
| R2 | 3.1.1, 3.2.1, 4.2.1, 2.3.1, 4.3.1 |
| R3 | 4.1.1, 3.3.1, supplier EDI matching, audit log |

```mermaid
flowchart LR
  subgraph R1[Release 1]
    A1[Scan & record transaction]
    A2[Apply promotion/loyalty]
    A3[Issue receipt]
    A4[Real-time stock decrement]
    A5[Auto replenishment request]
  end
  subgraph R2[Release 2]
    B1[Shift scheduling]
    B2[Cash reconciliation + alert]
    B3[Central catalogue/pricing]
    B4[Cross-location reconciliation]
    B5[Campaign push]
  end
  subgraph R3[Release 3]
    C1[Real-time KPI dashboard]
    C2[Staff performance tracking]
    C3[Supplier EDI matching]
    C4[MFA + audit log]
  end
  R1 --> R2 --> R3
```
