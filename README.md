# 🛡️ InternShield

## Deployment Link
https://intern-shield-seven.vercel.app/
### AI-Assisted Internship Scam Detection Platform

InternShield is a web-based platform designed to help students identify potentially fraudulent or suspicious internship opportunities before applying or sharing personal information.

The platform analyzes internship details and URLs, extracts relevant information from internship websites, checks for suspicious indicators, and generates a risk assessment with reasons and supporting evidence. The goal is to help students make safer and more informed decisions when searching for internships online.

---

## 🚨 Why InternShield?

Finding internships online has become increasingly difficult because students often encounter:

- Fake internship listings
- Companies impersonating legitimate organizations
- Requests for registration or training fees
- Suspicious application links
- Unrealistic salary or job promises
- Fake company websites
- Poorly constructed or misleading job descriptions
- Requests for sensitive personal information

Students usually have to manually investigate each opportunity across multiple platforms and websites.

**InternShield aims to simplify this process by providing a centralized risk-analysis system for internship opportunities.**

---

# ✨ Features

### 🔍 Internship Analysis

Users can provide internship information and analyze it for suspicious characteristics.

The system evaluates factors such as:

- Company information
- Internship description
- Contact information
- Salary/stipend claims
- Application requirements
- Suspicious language
- Payment-related requests
- Other risk indicators

---

### 🌐 URL Analysis

Users can submit an internship or company URL.

InternShield can:

1. Validate the URL
2. Access the website
3. Extract relevant webpage information
4. Analyze the extracted content
5. Identify suspicious indicators
6. Generate a risk assessment
7. Display reasons and supporting evidence

---

### 🕵️ Website Scraping

InternShield uses browser automation to inspect websites that may require JavaScript rendering.

The backend uses **Playwright** to:

- Open webpages
- Render JavaScript content
- Extract page information
- Retrieve website title and content
- Inspect relevant elements
- Collect information required for analysis

---

### 📊 Risk Assessment

The analysis produces a risk score based on the suspicious indicators detected.

The result helps classify an internship opportunity based on its overall risk.

Example:

```text
Risk Score: 78/100

⚠️ High Risk

Reasons:
- Registration fee requested
- Suspicious application domain
- Unrealistic stipend
- Missing company information

```
---

## Architecture
``` bash
                         ┌──────────────────────┐
                         │       User           │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │   React Frontend     │
                         │   Vite + Tailwind    │
                         └──────────┬───────────┘
                                    │
                              HTTP / REST API
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │   FastAPI Backend    │
                         └──────────┬───────────┘
                                    │
                ┌───────────────────┼───────────────────┐
                │                   │                   │
                ▼                   ▼                   ▼
       ┌────────────────┐  ┌────────────────┐  ┌────────────────┐
       │ Analysis       │  │ Playwright     │  │ PostgreSQL     │
       │ Services       │  │ Web Scraper    │  │ Database       │
       └────────────────┘  └────────────────┘  └────────────────┘
                │                   │
                └──────────┬────────┘
                           ▼
                  ┌──────────────────┐
                  │ Risk Assessment  │
                  │ & Evidence       │
                  └──────────────────┘
                           │
                           ▼
                  ┌──────────────────┐
                  │ JSON API Response │
                  └──────────────────┘
                           │
                           ▼
                  ┌──────────────────┐
                  │ React Result UI  │
                  └──────────────────┘
```

## Project Goals
InternShield was built with three primary goals:

1. Awareness

Help students recognize common internship scam patterns.

2. Automation

Reduce the amount of manual research required to investigate internship opportunities.

3. Transparency

Instead of providing only a simple "Safe/Unsafe" label, provide reasons and evidence behind the assessment.
### Local setup

- Fork the repo

```bash
git clone https://github.com/YOUR_USERNAME/InternShield.git
```
- Install dependencies
```bash
npm install
```

- Run the server
```bash
npm run dev
```
