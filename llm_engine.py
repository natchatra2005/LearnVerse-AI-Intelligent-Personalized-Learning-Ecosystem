"""
LLM Execution Engine with fallback simulation capabilities for offline presentation demos.
"""

import os
import time
import pandas as pd
from dotenv import load_dotenv

load_dotenv()

def run_ai_analysis(prompt_text, prompt_type="engineered", scenario_key="traffic_accident"):
    """
    Executes AI analysis using real LLM API if configured, or deterministic simulation engine.
    Returns dictionary with:
    - 'raw_output': markdown text output
    - 'table_df': pandas DataFrame if structured output is available
    - 'is_simulated': boolean flag indicating execution mode
    """
    gemini_key = os.getenv("GEMINI_API_KEY")
    openai_key = os.getenv("OPENAI_API_KEY")

    # Try live API if configured
    if gemini_key:
        try:
            import google.generativeai as genai
            genai.configure(api_key=gemini_key)
            model = genai.GenerativeModel("gemini-1.5-flash")
            response = model.generate_content(prompt_text)
            output_text = response.text
            return {
                "raw_output": output_text,
                "is_simulated": False,
                "engine": "Google Gemini 1.5 Flash"
            }
        except Exception as e:
            pass # Fallback to simulation engine

    elif openai_key:
        try:
            from openai import OpenAI
            client = OpenAI(api_key=openai_key)
            response = client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[{"role": "user", "content": prompt_text}]
            )
            output_text = response.choices[0].message.content
            return {
                "raw_output": output_text,
                "is_simulated": False,
                "engine": "OpenAI GPT-3.5-Turbo"
            }
        except Exception as e:
            pass # Fallback to simulation engine

    # High-fidelity offline simulation engine for demonstration
    time.sleep(0.4) # Simulate processing latency
    return get_simulated_response(prompt_type, scenario_key)


def get_simulated_response(prompt_type, scenario_key):
    """Generates realistic responses demonstrating prompt engineering differences."""
    
    if prompt_type == "poor":
        raw = """Here is what you should do with the patients:

You should deal with the unresponsive person first because they might stop breathing. Then check on the person bleeding from the leg and give them a bandage or tourniquet. The person with breathing difficulty also needs attention soon. For the walking patients, have them sit in the waiting room until a doctor is free. Make sure to take everyone's blood pressure and check their heart rate when you get a chance."""
        
        return {
            "raw_output": raw,
            "table_df": None,
            "is_simulated": True,
            "engine": "Educational Simulation Engine (Poor Prompt Mode)"
        }

    elif prompt_type == "better":
        raw = """### Patient Priority Analysis

1. **Patient 3 (Unresponsive)**: Priority 1 (Immediate). Unresponsive patients have compromised airway/breathing risk.
2. **Patient 4 (Severe Leg Bleeding)**: Priority 2 (High). Active bleeding requires rapid hemorrhage control.
3. **Patient 1 (Difficulty Breathing, RR 34/min)**: Priority 2 (High). Tachypnea indicates respiratory distress.
4. **Patient 5 (Wrist Pain)**: Priority 3 (Delayed). Stable condition.
5. **Patient 2 (Walking, Minor Injury)**: Priority 4 (Minor). Ambulatory patient.

*Note: Needs doctor evaluation.*"""
        
        return {
            "raw_output": raw,
            "table_df": None,
            "is_simulated": True,
            "engine": "Educational Simulation Engine (Better Prompt Mode)"
        }

    else: # Engineered prompt
        if scenario_key == "traffic_accident":
            data = [
                {
                    "Patient": "P1",
                    "Priority": "High-priority example",
                    "Observed Information": "Conscious; difficulty breathing; RR 34/min",
                    "Missing Information": "Blood pressure, oxygen saturation, heart rate",
                    "Reason": "Significant breathing difficulty and severe tachypnea (RR 34/min) reported"
                },
                {
                    "Patient": "P2",
                    "Priority": "Lower-priority example",
                    "Observed Information": "Walking; alert; minor arm laceration",
                    "Missing Information": "Full secondary trauma assessment",
                    "Reason": "Patient is fully ambulatory, alert, and injuries appear minor"
                },
                {
                    "Patient": "P3",
                    "Priority": "Critical-priority example",
                    "Observed Information": "Unresponsive; abnormal breathing reported",
                    "Missing Information": "Immediate airway patency check, vital signs, GCS",
                    "Reason": "Altered responsiveness and compromised breathing require immediate intervention"
                },
                {
                    "Patient": "P4",
                    "Priority": "High-priority example",
                    "Observed Information": "Conscious; severe leg bleeding",
                    "Missing Information": "Hemodynamic status, blood pressure, distal pulse",
                    "Reason": "Significant active bleeding reported; high risk of hemorrhage shock"
                },
                {
                    "Patient": "P5",
                    "Priority": "Unclassified from supplied data",
                    "Observed Information": "Alert; wrist pain",
                    "Missing Information": "More observations needed; vital signs unmeasured",
                    "Reason": "Insufficient clinical information provided to classify beyond minor triage"
                }
            ]
        elif scenario_key == "building_collapse":
            data = [
                {
                    "Patient": "P1",
                    "Priority": "High-priority example",
                    "Observed Information": "Left leg crushed under concrete for 45 mins; severe pain",
                    "Missing Information": "Distal pulse, blood pressure, systemic vitals",
                    "Reason": "Prolonged crush injury requires monitoring for reperfusion syndrome"
                },
                {
                    "Patient": "P2",
                    "Priority": "Lower-priority example",
                    "Observed Information": "Ambulatory; facial cuts; oriented x3",
                    "Missing Information": "Inhalation risk, eye examination",
                    "Reason": "Patient is ambulatory and alert with superficial cuts"
                },
                {
                    "Patient": "P3",
                    "Priority": "Critical-priority example",
                    "Observed Information": "Unconscious; unequal pupils; spontaneous breathing",
                    "Missing Information": "Full GCS, respiratory rate, pulse",
                    "Reason": "Anisocoria and unconsciousness indicate acute neurological injury"
                },
                {
                    "Patient": "P4",
                    "Priority": "High-priority example",
                    "Observed Information": "Coughing dark debris; RR 28/min; stridor reported",
                    "Missing Information": "Pulse oximetry, airway burn status",
                    "Reason": "Stridor and debris inhalation present acute airway compromise risk"
                },
                {
                    "Patient": "P5",
                    "Priority": "Lower-priority example",
                    "Observed Information": "Alert; holding left shoulder; anxious",
                    "Missing Information": "Baseline vitals, shoulder imaging",
                    "Reason": "Stable alertness, isolated upper extremity complaint"
                }
            ]
        else: # industrial_accident
            data = [
                {
                    "Patient": "P1",
                    "Priority": "High-priority example",
                    "Observed Information": "Chemical splash to face/eyes; severe ocular pain",
                    "Missing Information": "Chemical SDS identifier, exposure duration",
                    "Reason": "Acute chemical ocular injury requires immediate irrigation review"
                },
                {
                    "Patient": "P2",
                    "Priority": "Critical-priority example",
                    "Observed Information": "Unresponsive near leak; RR 8/min; cyanosis",
                    "Missing Information": "Heart rate, systemic toxic exposure level",
                    "Reason": "Severe respiratory depression (RR 8/min) and cyanosis indicate toxic collapse"
                },
                {
                    "Patient": "P3",
                    "Priority": "High-priority example",
                    "Observed Information": "Inhaled vapor; RR 32/min; severe wheezing",
                    "Missing Information": "Oxygen saturation, airway history",
                    "Reason": "Severe bronchospasm and tachypnea after toxic inhalation"
                },
                {
                    "Patient": "P4",
                    "Priority": "Lower-priority example",
                    "Observed Information": "Ambulatory; skin erythema on forearms; nausea",
                    "Missing Information": "Decontamination status",
                    "Reason": "Ambulatory patient with localized skin exposure"
                },
                {
                    "Patient": "P5",
                    "Priority": "Lower-priority example",
                    "Observed Information": "Alert; mild dizziness & headache",
                    "Missing Information": "Vital signs, neurological screen",
                    "Reason": "Alert and standing; mild symptoms require secondary monitoring"
                }
            ]

        df = pd.DataFrame(data)
        
        # Format table into raw markdown string
        table_md = "| Patient | Priority | Observed Information | Missing Information | Reason |\n"
        table_md += "|---|---|---|---|---|\n"
        for row in data:
            table_md += f"| {row['Patient']} | {row['Priority']} | {row['Observed Information']} | {row['Missing Information']} | {row['Reason']} |\n"

        raw = f"""{table_md}

⚠️ **Professional Review Required**: This output is an educational simulation. A qualified emergency professional must verify all information and make all clinical decisions."""

        return {
            "raw_output": raw,
            "table_df": df,
            "is_simulated": True,
            "engine": "Educational Simulation Engine (Engineered Prompt Mode)"
        }
