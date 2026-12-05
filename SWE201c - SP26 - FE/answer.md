# SWE201c - SP26 - FE

> FE — OCR from images — 05/12/2026

Tổng 50 câu trắc nghiệm. Nguồn: 50 ảnh đề gốc (OCR) + đáp án đánh dấu trong ảnh.

## Câu 1

**Nội dung:** Which principle emphasizes increasing feedback loops to enhance product development?

- A. Defer Commitment
- B. Amplify Learning
- C. Eliminate Waste
- D. Build Quality In

**Đáp án:** B

**Giải thích:** Lean "Amplify Learning": tăng vòng phản hồi để học nhanh hơn, giảm lặp lại sai lầm.

## Câu 2

**Nội dung:** Which is not a core property of Kanban?

- A. Daily stand-up
- B. Limit work-in-progress
- C. Measure & Manage Flow
- D. Make Process Policies Explicit

**Đáp án:** A

**Giải thích:** Daily stand-up là nghi thức Scrum/XP, không phải thuộc tính lõi của Kanban.

## Câu 3

**Nội dung:** In your current project, you have access to some intern development resources, which are not currently operating at full capacity. You also know that the testing timeline will be truncated, due to delays in critical-path module development. Which strategy should you employ?

- A. Allow the testing team to work without (or with quick-to-develop) drivers and stubs, and utilize the intern resources to aid testing once all critical-path development is complete
- B. Utilize the intern resources to design and develop drivers and stubs, while work continues on critical-path module development
- C. Allow the testing team to work without (or with quick-to-develop) drivers and stubs, while using intern resources to aid critical-path development
- D. Make no changes to the current project testing or development allocations, utilizing intern resources to create documentation.

**Đáp án:** B

**Giải thích:** Dùng nguồn intern để viết driver/stub → test sớm, không chờ module critical-path xong.

## Câu 4

**Nội dung:** In the Unified Process, what does the milestone of "Lifecycle Architecture" mean?

- A. Agreement among stakeholders about the objectives of the project and to proceed with the project
- B. Agreement among the stakeholders about the technical approach
- C. Agreement among the stakeholders about the deployment of the system to actual users.

**Đáp án:** B

**Giải thích:** Lifecycle Architecture = các bên đồng thuận về hướng kỹ thuật (technical approach) của kiến trúc.

## Câu 5

**Nội dung:** Which of the following is NOT an aspect of software design?

- A. Modularity
- B. Polymorphism
- C. Coupling
- D. Cohesion

**Đáp án:** B

**Giải thích:** Polymorphism là nguyên lý OO, không phải "aspect of design" (modularity, coupling, cohesion).

## Câu 6

**Nội dung:** Which aspect of Stage-Gate ensures quality?

- A. Skip reviews
- B. Go/no-go at transitions
- C. Ignore risks
- D. No testing

**Đáp án:** B

**Giải thích:** Stage-Gate đảm bảo chất lượng nhờ cổng go/no-go giữa các giai đoạn.

## Câu 7

**Nội dung:** Trade-off of Incremental vs Waterfall?

- A. Slower feedback but easier mgmt
- B. Faster feedback but higher integration complexity
- C. Less flexible but adaptive
- D. Risk mgmt but costly

**Đáp án:** B

**Giải thích:** Incremental cho feedback nhanh hơn nhưng tích hợp phức tạp hơn Waterfall.

## Câu 8

**Nội dung:** Which of the following is NOT one of the seven principles of Lean software development?

- A. Eliminate Waste.
- B. Amplify Learning.
- C. Maximize Documentation
- D. Build Quality In.

**Đáp án:** C

**Giải thích:** 7 nguyên lý Lean không có "Maximize Documentation" (phải là minimize/tài liệu vừa đủ).

## Câu 9

**Nội dung:** Which of the following is most preferred?

- A. Allowing one module to affect the program flow of another via the use of a flag (control coupling)
- B. Having more than one module rely on the same version of the RSS standard (external coupling)
- C. Allowing one module to affect the program flow of another via the use of a state message (message coupling)
- D. Having two modules rely on the same global information structure (common coupling)

**Đáp án:** C

**Giải thích:** Message coupling là dạng lỏng nhất trong 4 lựa chọn → được ưu tiên nhất.

## Câu 10

**Nội dung:** Which of the following are necessary before proper testing?

- A. inputs which cause issues
- B. inputs, expected output, and an oracle
- C. inputs, expected output, an oracle, and the actual output
- D. inputs and expected output

**Đáp án:** B

**Giải thích:** Test hợp lệ cần input + expected output + oracle (tiêu chí đúng/sai).

## Câu 11

**Nội dung:** Which of the following is most preferred?

- A. Allowing one module to affect the program flow of another via the use of a flag (control coupling)
- B. Having more than one module rely on the same version of the RSS standard (external coupling)
- C. Allowing one module to affect the program flow of another via the use of a state message (message coupling)
- D. Having two modules rely on the same global information structure (common coupling)

**Đáp án:** C

**Giải thích:** Cùng lý do câu 9: chỉ trao đổi qua message → coupling lỏng nhất.

## Câu 12

**Nội dung:** Which of the following is a mistake in code which has not yet been activated?

- A. Fault
- B. Effective error
- C. Latent error
- D. Failure

**Đáp án:** A

**Giải thích:** Fault = lỗi nằm trong code nhưng chưa được kích hoạt (chưa thành failure).

## Câu 13

**Nội dung:** It is possible for errors to remain undiscovered as long as the erroneous is never used

- A. component
- B. test data
- C. test case
- D. output

**Đáp án:** A

**Giải thích:** Lỗi có thể không bị phát hiện nếu component lỗi không bao giờ được dùng.

## Câu 14

**Nội dung:** Which of the following is NOT the benefits of the Unified Process?

- A. Supports quality and reuse by emphasizing on architecture
- B. Supports / encourages risk identification and mitigation
- C. Easy to understand and implement
- D. Flexible for handling change.
- E. Supports to incorporate other models in the process for e.g you can use Agile in construction phase.

**Đáp án:** C

**Giải thích:** "Easy to understand and implement" là nhược điểm của UP (nặng, nhiều artifact), không phải lợi ích.

## Câu 15

**Nội dung:** A team divided the application they were building into 4 parts and planning to build one part at a time. To build each part, they are planning to go through the steps of requirements, design, implementation, test, and deployment. Also, they are planning to complete each part fully with high fidelity. By fidelity we mean the completeness of the features implemented in each part. Based on this information, what type of model do you suggest they use for their software development process?

- A. Iterative and Incremental
- B. Incremental
- C. Iterative

**Đáp án:** B

**Giải thích:** Chia 4 phần, làm xong từng phần với độ trung thực cao → Incremental (không lặp lại toàn bộ).

## Câu 16

**Nội dung:** What is the primary purpose of an attack tree?

- A. To list all possible software bugs.
- B. To organize attacks on a resource across various threats.
- C. To create a marketing strategy for security software.
- D. To document user feedback on security measures.

**Đáp án:** B

**Giải thích:** Attack tree tổ chức các tấn công lên một tài sản theo nhóm mối đe dọa.

## Câu 17

**Nội dung:** Which elements are described in design pattern?

- A. Problem description
- B. Solution description
- C. Consequences
- D. All of the others

**Đáp án:** D

**Giải thích:** Design pattern mô tả đủ: problem, solution và consequences.

## Câu 18

**Nội dung:** Which Scrum event inspects increment and adapts backlog?

- A. Sprint Planning
- B. Daily Scrum
- C. Sprint Review
- D. Retrospective

**Đáp án:** C

**Giải thích:** Sprint Review kiểm tra increment và điều chỉnh Product Backlog cho sprint sau.

## Câu 19

**Nội dung:** What does instability measure in the context of coupling?

- A. The number of classes in a system.
- B. How external change affects a class.
- C. The speed of the program execution.
- D. The amount of data stored in a class.

**Đáp án:** B

**Giải thích:** Instability đo mức ảnh hưởng của thay đổi bên ngoài lên class/module.

## Câu 20

**Nội dung:** Select the true statement:

- A. The goal of test selection is to find the maximum number of tests that can be successfully run.
- B. Randomly testing is the poorest form of testing.
- C. The developer of the code is the best person to test that code.
- D. Manually created tests can use randomly selected inputs to maximize defect finding.

**Đáp án:** D

**Giải thích:** Test viết tay có thể dùng input chọn ngẫu nhiên để tăng khả năng phát hiện defect.

## Câu 21

**Nội dung:** Which of the following statements about coupling are true?

- A. Coupling measures the strength of connections between components.
- B. Loose coupling makes it unlikely that changes will be propagated across components.
- C. Shared variables and control information leads to tight coupling.
- D. Loose coupling is partly achieved through message passing.
- E. All of the answers

**Đáp án:** E

**Giải thích:** Cả 4 phát biểu về coupling đều đúng → "All of the answers".

## Câu 22

**Nội dung:** Module A and B both rely on the same composite data structure. This is an example of what type of coupling?

- A. Medium control coupling
- B. Medium data structure coupling

**Đáp án:** B

**Giải thích:** Hai module dùng chung composite data structure → medium data structure coupling.

## Câu 23

**Nội dung:** Which of the following statements about coupling are true?

- A. Coupling measures the strength of connections between components.
- B. Loose coupling makes it unlikely that changes will be propagated across components.
- C. Shared variables and control information leads to tight coupling.
- D. Loose coupling is partly achieved through message passing.
- E. All of the answers

**Đáp án:** E

**Giải thích:** Bản lặp nội dung câu 21 → tất cả đều đúng.

## Câu 24

**Nội dung:** What is wrong with following user story? "I want the software to be easy to use."

- A. No valid user is identified.
- B. It is not testable
- C. It does not specify the user this story is written for.
- D. The story is not valuable.
- E. The story is very big.

**Đáp án:** B

**Giải thích:** "Easy to use" không đo/kiểm chứng được → user story không testable (ảnh đánh dấu B; câu ghi "Choose 2 answers").

**Ghi chú:** Câu ghi "Choose 2 answers" nhưng ảnh chỉ đánh dấu 1 đáp án (B).

## Câu 25

**Nội dung:** Select the characteristics and pros of the Sashimi Model in software development.

- A. Allows overlapping phases
- B. Ensures strict phase completion
- C. Reduces testing time
- D. Focuses on continuous feedback

**Đáp án:** A

**Giải thích:** Sashimi cho phép các pha chồng lấn → rút ngắn thời gian phát triển.

## Câu 26

**Nội dung:** Which of the four aspects of modularity is defined as: How well modules work together.

- A. Coupling
- B. Cohesion
- C. Data Encapsulation
- D. Information Hiding

**Đáp án:** A

**Giải thích:** Coupling = mức độ các module phối hợp/kết nối với nhau.

## Câu 27

**Nội dung:** What is the Agile Manifesto?

- A. A document that describes how to implement agile
- B. A document developed during agile planning
- C. A document developed for the customer
- D. A document that describes four highly valued concepts in agile

**Đáp án:** D

**Giải thích:** Agile Manifesto nêu 4 giá trị cốt lõi (không phải tài liệu hướng dẫn triển khai).

## Câu 28

**Nội dung:** Model selection is basedon

- A. Requirements
- B. Development team & users
- C. Project type & associated risk
- D. All of the answers

**Đáp án:** D

**Giải thích:** Chọn model dựa trên yêu cầu, team/users và loại dự án + rủi ro → tất cả.

## Câu 29

**Nội dung:** The difference between subsystems and modules are:

- A. Subsystems can independently comprise the business logic by itself while modules can't.
- B. Subsystems can communicate with other subsystems while modules cannot communicate with other modules.
- C. All of the answers.

**Đáp án:** A

**Giải thích:** Subsystem tự chứa business logic; module thì không.

## Câu 30

**Nội dung:** What is a key reason for minimizing distractions while programming?

- A. It allows for more breaks.
- B. It helps maintain mental models
- C. It increases the number of lines of code written.
- D. It reduces the need for documentation.

**Đáp án:** B

**Giải thích:** Giảm xao nhãng giúp giữ mental model khi viết code.

## Câu 31

**Nội dung:** Which Agile deployment practice delivers frequently to production?

- A. Continuous Delivery
- B. Manual Cutover
- C. Parallel
- D. Big Bang

**Đáp án:** A

**Giải thích:** Continuous Delivery = deploy thường xuyên lên production.

## Câu 32

**Nội dung:** Parts of modules are together in the same file. This is an example of what type of cohesion?

- A. Procedural cohesion
- B. Logical association cohesion
- C. Temporal cohesion
- D. Coincidental cohesion

**Đáp án:** D

**Giải thích:** Các phần không liên quan bị đặt cùng file → coincidental cohesion (lỏng nhất).

## Câu 33

**Nội dung:** The loosest type of coupling; components only communicate through parameters or message passing. This is an example of what type of coupling?

- A. Loose no coupling
- B. Loose data coupling
- C. Loose message coupling

**Đáp án:** C

**Giải thích:** Chỉ trao đổi qua message → loose message coupling.

## Câu 34

**Nội dung:** One challenge of adopting Agile compared to a predictive model is:

- A. Rigid early-phase requirements
- B. Higher up-front documentation
- C. Difficulty in stakeholder collaboration
- D. Delayed customer feedback

**Đáp án:** C

**Giải thích:** Khó phối hợp stakeholder là thách thức khi chuyển từ predictive sang Agile.

## Câu 35

**Nội dung:** WRSPM stands for

- A. Wide, Requirement, Software, Planning and Model.
- B. World, Requirement, Specification, Program and Machine.
- C. None of the others

**Đáp án:** B

**Giải thích:** WRSPM = World, Requirement, Specification, Program, Machine.

## Câu 36

**Nội dung:** What is usually plotted on the x-axis of the Sprint Burndown Chart?

- A. Days of the sprint
- B. Tasks
- C. Hours
- D. Team member names

**Đáp án:** A

**Giải thích:** Trục x của Sprint Burndown Chart là các ngày trong sprint.

## Câu 37

**Nội dung:** Modules only share parameters. This is an example of what type of coupling?

- A. Loose data coupling
- B. Loose no coupling
- C. Loose message coupling

**Đáp án:** A

**Giải thích:** Chỉ truyền tham số → loose data coupling.

## Câu 38

**Nội dung:** Which one of the following statements/situations/conversations align with an agile mindset?

- A. A manager providing a status update to a customer says: “We are done with requirements and design so we are 50% done.
- B. Manager: “The customer is suggesting another change in feature X which is complete as per specification. They agree that it was built as we agreed upon but it lacks some functionality and will result in user frustration. Should we implement the change or not?” Developer: “Yes, if it does not fulfill user needs, we should make the change."
- C. A software vendor says to a client: "We must define exactly what the user needs and put that in agreement."
- D. A manager e-mails her team: “Meeting face to face just for a 15 minute discussion is inefficient, let us all just dial-in from our desk.

**Đáp án:** B

**Giải thích:** Agile đón nhận thay đổi khi thay đổi đem lại giá trị cho người dùng.

## Câu 39

**Nội dung:** What is a Sprint Burndown Chart?

- A. A sprint plan which is burned to celebrate successful completion of sprint.
- B. A chart showing the trend of work remaining across time in a sprint
- C. A chart showing the trend of work accomplished across time in a sprint
- D. A graph to measure human burnout effect due to fast pace of sprint

**Đáp án:** B

**Giải thích:** Burndown chart thể hiện xu hướng công việc còn lại theo thời gian.

**Ghi chú:** Tách lại lựa chọn D bị OCR gộp vào C.

## Câu 40

**Nội dung:** In Scrum, how is Product Backlog Arranged?

- A. Into categories, P1, P2, P3 etc
- B. Large items at the top, small items at the bottom
- C. Most important items at the top, least important items at the bottom
- D. Items are randomly arranged

**Đáp án:** C

**Giải thích:** Product Backlog sắp theo độ ưu tiên: quan trọng trên, ít quan trọng dưới.

## Câu 41

**Nội dung:** Which of the following best describes a key characteristic of Agile projects?

- A. Long planning phases with minimal feedback.
- B. Collaboration among team members throughout the project.
- C. Strict handoffs between different teams.
- D. A focus on detailed documentation before implementation.

**Đáp án:** B

**Giải thích:** Agile nhấn mạnh cộng tác liên tục giữa các thành viên trong suốt dự án.

## Câu 42

**Nội dung:** The key components of acceptance tests do not include:

- A. Demonstration steps
- B. Error conditions
- C. System-centric language
- D. Clear criteria

**Đáp án:** C

**Giải thích:** Acceptance test dùng ngôn ngữ nghiệp vụ (customer-centric), không dùng system-centric.

## Câu 43

**Nội dung:** An XP team is getting feedback more frequently than they can handle. What should they do?

- A. Slow down the frequency of feedback.
- B. Further increase the frequency and quantity of feedback
- C. Ignore the extra feedback.
- D. Work extra hours each day to address all of the feedback.

**Đáp án:** B

**Giải thích:** XP: feedback nhiều là tín hiệu tốt → tăng tiếp tần số/lượng feedback và giảm WIP để xử lý.

**Ghi chú:** Đáp án theo ảnh là B (tăng feedback); thực hành XP cũng yêu cầu giảm WIP để xử lý feedback.

## Câu 44

**Nội dung:** In Agile, what is the main purpose of task breakdown during Sprint Planning?

- A. To prioritize features
- B. To allocate tasks among managers
- C. To identify and estimate specific work needed to complete backlog items
- D. To predict the product release date

**Đáp án:** C

**Giải thích:** Task breakdown để xác định và ước lượng công việc cụ thể cho từng backlog item.

## Câu 45

**Nội dung:** In Scrum, when is the sprint backlog created?

- A. At the beginning of the project
- B. During the sprint planning meeting
- C. During the backlog refinement meeting
- D. Whenever needed

**Đáp án:** B

**Giải thích:** Sprint Backlog được tạo trong Sprint Planning.

## Câu 46

**Nội dung:** The Scrum approach to documentation is:

- A. Do no documentation because it is a waste of time
- B. Do the necessary documentation to support the development and use of the product
- C. Do sufficient documentation to prove you have done a good job
- D. Do more documentation than usual, because Agile is risky

**Đáp án:** B

**Giải thích:** Scrum làm tài liệu vừa đủ để phát triển và sử dụng sản phẩm.

## Câu 47

**Nội dung:** What are the three Cs of user stories in the Agile approach?

- A. Card, Conversation, Confirmation.
- B. Concept, Creation, Completion.
- C. Client, Communication, Criteria.
- D. Card, Criteria, Completion.

**Đáp án:** A

**Giải thích:** 3C của user story: Card, Conversation, Confirmation.

## Câu 48

**Nội dung:** Which of the following align with this principle: " Working software is the primary measure of progress."

- A. If a team has delivered 5 features out of 10 features (or stories), team has made progress (they are more than 0% done)
- B. If a team has written the requirements and done the design for 5 out of 10 stories, then the team has made some progress (they are more than 0% done)
- C. On a 10 month project, the team has been working for 5 months. Thus, the project is 50% complete.

**Đáp án:** A

**Giải thích:** "Working software" là thước đo tiến độ → chỉ tính phần đã deliver, không tính tài liệu/thiết kế.

## Câu 49

**Nội dung:** What does a Burndown Chart typically show during a Sprint?

- A. The cumulative work completed over time
- B. The list of new features proposed
- C. The remaining work versus time
- D. The number of unresolved bugs

**Đáp án:** C

**Giải thích:** Burndown chart = công việc còn lại so với thời gian.

## Câu 50

**Nội dung:** What is a key purpose of conducting a Sprint Retrospective in Scrum?

- A. To reflect on the sprint and identify improvements.
- B. To plan the next sprint.
- C. To discuss feedback from the product owner.
- D. To increase stakeholder engagement.

**Đáp án:** C

**Giải thích:** Ảnh đánh dấu C, nhưng theo Scrum mục đích chính của Retrospective là A (inspect & adapt) — cần verify.

**Ghi chú:** Đáp án trong ảnh là C; theo chuẩn Scrum mục đích chính là A — cần verify.
