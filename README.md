# EduNexa AI — Personalized Learning Gap Detection Platform

**Theme:** AI for Social Impact & Sustainability — Quality Education for All (UN SDG 4)

EduNexa AI is a responsive, browser-based educational SaaS prototype that moves beyond single test scores to detect **which specific fundamental concepts** a student is missing—and builds a prioritized, personalized recovery plan to close those gaps.

> **Prototype Transparency Note:** EduNexa AI uses a deterministic, **rule-based AI-inspired diagnostic engine** (weighted concept accuracy + foundational prerequisite scoring), not a trained machine learning model. It requires **no external APIs, no API keys, and no backend server**.

---

## Key Features

1. **Modern Landing Page & Profile Switcher**
   - Clear problem/solution storytelling aligned with SDG 4.
   - Instant demo sign-in (**Aarav Sharma**), custom student profile creation, and direct **Institution Admin** preview.
2. **Student Dashboard**
   - Displays student profile, overall learning progress, average diagnostic score, identified learning gaps, recommended next actions, and score improvement percentage.
3. **Diagnostic Assessments (4 Core Subjects, 32 Questions)**
   - **Mathematics** (Fractions/Ratios, Linear Algebra, Geometry, Probability)
   - **Physics** (Units & Kinematics, Newton's Laws, Work & Energy, Electricity)
   - **Computer Networking** (OSI/TCP-IP, IP & Subnetting, Routing/Switching, App Security)
   - **AI Concepts and Techniques** (Search, Supervised Learning, Overfitting/Evaluation, Neural Ethics)
4. **Rule-Based Learning Gap Detection Engine**
   - Categorizes every fundamental concept as **Strong** (`>= 75%`), **Needs Improvement** (`40%–74%`), or **Critical** (`< 40%`).
   - Weights foundational Level 1 prerequisites higher (`1.5×`) than Level 2 (`1.25×`) and Level 3 (`1.0×`) topics, and flags root-cause unlocks when a weak foundational concept affects dependent topics.
5. **Personalized Learning Recommendations & Interactive Drills**
   - Prioritizes Critical foundational gaps first with specific revision topics, resource suggestions, and built-in quick practice checks that automatically mark activities complete.
6. **Progress Tracking & Charts**
   - Pure SVG score trajectory chart, subject mastery bars, completed vs. pending activity checklist, and persistent history saved in `localStorage`.
7. **Institution / Educator View**
   - Displays enrolled cohort KPIs, most common institution learning gaps, subject-wise averages, and a searchable/filterable support table for at-risk students.

---

## Project Structure

```text
EduNexa-AI/
├── index.html   # Complete HTML5 structure: Landing Page, Login Modal, Student & Institution Views
├── style.css    # Responsive CSS3 SaaS styling (white, soft blue, purple accents, mobile drawer)
├── script.js    # Subject bank, rule-based gap engine, localStorage persistence, SVG charts & UI logic
└── README.md    # Documentation, deployment guide, and hackathon pitch script
```

---

## How to Run Locally

### Option 1: Open Directly in Browser (Fastest)
1. Open the `EduNexa-AI` folder.
2. Double-click `index.html` to launch it in Chrome, Edge, or Firefox.

### Option 2: Run with a Local HTTP Server (Recommended for Testing)
From inside `EduNexa-AI/`:
```bash
python -m http.server 8080
```
Then visit `http://localhost:8080` in your browser.

---

## Deploy for Free on GitHub Pages

1. Create a new repository on GitHub (for example, `edunexa-ai`).
2. Upload the contents of `EduNexa-AI/` (`index.html`, `style.css`, `script.js`, `README.md`) directly to the root of the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: EduNexa AI hackathon MVP"
   git branch -M main
   git remote add origin https://github.com/<your-username>/edunexa-ai.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
5. Your live site will be published at `https://<your-username>.github.io/edunexa-ai/`.

---

## 2-Minute Hackathon Judge Demo Script

1. **Hook (15 sec):** Show the Landing Page and explain the core problem: *"A student gets 63% on a math test, and nobody knows why. EduNexa AI finds the exact foundational concept holding them back."*
2. **Student Dashboard (25 sec):** Click **Get Started**. Point out Aarav Sharma's dashboard: overall progress, `+25%` improvement from baseline, and how he is **Strong** in Geometry/Algebra but has a **Critical Gap** in *Fractions, Ratios & Proportions*.
3. **Live Diagnostic & Gap Detection (45 sec):** Click **Diagnostic Assessment**, select **Physics** (or **AI Concepts**), answer a few questions right and a few wrong on purpose, and click **Submit & Analyze Gaps**.
4. **Explainable Recommendations (20 sec):** Walk judges through the **Prototype AI Engine** notice, concept categorization (**Strong / Needs Improvement / Critical**), and answer one inline **Targeted Practice Check** to watch the progress tracker update in real time.
5. **Institution Impact (15 sec):** Switch to **Institution View** in the sidebar to show how teachers spot common cohort gaps and assign support plans across students.
