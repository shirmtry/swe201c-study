# swe201c-sp26-no1-pe

> PE — AI solved — 05/12/2026

Đáp án do AI đề xuất (SWE201C) — 6 câu, tổng 10 điểm. Đáp án ngắn gọn, trọng tâm.

## Câu 1 (2đ)

**Nội dung:** Team rất có kinh nghiệm; manager đề xuất dùng **Kanban model**. Bạn đồng ý hay không? Liệt kê và giải thích principles/practices/characteristics của Kanban, rồi match từng cái với đặc điểm dự án.

**Đồng ý (Agree) — Kanban phù hợp với CSCMS.**
- **Visualize the workflow:** board To Do → Dev → Review → Test → Deploy → Done cho từng feature và từng đợt onboarding store.
- **Limit WIP:** 4–5 dev chia nhỏ; giới hạn 2 item/column (dev/test) để tránh onboard 200 store cùng lúc.
- **Manage flow:** đo cycle time mỗi store go-live; deploy liên tục, không sprint cố định.
- **Make policies explicit:** definition of done, checklist onboarding, chính sách tích hợp POS, ngưỡng escalation sự cố.
- **Implement feedback loops:** replenishment/review meeting hằng ngày với store-ops reps; demo 2 tuần.
- **Improve collaboratively / evolve experimentally:** dùng model board (circle/queue) cho class of service (bug POS khẩn vs feature mới).
- **Match dự án:** requirements xuất hiện dần khi onboard từng store, deploy liên tục, team 4–5 dev + BA + store-ops → **pull system** phù hợp hơn sprint cố định.
- **Lưu ý:** vẫn cần cadence planning/replenishment và release plan (2 tháng → 12 tháng) → có thể dùng **Kanban + Scrum (hybrid)**.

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

**Nội dung:** Từ mô tả dự án, liệt kê: **5 functional requirements**, **3 security requirements**, **2 scalability requirements**.

**Functional (5)**
- F1: Cashier scan sản phẩm tại POS; hệ thống ghi transaction, áp promotion/loyalty discount, in/gửi receipt.
- F2: Inventory store giảm real-time; dưới reorder threshold → tự gửi replenishment request đến warehouse gần nhất.
- F3: Warehouse staff nhận pick-and-pack order trên handheld, cập nhật dispatch status; hệ thống reconcile stock toàn chain.
- F4: Store manager đặt shift schedule, log daily cash reconciliation, theo dõi staff performance; chênh lệch cash → alert store manager + HQ finance.
- F5: HQ admin xem dashboard sales/margin/inventory KPIs real-time, cấu hình catalogue & pricing rules, push campaign; supplier submit electronic delivery note đối chiếu PO, flag discrepancy.

**Security (3)**
- S1: Role-based credentials + **MFA** bắt buộc cho manager và HQ accounts.
- S2: Dữ liệu on transit mã hóa **TLS 1.3**, at rest **AES-256**.
- S3: **Tamper-evident audit log** cho mọi transaction/stock adjustment/config change, lưu **≥3 năm**.

**Scalability (2)**
- SC1: Hỗ trợ **≥200 POS session đồng thời** không giảm hiệu năng.
- SC2: Backend scale **horizontally** bằng container orchestration; mọi inter-service API **stateless + versioned** để deploy module độc lập.
- (Performance kèm theo: POS <1s, dashboard <2s, 99.9% uptime + failover.)

## Câu 4 (1.5đ)

**Nội dung:** Viết **5 user stories** suy ra từ câu 3.

1. **As a** cashier, **I want** to scan items and apply promotions/loyalty discounts at the POS **so that** checkout completes in under 1 second and the customer gets a receipt.
2. **As a** store manager, **I want** real-time stock levels with an automatic replenishment request below the reorder threshold **so that** fast-moving products never go out of stock.
3. **As a** warehouse staff member, **I want** pick-and-pack orders and dispatch updates on my handheld **so that** stock is reconciled across all locations automatically.
4. **As a** store manager, **I want** to log daily cash reconciliation and be alerted on any discrepancy **so that** the HQ finance team can act immediately.
5. **As an** HQ administrator, **I want** a real-time KPI dashboard plus central catalogue/pricing configuration and campaign push **so that** I can manage the whole chain consistently.
- (Phụ: **As a** supplier, **I want** to submit electronic delivery notes matched against purchase orders **so that** discrepancies are flagged before goods enter stock.)

## Câu 5 (1đ)

**Nội dung:** Liệt kê và mô tả chi tiết **2 design patterns** có thể áp dụng cho CSCMS.

**1. Observer (Publish–Subscribe)**
- **Intent:** Subject đổi state → thông báo cho mọi Observer đã đăng ký.
- **Áp dụng:** Subject = InventoryService/PromotionService; Observer = POS terminal, HQ dashboard, replenishment service, alert (cash discrepancy).
- **Lợi ích:** stock xuống dưới threshold → POS + dashboard + warehouse cùng cập nhật, không coupling cứng.

**2. Adapter (hoặc Facade)**
- **Intent:** Adapter chuyển interface của legacy POS terminal/nhà cung cấp (EDI) sang interface chuẩn của CSCMS; Facade gom nhiều service sau một API đơn giản.
- **Áp dụng:** LegacyPosAdapter, SupplierEdiAdapter (delivery note ↔ PO); Facade CheckoutFacade gói scan → promotion → inventory → receipt.
- **Lợi ích:** onboard 200 store với nhiều loại POS khác nhau mà không sửa core; thay nhà cung cấp = thêm adapter.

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

## Câu 6 (2.5đ)

**Nội dung:** Vẽ **Story Map** cho hoạt động "Manage Product Sales" (format EOS: A. Activities & user tasks — B. Releases).

**A. Activities and User Tasks**
1. Sell products at POS
   - 1.1 Scan product & record transaction
   - 1.2 Apply promotion & loyalty discount
   - 1.3 Issue printed/digital receipt
2. Control inventory
   - 2.1 Decrement stock in real time
   - 2.2 Trigger replenishment request
   - 2.3 Reconcile stock across locations
3. Manage store operations
   - 3.1 Set shift schedules
   - 3.2 Log daily cash reconciliation
   - 3.3 Track staff performance
4. Configure chain-wide sales
   - 4.1 Monitor sales/margin/inventory KPIs
   - 4.2 Configure catalogue & pricing rules
   - 4.3 Push promotions to stores

**B. Releases**
- **Release 1** — 1.1.1 scan & record; 1.2.1 apply promotion/loyalty; 1.3.1 issue receipt; 2.1.1 real-time stock decrement; 2.2.1 auto replenishment request.
- **Release 2** — 3.1.1 shift scheduling; 3.2.1 daily cash reconciliation + discrepancy alert; 4.2.1 central catalogue/pricing config; 2.3.1 cross-location stock reconciliation; 4.3.1 campaign push.
- **Release 3** — 4.1.1 real-time KPI dashboard; 3.3.1 staff performance tracking; supplier delivery note ↔ PO matching; MFA/audit log compliance.

| Release | User tasks (story) |
|---|---|
| R1 | 1.1.1, 1.2.1, 1.3.1, 2.1.1, 2.2.1 |
| R2 | 3.1.1, 3.2.1, 4.2.1, 2.3.1, 4.3.1 |
| R3 | 4.1.1, 3.3.1, 4.4.1 (supplier EDI), 2.1.2 (audit log) |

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
