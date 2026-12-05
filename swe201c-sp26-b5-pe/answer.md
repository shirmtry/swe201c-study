# swe201c-sp26-b5-pe

> PE — AI solved — 2026-12-05T05:24:23.747Z

6 multiple-choice questions · 10 points. Answers, solutions and notes are written in English.

## Case study

StayEasy Group (SEG) is a mid-sized hospitality company managing a portfolio of 35 hotels across Vietnam, from budget properties to four-star city hotels. To grow direct bookings, reduce dependency on third-party booking channels, and modernize guest services, SEG's board of directors (BOD) has decided to build a proprietary Hotel Online Booking System (HOBS) that covers the full guest journey from search and reservation to check-out and post-stay review.

The HOBS connects guests, front-desk agents, housekeeping staff, revenue managers, and corporate administrators through a unified digital platform. A guest visits the booking portal or mobile app, searches for available rooms by destination, date range, occupancy, and room type, and receives real-time availability and pricing. The system applies dynamic pricing rules configured by the revenue manager — adjusting rates by season, occupancy level, and advance-purchase window — so the displayed price is always current. The guest selects a room, enters personal and payment details, and completes the reservation; a confirmation email and SMS with a booking reference and cancellation policy are sent automatically. Guests may also create a member account to earn loyalty points, view booking history, and access exclusive member rates. For modifications or cancellations, guests self-serve through the portal; the system recalculates any applicable fees, releases the room back to inventory in real time, and notifies the relevant hotel property.

At the property level, front-desk agents use the system to manage the daily arrival and departure list, process walk-in reservations, perform check-in and check-out, and assign rooms by matching guest preferences against available housekeeping status. Housekeeping supervisors receive a live room-status board and can update room condition ("Clean", "Inspected", "Out of Order") from a mobile device; the update immediately reflects on the front-desk view. Revenue managers access an analytics dashboard showing occupancy rate, average daily rate (ADR), revenue per available room (RevPAR), booking-source breakdown, and cancellation trends, enabling them to fine-tune pricing and availability restrictions across all properties. Corporate administrators manage the hotel portfolio, configure room categories and rate plans, control user roles and permissions, and run consolidated financial reports across all properties.

On the security front, all guest payment data must be processed in compliance with PCI-DSS standards so that raw card numbers are never stored in the system; all staff and admin accounts must enforce multi-factor authentication (MFA) to prevent unauthorized access; and every booking creation, modification, cancellation, and payment event must be recorded in a tamper-evident audit log retained for a minimum of five years to satisfy legal and audit requirements. On usability, the booking flow must be completable by a first-time guest in no more than five steps without any user manual; the interface must be fully responsive and function correctly on smartphones, tablets, and desktop browsers; and all error messages must be written in plain language that tells the guest exactly what to do next, avoiding technical jargon. On performance, the room-availability search must return results within 2 seconds for any date range up to 30 days, even when querying across all 35 properties simultaneously; booking confirmation must be issued and emailed within 5 seconds of payment authorisation; and the system must maintain 99.9% uptime, with automated failover ensuring no booking is lost during a server incident.

HOBS is a new system with no direct predecessor at SEG; requirements are expected to be clarified and refined through successive phases as stakeholders engage with working prototypes. SEG's IT department will lead the project with a team of 5–6 experienced developers, a UI/UX designer, a business analyst, and hotel-operations representatives across disciplines. The project will follow a phased, use-case-driven approach, targeting a stable architectural baseline within the first 3 months, a fully functional guest booking and property-management module by month 6, and the complete system — including analytics, loyalty programme, and multi-property administration — delivered and handed over within 12 months.

## Question 1

*2 points*

**Question:** The team is very experienced; the manager proposes to use the **RUP process**. Do you agree? List and explain the main RUP principles/practices/characteristics, then match each of them to the project's characteristics to justify your answer.



**Solution:**

**Agree — RUP fits HOBS.**

- **Four sequential, iterative phases:** Inception (vision, business case) → Elaboration (architecture baseline + risk reduction) → Construction (build the bulk) → Transition (deploy, handover).
- **Use-case driven:** the six core use cases (search & book, modify/cancel, check-in/out, housekeeping board, dynamic pricing, analytics) drive requirements → analysis → design → test.
- **Architecture-centric:** lock down six subsystems early (Booking, Payment, Pricing, Housekeeping, Analytics, Identity) → matches "a stable architectural baseline within the first 3 months".
- **Iterative and incremental:** the 12-month release is split into iterations; each iteration delivers a working slice (booking + search by month 3, property module by month 6, the full system by month 12).
- **Risk-driven:** PCI-DSS, 99.9% uptime and a <2 s search are the top risks → prototype and validate them early in Elaboration.
- **Team and milestone fit:** 5–6 developers + BA + UI/UX + hotel-ops representatives → use a *tailored* RUP (drop heavyweight artifacts); milestones LCO (Inception) → LCA (Elaboration) → IOC (month 6) → Product Release (month 12).
- **Caveat:** do not run full-weight RUP (too much documentation) — keep only the disciplines that pay off: Requirements, Analysis & Design, Implementation, Test, Deployment plus CM/PM/QA.

## Question 2

*1 point*

**Question:** The manager requires testing from the smallest unit up to the integrated system: at unit level the tests focus on program structure; at the higher levels they are based on functional requirements. (a) Which type/level of testing is this? (0.7) (b) Who performs each level and why is that a good fit? (0.3)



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

**Question:** From the project description, list: **5 functional requirements**, **3 usability requirements** and **2 performance requirements**.



**Solution:**

**Functional (5)**

- F1: A guest searches rooms by destination, date range, occupancy and room type and sees real-time availability and price.
- F2: A guest books a room (selects the room, enters personal and payment details) and receives email + SMS confirmation with a booking reference and cancellation policy.
- F3: A guest modifies or cancels a booking; the system recalculates fees, returns the room to inventory in real time and notifies the property.
- F4: A front-desk agent works the arrival/departure list, processes walk-ins, checks guests in/out and assigns rooms by housekeeping status.
- F5: A revenue manager configures dynamic pricing rules (season, occupancy, advance purchase) and views the occupancy/ADR/RevPAR dashboard.
- (Also: member accounts + loyalty; the housekeeping room-status board; corporate admin managing the portfolio, roles and permissions.)

**Usability (3)**

- U1: The booking flow can be completed in **≤5 steps** by a first-time guest without a user manual.
- U2: The UI is **responsive** and works correctly on smartphone, tablet and desktop browsers.
- U3: Error messages are written in plain language that says exactly what to do next, with no technical jargon.

**Performance (2)**

- P1: Room-availability search returns results in **<2 s** for any date range up to 30 days, even when querying all 35 properties at once.
- P2: Booking confirmation is issued **<5 s** after the payment is authorised; **99.9% uptime** with automated failover so no booking is lost.

## Question 4

*1.5 points*

**Question:** Write **5 user stories** derived from question 3 (correct format: As a / I want / so that).



**Solution:**

1. **As a** guest, **I want** to search rooms by destination, date range, occupancy and room type **so that** I can see real-time availability and price in one place.
2. **As a** first-time guest, **I want** to complete a booking in no more than five steps and receive email + SMS confirmation with a booking reference **so that** I can trust that my reservation is secured.
3. **As a** guest, **I want** to modify or cancel my booking myself and see the recalculated fee immediately **so that** I know the cost and the hotel can release the room to inventory.
4. **As a** front-desk agent, **I want** to check guests in/out and assign rooms based on live housekeeping status **so that** I never assign a dirty or out-of-order room.
5. **As a** revenue manager, **I want** to configure dynamic pricing rules (season, occupancy, advance purchase) on the analytics dashboard **so that** displayed rates stay current and RevPAR improves.

## Question 5

*1 point*

**Question:** The manager asks you to apply design patterns. List and describe in detail **2 design patterns** from the course that can be used in the project.



**Solution:**

**1. Observer (Publish–Subscribe)**

- **Intent:** when one object (the Subject) changes state, every dependent object (Observer) is notified automatically, without polling.
- **Applied to HOBS:** Subject = BookingService/HousekeepingService; Observers = the front-desk view, the notification service (email/SMS) and the analytics dashboard.
- **Benefit:** a housekeeping update appears immediately at the front desk and a new booking appears immediately on the dashboard → **low coupling**, and new consumers are easy to add.

**2. Strategy**

- **Intent:** encapsulate interchangeable algorithms in separate classes so the right one can be selected at runtime.
- **Applied to HOBS:** PricingStrategy = {SeasonRate, OccupancyRate, AdvancePurchaseRate, MemberRate, PromoRate}; PaymentStrategy = {Card (PCI-DSS tokenised), BankTransfer, EWallet}.
- **Benefit:** adding a new pricing rule or payment channel means adding a class, **without modifying** the booking flow (Open/Closed), and each strategy can be tested on its own.

```mermaid
flowchart LR
  G[Guest] --> B[BookingService]
  B --> S[PricingStrategy]
  S --> S1[SeasonRate]
  S --> S2[OccupancyRate]
  S --> S3[AdvancePurchase]
  B --> P[PaymentStrategy]
  P --> P1[Card PCI-DSS]
  P --> P2[EWallet]
  B --> N[Observer: Notification/Email/SMS]
  H[HousekeepingService] --> N
  N --> D[Front-desk view + Dashboard]
```

## Question 6

*2.5 points*

**Question:** Draw a **Story Map** for the activities "Manage Room Search, Reservation, and Booking Management" (EOS format: A. Activities & user tasks — B. Releases).



**Solution:**

**A. Activities and user tasks**

1. Search availability
   - 1.1 Search by destination and dates
   - 1.2 Filter by occupancy and room type
   - 1.3 View the real-time dynamic price
2. Reservation and booking
   - 2.1 Enter guest and payment details
   - 2.2 Confirm the booking (email + SMS)
   - 2.3 Apply the member/promo rate
3. Manage own booking
   - 3.1 View booking history
   - 3.2 Modify the booking (recalculate fee)
   - 3.3 Cancel the booking (release inventory)
4. Manage property booking operations
   - 4.1 View the arrival/departure list
   - 4.2 Assign a room by housekeeping status
   - 4.3 Process a walk-in reservation

**B. Releases**

- **Release 1** — 1.1.1 search by destination/date; 1.2.1 filter occupancy/room type; 2.1.1 enter guest and payment details; 2.2.1 confirm the booking with a reference; 3.3.1 cancel the booking and release inventory.
- **Release 2** — 1.3.1 show the real-time dynamic price; 2.3.1 apply the member/promo rate; 3.1.1 view booking history; 3.2.1 modify the booking and recalculate the fee; 4.1.1 view the arrival/departure list.
- **Release 3** — 4.2.1 assign a room by housekeeping status; 4.3.1 process a walk-in; 4.2.2 a live room-status board for housekeeping; 2.2.2 a post-stay review.

| Release | User tasks (stories) |
|---|---|
| R1 | 1.1.1, 1.2.1, 2.1.1, 2.2.1, 3.3.1 |
| R2 | 1.3.1, 2.3.1, 3.1.1, 3.2.1, 4.1.1 |
| R3 | 4.2.1, 4.3.1, 4.2.2, 2.2.2 |

```mermaid
flowchart LR
  subgraph R1[Release 1]
    A1[Search by destination/date]
    A2[Filter occupancy/room type]
    A3[Enter guest & payment]
    A4[Confirm booking email/SMS]
    A5[Cancel & release inventory]
  end
  subgraph R2[Release 2]
    B1[Real-time dynamic price]
    B2[Member/promo rate]
    B3[Booking history]
    B4[Modify booking recalc fee]
    B5[Arrival/departure list]
  end
  subgraph R3[Release 3]
    C1[Assign room by housekeeping status]
    C2[Walk-in reservation]
    C3[Live room-status board]
    C4[Post-stay review]
  end
  R1 --> R2 --> R3
```
