# swe201c-sp26-b5-pe

> PE — AI solved — 05/12/2026

Đáp án do AI đề xuất (SWE201C) — 6 câu, tổng 10 điểm. Đáp án ngắn gọn, trọng tâm.

## Câu 1 (2đ)

**Nội dung:** Team rất có kinh nghiệm; manager đề xuất dùng **RUP process**. Bạn đồng ý hay không? Liệt kê và giải thích các principle/practice/characteristic chính của RUP, rồi match từng cái với đặc điểm dự án để chứng minh.

**Đồng ý (Agree) — RUP phù hợp với HOBS.**
- **4 pha tuần tự, có lặp:** Inception (vision, business case) → Elaboration (baseline kiến trúc + giảm rủi ro) → Construction (build phần lớn) → Transition (deploy, handover).
- **Use-case driven:** 6 use case lõi (search & book, modify/cancel, check-in/out, housekeeping board, dynamic pricing, analytics) dẫn dắt requirement → analysis → design → test.
- **Architecture-centric:** chốt sớm 6 subsystem (Booking, Payment, Pricing, Housekeeping, Analytics, Identity) → "stable architectural baseline trong 3 tháng".
- **Iterative & incremental:** release 12 tháng chia iteration; mỗi iteration ra working slice (booking+search ở mốc 3 tháng, property module ở mốc 6 tháng, full ở 12 tháng).
- **Risk-driven:** rủi ro PCI-DSS, 99.9% uptime, search <2s → prototype/validate sớm ở Elaboration.
- **Match team & milestone:** 5–6 dev + BA + UI/UX + hotel-ops → dùng RUP "tailored" (bỏ bớt artifact nặng); milestone LCO (Inception) → LCA (Elaboration) → IOC (month 6) → Product Release (month 12).
- **Lưu ý:** không dùng RUP full-weight (quá nhiều tài liệu) — chỉ giữ các discipline cần: Requirements, Analysis & Design, Implementation, Test, Deployment + CM/PM/QA.

## Câu 2 (1đ)

**Nội dung:** Manager yêu cầu test từ đơn vị nhỏ nhất đến hệ thống tích hợp: ở unit test tập trung vào cấu trúc chương trình; ở mức cao hơn dựa trên functional requirements. (a) Loại/mức test nào? (0.7) (b) Ai làm ở từng mức và vì sao phù hợp? (0.3)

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

**Nội dung:** Từ mô tả dự án, liệt kê: **5 functional requirements**, **3 usability requirements**, **2 performance requirements**.

**Functional (5)**
- F1: Guest search phòng theo destination, date range, occupancy, room type và thấy availability + giá real-time.
- F2: Guest đặt phòng (chọn phòng, nhập thông tin cá nhân/thanh toán) và nhận email + SMS confirmation kèm booking reference và cancellation policy.
- F3: Guest tự sửa/hủy booking; hệ thống tính lại phí, trả phòng về inventory real-time và notify property.
- F4: Front-desk agent xử lý arrival/departure list, walk-in, check-in/check-out và assign phòng theo housekeeping status.
- F5: Revenue manager cấu hình dynamic pricing rules (season, occupancy, advance-purchase) và xem dashboard occupancy/ADR/RevPAR.
- (Phụ: member account + loyalty; housekeeping room-status board; corporate admin quản lý portfolio/roles/permissions.)

**Usability (3)**
- U1: Booking flow hoàn tất trong **≤5 bước** cho guest lần đầu, không cần user manual.
- U2: UI **responsive** đúng trên smartphone, tablet và desktop browser.
- U3: Error message viết bằng ngôn ngữ đơn giản, chỉ rõ bước tiếp theo, không dùng thuật ngữ kỹ thuật.

**Performance (2)**
- P1: Room-availability search trả kết quả **<2s** cho date range tới 30 ngày, kể cả query 35 properties cùng lúc.
- P2: Booking confirmation gửi **<5s** sau khi thanh toán được authorize; **99.9% uptime** + automated failover để không mất booking.

## Câu 4 (1.5đ)

**Nội dung:** Viết **5 user stories** suy ra từ câu 3 (đúng format As a / I want / so that).

1. **As a** guest, **I want** to search rooms by destination, date range, occupancy and room type **so that** I can see real-time availability and price in one place.
2. **As a** first-time guest, **I want** to complete a booking in no more than five steps and receive email + SMS confirmation with a booking reference **so that** I can trust that my reservation is secured.
3. **As a** guest, **I want** to modify or cancel my booking myself and see the recalculated fee immediately **so that** I know the cost and the hotel can release the room to inventory.
4. **As a** front-desk agent, **I want** to check guests in/out and assign rooms based on live housekeeping status **so that** I never assign a dirty or out-of-order room.
5. **As a** revenue manager, **I want** to configure dynamic pricing rules (season, occupancy, advance-purchase) on the analytics dashboard **so that** displayed rates stay current and RevPAR improves.

## Câu 5 (1đ)

**Nội dung:** Manager yêu cầu áp dụng design patterns. Liệt kê và mô tả chi tiết **2 design patterns** trong môn học có thể dùng cho dự án.

**1. Observer (Publish–Subscribe)**
- **Intent:** khi một object (Subject) đổi state, mọi object phụ thuộc (Observer) được thông báo tự động, không cần polling.
- **Áp dụng HOBS:** Subject = BookingService/HousekeepingService; Observer = front-desk view, notification service (email/SMS), analytics dashboard.
- **Lợi ích:** housekeeping update hiện ngay ở front-desk và booking mới hiện ngay trên dashboard → **low coupling**, dễ thêm consumer mới.

**2. Strategy**
- **Intent:** đóng gói các thuật toán thay thế được trong các class riêng, cho phép chọn lúc runtime.
- **Áp dụng HOBS:** PricingStrategy = {SeasonRate, OccupancyRate, AdvancePurchaseRate, MemberRate, PromoRate}; PaymentStrategy = {Card (PCI-DSS tokenized), BankTransfer, EWallet}.
- **Lợi ích:** thêm quy tắc giá/kênh thanh toán mới = thêm class, **không sửa** booking flow (Open/Closed), dễ test từng chiến lược.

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

## Câu 6 (2.5đ)

**Nội dung:** Vẽ **Story Map** cho các hoạt động "Manage Room Search, Reservation, and Booking Management" (theo format EOS: A. Activities & user tasks — B. Releases).

**A. Activities and User Tasks**
1. Search availability
   - 1.1 Search by destination & dates
   - 1.2 Filter by occupancy & room type
   - 1.3 View real-time dynamic price
2. Reservation & booking
   - 2.1 Enter guest & payment details
   - 2.2 Confirm booking (email + SMS)
   - 2.3 Apply member/promo rate
3. Manage own booking
   - 3.1 View booking history
   - 3.2 Modify booking (recalc fee)
   - 3.3 Cancel booking (release inventory)
4. Manage property booking operations
   - 4.1 View arrival/departure list
   - 4.2 Assign room by housekeeping status
   - 4.3 Process walk-in reservation

**B. Releases**
- **Release 1** — 1.1.1 search by destination/date; 1.2.1 filter occupancy/room type; 2.1.1 enter guest & payment details; 2.2.1 confirm booking with reference; 3.3.1 cancel booking & release inventory.
- **Release 2** — 1.3.1 show real-time dynamic price; 2.3.1 apply member/promo rate; 3.1.1 view booking history; 3.2.1 modify booking & recalc fee; 4.1.1 view arrival/departure list.
- **Release 3** — 4.2.1 assign room by housekeeping status; 4.3.1 process walk-in; 4.2.2 live room-status board cho housekeeping; 2.2.2 review sau stay.

| Release | User tasks (story) |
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
