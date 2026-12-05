// Vietnamese study guides for the three PE papers.
//
// The live solution (`answer`) stays in English. These guides only add:
//   - reasoning: how to read the question and choose the answer structure
//   - steps:     an easy-to-follow checklist for writing the answer
//   - tips:      scoring traps and must-have keywords
//
// They are attached to each question by scripts/build-pe-folder.mjs.

const V_MODEL_GUIDE = {
  reasoning: `**Dạng bài:** nhận diện mô hình kiểm thử khi đề mô tả các mức test từ nhỏ đến lớn.

**Suy luận:**
- “Từ đơn vị nhỏ nhất lên hệ thống tích hợp” là cách nói của **V-model**.
- Unit test kiểm tra **cấu trúc chương trình** → white-box.
- Các mức cao hơn kiểm tra **functional requirements** → black-box, đi từ integration → system → acceptance.
- Câu (b) không hỏi “ai giỏi nhất” mà hỏi **ai phù hợp với từng mức và vì sao**. Mỗi mức cần một góc nhìn khác nhau: người viết code, người hiểu interface, QA độc lập, và khách hàng/đại diện nghiệp vụ.`,
  steps: `1. Mở bài: xác định ngay đây là **V-model với 4 mức**.
2. Nêu từng mức theo thứ tự: Unit → Integration → System → Acceptance.
3. Với mỗi mức, ghi rõ **mục tiêu** và **cách kiểm tra**: white-box hay black-box, kiểm tra cấu trúc hay yêu cầu chức năng.
4. Trả lời câu (b) bằng cách ghép người thực hiện với từng mức.
5. Giải thích ngắn gọn lý do: hiểu code, hiểu interface, độc lập với code, hiểu giá trị nghiệp vụ.`,
  tips: `- Đừng nhầm **system test** với **acceptance test**: system test bám functional requirements; acceptance test bám nhu cầu kinh doanh của khách hàng.
- Nhớ cặp từ khóa: unit = white-box/structural; system = black-box/functional.
- Phần (b) chỉ 0.3 điểm nên viết ngắn, mỗi mức một dòng là đủ.
- Có thể dùng chung câu trả lời này cho cả B5, NO1 và NO2 vì đề giống nhau.`,
};

const B5_Q4_GUIDE = {
  reasoning: `**Dạng bài:** chuyển requirement thành user story.

**Suy luận:**
- User story không phải câu mô tả kỹ thuật. Nó phải có **một actor cụ thể**, **một nhu cầu**, và **một giá trị nhận được**.
- Nên lấy 5 requirement chức năng ở câu 3, mỗi requirement chọn một actor phù hợp.
- Phần “so that” phải nói **lợi ích**, không được lặp lại ý ở “I want”.
- Với HOBS, actor có thể là guest, first-time guest, front-desk agent, revenue manager.`,
  steps: `1. Chọn 5 chức năng khác nhau ở câu 3, tránh trùng ý.
2. Xác định actor của từng chức năng.
3. Viết “As a …” thật ngắn.
4. Viết “I want …” bằng hành động nghiệp vụ, không dùng thuật ngữ code.
5. Viết “so that …” bằng giá trị: tiết kiệm thời gian, tránh bán nhầm phòng, giá luôn đúng, v.v.
6. Đọc lại: nếu bỏ “so that” mà câu vẫn đủ nghĩa thì phần đó chưa đạt.`,
  tips: `- Đúng format **As a / I want / so that**; thiếu một vế là mất điểm.
- Không dùng “As the system” làm actor.
- Mỗi story nên kiểm chứng được; có thể thêm acceptance criteria nếu còn thời gian.
- Đừng copy nguyên câu requirement; hãy viết lại theo góc nhìn người dùng.`,
};

const B5_Q6_GUIDE = {
  reasoning: `**Dạng bài:** vẽ Story Map theo format EOS.

**Suy luận:**
- Story map có 2 trục: **A. Activities & user tasks** là xương sống theo hành trình người dùng; **B. Releases** là các lát cắt giao hàng theo thời gian.
- Với HOBS, hành trình hợp lý là: tìm phòng → đặt phòng → tự quản lý booking → vận hành booking tại khách sạn.
- Release 1 nên là **luồng đặt phòng tối thiểu nhưng chạy được end-to-end**, không phải chỉ có search.
- Các task khó hơn như giá động, loyalty, housekeeping board, walk-in nên đẩy sang Release 2–3.`,
  steps: `1. Xác định 4 activity lớn: Search availability; Reservation and booking; Manage own booking; Manage property booking operations.
2. Mỗi activity chia thành 3 user task nhỏ, dùng động từ + đối tượng.
3. Sắp task vào 3 release theo giá trị và dependency.
4. Release 1: search cơ bản, nhập thông tin, xác nhận, hủy và trả phòng.
5. Release 2: giá động, member/promo, lịch sử, sửa booking, arrival/departure list.
6. Release 3: housekeeping board, walk-in, post-stay review.
7. Vẽ bảng Release → task ID và thêm sơ đồ Mermaid nếu được.`,
  tips: `- Đừng dồn quá nhiều task vào Release 1; giám khảo thường chấm tính “lát cắt dọc” và thứ tự ưu tiên.
- Dùng ID thống nhất, ví dụ 1.1.1, 2.2.1, để bảng và sơ đồ khớp nhau.
- Mỗi release phải mang lại giá trị cho người dùng, không chỉ là “xong module kỹ thuật”.
- Nhớ ghi rõ “A. Activities and user tasks” và “B. Releases” theo đúng format EOS.`,
};

const NO1_Q4_GUIDE = {
  reasoning: `**Dạng bài:** chuyển requirement thành user story.

**Suy luận:**
- Chọn 5 chức năng đại diện cho các actor khác nhau để bài sinh động: cashier, store manager, warehouse staff, HQ admin.
- Mỗi story cần actor + nhu cầu + giá trị. Phần “so that” nên gắn với mục tiêu vận hành: checkout nhanh, không hết hàng, stock khớp, xử lý lệch tiền, quản lý toàn chuỗi.
- Không nên chọn 5 story đều là “HQ admin xem dashboard”; sẽ mất điểm vì thiếu phạm vi nghiệp vụ.`,
  steps: `1. Chọn 5 requirement chức năng ở câu 3.
2. Gán actor cụ thể cho từng requirement.
3. Viết “I want …” bằng một hành động rõ ràng.
4. Viết “so that …” bằng kết quả kinh doanh/vận hành.
5. Kiểm tra lại: câu có đúng format, có giá trị, và không trùng ý không.`,
  tips: `- “So that” không được chỉ lặp lại “I want”.
- Dùng actor thật: cashier, store manager, warehouse staff, HQ administrator, supplier.
- Có thể thêm acceptance criteria phía sau nếu muốn ăn điểm trình bày.
- Câu trả lời mẫu giữ tiếng Anh; phần này chỉ là cách nghĩ để viết.`,
};

const NO1_Q6_GUIDE = {
  reasoning: `**Dạng bài:** Story Map cho activity “Manage Product Sales”.

**Suy luận:**
- Xương sống nên đi theo hoạt động bán hàng: bán tại POS → kiểm soát tồn kho → quản lý vận hành cửa hàng → cấu hình bán hàng toàn chuỗi.
- Release 1 nên là vòng lặp bán hàng cốt lõi: scan → áp khuyến mãi → in receipt → trừ kho → tạo yêu cầu replenishment.
- Các phần quản trị như shift schedule, cash reconciliation, catalogue/pricing, campaign, KPI, supplier EDI, audit log nên ở R2–R3.
- Đề nhấn mạnh 200 cửa hàng onboard dần, nên story map cũng nên thể hiện phạm vi tăng dần.`,
  steps: `1. Xác định 4 activity: Sell products at the POS; Control inventory; Manage store operations; Configure chain-wide sales.
2. Mỗi activity chia 3 task nhỏ.
3. Đưa task vào 3 release theo giá trị và dependency.
4. R1: luồng POS + inventory tối thiểu.
5. R2: quản lý cửa hàng + cấu hình trung tâm + campaign.
6. R3: KPI, staff performance, supplier EDI, MFA/audit.
7. Vẽ bảng Release → task ID và sơ đồ nếu có.`,
  tips: `- Đừng biến story map thành danh sách module kỹ thuật; hãy giữ góc nhìn người dùng.
- Release 1 phải là một luồng bán hàng hoàn chỉnh, không phải chỉ “scan sản phẩm”.
- Dùng ID nhất quán giữa bảng và sơ đồ.
- Có thể thêm cột actor hoặc acceptance criteria nếu muốn rõ hơn.`,
};

const NO2_Q4_GUIDE = {
  reasoning: `**Dạng bài:** chuyển requirement thành user story.

**Suy luận:**
- Chọn 5 chức năng đại diện cho các actor: receptionist, patient, nurse, doctor.
- Trong y tế, phần “so that” nên nhấn mạnh **an toàn, chính xác, kịp thời**: hồ sơ đầy đủ, đến đúng giờ, ghi nhận có audit, xử lý kết quả bất thường, kê đơn an toàn.
- Tránh dùng các story chung chung như “I want a good system”; phải gắn với một hành động cụ thể.`,
  steps: `1. Chọn 5 requirement chức năng ở câu 3.
2. Gán actor phù hợp.
3. Viết “I want …” bằng hành động nghiệp vụ.
4. Viết “so that …” bằng lợi ích an toàn/chất lượng.
5. Kiểm tra format và tính kiểm chứng.`,
  tips: `- “So that” nên nói về giảm sai sót, tăng an toàn, tiết kiệm thời gian, không lặp lại “I want”.
- Không dùng actor “system”.
- Có thể thêm acceptance criteria cho critical-value alert hoặc drug interaction check.
- Phần bài làm mẫu vẫn giữ tiếng Anh.`,
};

const NO2_Q6_GUIDE = {
  reasoning: `**Dạng bài:** Story Map cho activity “Manage Patient Appointments”.

**Suy luận:**
- Hành trình bệnh nhân hợp lý: đăng ký hồ sơ → đặt lịch → khám → kê đơn và thanh toán.
- Release 1 nên là luồng đặt lịch tối thiểu: tạo hồ sơ, xem bác sĩ trống, đặt lịch, gửi nhắc, ghi sinh hiệu.
- Release 2 nên là phần khám chuyên sâu: queue/wait-time, chẩn đoán ICD-10, lab/imaging, critical alert, e-prescription.
- Release 3 là phần vận hành: pharmacy dispensing, billing/claim, insurance verification, history import, RBAC/KPI.
- Đây là green-field, nên thứ tự release phải thể hiện giá trị lâm sàng tăng dần.`,
  steps: `1. Xác định 4 activity: Register the patient; Schedule the appointment; Conduct the consultation; Prescribe and bill.
2. Mỗi activity chia 3–4 task nhỏ.
3. Sắp task vào 3 release theo giá trị lâm sàng và dependency.
4. R1: hồ sơ + đặt lịch + nhắc + sinh hiệu.
5. R2: queue, chẩn đoán, lab/imaging, critical alert, e-prescription.
6. R3: pharmacy, billing/claim, insurance, history, RBAC/KPI.
7. Vẽ bảng Release → task ID và sơ đồ nếu có.`,
  tips: `- Đừng đưa toàn bộ phần khám/billing vào Release 1; cần thể hiện thứ tự ưu tiên.
- Các task liên quan an toàn bệnh nhân (critical alert, interaction check) nên được nhấn mạnh.
- Dùng ID nhất quán giữa bảng và sơ đồ.
- Giữ đúng format EOS: A. Activities & user tasks — B. Releases.`,
};

export const PE_GUIDES = {
  b5: {
    1: {
      reasoning: `**Dạng bài:** cho tình huống dự án, hỏi có đồng ý dùng RUP không; sau đó phải nêu principles/characteristics của RUP và **ánh xạ** vào case study.

**Suy luận:**
- HOBS là hệ thống mới, yêu cầu còn thay đổi, đội 5–6 dev có kinh nghiệm, có BA, UI/UX và đại diện khách sạn → hợp với quy trình iterative có kỷ luật nhưng cần tailor.
- Đề cho mốc rất rõ: baseline kiến trúc 3 tháng, module chính 6 tháng, toàn bộ 12 tháng → đây là “đất diễn” của 4 pha RUP.
- Rủi ro lớn là PCI-DSS, uptime 99.9% và search dưới 2 giây → phải risk-driven, xử lý sớm ở Elaboration.
- Case study nhấn mạnh use case: search/book, modify/cancel, check-in/out, housekeeping, pricing, analytics → use-case driven.
- Vì vậy câu trả lời nên là **Agree**, nhưng kèm điều kiện: dùng RUP tinh gọn, không chạy full-weight RUP.`,
      steps: `1. Mở bài bằng kết luận rõ: “Agree — RUP fits HOBS”.
2. Nêu 4 pha: Inception → Elaboration → Construction → Transition.
3. Nêu các đặc điểm chính: use-case driven, architecture-centric, iterative & incremental, risk-driven.
4. Với mỗi đặc điểm, gắn một bằng chứng trong case study.
5. Nêu mốc LCO/LCA/IOC/Product Release để chứng minh hiểu RUP.
6. Kết luận có điều kiện: tailor RUP, bỏ bớt artifact nặng.`,
      tips: `- Đừng chỉ định nghĩa RUP; điểm chính là **match với case study**.
- Dùng đúng từ khóa: Inception, Elaboration, Construction, Transition, LCO, LCA, IOC, architecture-centric, risk-driven.
- Tránh nói “RUP là waterfall”; RUP là iterative & incremental.
- Nhớ caveat: đội nhỏ + 12 tháng thì không nên làm quá nhiều tài liệu.`,
    },
    2: V_MODEL_GUIDE,
    3: {
      reasoning: `**Dạng bài:** phân loại requirement từ case study thành 3 nhóm: functional, usability, performance.

**Suy luận:**
- **Functional** = hệ thống phải làm gì: actor + hành động + kết quả.
- **Usability** = dễ dùng, dễ hiểu, dùng được trên thiết bị nào, thông báo lỗi ra sao.
- **Performance** = tốc độ, độ ổn định, khả năng chịu tải.
- Trong case B5, các con số rất rõ: ≤5 bước, responsive, error message dễ hiểu; search <2 giây, confirmation <5 giây, uptime 99.9%.
- Nên quét case theo 3 màu: gạch chân động từ nghiệp vụ (functional), tính từ về trải nghiệm (usability), con số về tốc độ/độ ổn định (performance).`,
      steps: `1. Đọc case study và đánh dấu các chức năng chính.
2. Viết 5 functional requirement, mỗi câu có actor + hành động + kết quả.
3. Tìm 3 yêu cầu usability, ưu tiên các câu có số liệu hoặc tiêu chí đo được.
4. Tìm 2 yêu cầu performance, giữ nguyên con số trong đề.
5. Kiểm tra lại số lượng và tránh trùng nhóm.`,
      tips: `- Requirement tốt phải **kiểm chứng được**; hãy giữ các con số như ≤5 bước, <2 giây, 99.9%.
- Không trộn usability với performance: “responsive” là usability; “<2 giây” là performance.
- Đừng viết quá chung như “hệ thống thân thiện”; phải bám đúng câu trong case.
- Có thể thêm ghi chú “also” cho các chức năng phụ, nhưng vẫn phải đủ 5 + 3 + 2.`,
    },
    4: B5_Q4_GUIDE,
    5: {
      reasoning: `**Dạng bài:** chọn 2 design patterns “from the course” và mô tả chi tiết cách áp dụng vào dự án.

**Suy luận:**
- HOBS có 2 điểm rất hợp với pattern quen thuộc:
  1. Nhiều thành phần cần cập nhật ngay khi dữ liệu đổi → **Observer**.
  2. Nhiều cách tính giá và nhiều cách thanh toán có thể hoán đổi → **Strategy**.
- Với mỗi pattern, phải nói được: intent, vai trò trong hệ thống, lợi ích, và ví dụ cụ thể.
- Đừng chọn pattern quá xa case study; giám khảo chấm khả năng áp dụng, không phải số lượng pattern.`,
      steps: `1. Chọn 2 pattern: Observer và Strategy.
2. Với Observer: xác định Subject và các Observer.
3. Với Strategy: xác định Context và các ConcreteStrategy.
4. Gắn ví dụ HOBS: housekeeping/front-desk/dashboard; pricing/payment.
5. Nêu lợi ích: low coupling, dễ mở rộng, Open/Closed, dễ test.
6. Có thể thêm sơ đồ Mermaid để minh họa.`,
      tips: `- Không chỉ định nghĩa pattern; phải có **role mapping** rõ ràng.
- Observer: Subject thay đổi → Observer được notify; tránh nói “polling”.
- Strategy: các thuật toán thay thế nhau, chọn lúc runtime; đừng nhầm với State.
- Nêu lợi ích gắn với case: thêm payment/pricing mới không sửa booking flow.`,
    },
    6: B5_Q6_GUIDE,
  },
  no1: {
    1: {
      reasoning: `**Dạng bài:** hỏi có đồng ý dùng Kanban cho dự án không; sau đó nêu principles/practices và match với case.

**Suy luận:**
- CSCMS thay thế nhiều công cụ rời rạc, mỗi cửa hàng đang vận hành độc lập, yêu cầu xuất hiện dần khi onboard từng cửa hàng → rất hợp với **pull system** và flow liên tục của Kanban.
- Đề cho mốc: cửa hàng đầu tiên trong 2 tháng, toàn chuỗi trong 12 tháng, tính năng deploy liên tục → Kanban hợp hơn sprint cố định.
- Đội 4–5 dev + BA + đại diện store-ops → cần giới hạn WIP để tránh ôm quá nhiều việc.
- Tuy nhiên vẫn cần nhịp planning/replenishment và release plan → có thể dùng **Kanban + Scrum hybrid**.`,
      steps: `1. Kết luận: “Agree — Kanban fits CSCMS”.
2. Nêu 6 principles/practices: visualize workflow, limit WIP, manage flow, make policies explicit, implement feedback loops, improve collaboratively.
3. Với mỗi principle, gắn một bằng chứng trong case.
4. Nêu cách áp dụng cụ thể: board, WIP limit, cycle time, definition of done, classes of service.
5. Kết luận có điều kiện: vẫn cần cadence/release plan; hybrid là hợp lý.`,
      tips: `- Đừng nói Kanban “không cần kế hoạch”; Kanban vẫn cần cadence và release plan.
- Phải có **WIP limit** và **flow metrics**; đây là điểm phân biệt Kanban với làm việc tự do.
- Dùng bằng chứng: onboard từng cửa hàng, deploy liên tục, 2 tháng → 12 tháng.
- Nêu classes of service cho bug POS khẩn cấp và feature mới.`,
    },
    2: V_MODEL_GUIDE,
    3: {
      reasoning: `**Dạng bài:** phân loại requirement thành functional, security, scalability.

**Suy luận:**
- Case NO1 có một đoạn riêng về security và một đoạn riêng về scalability, nên chỉ cần bám đúng các câu trong đó.
- **Functional**: bán hàng, tồn kho, replenishment, quản lý ca, dashboard, catalogue/pricing, supplier EDI.
- **Security**: MFA, TLS 1.3, AES-256, audit log tamper-evident ≥3 năm.
- **Scalability**: ≥200 POS đồng thời, scale ngang bằng container orchestration, API stateless và versioned.
- Cẩn thận không lấy “POS <1 giây” hay “dashboard <2 giây” vào scalability; đó là performance.`,
      steps: `1. Viết 5 functional requirement, mỗi câu có actor + hành động + kết quả.
2. Lấy đúng 3 security requirement từ đoạn security.
3. Lấy đúng 2 scalability requirement từ đoạn scalability.
4. Giữ nguyên các con số: 200 POS, 3 năm, TLS 1.3, AES-256.
5. Kiểm tra lại không trộn performance vào scalability.`,
      tips: `- Security và scalability là hai nhóm dễ bị trộn; hãy đọc đúng đoạn của đề.
- “Stateless và versioned” là scalability/kiến trúc, không phải functional.
- Audit log ≥3 năm là security/compliance.
- Có thể thêm ghi chú performance riêng, nhưng vẫn phải đủ 5 + 3 + 2.`,
    },
    4: NO1_Q4_GUIDE,
    5: {
      reasoning: `**Dạng bài:** chọn 2 design patterns áp dụng cho CSCMS.

**Suy luận:**
- CSCMS có nhiều hệ thống cũ và nhiều loại POS khác nhau → **Adapter** rất hợp để chuyển interface legacy về interface chuẩn.
- Khi tồn kho, khuyến mãi, dashboard và cảnh báo cần cập nhật cùng lúc → **Observer** rất hợp.
- Có thể chọn **Facade** thay cho Adapter nếu muốn nhấn mạnh việc gói nhiều bước checkout sau một API đơn giản.
- Bài làm mẫu chọn Observer + Adapter/Facade; điều quan trọng là mô tả được intent, role mapping và lợi ích.`,
      steps: `1. Chọn 2 pattern: Observer và Adapter (hoặc Facade).
2. Observer: Subject = InventoryService/PromotionService; Observers = POS, dashboard, replenishment, alert.
3. Adapter/Facade: LegacyPosAdapter, SupplierEdiAdapter, CheckoutFacade.
4. Nêu lợi ích: onboard 200 cửa hàng mà không sửa core; thay supplier chỉ cần thêm adapter.
5. Có thể thêm sơ đồ Mermaid.`,
      tips: `- Phải gắn với bối cảnh 200 cửa hàng và nhiều loại POS; đây là lý do chọn Adapter.
- Observer giúp real-time update, giảm coupling.
- Facade giúp đơn giản hóa luồng checkout, nhưng không thay thế Adapter.
- Đừng chọn Singleton chỉ vì “tiện”; phải có lý do thiết kế.`,
    },
    6: NO1_Q6_GUIDE,
  },
  no2: {
    1: {
      reasoning: `**Dạng bài:** hỏi có đồng ý dùng XP không; sau đó nêu values/practices và match với case.

**Suy luận:**
- CMS là green-field, yêu cầu thay đổi, đội 3–4 dev có kinh nghiệm, có đại diện lâm sàng tham gia → rất hợp XP.
- Đề cho mốc 3 tháng cho release đầu và 9 tháng hoàn thành → hợp với **small releases**.
- Có on-site customer/clinical representatives → có thể viết user story và acceptance test liên tục.
- Có yêu cầu compliance: RBAC, audit, SSO, critical alerts → cần **TDD + CI** để giữ chất lượng khi code thay đổi.
- Đội nhỏ 3–4 dev → pair programming và collective code ownership khả thi.`,
      steps: `1. Kết luận: “Agree — XP fits CMS”.
2. Nêu 5 values: Communication, Simplicity, Feedback, Courage, Respect.
3. Nêu các practices chính: whole team, planning game, on-site customer, pair programming, TDD, CI, small releases, refactoring, coding standards, sustainable pace.
4. Match từng nhóm practice với bằng chứng trong case.
5. Caveat: XP cần kỷ luật; nếu đội mới thì pilot 1–2 sprint.`,
      tips: `- Đừng chỉ liệt kê XP; phải match với case.
- Nhấn mạnh on-site customer, pair programming, TDD, CI, small releases.
- XP không có nghĩa là “không tài liệu”; vẫn cần acceptance test và coding standards.
- Compliance càng cao càng cần TDD/CI, không phải bỏ qua kiểm thử.`,
    },
    2: V_MODEL_GUIDE,
    3: {
      reasoning: `**Dạng bài:** phân loại requirement thành functional, performance, usability.

**Suy luận:**
- Functional: hồ sơ bệnh nhân, đặt lịch, sinh hiệu/chẩn đoán, lab/imaging, e-prescription/billing.
- Performance: peak load, <2 giây, scale ngang.
- Usability: SSO và UI rõ ràng, color coding có ý nghĩa.
- SSO là yêu cầu hơi “lai” giữa usability, security và functional. Bài làm mẫu xếp vào usability vì đề đặt trong đoạn trải nghiệm đăng nhập; khi làm bài, chỉ cần **nhất quán** và giải thích được.`,
      steps: `1. Viết 5 functional requirement, mỗi câu có actor + hành động + kết quả.
2. Lấy 3 performance requirement từ đoạn performance.
3. Lấy 2 usability requirement từ đoạn usability.
4. Với SSO, ghi rõ lý do xếp nhóm nếu cần.
5. Kiểm tra số lượng và giữ nguyên các con số.`,
      tips: `- “<2 giây” là performance, không phải usability.
- “Color coding” là usability, không phải functional.
- Critical-value alert và drug interaction check là functional/clinical safety, không phải performance.
- Nếu xếp SSO vào usability, nên nói rõ đó là trải nghiệm đăng nhập; nếu xếp security cũng có lý, nhưng phải nhất quán.`,
    },
    4: NO2_Q4_GUIDE,
    5: {
      reasoning: `**Dạng bài:** chọn 2 design patterns áp dụng cho CMS.

**Suy luận:**
- CMS có nhiều sự kiện cần thông báo ngay: lab result bất thường, tồn kho thuốc thấp, queue thay đổi → **Observer** rất hợp.
- Có nhiều phương thức thanh toán và nhiều nhà cung cấp bảo hiểm → **Strategy** hợp.
- Có SSO với MCS Identity Platform → **Adapter** hợp để chuyển interface identity bên ngoài về AuthProvider chuẩn.
- Bài làm mẫu chọn Observer + Strategy/Adapter; nên mô tả rõ role mapping và lợi ích.`,
      steps: `1. Chọn 2 pattern: Observer và Strategy (hoặc Adapter cho SSO).
2. Observer: Subject = LabResultService/PrescriptionService/QueueService; Observers = doctor alert, pharmacy alert, queue board, KPI dashboard.
3. Strategy: PaymentStrategy = Cash, BankTransfer, EWallet, InsuranceClaim.
4. Adapter: IdentityAdapter chuyển MCS SSO về AuthProvider.
5. Nêu lợi ích: thêm payment/identity provider không sửa flow chính.
6. Có thể thêm sơ đồ Mermaid.`,
      tips: `- Phải gắn với an toàn lâm sàng: critical lab value, drug interaction, low stock.
- Strategy giúp thêm payment/insurance mà không sửa billing flow.
- Adapter giúp tích hợp SSO mà không làm auth flow phụ thuộc nhà cung cấp.
- Đừng chỉ định nghĩa pattern; phải có ví dụ cụ thể trong CMS.`,
    },
    6: NO2_Q6_GUIDE,
  },
};
