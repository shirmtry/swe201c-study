# swe201c-sp26-no2-pe

> PE — AI solved — 05/12/2026

Đáp án do AI đề xuất (SWE201C) — 6 câu, tổng 10 điểm. Đáp án ngắn gọn, trọng tâm.

## Câu 1 (2đ)

**Nội dung:** Team rất có kinh nghiệm; manager đề xuất dùng **XP framework**. Bạn đồng ý hay không? Liệt kê principles/practices/characteristics của XP, rồi match từng cái với đặc điểm dự án.

**Đồng ý (Agree) — XP phù hợp với CMS.**
- **Values:** Communication, Simplicity, Feedback, Courage, Respect.
- **Practices:** Whole Team (clinical reps ngồi cùng team), Planning Game (release/sprint planning), **On-site customer**, **Pair Programming** (3–4 dev → pair), **TDD + Continuous Integration**, **Small Releases** (release 3 tháng), Refactoring, Coding Standards, Sustainable Pace.
- **Match 1:** green-field + evolving requirements → **emergent design + refactoring** thay vì big design up front.
- **Match 2:** first release 3 tháng, full 9 tháng → **small releases** + release plan.
- **Match 3:** clinical reps sẵn sàng → **on-site customer** viết story + acceptance test.
- **Match 4:** compliance (RBAC, audit, SSO, alert critical) → **TDD + CI** giữ chất lượng khi thay đổi liên tục.
- **Match 5:** team nhỏ 3–4 dev → **pair programming** + collective code ownership.
- **Lưu ý:** phải kỷ luật TDD/CI và có acceptance test; nếu team chưa quen, chạy pilot 1–2 sprint trước.

## Câu 2 (1đ)

**Nội dung:** Manager yêu cầu test từ đơn vị nhỏ nhất đến hệ thống tích hợp: unit test tập trung vào cấu trúc chương trình; mức cao hơn dựa trên functional requirements. (a) Loại/mức test nào? (0.7) (b) Ai làm ở từng mức, vì sao? (0.3)

**a. Type/level (0.7đ) — V-model, 4 levels:**
- **Unit test** — kiểm thử đơn vị: white-box/structural (kiểm tra cấu trúc chương trình: statement/branch coverage).
- **Integration test** — kiểm thử tích hợp: kiểm tra interface/giao tiếp giữa các module.
- **System test** — kiểm thử hệ thống: black-box theo **functional requirements**, end-to-end.
- **Acceptance test (UAT)** — kiểm thử chấp nhận: theo nhu cầu nghiệp vụ của khách hàng.

**b. Ai làm ở mỗi mức (0.3đ):**
- Unit → **developer** viết code (hiểu cấu trúc bên trong, cần white-box, chạy nhanh trong CI).
- Integration → **developer + tester** (hiểu interface và môi trường build).
- System → **tester/QA độc lập** (góc nhìn black-box, không thiên lệch theo code, dựa trên requirements).
- Acceptance → **khách hàng/product owner + đại diện nghiệp vụ** (người xác nhận giá trị nghiệp vụ).

## Câu 3 (2đ)

**Nội dung:** Từ mô tả dự án, liệt kê: **5 functional requirements**, **3 performance requirements**, **2 usability requirements**.

**Functional (5)**
- F1: Receptionist/patient tạo digital profile (demographics, insurance, allergies, medical history).
- F2: Đặt appointment online/tại quầy với real-time doctor availability, SMS/email reminder và dynamic queue + live wait-time.
- F3: Nurse ghi vital signs (BP, temperature, HR, SpO2); doctor nhập ICD-10 diagnosis + treatment plan theo template, time-stamped & attributed.
- F4: Lab/imaging order điện tử từ EMR; kết quả auto-link vào patient record; **critical value → alert ngay**.
- F5: E-prescription có **drug–drug interaction & allergy check**, chuyển pharmacy dispense (real-time inventory + low-stock alert); auto itemized bill + multi-channel payment + electronic insurance claim.
- (Phụ: RBAC, schedule, fee structure, KPI dashboard.)

**Performance (3)**
- P1: Chịu **peak transaction volume** (morning rush: nhiều check-in, consultation, lab request) không giảm hiệu năng.
- P2: Response **<2s** cho page loading, form submission, search ở tải bình thường.
- P3: **Scale horizontally** khi tăng patients/clinics/staff mà không gián đoạn dịch vụ.

**Usability (2)**
- U1: **SSO** bằng corporate email qua MCS Identity Platform (không tài khoản riêng).
- U2: UI sạch, nhất quán, nhãn rõ ràng cho tác vụ tần suất cao (patient lookup, appointment, prescription) + **color coding** có nghĩa (green = confirm, red = error/critical alert) để xử lý nhanh, không nhầm.

## Câu 4 (1.5đ)

**Nội dung:** Viết **5 user stories** suy ra từ câu 3.

1. **As a** receptionist, **I want** to create a patient profile with insurance, allergies and medical history **so that** every visit starts with complete, reliable records.
2. **As a** patient, **I want** to book an appointment online and receive SMS/email reminders with a live wait-time estimate **so that** I arrive on time and avoid queueing.
3. **As a** nurse, **I want** to record vital signs in structured templates that are time-stamped and attributed to me **so that** the clinical record is accurate and auditable.
4. **As a** doctor, **I want** lab and imaging results auto-linked to the patient record with critical-value alerts **so that** I can act immediately on abnormal results.
5. **As a** doctor, **I want** e-prescriptions with automatic drug–drug interaction and allergy checks **so that** prescriptions are safe before they reach the pharmacy.
- (Phụ: **As an** administrator, **I want** RBAC and KPI dashboards **so that** access is controlled and clinic performance is visible.)

## Câu 5 (1đ)

**Nội dung:** Liệt kê và mô tả chi tiết **2 design patterns** có thể áp dụng cho CMS.

**1. Observer (Publish–Subscribe)**
- **Intent:** Subject đổi state → notify mọi Observer.
- **Áp dụng:** Subject = LabResultService/PrescriptionService/QueueService; Observer = doctor alert, pharmacy low-stock alert, appointment queue board, KPI dashboard.
- **Lợi ích:** critical lab value → alert bác sĩ ngay; low stock → alert pharmacy; queue đổi → board real-time.

**2. Strategy (hoặc Adapter cho SSO)**
- **Intent:** đóng gói thuật toán/biến thể trong class riêng, chọn lúc runtime (Strategy); chuyển interface hệ ngoài về interface chuẩn (Adapter).
- **Áp dụng:** PaymentStrategy = {Cash, BankTransfer, EWallet, InsuranceClaim}; IdentityAdapter chuyển MCS Identity Platform (SSO) về interface AuthProvider của CMS.
- **Lợi ích:** thêm kênh thanh toán/bảo hiểm hay identity provider mới = thêm class, không sửa billing/auth flow.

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

## Câu 6 (2.5đ)

**Nội dung:** Vẽ **Story Map** cho hoạt động "Manage Patient Appointments" (format EOS).

**A. Activities and User Tasks**
1. Register patient
   - 1.1 Create digital profile
   - 1.2 Verify insurance & allergies
   - 1.3 Record medical history
2. Schedule appointment
   - 2.1 View real-time doctor availability
   - 2.2 Book online or at front desk
   - 2.3 Send SMS/email reminder
   - 2.4 Manage queue & live wait-time
3. Conduct consultation
   - 3.1 Record vital signs
   - 3.2 Enter ICD-10 diagnosis & treatment plan
   - 3.3 Raise lab/imaging order
   - 3.4 Review auto-linked results & critical alerts
4. Prescribe & bill
   - 4.1 Issue e-prescription (interaction/allergy check)
   - 4.2 Dispense at pharmacy (stock update)
   - 4.3 Generate itemized bill & payment/claim

**B. Releases**
- **Release 1** — 1.1.1 create profile; 2.1.1 real-time availability; 2.2.1 book appointment; 2.3.1 send reminder; 3.1.1 record vitals.
- **Release 2** — 2.4.1 queue & wait-time; 3.2.1 diagnosis & plan; 3.3.1 lab/imaging order; 3.4.1 auto-linked results + critical alert; 4.1.1 e-prescription with interaction check.
- **Release 3** — 4.2.1 dispense + stock update; 4.3.1 itemized bill + multi-channel payment/claim; 1.2.1 insurance verification; 1.3.1 full history import; 4.4.1 admin RBAC + KPI dashboard.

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
