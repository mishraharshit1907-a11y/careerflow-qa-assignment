# Careerflow.ai - QA Automation Framework

## 📌 Overview
This repository contains the UI Automation assignment for the AI-Augmented QA Engineer role at Careerflow.ai. The framework automates the core user journey (Login ➔ Onboarding ➔ Job Tracker) to ensure the platform's primary value proposition functions correctly. 

The framework is built using **Playwright** and **TypeScript**, strictly adhering to the **Page Object Model (POM)** design pattern for scalability, modularity, and maintainability.

## 🛠️ Tech Stack
* **Automation Framework:** Playwright
* **Language:** TypeScript
* **Environment Management:** `dotenv` (for secure credential handling)
* **Reporting:** Playwright HTML Reporter

## 🏗️ Framework Architecture (POM)
The project is structurally divided into two main components to ensure separation of concerns:
1. **`pages/` (Locators & Methods):** Contains classes for each distinct page or modal (e.g., `loginPage.ts`, `onboardingPage.ts`, `jobTrackerPage.ts`). These files contain *no test data* and *no assertions*, only locators and interaction methods.
2. **`tests/` (Execution Logic):** Contains the actual spec files (e.g., `endToEndFlow.spec.ts`). This is where the Page Objects are instantiated, test data is injected, and the end-to-end flow is orchestrated.

## 🚀 Setup & Installation

### Prerequisites
* [Node.js](https://nodejs.org/) (v16 or higher)
* Git

### Installation Steps
1. Clone the repository:
   ```bash
   git clone <your-github-repo-url>
   cd careerflow-qa-assignment