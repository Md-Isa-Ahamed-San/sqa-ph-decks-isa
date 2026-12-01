# **SQA Fundamentals & Test Case Video & Slides List Design**

## Master Course Structure & Curriculum Overview

**Course Flow:** Learn the basics (Week 1\) → Plan and design tests (Week 1\) → Run tests and report bugs (Week 2\) → Check APIs, data and the browser (Week 3\) → Automate a little and use modern tools (Week 4\) → Do everything in a real project (Week 5\)

**Course Practice Environment (decide and prepare before recording):** Use one demo web application from Module 02 to Module 08 so students always know where they are. It should include:

* Login, registration and user profile pages, plus a simple e-commerce checkout flow (Modules 02, 03 and 07\)  
* A hidden list of seeded bugs, revealed to students from Module 03 (Modules 03 and 04\)  
* A REST API with documentation and a test account (Module 05\)  
* A read-only database with sample data that students can query (Module 06\)  
* A frontend that Playwright can run against (Modules 07 and 08\)

Module 09 uses a larger project application, and Module 10 uses a new application the students have not seen before. Each should also have a login, an API and a database.

# **Week 1: SQA Fundamentals & Test Case Design**

## **Module 01: Software Quality Assurance Fundamentals & Agile Testing — Master Video & Slide Deck Plan**

**Module Flow:** What QA is → How software is built → How teams work in sprints → How testing is organized → Levels and approaches of testing → Types of testing

### **Module Overview & Video Summary Table**

| Video \# | Topic Title | Core Focus | Key Deliverable |
| :---- | :---- | :---- | :---- |
| **Video 01** | SQA Foundations: Mindset, Career & Junior QA Daily Life | QA vs QC vs Testing, QA mindset, career path, day in the life | SQA Career & Mindset Overview |
| **Video 02** | SDLC Models: Waterfall, V-Model & Iterative | How software is built, QA involvement in each model | SDLC Comparison Sheet |
| **Video 03** | Agile & Scrum: QA's Role in Modern Sprints | Agile principles, Scrum roles and ceremonies, user stories | Agile QA Workflow Sheet |
| **Video 04** | STLC, Test Deliverables & Basic Test Planning | STLC phases, entry/exit criteria, test deliverables, simple test plan | STLC Workflow Diagram & Sample Test Plan |
| **Video 05** | Testing Levels & Box Approaches | Unit, Integration, System, UAT, Alpha/Beta, black-box, white-box, gray-box | Testing Levels & Approaches Guide |
| **Video 06** | Testing Types & Manual vs Automation | Functional and non-functional types, manual vs automation | Testing Types Cheat Sheet |

### **Detailed Breakdown for Videos 01–06**

**Video 01: SQA Foundations: Mindset, Career & Junior QA Daily Life**

* What is Quality Assurance, Quality Control and Testing (QA vs QC vs Testing)  
* The SQA mindset: critical thinking, curiosity and attention to detail  
* Career path in SQA: Junior QA to Lead & Architect  
* A day in the life of a Junior QA Engineer  
* **Walkthrough:** Look at a sample web page and list 5 things that could go wrong

**Video 02: SDLC Models: Waterfall, V-Model & Iterative**

* Software Development Life Cycle (SDLC) overview and phases  
* Waterfall model: pros, cons and QA involvement  
* V-Model (Verification and Validation)  
* Iterative and incremental models vs traditional models  
* **Walkthrough:** Fill in a comparison table of the three models

**Video 03: Agile & Scrum: QA's Role in Modern Sprints**

* Agile principles and the Agile Manifesto for testers  
* Scrum framework: roles, artifacts and ceremonies  
* User stories, story points and acceptance criteria  
* QA activities in Sprint Planning, Refinement, Daily Standup and Retrospective  
* **Walkthrough:** Walk through one sample sprint and write the QA task for each ceremony

**Video 04: STLC, Test Deliverables & Basic Test Planning**

* Software Testing Life Cycle (STLC) phases  
* Entry and exit criteria for each phase  
* Key deliverables: Test Plan, Test Strategy, Test Cases, Bug Reports, Summary Reports  
* Traceability Matrix (RTM) basics  
* High-level test planning and estimation  
* **Walkthrough:** Draw the STLC workflow and prepare a basic test plan for a sample web application

**Video 05: Testing Levels & Box Approaches**

* Levels of testing: Unit, Integration, System and User Acceptance Testing (UAT)  
* Alpha and Beta testing  
* Black-box testing: concepts and focus  
* White-box and gray-box testing: differences and use cases  
* **Walkthrough:** Label 8 sample testing activities with the right level and box approach

**Video 06: Testing Types & Manual vs Automation**

* Functional testing types: Smoke, Sanity, Regression, Retesting  
* Non-functional testing types: Performance, Security, Usability, Compatibility  
* Manual vs Automation testing: what each is and why beginners start with manual  
* Choosing the right testing type for a feature  
* **Walkthrough:** Match 10 sample features to the right testing type

**Practical:** Understand the complete QA workflow of a sample web application and prepare a basic testing plan.

## **Module 02: Test Analysis & Test Case Design Techniques — Master Video & Slide Deck Plan**

**Module Flow:** Understand requirements → Find test scenarios → Write test cases → Design smarter test data → Handle complex logic → Speed up with AI and verify

### **Module Overview & Video Summary Table**

| Video \# | Topic Title | Core Focus | Key Deliverable |
| :---- | :---- | :---- | :---- |
| **Video 01** | Requirements Analysis & User Stories | Reading requirements, acceptance criteria, Given-When-Then | Requirement Analysis Notes |
| **Video 02** | Test Scenario Identification | Scenario vs test case, deriving scenarios from requirements | Test Scenario Matrix |
| **Video 03** | Writing Test Cases: Standard Template, Priority & Traceability | Test case structure, positive/negative cases, priority, RTM | Standard Test Case Suite |
| **Video 04** | Equivalence Partitioning & Boundary Value Analysis | EP, BVA, input field testing | EP & BVA Test Cases |
| **Video 05** | Decision Table & State Transition Testing | Multi-condition logic, states and transitions | Decision Table & State Diagram |
| **Video 06** | AI-Assisted Test Case Generation & Human Verification | Prompt engineering, hallucination control, QA review | AI-Generated & Verified Test Suite |

### **Detailed Breakdown for Videos 01–06**

**Video 01: Requirements Analysis & User Stories**

* Introduction to requirements analysis in SQA  
* Reading requirement documents: finding unclear or missing details  
* Analyzing user stories and acceptance criteria (Given-When-Then)  
* **Walkthrough:** Read a sample user story and list 5 questions you would ask the team

**Video 02: Test Scenario Identification**

* Test Scenario vs Test Case: key differences  
* Deriving test scenarios from requirement documents  
* Organizing scenarios into a matrix  
* **Walkthrough:** Build a Test Scenario Matrix for an E-Commerce Checkout

**Video 03: Writing Test Cases: Standard Template, Priority & Traceability**

* Anatomy of a professional test case  
* Essential attributes: ID, Title, Preconditions, Test Data, Steps, Expected Result  
* Positive vs negative test cases with best practices  
* Setting priority based on business impact and likelihood  
* Test case maintenance and Traceability Matrix (RTM)  
* **Walkthrough:** Write test cases for User Registration and Login in Google Sheets

**Video 04: Equivalence Partitioning & Boundary Value Analysis**

* Overview of black-box test design techniques  
* Equivalence Partitioning (EP): valid and invalid classes  
* Boundary Value Analysis (BVA): 2-point and 3-point values  
* Combining EP and BVA for better coverage  
* **Walkthrough:** Apply EP and BVA to Age, Amount and Password Length fields

**Video 05: Decision Table & State Transition Testing**

* When simple test cases are not enough: multiple conditions  
* Building decision tables: conditions, actions and rules  
* State transition basics: states, inputs, transitions and outputs  
* **Walkthrough:** Build a decision table for discount logic and a state diagram for order status

**Video 06: AI-Assisted Test Case Generation & Human Verification**

* Role of generative AI in modern SQA workflows  
* Prompt engineering for QA: feeding user stories and acceptance criteria  
* Spotting AI hallucinations, edge cases and blind spots  
* Human-in-the-loop verification steps  
* **Walkthrough:** Generate a test suite with AI and refine it to a production-ready standard

**Practical:** Create 20–25 test cases for a Login, Registration and User Profile system using standard techniques and AI-assisted generation with human verification.

# **Week 2: Manual Testing & Bug Reporting**

## **Module 03: Manual Testing for Web Applications — Master Video & Slide Deck Plan**

**Module Flow:** Run your first test case → Test forms → Test login → Test navigation and different browsers → Check builds quickly and after fixes → Explore freely and check usability

### **Module Overview & Video Summary Table**

| Video \# | Topic Title | Core Focus | Key Deliverable |
| :---- | :---- | :---- | :---- |
| **Video 01** | Manual Testing Basics: How to Execute a Test Case | Test environment, test data, running steps, recording results | First Executed Test Cases (Pass/Fail) |
| **Video 02** | UI & Form Validation Testing | Input validation, error messages, field behavior | Form Validation Test Report |
| **Video 03** | Login, Registration & Authentication Testing | Valid/invalid login, duplicate accounts, session behavior | Authentication Test Results |
| **Video 04** | Navigation, Links, Cross-Browser & Responsive Testing | Menus, links, back/refresh behavior, browsers, screen sizes | Navigation & Compatibility Checklist |
| **Video 05** | Smoke, Sanity, Regression & Retesting in Practice | Quick build checks, retesting a fix, regression checks | Smoke & Regression Checklist |
| **Video 06** | Exploratory, Usability & Accessibility Testing | Exploratory sessions, usability checks, accessibility checks | Exploratory Session Log & Usability Checklist |

### **Detailed Breakdown for Videos 01–06**

**Video 01: Manual Testing Basics: How to Execute a Test Case**

* What manual testing is and how a tester works with the app  
* Preparing the test environment and test data  
* Running a test case step by step and comparing expected vs actual result  
* Recording results: Pass, Fail or Blocked  
* **Walkthrough:** Run 5 test cases from Module 02 on the demo app

**Video 02: UI & Form Validation Testing**

* UI testing basics: layout, labels, buttons and alignment  
* Form validation: empty fields, invalid input, long text, spaces and special characters  
* Checking error messages and field behavior  
* **Walkthrough:** Test the registration form and record the results

**Video 03: Login, Registration & Authentication Testing**

* Valid and invalid login scenarios  
* Registration testing: duplicate email, weak password, required fields  
* Password masking, logout and session behavior  
* **Walkthrough:** Run the login and registration test cases and note any failures

**Video 04: Navigation, Links, Cross-Browser & Responsive Testing**

* Testing menus, links and buttons  
* Broken links and error pages  
* Back, forward and refresh behavior  
* Cross-browser testing (Chrome, Firefox, Edge)  
* Responsive testing on different screen sizes  
* **Walkthrough:** Click through the demo app, then repeat the key pages in two browsers and at a phone-size screen

**Video 05: Smoke, Sanity, Regression & Retesting in Practice**

* Smoke testing a new build  
* Sanity testing after a small change  
* Retesting vs regression testing using one bug as an example  
* **Walkthrough:** Build a 10-item smoke checklist and run it on a "new build"

**Video 06: Exploratory, Usability & Accessibility Testing**

* Exploratory testing: charters and timeboxed sessions  
* Usability quick checks: is the app easy to understand and use  
* Accessibility quick checks: keyboard navigation, contrast, alt text  
* Noticing slow pages and loading problems (no tools needed)  
* **Walkthrough:** Run a 15-minute exploratory session and log your findings

**Practical:** Perform functional and exploratory testing on the course demo application and identify actual or seeded defects.

## **Module 04: Bug Reporting, Test Documentation & Jira — Master Video & Slide Deck Plan**

**Module Flow:** Understand bugs → Write a good report → Add proof → Track in Jira → Summarize the testing

### **Module Overview & Video Summary Table**

| Video \# | Topic Title | Core Focus | Key Deliverable |
| :---- | :---- | :---- | :---- |
| **Video 01** | Bugs, Defects & the Bug Life Cycle | What a bug is, life cycle stages | Bug Life Cycle Diagram |
| **Video 02** | Severity vs Priority & Writing Effective Bug Reports | Severity, priority, steps to reproduce, expected vs actual | Professional Bug Report |
| **Video 03** | Evidence Collection: Screenshots & Screen Recordings | Capturing proof, reproducing bugs reliably | Bug Evidence Pack |
| **Video 04** | Jira for QA: Bug Creation, Tracking & Closure | Project setup, workflow, assignment, retesting, closure | Jira Project with Tracked Bugs |
| **Video 05** | Test Execution & Test Summary Reporting | Execution report, summary report, AI-assisted review | Test Summary Report |

### **Detailed Breakdown for Videos 01–05**

**Video 01: Bugs, Defects & the Bug Life Cycle**

* Software bugs, defects and failures: simple definitions  
* Bug life cycle: New, Assigned, Fixed, Retest, Closed, Reopened  
* **Walkthrough:** Draw the bug life cycle and follow one sample bug through it

**Video 02: Severity vs Priority & Writing Effective Bug Reports**

* Severity vs priority with real examples  
* Parts of a good bug report: title, environment, steps to reproduce, expected vs actual result  
* Common mistakes in bug reports  
* **Walkthrough:** Turn a bug from Module 03 into a professional bug report

**Video 03: Evidence Collection: Screenshots & Screen Recordings**

* Taking clear screenshots and marking the problem  
* Recording the screen for hard-to-describe bugs  
* Making a bug easy to reproduce for developers  
* **Walkthrough:** Capture evidence for 3 bugs and attach it to your reports

**Video 04: Jira for QA: Bug Creation, Tracking & Closure**

* Jira project setup  
* Creating a bug and attaching evidence  
* Jira workflow: assignment, status changes, retesting and closure  
* **Walkthrough:** Create 5 bugs in Jira and move them through the workflow

**Video 05: Test Execution & Test Summary Reporting**

* Test execution report: what to track  
* Writing a test summary report: pass/fail counts, open bugs, conclusion  
* AI-assisted bug report and documentation review  
* **Walkthrough:** Prepare a test summary report from your Module 03 results and Jira bugs

**Practical:** Prepare professional bug reports and manage defects using Jira.

# **Week 3: API Testing, SQL & Technical Debugging**

## **Module 05: API Testing with Postman — Master Video & Slide Deck Plan**

**Module Flow:** What an API is → Send requests → Read responses and errors → Organize and design API tests → Check responses and use AI

### **Module Overview & Video Summary Table**

| Video \# | Topic Title | Core Focus | Key Deliverable |
| :---- | :---- | :---- | :---- |
| **Video 01** | API & REST Basics | What an API is, client-server, REST, JSON | API Basics Cheat Sheet |
| **Video 02** | HTTP Methods, Requests & Responses in Postman | GET, POST, PUT, PATCH, DELETE, headers, body | First Postman Requests |
| **Video 03** | Status Codes, Authentication Basics & API Error Investigation | Status codes, tokens, API keys, reading errors | API Error Investigation Notes |
| **Video 04** | Postman Collections, Environments & API Test Cases | Collections, variables, positive/negative/boundary tests | API Test Case Collection |
| **Video 05** | Response Checks & AI-Assisted API Testing | Response validation, copy-and-paste checks, AI test generation | Documented API Testing Collection |

### **Detailed Breakdown for Videos 01–05**

**Video 01: API & REST Basics**

* What is an API and why testers care  
* Client, server, request and response  
* REST API fundamentals and JSON format  
* **Walkthrough:** Read a sample JSON response and list its fields

**Video 02: HTTP Methods, Requests & Responses in Postman**

* HTTP methods: GET, POST, PUT, PATCH, DELETE  
* Request parts: URL, headers and body  
* Reading the response in Postman  
* **Walkthrough:** Send all five request types to the demo app's API and read the responses

**Video 03: Status Codes, Authentication Basics & API Error Investigation**

* HTTP status codes: 2xx, 4xx and 5xx  
* API authentication basics: tokens and API keys  
* Investigating API errors using status codes and response messages  
* **Walkthrough:** Trigger a 401 and a 404 error on purpose and explain why they happened

**Video 04: Postman Collections, Environments & API Test Cases**

* Postman collections: organizing requests  
* Environments and variables  
* Positive, negative and boundary testing for APIs  
* **Walkthrough:** Build a collection with positive and negative test requests for the login API

**Video 05: Response Checks & AI-Assisted API Testing**

* Response validation: status code, response body and fields  
* Simple checks in Postman using ready-made copy-and-paste snippets  
* AI-assisted API test case generation and result verification  
* **Walkthrough:** Add checks to your collection and document the results

**Practical:** Test the demo application's REST API using Postman and prepare a documented API Testing Collection.

## **Module 06: SQL Basics & Browser DevTools — Master Video & Slide Deck Plan**

**Module Flow:** Understand databases → Read data → Summarize and combine data → Inspect the browser → Collect technical evidence

### **Module Overview & Video Summary Table**

| Video \# | Topic Title | Core Focus | Key Deliverable |
| :---- | :---- | :---- | :---- |
| **Video 01** | Database & SQL Basics: Tables, SELECT & WHERE | Tables, rows, columns, reading and filtering data | SQL Practice Sheet |
| **Video 02** | Sorting & Summarizing Data: ORDER BY, LIMIT, COUNT & GROUP BY | Sorting, limiting, counting, grouping | SQL Query Cheat Sheet |
| **Video 03** | JOIN & Verifying App Data with SQL | Combining tables, checking data created through the app | Data Verification Query Set |
| **Video 04** | Browser DevTools: Elements & Console | Inspecting the page, reading console errors | DevTools Inspection Notes |
| **Video 05** | DevTools Network, Cookies & Storage: Technical Evidence | Network requests, cookies, sessions, evidence collection | DevTools Investigation Report |

### **Detailed Breakdown for Videos 01–05**

**Video 01: Database & SQL Basics: Tables, SELECT & WHERE**

* Database fundamentals: tables, rows, columns and simple relationships  
* SELECT: reading data  
* WHERE: filtering data  
* **Walkthrough:** Write 10 basic queries on the demo app's database

**Video 02: Sorting & Summarizing Data: ORDER BY, LIMIT, COUNT & GROUP BY**

* ORDER BY and LIMIT  
* COUNT and simple aggregate functions  
* GROUP BY with simple examples  
* **Walkthrough:** Answer 8 questions about the sample data using these queries

**Video 03: JOIN & Verifying App Data with SQL**

* JOIN: combining two tables  
* Verifying application data: register a user in the app, then check the saved row with SQL  
* **Walkthrough:** Write queries to verify data created through the app

**Video 04: Browser DevTools: Elements & Console**

* Opening Chrome DevTools  
* Elements tab: inspecting and temporarily changing the page  
* Console tab: reading JavaScript errors  
* **Walkthrough:** Find an error in the Console and note what caused it

**Video 05: DevTools Network, Cookies & Storage: Technical Evidence**

* Network tab: HTTP request and response debugging  
* Cookies, sessions and browser storage  
* Common web errors and what they mean  
* Collecting technical evidence for bug reports  
* **Walkthrough:** Find and document a website issue using DevTools

**Practical:** Validate application data with SQL and investigate website issues using Browser DevTools.

# **Week 4: Test Automation Basics & Modern QA Workflow**

## **Module 07: Test Automation Fundamentals with Playwright — Master Video & Slide Deck Plan**

**Module Flow:** Why automate → Set up Playwright → Record a login test → Add a form test, run and read reports

### **Module Overview & Video Summary Table**

| Video \# | Topic Title | Core Focus | Key Deliverable |
| :---- | :---- | :---- | :---- |
| **Video 01** | Why Automate? Manual vs Automation & the Test Pyramid | Benefits, misconceptions, when to automate | Automation Decision Guide |
| **Video 02** | Playwright Installation & Project Walkthrough | Environment setup, running the sample test | Working Playwright Setup |
| **Video 03** | Recording Your First Test: Login Flow | Playwright recorder, reading generated code | Recorded Login Test |
| **Video 04** | Form Validation Test, Running, Debugging & Reports | Basic assertions, test runs, HTML report | Login & Form Tests with Report |

### **Detailed Breakdown for Videos 01–04**

**Video 01: Why Automate? Manual vs Automation & the Test Pyramid**

* What is test automation: benefits, misconceptions and ROI  
* When to automate vs when to test manually  
* The Test Automation Pyramid (Unit, API/Integration, UI)  
* Transitioning from manual to automation testing  
* **Walkthrough:** Look at 10 test cases and decide which ones to automate

**Video 02: Playwright Installation & Project Walkthrough**

* Installing Node.js and Playwright  
* What is inside a Playwright project (simple tour)  
* Running the sample test  
* **Walkthrough:** Install Playwright and run the sample test

**Video 03: Recording Your First Test: Login Flow**

* Recording a test with the Playwright recorder (codegen)  
* Reading the generated code: locators and actions explained simply  
* Running the recorded login test  
* **Walkthrough:** Record and run a login test for the demo application

**Video 04: Form Validation Test, Running, Debugging & Reports**

* Adding a simple assertion (checking text or page result)  
* Recording a form validation test  
* Running tests, debugging and reading the HTML report  
* **Walkthrough:** Run both tests and open the report

**Practical:** Record and run a login test and a form validation test using Playwright.

## **Module 08: GitHub, CI/CD Overview & AI-Assisted QA — Master Video & Slide Deck Plan**

**Module Flow:** Learn Git → Upload your project → See how tests run automatically → Use AI safely

### **Module Overview & Video Summary Table**

| Video \# | Topic Title | Core Focus | Key Deliverable |
| :---- | :---- | :---- | :---- |
| **Video 01** | Git & GitHub Basics for QA | Repository, commit, push, pull | First GitHub Repository |
| **Video 02** | Uploading & Managing Your Playwright Project | Version control for test scripts | Playwright Project on GitHub |
| **Video 03** | CI/CD & GitHub Actions Overview | How tests run automatically (watch-only demo) | CI/CD Workflow Diagram |
| **Video 04** | AI-Assisted QA: Bug Analysis, Test Data & Safe Use | AI for bug analysis and test data, validating AI output, data privacy | AI QA Prompt Pack |

### **Detailed Breakdown for Videos 01–04**

**Video 01: Git & GitHub Basics for QA**

* What is Git and GitHub, and why QA engineers use them  
* Repository, commit, push and pull in simple terms  
* **Walkthrough:** Create a repository and make your first commit

**Video 02: Uploading & Managing Your Playwright Project**

* Preparing a Playwright project for upload (what to include and ignore)  
* Pushing the project to GitHub  
* Updating test scripts and saving changes with commits  
* **Walkthrough:** Upload your Playwright project to GitHub

**Video 03: CI/CD & GitHub Actions Overview**

* CI/CD fundamentals in simple terms  
* The automated testing workflow  
* GitHub Actions: how a test run starts on every push (watch-only demo)  
* **Walkthrough:** Draw a CI/CD workflow diagram for your project

**Video 04: AI-Assisted QA: Bug Analysis, Test Data & Safe Use**

* AI-assisted bug analysis  
* AI-assisted test data creation  
* Validating AI-generated output and controlling hallucinations  
* Modern QA collaboration, documentation and data privacy  
* **Walkthrough:** Create a personal prompt pack and verify the AI output against real app behavior

**Practical:** Upload a Playwright testing project to GitHub and review AI-generated test cases.

# **Week 5: Real-World QA Project & Job Readiness**

## **Module 09: End-to-End QA Project Preparation & Execution — Master Video & Slide Deck Plan**

**Module Flow:** Plan the project → Write test cases → Run manual tests → Run API, SQL and DevTools checks → Report bugs and summarize

### **Module Overview & Video Summary Table**

| Video \# | Topic Title | Core Focus | Key Deliverable |
| :---- | :---- | :---- | :---- |
| **Video 01** | Project Kickoff: Requirements & Test Plan | Understanding requirements, scope, test plan | QA Test Plan |
| **Video 02** | Test Scenarios & Test Cases for the Project | Scenarios, test cases, priority | Project Test Case Suite |
| **Video 03** | Manual Execution: Functional, UI & Regression Testing | Running test cases, recording results | Execution Results Sheet |
| **Video 04** | API, SQL & DevTools Testing | Postman checks, SQL validation, browser evidence | Technical Evidence Pack |
| **Video 05** | Bug Reporting, Retesting & QA Summary | Jira bugs, retesting, test summary, documentation | QA Documentation Package |

### **Detailed Breakdown for Videos 01–05**

**Video 01: Project Kickoff: Requirements & Test Plan**

* Understanding real-world software requirements  
* Defining scope: what to test and what not to test  
* Preparing a complete QA test plan  
* **Walkthrough:** Write the test plan for the project application

**Video 02: Test Scenarios & Test Cases for the Project**

* Creating test scenarios from requirements  
* Writing test cases with the standard template  
* Setting priorities and linking to requirements  
* **Walkthrough:** Create the test case suite for the project

**Video 03: Manual Execution: Functional, UI & Regression Testing**

* Functional and UI testing execution  
* Regression testing after changes  
* Recording results and noting failures  
* **Walkthrough:** Execute your test cases and mark every result

**Video 04: API, SQL & DevTools Testing**

* API testing with Postman  
* Database validation using SQL  
* Browser debugging and technical evidence collection  
* **Walkthrough:** Run API, SQL and DevTools checks on the project and save the evidence

**Video 05: Bug Reporting, Retesting & QA Summary**

* Bug reporting and Jira tracking  
* Retesting fixed bugs  
* QA test summary and project documentation  
* **Walkthrough:** Log bugs in Jira, retest them and write the final test summary

**Practical:** Perform end-to-end QA testing of the project application and prepare a complete QA documentation package.

## **Module 10: SQA Capstone & Final Assessment — Master Video & Slide Deck Plan**

**Module Flow:** Understand the capstone → Review your plan → Test independently and build the portfolio → Present and practice for interviews

### **Module Overview & Video Summary Table**

| Video \# | Topic Title | Core Focus | Key Deliverable |
| :---- | :---- | :---- | :---- |
| **Video 01** | Capstone Brief & Scope | Capstone requirements, scope, portfolio structure | Capstone Plan & Portfolio Template |
| **Video 02** | Final Test Plan & Test Case Review | Reviewing and improving your plan and test cases | Reviewed Test Plan & Test Suite |
| **Video 03** | Independent Testing & Portfolio Assembly | Manual, API, SQL and Jira work, AI-assisted improvement | QA Portfolio Draft |
| **Video 04** | Presentation, Technical Assessment & Mock Interview | Presenting your project, common junior QA questions | Final QA Portfolio & Interview Readiness |

### **Detailed Breakdown for Videos 01–04**

**Video 01: Capstone Brief & Scope**

* Final QA capstone brief and project scope  
* What the portfolio must include and how to organize it  
* **Walkthrough:** Create your capstone folder and portfolio template

**Video 02: Final Test Plan & Test Case Review**

* Checking your test plan against the requirements  
* Reviewing test cases for gaps, duplicates and unclear steps  
* **Walkthrough:** Review and improve your own test suite using a review checklist

**Video 03: Independent Testing & Portfolio Assembly**

* Independent manual testing and defect identification  
* API testing and SQL validation for the capstone  
* Jira bug tracking and test execution reports  
* AI-assisted test improvement and human verification  
* **Walkthrough:** Collect your results into the portfolio draft

**Video 04: Presentation, Technical Assessment & Mock Interview**

* Final portfolio checklist: Test Plan, Test Cases, Bug Reports, Jira Evidence, API Results, SQL Validation  
* How to present your QA project  
* Technical assessment and mock interview practice  
* **Walkthrough:** Present your project in 5 minutes and answer common junior QA questions

**Final Project:** Test a complete web application and submit a professional QA portfolio containing Test Plan, Test Cases, Bug Reports, Jira Evidence, API Results and SQL Validation. Basic Playwright scripts are optional.

## **Bonus: Module 11 — Advanced Topics (Optional)**

### **Module 11: Database Integrity & Deeper Automation — Master Video & Slide Deck Plan**

**Module Flow:** Understand data integrity → Write integrity checks → Build a structured Playwright project → Automate smoke and regression tests

#### **Module Overview & Video Summary Table**

| Video \# | Topic Title | Core Focus | Key Deliverable |
| :---- | :---- | :---- | :---- |
| **Video 01** | Database Integrity Basics | Keys, constraints, duplicates, orphan records | DB Integrity Checklist |
| **Video 02** | Writing Integrity Checks for Real Scenarios | Cross-table validation for registration, orders, profiles | Integrity Query Set |
| **Video 03** | Deeper Playwright: Project Structure, Locators & Assertions | Organizing tests, advanced locators and assertions | Structured Playwright Project |
| **Video 04** | Smoke & Regression Automation, CI Runs & AI Copilot | Automated suites, GitHub Actions runs, AI Copilot for Playwright and Postman | Automated Smoke & Regression Suite |

#### **Detailed Breakdown for Videos 01–04**

**Video 01: Database Integrity Basics**

* Data integrity concepts: primary keys, foreign keys and constraints  
* Duplicate records and orphan records  
* **Walkthrough:** Spot integrity problems in a sample database

**Video 02: Writing Integrity Checks for Real Scenarios**

* Validating data across related tables  
* Database testing scenarios for registration, orders and profiles  
* **Walkthrough:** Write integrity checks for a sample application

**Video 03: Deeper Playwright: Project Structure, Locators & Assertions**

* Playwright project structure and test runner  
* Better locators and element interaction  
* Stronger assertions  
* **Walkthrough:** Reorganize your tests into a clean project structure

**Video 04: Smoke & Regression Automation, CI Runs & AI Copilot**

* Basic smoke and regression test automation  
* Running tests with GitHub Actions  
* AI Copilot for Playwright and Postman  
* **Walkthrough:** Automate a smoke suite and run it in GitHub Actions

**Practical:** Build an automated smoke and regression suite and validate data integrity for a sample application.

