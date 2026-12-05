# SWE201c - SP26 - FE

> FE — OCR from images — 2026-12-05T05:24:23.741Z

50 multiple-choice questions. Answers, solutions and notes are written in English.

## Question 1


**Question:** Which principle emphasizes increasing feedback loops to enhance product development?

- A. Defer Commitment
- B. Amplify Learning
- C. Eliminate Waste
- D. Build Quality In

**Answer:** B

**Explanation:** **B. Amplify Learning** — a Lean principle: shorten the feedback loop so the team learns sooner and repeats fewer mistakes.

## Question 2


**Question:** Which is not a core property of Kanban?

- A. Daily stand-up
- B. Limit work-in-progress
- C. Measure & Manage Flow
- D. Make Process Policies Explicit

**Answer:** A

**Explanation:** **A. Daily stand-up** — a Scrum/XP ceremony. Kanban's core properties are visualise the workflow, limit WIP, manage flow, make policies explicit, use feedback loops and improve collaboratively.

## Question 3


**Question:** In your current project, you have access to some intern development resources, which are not currently operating at full capacity. You also know that the testing timeline will be truncated, due to delays in critical-path module development. Which strategy should you employ?

- A. Allow the testing team to work without (or with quick-to-develop) drivers and stubs, and utilize the intern resources to aid testing once all critical-path development is complete
- B. Utilize the intern resources to design and develop drivers and stubs, while work continues on critical-path module development
- C. Allow the testing team to work without (or with quick-to-develop) drivers and stubs, while using intern resources to aid critical-path development
- D. Make no changes to the current project testing or development allocations, utilizing intern resources to create documentation.

**Answer:** B

**Explanation:** **B.** Spend the idle intern capacity on drivers and stubs so testing can start early, while the critical-path modules stay fully staffed — the test timeline is truncated, so the critical path cannot lose people.

## Question 4


**Question:** In the Unified Process, what does the milestone of "Lifecycle Architecture" mean?

- A. Agreement among stakeholders about the objectives of the project and to proceed with the project
- B. Agreement among the stakeholders about the technical approach
- C. Agreement among the stakeholders about the deployment of the system to actual users.

**Answer:** B

**Explanation:** **B.** "Lifecycle Architecture" is the Elaboration milestone: the vision is agreed and the architecture baseline is stable enough to plan the Construction phase.

## Question 5


**Question:** Which of the following is NOT an aspect of software design?

- A. Modularity
- B. Polymorphism
- C. Coupling
- D. Cohesion

**Answer:** B

**Explanation:** **B. Polymorphism** is an OO programming mechanism, not a design aspect. Software design covers architecture, subsystems/modules, interfaces and component detail, and data structures/algorithms.

## Question 6


**Question:** Which aspect of Stage-Gate ensures quality?

- A. Skip reviews
- B. Go/no-go at transitions
- C. Ignore risks
- D. No testing

**Answer:** B

**Explanation:** **B. Go/no-go at transitions** — a Stage-Gate reviews the deliverables at each phase boundary and decides whether the project may proceed.

## Question 7


**Question:** Trade-off of Incremental vs Waterfall?

- A. Slower feedback but easier mgmt
- B. Faster feedback but higher integration complexity
- C. Less flexible but adaptive
- D. Risk mgmt but costly

**Answer:** B

**Explanation:** **B.** An incremental model gives faster feedback (each increment is reviewed) but needs more integration work than a single waterfall delivery.

## Question 8


**Question:** Which of the following is NOT one of the seven principles of Lean software development?

- A. Eliminate Waste.
- B. Amplify Learning.
- C. Maximize Documentation
- D. Build Quality In.

**Answer:** C

**Explanation:** **C. Maximize Documentation** — the seven Lean principles are eliminate waste, amplify learning, decide late, deliver fast, empower the team, build quality in and optimise the whole.

## Question 9


**Question:** Which of the following is most preferred?

- A. Allowing one module to affect the program flow of another via the use of a flag (control coupling)
- B. Having more than one module rely on the same version of the RSS standard (external coupling)
- C. Allowing one module to affect the program flow of another via the use of a state message (message coupling)
- D. Having two modules rely on the same global information structure (common coupling)

**Answer:** C

**Explanation:** **C.** Message coupling is the most preferred: modules only exchange messages/state, so none of them reads or writes another module's internals.

## Question 10


**Question:** Which of the following are necessary before proper testing?

- A. inputs which cause issues
- B. inputs, expected output, and an oracle
- C. inputs, expected output, an oracle, and the actual output
- D. inputs and expected output

**Answer:** B

**Explanation:** **B.** A test case needs three things: inputs, the expected output, and an oracle that decides whether the observed output is correct.

## Question 11


**Question:** Which of the following is most preferred?

- A. Allowing one module to affect the program flow of another via the use of a flag (control coupling)
- B. Having more than one module rely on the same version of the RSS standard (external coupling)
- C. Allowing one module to affect the program flow of another via the use of a state message (message coupling)
- D. Having two modules rely on the same global information structure (common coupling)

**Answer:** C

**Explanation:** **C. Message coupling** — the loosest practical coupling: a module affects another only through messages/state, never through shared code or data internals.

## Question 12


**Question:** Which of the following is a mistake in code which has not yet been activated?

- A. Fault
- B. Effective error
- C. Latent error
- D. Failure

**Answer:** A

**Explanation:** **A. Fault** — a fault is a defect in the code that has not yet caused a failure because it has never been executed.

## Question 13


**Question:** It is possible for errors to remain undiscovered as long as the erroneous is never used

- A. component
- B. test data
- C. test case
- D. output

**Answer:** A

**Explanation:** **A. Component** — an error stays undiscovered as long as the erroneous component is never used by any executed path.

## Question 14


**Question:** Which of the following is NOT the benefits of the Unified Process?

- A. Supports quality and reuse by emphasizing on architecture
- B. Supports / encourages risk identification and mitigation
- C. Easy to understand and implement
- D. Flexible for handling change.
- E. Supports to incorporate other models in the process for e.g you can use Agile in construction phase.

**Answer:** C

**Explanation:** **C. Easy to understand and implement** is a waterfall advantage, not a Unified Process benefit. UP benefits are iterative development, risk-driven iterations, use-case driven requirements, architecture-centric design and continuous verification.

## Question 15


**Question:** A team divided the application they were building into 4 parts and planning to build one part at a time. To build each part, they are planning to go through the steps of requirements, design, implementation, test, and deployment. Also, they are planning to complete each part fully with high fidelity. By fidelity we mean the completeness of the features implemented in each part. Based on this information, what type of model do you suggest they use for their software development process?

- A. Iterative and Incremental
- B. Incremental
- C. Iterative

**Answer:** B

**Explanation:** **B. Incremental** — the product is built one part at a time, and every part goes through requirements, design, implementation and testing before the next one starts.

## Question 16


**Question:** What is the primary purpose of an attack tree?

- A. To list all possible software bugs.
- B. To organize attacks on a resource across various threats.
- C. To create a marketing strategy for security software.
- D. To document user feedback on security measures.

**Answer:** B

**Explanation:** **B.** An attack tree organises how a resource can be attacked across several threats, breaking the attacker's goal down into sub-goals and concrete attacks.

## Question 17


**Question:** Which elements are described in design pattern?

- A. Problem description
- B. Solution description
- C. Consequences
- D. All of the others

**Answer:** D

**Explanation:** **D. All of the others** — a design pattern describes its name and intent, the problem and context, the solution structure (participants, collaborations, consequences) and implementation trade-offs.

## Question 18


**Question:** Which Scrum event inspects increment and adapts backlog?

- A. Sprint Planning
- B. Daily Scrum
- C. Sprint Review
- D. Retrospective

**Answer:** C

**Explanation:** **C. Sprint Review** — the team and stakeholders inspect the increment and adapt the Product Backlog for the next sprint.

## Question 19


**Question:** What does instability measure in the context of coupling?

- A. The number of classes in a system.
- B. How external change affects a class.
- C. The speed of the program execution.
- D. The amount of data stored in a class.

**Answer:** B

**Explanation:** **B.** Instability I = Ce / (Ca + Ce) measures how much a class depends on others versus how many others depend on it, i.e. how much external change affects that class.

## Question 20


**Question:** Select the true statement:

- A. The goal of test selection is to find the maximum number of tests that can be successfully run.
- B. Randomly testing is the poorest form of testing.
- C. The developer of the code is the best person to test that code.
- D. Manually created tests can use randomly selected inputs to maximize defect finding.

**Answer:** D

**Explanation:** **D.** Manually designed tests can use randomly or systematically selected inputs to maximise the chance of exposing defects; exhaustive input testing is impossible.

## Question 21


**Question:** Which of the following statements about coupling are true?

- A. Coupling measures the strength of connections between components.
- B. Loose coupling makes it unlikely that changes will be propagated across components.
- C. Shared variables and control information leads to tight coupling.
- D. Loose coupling is partly achieved through message passing.
- E. All of the answers

**Answer:** E

**Explanation:** **E. All of the answers** — high coupling raises the impact of change, low coupling is preferred, and coupling measures the degree of interdependence between modules.

## Question 22


**Question:** Module A and B both rely on the same composite data structure. This is an example of what type of coupling?

- A. Medium control coupling
- B. Medium data structure coupling

**Answer:** B

**Explanation:** **B. Medium (data-structure) coupling** — both modules depend on the same composite data structure instead of simple parameters.

## Question 23


**Question:** Which of the following statements about coupling are true?

- A. Coupling measures the strength of connections between components.
- B. Loose coupling makes it unlikely that changes will be propagated across components.
- C. Shared variables and control information leads to tight coupling.
- D. Loose coupling is partly achieved through message passing.
- E. All of the answers

**Answer:** E

**Explanation:** **E. All of the answers** — the statements about coupling (direction, strength, impact of change) are all true.

## Question 24


**Question:** What is wrong with following user story? "I want the software to be easy to use."

- A. No valid user is identified.
- B. It is not testable
- C. It does not specify the user this story is written for.
- D. The story is not valuable.
- E. The story is very big.

**Answer:** B

**Explanation:** **B. It is not testable** — "easy to use" gives no measurable acceptance criteria, so no test can pass or fail it. A good story states who wants what and why.

**Note:** The source image says "Choose 2 answers" but only marks B; B is confirmed by SWE201C.

## Question 25


**Question:** Select the characteristics and pros of the Sashimi Model in software development.

- A. Allows overlapping phases
- B. Ensures strict phase completion
- C. Reduces testing time
- D. Focuses on continuous feedback

**Answer:** A

**Explanation:** **A. Allows overlapping phases** — in the Sashimi model the design/documentation of a slice can start before its predecessor is fully finished, which shortens the schedule.

## Question 26


**Question:** Which of the four aspects of modularity is defined as: How well modules work together.

- A. Coupling
- B. Cohesion
- C. Data Encapsulation
- D. Information Hiding

**Answer:** A

**Explanation:** **A. Coupling** — how well modules work together (their interdependence). Cohesion is how closely the parts inside one module belong together.

## Question 27


**Question:** What is the Agile Manifesto?

- A. A document that describes how to implement agile
- B. A document developed during agile planning
- C. A document developed for the customer
- D. A document that describes four highly valued concepts in agile

**Answer:** D

**Explanation:** **D.** The Agile Manifesto is the short document stating four values: individuals and interactions, working software, customer collaboration and responding to change, valued over their counterparts.

## Question 28


**Question:** Model selection is basedon

- A. Requirements
- B. Development team & users
- C. Project type & associated risk
- D. All of the answers

**Answer:** D

**Explanation:** **D. All of the answers** — model selection depends on project size, requirement stability and risk, team experience, and how much customer involvement is possible.

## Question 29


**Question:** The difference between subsystems and modules are:

- A. Subsystems can independently comprise the business logic by itself while modules can't.
- B. Subsystems can communicate with other subsystems while modules cannot communicate with other modules.
- C. All of the answers.

**Answer:** A

**Explanation:** **A.** A subsystem is a large, deployable part that can implement business logic by itself; a module is only a part of a system and cannot deliver business logic alone.

## Question 30


**Question:** What is a key reason for minimizing distractions while programming?

- A. It allows for more breaks.
- B. It helps maintain mental models
- C. It increases the number of lines of code written.
- D. It reduces the need for documentation.

**Answer:** B

**Explanation:** **B.** Fewer distractions keep the programmer's mental model of the code intact — that is why XP values a sustainable pace and pair programming.

## Question 31


**Question:** Which Agile deployment practice delivers frequently to production?

- A. Continuous Delivery
- B. Manual Cutover
- C. Parallel
- D. Big Bang

**Answer:** A

**Explanation:** **A. Continuous Delivery** — keep the product releasable at all times and ship small changes to production frequently.

## Question 32


**Question:** Parts of modules are together in the same file. This is an example of what type of cohesion?

- A. Procedural cohesion
- B. Logical association cohesion
- C. Temporal cohesion
- D. Coincidental cohesion

**Answer:** D

**Explanation:** **D. Coincidental cohesion** — parts that happen to sit in the same file/module but have no meaningful relationship (the weakest type of cohesion).

## Question 33


**Question:** The loosest type of coupling; components only communicate through parameters or message passing. This is an example of what type of coupling?

- A. Loose no coupling
- B. Loose data coupling
- C. Loose message coupling

**Answer:** C

**Explanation:** **C. Loose message coupling** — components communicate only through parameters or messages, so neither knows the other's internals.

## Question 34


**Question:** One challenge of adopting Agile compared to a predictive model is:

- A. Rigid early-phase requirements
- B. Higher up-front documentation
- C. Difficulty in stakeholder collaboration
- D. Delayed customer feedback

**Answer:** C

**Explanation:** **C. Difficulty in stakeholder collaboration** — Agile requires continuous customer/stakeholder involvement, which is hard when they are unavailable or the contract fixes scope up front.

## Question 35


**Question:** WRSPM stands for

- A. Wide, Requirement, Software, Planning and Model.
- B. World, Requirement, Specification, Program and Machine.
- C. None of the others

**Answer:** B

**Explanation:** **B.** WRSPM = World, Requirement, Specification, Program and Machine — the five views that relate the problem world to the machine that is built.

## Question 36


**Question:** What is usually plotted on the x-axis of the Sprint Burndown Chart?

- A. Days of the sprint
- B. Tasks
- C. Hours
- D. Team member names

**Answer:** A

**Explanation:** **A. Days of the sprint** — the sprint burndown's x-axis is time; the y-axis is the work remaining.

## Question 37


**Question:** Modules only share parameters. This is an example of what type of coupling?

- A. Loose data coupling
- B. Loose no coupling
- C. Loose message coupling

**Answer:** A

**Explanation:** **A. Loose data coupling** — modules exchange only simple data parameters, nothing more.

## Question 38


**Question:** Which one of the following statements/situations/conversations align with an agile mindset?

- A. A manager providing a status update to a customer says: “We are done with requirements and design so we are 50% done.
- B. Manager: “The customer is suggesting another change in feature X which is complete as per specification. They agree that it was built as we agreed upon but it lacks some functionality and will result in user frustration. Should we implement the change or not?” Developer: “Yes, if it does not fulfill user needs, we should make the change."
- C. A software vendor says to a client: "We must define exactly what the user needs and put that in agreement."
- D. A manager e-mails her team: “Meeting face to face just for a 15 minute discussion is inefficient, let us all just dial-in from our desk.

**Answer:** B

**Explanation:** **B.** The dialogue shows an Agile mindset: the customer's feedback is treated as valuable and the team is willing to change a feature that is already "complete" because it does not meet real user needs.

## Question 39


**Question:** What is a Sprint Burndown Chart?

- A. A sprint plan which is burned to celebrate successful completion of sprint.
- B. A chart showing the trend of work remaining across time in a sprint
- C. A chart showing the trend of work accomplished across time in a sprint
- D. A graph to measure human burnout effect due to fast pace of sprint

**Answer:** B

**Explanation:** **B.** A sprint burndown chart plots the work remaining over time inside a sprint and shows whether the team will reach the sprint goal.

**Note:** OCR merged option D into C; C restored as the burndown definition.

## Question 40


**Question:** In Scrum, how is Product Backlog Arranged?

- A. Into categories, P1, P2, P3 etc
- B. Large items at the top, small items at the bottom
- C. Most important items at the top, least important items at the bottom
- D. Items are randomly arranged

**Answer:** C

**Explanation:** **C.** The Product Backlog is ordered by value: the most important items at the top, the least important at the bottom, so the team always pulls the highest-value work first.

## Question 41


**Question:** Which of the following best describes a key characteristic of Agile projects?

- A. Long planning phases with minimal feedback.
- B. Collaboration among team members throughout the project.
- C. Strict handoffs between different teams.
- D. A focus on detailed documentation before implementation.

**Answer:** B

**Explanation:** **B.** Agile projects rely on collaboration among team members throughout the project, not on a single hand-off at the end.

## Question 42


**Question:** The key components of acceptance tests do not include:

- A. Demonstration steps
- B. Error conditions
- C. System-centric language
- D. Clear criteria

**Answer:** C

**Explanation:** **C. System-centric language** — acceptance tests should be written in the customer's business language (what the user does), not in UI/system terms.

## Question 43


**Question:** An XP team is getting feedback more frequently than they can handle. What should they do?

- A. Slow down the frequency of feedback.
- B. Further increase the frequency and quantity of feedback
- C. Ignore the extra feedback.
- D. Work extra hours each day to address all of the feedback.

**Answer:** B

**Explanation:** **B.** The source image marks B: keep the loop short and increase how often and how much feedback the team gets. XP also limits WIP so that feedback can actually be processed.

**Note:** Source image answer is B (increase feedback); XP practice also requires limiting WIP so the feedback can be acted on.

## Question 44


**Question:** In Agile, what is the main purpose of task breakdown during Sprint Planning?

- A. To prioritize features
- B. To allocate tasks among managers
- C. To identify and estimate specific work needed to complete backlog items
- D. To predict the product release date

**Answer:** C

**Explanation:** **C.** Task breakdown in Sprint Planning identifies the concrete work needed to finish the selected backlog items and estimates it, so the team knows what it is committing to.

## Question 45


**Question:** In Scrum, when is the sprint backlog created?

- A. At the beginning of the project
- B. During the sprint planning meeting
- C. During the backlog refinement meeting
- D. Whenever needed

**Answer:** B

**Explanation:** **B. During the Sprint Planning meeting** the team selects backlog items and derives the Sprint Backlog for the sprint.

## Question 46


**Question:** The Scrum approach to documentation is:

- A. Do no documentation because it is a waste of time
- B. Do the necessary documentation to support the development and use of the product
- C. Do sufficient documentation to prove you have done a good job
- D. Do more documentation than usual, because Agile is risky

**Answer:** B

**Explanation:** **B.** Scrum does "just enough" documentation: write the documentation needed to develop and use the product, instead of comprehensive up-front documentation.

## Question 47


**Question:** What are the three Cs of user stories in the Agile approach?

- A. Card, Conversation, Confirmation.
- B. Concept, Creation, Completion.
- C. Client, Communication, Criteria.
- D. Card, Criteria, Completion.

**Answer:** A

**Explanation:** **A. Card, Conversation, Confirmation** — the three Cs of a user story.

## Question 48


**Question:** Which of the following align with this principle: " Working software is the primary measure of progress."

- A. If a team has delivered 5 features out of 10 features (or stories), team has made progress (they are more than 0% done)
- B. If a team has written the requirements and done the design for 5 out of 10 stories, then the team has made some progress (they are more than 0% done)
- C. On a 10 month project, the team has been working for 5 months. Thus, the project is 50% complete.

**Answer:** A

**Explanation:** **A.** Working software is the primary measure of progress: delivering 5 of 10 features is real progress (well above 0%), unlike measuring the percentage of planned tasks or hours.

## Question 49


**Question:** What does a Burndown Chart typically show during a Sprint?

- A. The cumulative work completed over time
- B. The list of new features proposed
- C. The remaining work versus time
- D. The number of unresolved bugs

**Answer:** C

**Explanation:** **C. The remaining work versus time** — a burndown chart plots work left (y) against time (x).

## Question 50


**Question:** What is a key purpose of conducting a Sprint Retrospective in Scrum?

- A. To reflect on the sprint and identify improvements.
- B. To plan the next sprint.
- C. To discuss feedback from the product owner.
- D. To increase stakeholder engagement.

**Answer:** C

**Explanation:** **C.** The retrospective is where the team discusses the feedback it collected (including the Product Owner's) and agrees on concrete improvements for the next sprint.

**Note:** Source image answer is C; canonical Scrum wording is A (inspect how the team worked). Verify before the exam.
