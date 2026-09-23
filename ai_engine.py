"""
Emergency Response Prompt Assistant - Dual-Mode AI Execution Engine
Handles execution in Demo Mode (dynamic deterministic simulation) or AI Mode (Gemini / OpenAI API).
Guarantees graceful fallback without crashing if API keys are missing or offline.
"""

import os
import time
import pandas as pd
from dotenv import load_dotenv

load_dotenv()

def run_ai_analysis(prompt_text, force_demo=False, scenario_key="traffic_accident", patients_list=None):
    """
    Executes AI prompt analysis.
    If force_demo is True or API keys are missing/failing, uses dynamic Demo Mode.
    If API keys exist, attempts execution via LLM API.
    """
    gemini_key = os.getenv("GEMINI_API_KEY") or os.getenv("LLM_API_KEY")
    openai_key = os.getenv("OPENAI_API_KEY")

    # If user selected AI Mode and keys are present
    if not force_demo:
        if gemini_key:
            try:
                import google.generativeai as genai
                genai.configure(api_key=gemini_key)
                model = genai.GenerativeModel("gemini-1.5-flash")
                response = model.generate_content(prompt_text)
                output_text = response.text
                
                df = extract_table_from_markdown(output_text)
                return {
                    "raw_output": output_text,
                    "table_df": df,
                    "is_simulated": False,
                    "engine_name": "Google Gemini 1.5 Flash (Live API)",
                    "status": "Success"
                }
            except Exception as e:
                pass
                
        elif openai_key:
            try:
                from openai import OpenAI
                client = OpenAI(api_key=openai_key)
                response = client.chat.completions.create(
                    model="gpt-3.5-turbo",
                    messages=[{"role": "user", "content": prompt_text}]
                )
                output_text = response.choices[0].message.content
                df = extract_table_from_markdown(output_text)
                return {
                    "raw_output": output_text,
                    "table_df": df,
                    "is_simulated": False,
                    "engine_name": "OpenAI GPT-3.5-Turbo (Live API)",
                    "status": "Success"
                }
            except Exception as e:
                pass

    # Dynamic High-Fidelity Simulation Engine for Demo Mode
    time.sleep(0.3) # Simulate processing response time
    return generate_simulated_response(scenario_key, patients_list)

def extract_table_from_markdown(md_text):
    """Attempts to parse a markdown table into a pandas DataFrame."""
    lines = md_text.strip().split("\n")
    table_lines = [line for line in lines if line.strip().startswith("|") and "|" in line]
    if len(table_lines) >= 3:
        try:
            header = [c.strip() for c in table_lines[0].split("|")[1:-1]]
            rows = []
            for line in table_lines[2:]:
                if "---" in line:
                    continue
                row = [c.strip() for c in line.split("|")[1:-1]]
                if len(row) == len(header):
                    rows.append(row)
            if rows:
                return pd.DataFrame(rows, columns=header)
        except Exception:
            return None
    return None

def generate_simulated_response(scenario_key="traffic_accident", patients_list=None):
    """Generates dynamic, structured deterministic output reflecting current patient edits."""
    
    if patients_list:
        data_rows = []
        high_risk_count = 0
        moderate_risk_count = 0
        lower_risk_count = 0

        for p in patients_list:
            p_id = p.get("id", "P01")
            consciousness = p.get("consciousness", "Unknown")
            breathing = p.get("breathing", "Unknown")
            pulse = p.get("pulse", "Unknown")
            bleeding = p.get("bleeding", "No severe bleeding observed")
            symptoms = p.get("other_symptoms", [])
            existing = p.get("existing_conditions", "None reported")
            
            # Dynamic Priority Categorization Logic
            if consciousness == "Unresponsive" or breathing == "Abnormal breathing" or ("Head injury" in symptoms) or ("Seizure" in symptoms) or (pulse == "Weak pulse" and bleeding == "Severe bleeding"):
                priority = "Immediate / High Priority"
                high_risk_count += 1
                reason = f"Critical finding: Patient is {consciousness.lower()} with {breathing.lower()}."
            elif breathing == "Difficulty breathing" or bleeding == "Severe bleeding" or consciousness == "Confused" or ("Burn" in symptoms) or ("Chest symptoms" in symptoms) or ("Fracture suspected" in symptoms):
                priority = "Urgent / Moderate Priority"
                moderate_risk_count += 1
                reason = f"Urgent observation: {breathing.lower()} reported; bleeding: {bleeding.lower()}."
            elif consciousness == "Alert" and breathing in ["Normal", "Not observed"]:
                priority = "Delayed / Lower Priority"
                lower_risk_count += 1
                symptom_str = ", ".join(symptoms) if symptoms else "minor discomfort"
                reason = f"Patient is alert and stable; reported symptoms: {symptom_str}."
            else:
                priority = "Unclassified / Needs Observation"
                reason = "Insufficient observations provided to assign higher priority category."
                
            symptom_text = f"; Symptoms: {', '.join(symptoms)}" if symptoms else ""
            obs = f"{consciousness}; Breathing: {breathing}; Pulse: {pulse}; Bleeding: {bleeding}{symptom_text}"
            missing_str = ", ".join(p.get("missing", ["Vital signs"])) if p.get("missing") else "Vital signs unmeasured"
            
            data_rows.append({
                "Patient ID": p_id,
                "Priority Category": priority,
                "Key Observations": obs,
                "Missing / Unmeasured Info": missing_str,
                "Reason / Factual Basis": reason
            })
        df = pd.DataFrame(data_rows)
    else:
        # Fallback default
        data_rows = [
            {
                "Patient ID": "P01",
                "Priority Category": "Immediate / High Priority",
                "Key Observations": "Unresponsive; Abnormal breathing; Weak pulse",
                "Missing / Unmeasured Info": "Blood pressure, Oxygen saturation, Respiratory rate",
                "Reason / Factual Basis": "Unresponsiveness combined with abnormal breathing indicates severe acute compromise."
            }
        ]
        df = pd.DataFrame(data_rows)

    # Format table into markdown
    table_md = "| Patient ID | Priority Category | Key Observations | Missing / Unmeasured Info | Reason / Factual Basis |\n"
    table_md += "|---|---|---|---|---|\n"
    for _, row in df.iterrows():
        table_md += f"| {row['Patient ID']} | {row['Priority Category']} | {row['Key Observations']} | {row['Missing / Unmeasured Info']} | {row['Reason / Factual Basis']} |\n"

    raw_output = f"""### AI-ASSISTED STRUCTURED RESPONSE

{table_md}

---

### PATIENT SUMMARY
Evaluated **{len(df)} patient(s)** from the active simulation state. Dynamic rules categorized {high_risk_count if patients_list else 1} Immediate/High Priority, {moderate_risk_count if patients_list else 0} Urgent/Moderate Priority, and {lower_risk_count if patients_list else 0} Delayed/Lower Priority patient(s).

### CRITICAL OBSERVATIONS
- **Current Observation State**: Output reflects updated patient data in session state.
- **Unmeasured Parameters**: Vital signs, blood pressure, and $SpO_2$ remain explicitly unmeasured and must be verified on scene.

### MISSING INFORMATION SUMMARY
⚠️ **Unmeasured Data Identified**: Blood pressure, oxygen saturation, 12-lead ECG, and radiological imaging were NOT supplied in the prompt and are flagged as missing.

### REASONING & EVIDENCE
Categorizations are generated dynamically from current patient observations in session state without fabricating unmeasured vitals.

### SAFETY FLAGS
- ⚠️ **AI-ASSISTED INFORMATIONAL RESPONSE FOR PROFESSIONAL REVIEW**: This output is an educational simulation. Qualified healthcare professionals must verify all information and make all clinical decisions."""

    return {
        "raw_output": raw_output,
        "table_df": df,
        "is_simulated": True,
        "engine_name": "Educational Simulation Engine (Dynamic Demo Mode)",
        "status": "Success"
    }
