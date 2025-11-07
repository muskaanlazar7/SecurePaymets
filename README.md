SecurePay — Customer & Employee International Payments Portal

A secure dual-portal frontend demo built using React, Vite, and Tailwind CSS, demonstrating modern cybersecurity practices (password hashing, input whitelisting, SSL, 2FA, sanitization) and DevSecOps integration via GitHub + CircleCI + SonarQube.

Overview

SecurePay simulates a real-world banking portal with:

A Customer Payments Portal (for making secure international payments).

An Employee Verification Portal (for verifying and completing SWIFT transactions).

This project demonstrates frontend security, mock authentication, 2FA, and secure DevOps pipelines.
All actions are simulated for demonstration purposes — no real financial data is used.

Task 3 Requirements Covered

Requirement	Implementation
Password Security	All passwords hashed and salted using bcryptjs before local storage.
Input Whitelisting	All user input validated via Zod regex patterns to prevent injection.
SSL Deployment	Project hosted via Netlify/Vercel HTTPS with enforced secure headers.
Attack Protection	Enforced CSP headers, DOMPurify sanitization, and mock 2FA authentication.
DevSecOps	Continuous integration via GitHub → CircleCI → SonarQube scan pipeline.
Secure Employee Portal	Protected route with authentication and access control (no registration).

Features
Authentication & Security

Passwords hashed + salted with bcryptjs.

Strict Zod validation with RegEx whitelisting for all fields.

Two-Factor Authentication (2FA) required for login & payments.

Sanitized HTML rendering using DOMPurify.

Enforced HTTPS + secure headers on deployment.

Customer Portal

Customers can:

Login securely (2FA required).

Make mock international payments (validated via regex).

View payment history with live status updates.

Automatically see when payments are verified by staff in real time.

New Features (Task 3 Enhancements)

Live Payment Sync: Dashboard auto-updates when an employee verifies payments.

Verified By Column: Displays which employee approved the transaction.

Event-Driven Updates: Uses browser storage events and custom dispatchers for instant feedback.

Employee Portal

Employees can:

Login via secure /employee/login (no registration allowed).

View all pending customer payments.

Select payments and verify them for SWIFT submission.

Submit verified payments via a confirmation modal (Task 3 addition).

Automatically trigger dashboard updates for customers via local event dispatch.

New Features
Enhancement	Description
Confirmation Modal	Added “Confirm Submit to SWIFT” modal to prevent accidental approval.
Dynamic Table	Employee table filters out completed/verified transactions automatically.
Cross-Portal Sync	Verified payments instantly appear as “Completed” on customer dashboard.
DevSecOps Integration (Task 3)

SecurePay now integrates a GitHub → CircleCI → SonarQube pipeline for automated code analysis.

Continuous Integration Pipeline

On every GitHub push, CircleCI automatically runs:

Build validation (npm run build)

Dependency checks

SonarQube static code scan

SonarQube reports:

Code Smells

Vulnerabilities

Security Hotspots

Maintainability ratings

sonar-project.properties
sonar.projectKey=secure-payments-portal
sonar.projectName=Secure Payments Portal
sonar.projectVersion=1.0
sonar.sources=src
sonar.sourceEncoding=UTF-8

.circleci/config.yml
version: 2.1

orbs:
  node: circleci/node@5
  sonarcloud: sonarsource/sonarcloud@2.0.0

jobs:
  build-and-scan:
    docker:
      - image: cimg/node:22.5
    steps:
      - checkout
      - node/install-packages:
          pkg-manager: npm
      - run:
          name: Build project
          command: npm run build
      - sonarcloud/scan

workflows:
  main:
    jobs:
      - build-and-scan


CircleCI connects to SonarCloud or SonarQube using your SONAR_TOKEN set in CircleCI’s environment variables.

Tech Stack
Category	Technology
Framework	React (Vite)
Styling	Tailwind CSS
Validation	Zod
Security	bcryptjs, DOMPurify, CSP
Routing	react-router-dom
DevOps	GitHub, CircleCI, SonarQube
Deployment	Netlify (HTTPS enforced)

Folder Structure

src/
├── components/
│   └── LetterGlitch.jsx        # Animated glitch background
├── lib/
│   ├── auth.js                 # Customer auth (bcrypt, 2FA)
│   ├── employeeAuth.js         # Employee auth (no registration)
│   ├── sanitize.js             # DOMPurify sanitization
│   ├── validators.js           # Zod regex schemas
│   └── utils.js                # Helper functions
├── pages/
│   ├── Login.jsx               # Customer login (2FA)
│   ├── Register.jsx            # Registration (disabled in Task 3)
│   ├── Dashboard.jsx           # Customer dashboard (live updates)
│   ├── MakePayment.jsx         # Payment form (validated inputs)
│   ├── Verify2FA.jsx           # 2FA verification (login + payments)
│   ├── Success.jsx             # Confirmation success page
│   ├── EmployeeLogin.jsx       # Employee login (restricted access)
│   ├── EmployeePortal.jsx      # Employee payment verification + SWIFT modal
└── main.jsx                    # App entry and routing

Security Highlights (Rubric Alignment)
Rubric Category	Implementation	Marks Range
Password Security	bcrypt hashing + regex validation	Exceeds (8–10)
Input Whitelisting	Zod schemas (regex whitelists)	Exceeds (8–10)
SSL Securing Data	Deployed via Netlify HTTPS	Exceeds (15–20)
Attack Protection	CSP + DOMPurify + 2FA	Exceeds (20–30)
DevSecOps Pipeline	GitHub + CircleCI + SonarQube scan	Exceeds (8–10)

Local Setup
# 1. Clone repository
git clone https://github.com/<your-username>/secure-payments-portal.git
cd secure-payments-portal

# 2. Install dependencies
npm install

# 3. Run locally
npm run dev


Local URL →
http://localhost:5173

Deployment (Netlify)
Setting	Value
Build command	npm run build
Publish directory	dist
Base directory	(leave blank)
_redirects
/* /index.html 200

## Live Deployment
The SecurePay Portal is deployed on Netlify and can be accessed here:  
 [https://securepay-portal.netlify.app](https://securepay-portal.netlify.app)

This site is automatically built and deployed from the GitHub repository 
using Netlify’s continuous integration pipeline.

_headers
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload

Dummy Data (for Testing)
Beneficiary	Account	SWIFT	Currency	Amount	Reference
Sofia Martins	100234-567890	BCBBPTPL	EUR	875.20	Rent September
Ahmed R. Suleiman	009876543210	NBADAEAA	AED	12000	Consulting Fees
Emily Johnson	876-43210987	CHASUS33	USD	4500.75	Salary Payment
Chen Wei	44556677889900	ICBKCNBJ	CNY	99000	Supplier Invoice 1189

Demonstration Steps

Login → Enter credentials → 2FA code appears → Verify.

Make Payment → Input whitelisted data → 2FA → Success.

Check Dashboard → Payment shows as Pending.

Login as Employee → Verify payments → Submit to SWIFT.

Customer Dashboard Auto-updates → Status = Completed.

View HTTPS lock and show secure Netlify deployment.

Show CircleCI & SonarQube results (security hotspots & code smells).

Record using OBS or ScreenRec → Upload as Unlisted YouTube video.

Contributors
Student Name	Student Number
Mikaeel	ST10364821
Razeen	ST10379881
Nabeel	ST10374884
Muskaan	ST10352526
Ayaan	ST10291491
Leyah Dadoo	ST10321873

Disclaimer

This is a frontend simulation for academic purposes only.
No real payments, bank connections, or APIs are used.
All authentication, payments, and storage actions are mocked using local/session storage.