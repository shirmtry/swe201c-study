# swe201c-sp26-no2-pe

> PE — AI solved — 2026-12-05T05:24:23.748Z

6 multiple-choice questions · 10 points. Answers, solutions and notes are written in English.

## Case study

MedCare Solutions (MCS) is a mid-sized healthcare technology company based in Vietnam, dedicated to improving patient care through digital innovation. The company serves both public and private medical clinics nationwide. Recognizing the growing demand for efficient healthcare management tools, MCS's board of directors (BOD) has decided to develop a comprehensive Clinic Management System (CMS) to modernize clinic operations and fully replace paper-based workflows.

The CMS connects patients, doctors, nurses, receptionists, pharmacists, and administrators through a single centralized platform. When a patient arrives, a receptionist or the patient themselves creates a digital profile storing demographics, health insurance, allergies, and full medical history. Appointments are booked online or at the front desk with real-time doctor availability, automated SMS/email reminders, and dynamic queue management with live wait-time estimates on the day of the visit. During the consultation, nurses record vital signs (BP, temperature, HR, SpO2) and doctors enter ICD-10 diagnoses and treatment plans via structured templates; all entries are time-stamped and attributed to the responsible clinician. Lab and imaging orders (X-ray, ultrasound, MRI) are raised electronically from the EMR, results are auto-linked to the patient record, and critical values trigger immediate alerts. Doctors issue e-prescriptions with automatic drug–drug interaction and allergy checks; prescriptions flow to the pharmacy for dispensing with real-time inventory updates and low-stock alerts. After each visit, the system auto-generates an itemized bill, supports multi-channel payment (cash, bank transfer, e-wallet, health insurance), and submits electronic insurance claims. Administrators manage user roles (RBAC), schedules, fee structures, and view KPI dashboards covering patient volume, revenue, and staff productivity.

In addition to the above functional requirements, the system needs to allow staff users to authenticate using MCS's corporate email account via the MCS Identity Platform (Single Sign-On). The CMS must be designed to be intuitive and easy to use, even for clinical staff with limited technical experience. The interface must be clean and consistent, with clearly labeled navigation for high-frequency tasks such as patient lookup, appointment creation, and prescription entry. Color coding must be used meaningfully — green to confirm actions, red for errors or critical alerts — so staff can act quickly without ambiguity.

The system must handle peak transaction volumes without performance degradation, particularly during morning rush hours when multiple patient check-ins, consultations, and lab requests occur simultaneously. The system shall respond to user interactions (page loading, form submission, search) within 2 seconds under normal operating load. The system shall also scale horizontally to support an increasing number of patients, clinics, and staff users without service interruption.

The CMS is a green-field project with evolving requirements; MCS's IT department leads the build with 3–4 experienced developers and clinical representatives, targeting the first release in 3 months and full completion within 9 months.

## Question 1

*2 points*

**Question:** The team is very experienced; the manager proposes to use the **XP framework**. Do you agree? List the principles/practices/characteristics of XP, then match each of them to the project's characteristics to justify your answer.



**Solution:**

**Agree — XP fits CMS.**

- **Values:** Communication, Simplicity, Feedback, Courage, Respect.
- **Practices:** Whole Team (clinical representatives sit with the team), Planning Game (release/sprint planning), **On-site customer**, **Pair Programming** (3–4 developers → pair), **TDD + Continuous Integration**, **Small Releases** (3-month releases), Refactoring, Coding Standards, Sustainable Pace.
- **Match 1:** green-field project with evolving requirements → **emergent design + refactoring** instead of big design up front.
- **Match 2:** the first release is in 3 months and the full system in 9 → **small releases** plus a release plan.
- **Match 3:** clinical representatives are available → **on-site customer** writes stories and acceptance tests.
- **Match 4:** compliance (RBAC, audit, SSO, critical-result alerts) → **TDD + CI** keep quality stable while the code keeps changing.
- **Match 5:** a small team of 3–4 developers → **pair programming** and collective code ownership.
- **Caveat:** TDD/CI and acceptance tests need discipline; if the team is new to XP, run a 1–2 sprint pilot first.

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

**Question:** From the project description, list: **5 functional requirements**, **3 performance requirements** and **2 usability requirements**.



**Solution:**

**Functional (5)**

- F1: A receptionist or the patient creates a digital profile (demographics, insurance, allergies, medical history).
- F2: Appointments are booked online or at the front desk with real-time doctor availability, SMS/email reminders and dynamic queueing with live wait-time estimates.
- F3: Nurses record vital signs (BP, temperature, HR, SpO2); doctors enter the ICD-10 diagnosis and treatment plan from structured templates, time-stamped and attributed to the responsible clinician.
- F4: Lab/imaging orders are placed electronically from the EMR; results are auto-linked to the patient record, and a **critical value raises an alert immediately**.
- F5: E-prescriptions run a **drug–drug interaction and allergy check** and go to the pharmacy to be dispensed (real-time inventory + low-stock alert); the system generates an itemised bill with multi-channel payment and an electronic insurance claim.
- (Also: RBAC, scheduling, fee structure, KPI dashboard.)

**Performance (3)**

- P1: Sustain **peak transaction volume** (morning rush: check-ins, consultations, lab requests) without degrading performance.
- P2: Respond in **<2 s** for page loading, form submission and search under normal load.
- P3: **Scale horizontally** as patients/clinics/staff grow, without service interruption.

**Usability (2)**

- U1: **SSO** with the corporate email via the MCS Identity Platform (no separate account).
- U2: A clean, consistent UI with clear labels for high-frequency tasks (patient lookup, appointment, prescription) and **meaningful colour coding** (green = confirm, red = error/critical alert) so staff act fast without mistakes.

## Question 4

*1.5 points*

**Question:** Write **5 user stories** derived from question 3.



**Solution:**

1. **As a** receptionist, **I want** to create a patient profile with insurance, allergies and medical history **so that** every visit starts with complete, reliable records.
2. **As a** patient, **I want** to book an appointment online and receive SMS/email reminders with a live wait-time estimate **so that** I arrive on time and avoid queueing.
3. **As a** nurse, **I want** to record vital signs in structured templates that are time-stamped and attributed to me **so that** the clinical record is accurate and auditable.
4. **As a** doctor, **I want** lab and imaging results auto-linked to the patient record with critical-value alerts **so that** I can act immediately on abnormal results.
5. **As a** doctor, **I want** e-prescriptions with automatic drug–drug interaction and allergy checks **so that** prescriptions are safe before they reach the pharmacy.

- (Extra: **As an** administrator, **I want** RBAC and KPI dashboards **so that** access is controlled and clinic performance is visible.)

## Question 5

*1 point*

**Question:** List and describe in detail **2 design patterns** that can be applied to CMS.



**Solution:**

**1. Observer (Publish–Subscribe)**

- **Intent:** the Subject changes state and notifies every registered Observer.
- **Applied to CMS:** Subject = LabResultService/PrescriptionService/QueueService; Observers = doctor alert, pharmacy low-stock alert, appointment queue board, KPI dashboard.
- **Benefit:** a critical lab value alerts the doctor immediately; low stock alerts the pharmacy; a queue change updates the board in real time.

**2. Strategy (or an Adapter for SSO)**

- **Intent:** encapsulate interchangeable algorithms/variants in separate classes and choose one at runtime (Strategy); convert the interface of an external system into the standard one (Adapter).
- **Applied to CMS:** PaymentStrategy = {Cash, BankTransfer, EWallet, InsuranceClaim}; an IdentityAdapter converts the MCS Identity Platform (SSO) into the CMS AuthProvider interface.
- **Benefit:** adding a payment channel, insurance scheme or identity provider means adding a class, without modifying the billing/auth flow.

```mermaid
flowchart LR
  L[LabResultService] --> OB[Observer hub]
  OB --> D[Doctor alert]
  OB --> P[Pharmacy low-stock alert]
  OB --> Q[Appointment queue board]
  B[BillingService] --> S[PaymentStrategy]
  S --> S1[Cash]
  S --> S2[EWallet]
  S --> S3[Insurance claim]
  ID[MCS Identity SSO] --> AD[IdentityAdapter]
  AD --> AU[AuthProvider]
```

## Question 6

*2.5 points*

**Question:** Draw a **Story Map** for the activity "Manage Patient Appointments" (EOS format).



**Solution:**

**A. Activities and user tasks**

1. Register the patient
   - 1.1 Create the digital profile
   - 1.2 Verify insurance and allergies
   - 1.3 Record the medical history
2. Schedule the appointment
   - 2.1 View real-time doctor availability
   - 2.2 Book online or at the front desk
   - 2.3 Send the SMS/email reminder
   - 2.4 Manage the queue and live wait-time
3. Conduct the consultation
   - 3.1 Record vital signs
   - 3.2 Enter the ICD-10 diagnosis and treatment plan
   - 3.3 Raise the lab/imaging order
   - 3.4 Review auto-linked results and critical alerts
4. Prescribe and bill
   - 4.1 Issue the e-prescription (interaction/allergy check)
   - 4.2 Dispense at the pharmacy (stock update)
   - 4.3 Generate the itemised bill and payment/claim

**B. Releases**

- **Release 1** — 1.1.1 create profile; 2.1.1 real-time availability; 2.2.1 book appointment; 2.3.1 send reminder; 3.1.1 record vital signs.
- **Release 2** — 2.4.1 queue & wait-time; 3.2.1 diagnosis & plan; 3.3.1 lab/imaging order; 3.4.1 auto-linked results + critical alert; 4.1.1 e-prescription with interaction check.
- **Release 3** — 4.2.1 dispense + stock update; 4.3.1 itemised bill + multi-channel payment/claim; 1.2.1 insurance verification; 1.3.1 full history import; 4.4.1 admin RBAC + KPI dashboard.

| Release | User tasks (story) |
|---|---|
| R1 | 1.1.1, 2.1.1, 2.2.1, 2.3.1, 3.1.1 |
| R2 | 2.4.1, 3.2.1, 3.3.1, 3.4.1, 4.1.1 |
| R3 | 4.2.1, 4.3.1, 1.2.1, 1.3.1, 4.4.1 |

```mermaid
flowchart LR
  subgraph R1[Release 1]
    A1[Create patient profile]
    A2[Real-time doctor availability]
    A3[Book appointment]
    A4[SMS/email reminder]
    A5[Record vital signs]
  end
  subgraph R2[Release 2]
    B1[Queue & live wait-time]
    B2[ICD-10 diagnosis & plan]
    B3[Lab/imaging order]
    B4[Auto-linked results + alert]
    B5[E-prescription + interaction check]
  end
  subgraph R3[Release 3]
    C1[Dispense + stock update]
    C2[Itemized bill + payment/claim]
    C3[Insurance verification]
    C4[Medical history import]
    C5[RBAC + KPI dashboard]
  end
  R1 --> R2 --> R3
```
