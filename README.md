# 🚑 EmergencyPrompt AI

> **Prompt Engineering-Based Emergency Response Assistant for Educational Mass-Casualty Simulations**

---

## 📌 Project Overview

**EmergencyPrompt AI** is an interactive web application designed for educational mass-casualty simulation exercises. It demonstrates how **Prompt Engineering** transforms incomplete, unstructured emergency medical observations into structured, transparent, and safe AI prompts.

The core message of this project is:
```text
Doctor / Nurse Observations (Raw Input)
              ↓
  Prompt Completeness Analysis
              ↓
Missing Information Identification
              ↓
✨ Prompt Engineering Engine (10-Section Optimization)
              ↓
     AI Structured Response
              ↓
Professional Clinical Review & Decision
```

---

## ⚠️ Important Medical Safety & System Boundary Notice

> **This project is an educational prototype and must not be used for real-world medical diagnosis, treatment, triage, or emergency decision-making. In real emergencies, qualified healthcare professionals must follow established institutional protocols and clinical guidelines.**

The application explicitly enforces the human-in-the-loop clinical boundary:
`AI-ASSISTED INFORMATIONAL SUMMARY → PROFESSIONAL CLINICAL REVIEW → FINAL DECISION`

---

## 🌟 Key Features

1. **Prompt Optimizer (Main Feature)**: Dynamically constructs an optimized **10-Section Engineered Prompt** (`ROLE`, `CONTEXT`, `PATIENT INFORMATION`, `OBSERVED FINDINGS`, `MISSING INFORMATION`, `OBJECTIVE`, `TASK DECOMPOSITION`, `CONSTRAINTS`, `OUTPUT FORMAT`, `SAFETY INSTRUCTIONS`).
2. **Prominent "Before vs After" Comparison**: Compares vague raw prompts against 10-section engineered prompts side-by-side.
3. **Prompt Quality Analyzer**: Evaluates prompts across 8 engineering criteria to generate a **Prompt Completeness Score (0% – 100%)**.
4. **Missing Information Detection & Anti-Hallucination**: Directs the AI to mark missing vital signs (blood pressure, oxygen saturation) as `Not provided / Unmeasured` rather than fabricating numbers.
5. **Mass-Casualty Patient Manager**: Supports **1 to 20 simulated patients** with patient addition, removal, duplication, and editing.
6. **Predefined Fictional Scenarios**: 3 pre-built scenarios with 10 fictional patients each:
   - 🚗 Road Traffic Accident (Bus & Car Collision)
   - 🏢 Building Collapse (Structural Emergency)
   - 🏭 Industrial Incident (Chemical Vapor Release)
   - 🛠️ Custom Scenario Builder
7. **Dual-Mode Execution**:
   - **Demo Mode**: 100% offline deterministic simulation engine (works without API keys).
   - **AI Mode**: Connects to live Gemini or OpenAI APIs when configured.
8. **Viva Q&A Preparation Guide**: Integrated college project viva guide answering key examiner questions.

---

## 📁 File Structure

```text
EmergencyPromptAI/
│
├── app.py                  # Main Streamlit web application (8 navigation views)
├── prompt_engine.py        # Core Prompt Engineering Engine (10-section builder, 7 techniques)
├── prompt_validator.py     # Prompt Analyzer (Completeness score 0-100%, checklist, suggestions)
├── ai_engine.py            # Dual-Mode AI Execution Engine (Demo Mode + LLM API integration)
├── emergency_cases.py      # Predefined fictional scenarios (Road Accident, Building Collapse, Industrial)
├── requirements.txt        # Package dependencies
├── README.md               # Project documentation & viva guide
├── .env.example            # Environment configuration template
└── .gitignore              # Git ignore rules
```

---

## 🛠️ Installation & Setup

### Prerequisites
- Python 3.9+
- `pip` package manager

### Step 1: Clone or Navigate to Project Directory
```bash
cd jolly-hawking
```

### Step 2: Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 3: Run the Streamlit Application
```bash
streamlit run app.py
```

---

## 🔑 Environment Configuration (Optional for AI Mode)

The application works **100% out-of-the-box in Demo Mode** without any API key.

If you wish to test with a live LLM API:
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` and insert your Gemini or OpenAI API key:
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   ```

---

## 🎓 College Viva Presentation Walkthrough

Follow this sequence during your presentation:

1. **Dashboard**: Show the 5-stage pipeline diagram and emphasize: *"This project is a Prompt Engineering demonstration platform, not a medical chatbot."*
2. **Emergency Simulation**: Load the 10-patient **Road Traffic Accident** scenario.
3. **Prompt Analyzer**: Demonstrate the **Prompt Completeness Score (87-100%)** vs a raw prompt (25%).
4. **Prompt Generator**: Open the **10 Prompt Sections** and explain Role Prompting, Task Decomposition, and Negative Constraints.
5. **Prompt Comparison**: Click **Before vs After** to demonstrate why engineered prompts yield safe, structured markdown tables.
6. **AI Response**: Show the structured summary table with explicit `Unmeasured` data columns.

---

## 📜 License

This project is created for educational simulation purposes only.
