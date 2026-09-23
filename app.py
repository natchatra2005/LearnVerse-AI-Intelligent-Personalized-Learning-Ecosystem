"""
EmergencyPrompt AI - Prompt Engineering-Based Emergency Response Assistant
Main Streamlit Web Application (Fully Dynamic Patient State & Auto-Synchronization)
"""

import os
import streamlit as st
import pandas as pd
from dotenv import load_dotenv

# Import custom modules
from emergency_cases import (
    SCENARIOS, 
    create_blank_patient, 
    format_all_patients_text, 
    format_patient_summary_text
)
from prompt_engine import (
    build_10_prompt_sections, 
    build_engineered_prompt, 
    build_raw_basic_prompt,
    build_better_prompt,
    build_custom_prompt,
    get_techniques_explanation
)
from prompt_validator import (
    evaluate_prompt_completeness, 
    get_prompt_improvements_explanation, 
    generate_prompt_suggestions
)
from ai_engine import run_ai_analysis

load_dotenv()

# Page configuration
st.set_page_config(
    page_title="EmergencyPrompt AI",
    page_icon="🚑",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom CSS styling for emergency response branding
st.markdown("""
<style>
/* App Header Styling */
.main-header {
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
    color: #ffffff;
    padding: 20px 26px;
    border-radius: 12px;
    margin-bottom: 16px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.15);
    border-left: 6px solid #ef4444;
}
.main-header h1 {
    color: #ffffff !important;
    font-weight: 800;
    margin: 0 0 4px 0;
    font-size: 2.1rem;
}
.main-header p {
    color: #94a3b8;
    margin: 0;
    font-size: 1rem;
}

/* Data Status Indicator */
.status-bar-dirty {
    background-color: #fffbe6;
    border: 1px solid #ffe58f;
    border-left: 5px solid #faad14;
    padding: 10px 16px;
    border-radius: 8px;
    margin-bottom: 18px;
    font-size: 0.92rem;
    color: #873800;
}
.status-bar-clean {
    background-color: #f6ffed;
    border: 1px solid #b7eb8f;
    border-left: 5px solid #52c41a;
    padding: 10px 16px;
    border-radius: 8px;
    margin-bottom: 18px;
    font-size: 0.92rem;
    color: #135200;
}

/* Safety Disclaimer Banner */
.disclaimer-banner {
    background-color: #fef2f2;
    border: 1px solid #fca5a5;
    border-left: 5px solid #ef4444;
    color: #991b1b;
    padding: 12px 16px;
    border-radius: 8px;
    font-size: 0.92rem;
    margin-bottom: 20px;
}

/* Code Prompt Block */
.prompt-box {
    background-color: #0f172a;
    color: #f8fafc;
    padding: 16px;
    border-radius: 8px;
    font-family: monospace;
    font-size: 0.9rem;
    white-space: pre-wrap;
    border-left: 4px solid #38bdf8;
    max-height: 450px;
    overflow-y: auto;
}

/* Metric Card */
.metric-card {
    background-color: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    padding: 14px;
    text-align: center;
    box-shadow: 0 2px 5px rgba(0,0,0,0.03);
}
.metric-value {
    font-size: 1.8rem;
    font-weight: 800;
    color: #0f172a;
}
.metric-label {
    font-size: 0.85rem;
    color: #64748b;
    text-transform: uppercase;
}
</style>
""", unsafe_allow_html=True)

# Initialize Session State Variables
if "scenario_key" not in st.session_state:
    st.session_state.scenario_key = "traffic_accident"

if "patients" not in st.session_state:
    st.session_state.patients = [p.copy() for p in SCENARIOS["traffic_accident"]["patients"]]

if "edited_patients" not in st.session_state:
    st.session_state.edited_patients = set()

if "last_updated" not in st.session_state:
    st.session_state.last_updated = "None"

if "is_dirty" not in st.session_state:
    st.session_state.is_dirty = False

if "ai_result" not in st.session_state:
    st.session_state.ai_result = None

if "framework" not in st.session_state:
    st.session_state.framework = "Generic Emergency Prioritization"

if "execution_mode" not in st.session_state:
    st.session_state.execution_mode = "Demo Mode"

# Sidebar Navigation
st.sidebar.markdown("## 🚑 EmergencyPrompt AI")
st.sidebar.caption("Prompt Engineering-Based Emergency Assistant")

nav_page = st.sidebar.radio(
    "Navigation Menu",
    [
        "🏠 Dashboard",
        "🚑 Emergency Simulation",
        "👤 Patient Information",
        "🧠 Prompt Generator",
        "🔍 Prompt Analyzer",
        "🤖 AI Response",
        "📊 Prompt Comparison",
        "📘 About Project"
    ]
)

st.sidebar.markdown("---")
st.sidebar.subheader("⚙️ Simulation Settings")

selected_scenario_key = st.sidebar.selectbox(
    "Select Scenario Preset:",
    options=list(SCENARIOS.keys()) + ["custom"],
    format_func=lambda x: SCENARIOS[x]["title"] if x in SCENARIOS else "🛠️ Custom Scenario",
    index=list(SCENARIOS.keys()).index(st.session_state.scenario_key) if st.session_state.scenario_key in SCENARIOS else 0
)

if selected_scenario_key != st.session_state.scenario_key:
    st.session_state.scenario_key = selected_scenario_key
    if selected_scenario_key in SCENARIOS:
        st.session_state.patients = [p.copy() for p in SCENARIOS[selected_scenario_key]["patients"]]
    else:
        st.session_state.patients = [create_blank_patient("P01")]
    st.session_state.edited_patients = set()
    st.session_state.last_updated = "Scenario reset"
    st.session_state.is_dirty = True
    st.session_state.ai_result = None
    st.rerun()

st.session_state.framework = st.sidebar.selectbox(
    "Educational Framework:",
    ["Generic Emergency Prioritization", "Custom Educational Framework"]
)

st.sidebar.markdown("---")
st.session_state.execution_mode = st.sidebar.radio(
    "Execution Engine Mode:",
    ["Demo Mode", "AI Mode"],
    help="Demo Mode works 100% offline without API keys. AI Mode calls Gemini/OpenAI API."
)

# Header Banner
st.markdown("""
<div class="main-header">
    <h1>🚑 EmergencyPrompt AI</h1>
    <p>Prompt Engineering-Based Emergency Response Assistant for Educational Simulations</p>
</div>
""", unsafe_allow_html=True)

# Data Status Indicator Banner (Visible on all pages)
if st.session_state.is_dirty:
    st.markdown(f"""
    <div class="status-bar-dirty">
        🔄 <strong>DATA STATUS:</strong> &nbsp;|&nbsp; 
        <strong>Last updated:</strong> <code>{st.session_state.last_updated}</code> &nbsp;|&nbsp; 
        <strong>Changes detected:</strong> ⚠️ Yes (Edits pending analysis) &nbsp;|&nbsp; 
        <strong>AI Analysis Status:</strong> ⚠️ Analysis needs to be regenerated
    </div>
    """, unsafe_allow_html=True)
else:
    st.markdown(f"""
    <div class="status-bar-clean">
        🔄 <strong>DATA STATUS:</strong> &nbsp;|&nbsp; 
        <strong>Last updated:</strong> <code>{st.session_state.last_updated}</code> &nbsp;|&nbsp; 
        <strong>Changes detected:</strong> ✅ None &nbsp;|&nbsp; 
        <strong>AI Analysis Status:</strong> ✅ Analysis generated from current patient data
    </div>
    """, unsafe_allow_html=True)

# Safety Disclaimer Banner
st.markdown("""
<div class="disclaimer-banner">
    ⚠️ <strong>EDUCATIONAL SIMULATION NOTICE:</strong> Educational prototype only. Not for real-world diagnosis, treatment, or triage. All clinical decisions remain with human professionals.
</div>
""", unsafe_allow_html=True)

# ==============================================================================
# PAGE 1: DASHBOARD
# ==============================================================================
if nav_page == "🏠 Dashboard":
    st.header("🏠 System Overview & Workflow Pipeline")
    st.write("Demonstrating how **Prompt Engineering** transforms incomplete emergency medical observations into structured, transparent AI prompts.")

    # Pipeline Diagram
    st.markdown("""
    <div style="background-color:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:16px; text-align:center; margin-bottom:20px; font-weight:600;">
        Doctor / Nurse Observations (Raw Input)<br>
        ↓<br>
        Prompt Completeness Analysis<br>
        ↓<br>
        Missing Information Identification<br>
        ↓<br>
        ✨ <strong>Prompt Engineering Engine (10-Section Optimization)</strong><br>
        ↓<br>
        AI Structured Response<br>
        ↓<br>
        Professional Clinical Review & Decision
    </div>
    """, unsafe_allow_html=True)

    col1, col2, col3 = st.columns(3)
    with col1:
        st.markdown(f"""
        <div class="metric-card">
            <div class="metric-value">{len(st.session_state.patients)}</div>
            <div class="metric-label">Active Patients</div>
        </div>
        """, unsafe_allow_html=True)
    with col2:
        st.markdown(f"""
        <div class="metric-card">
            <div class="metric-value">{len(st.session_state.edited_patients)}</div>
            <div class="metric-label">Edited Patients</div>
        </div>
        """, unsafe_allow_html=True)
    with col3:
        st.markdown(f"""
        <div class="metric-card">
            <div class="metric-value">{'⚠️ Pending' if st.session_state.is_dirty else '✅ Sync'}</div>
            <div class="metric-label">AI Sync Status</div>
        </div>
        """, unsafe_allow_html=True)

    st.markdown("<br>", unsafe_allow_html=True)
    st.subheader("📋 Patient Overview Matrix (Excel-Style)")
    
    # Excel-style patient summary table
    table_rows = []
    for p in st.session_state.patients:
        p_id = p["id"]
        status = "✏️ Edited" if p_id in st.session_state.edited_patients else "Original"
        symptoms = ", ".join(p.get("other_symptoms", [])) if p.get("other_symptoms") else "None specified"
        table_rows.append({
            "Patient ID": p_id,
            "Age": p.get("age", "Unknown"),
            "Consciousness": p.get("consciousness", "Unknown"),
            "Breathing": p.get("breathing", "Unknown"),
            "Pulse": p.get("pulse", "Unknown"),
            "Key Symptoms": symptoms,
            "Status": status
        })
    st.dataframe(pd.DataFrame(table_rows), use_container_width=True, hide_index=True)

# ==============================================================================
# PAGE 2: EMERGENCY SIMULATION
# ==============================================================================
elif nav_page == "🚑 Emergency Simulation":
    st.header("🚑 Mass-Casualty Emergency Simulation")
    st.caption("Manage active simulated patients (1–20 patients).")

    scenario_info = SCENARIOS.get(st.session_state.scenario_key, {
        "title": "Custom Scenario",
        "description": "User-defined fictional scenario.",
        "patients": st.session_state.patients
    })
    
    st.subheader(scenario_info.get("title", "Custom Scenario"))
    st.write(scenario_info.get("description", ""))

    # Patient Manager Controls
    st.markdown("### 👥 Patient Manager Controls")
    ctrl_col1, ctrl_col2, ctrl_col3, ctrl_col4 = st.columns(4)
    
    with ctrl_col1:
        if st.button("➕ Add Patient", use_container_width=True):
            if len(st.session_state.patients) < 20:
                new_id = f"P{len(st.session_state.patients)+1:02d}"
                st.session_state.patients.append(create_blank_patient(new_id))
                st.session_state.last_updated = f"Added {new_id}"
                st.session_state.is_dirty = True
                st.rerun()
            else:
                st.warning("Maximum 20 patients allowed.")
                
    with ctrl_col2:
        if st.button("📋 Duplicate Last Patient", use_container_width=True):
            if st.session_state.patients and len(st.session_state.patients) < 20:
                dup = st.session_state.patients[-1].copy()
                dup["id"] = f"P{len(st.session_state.patients)+1:02d}"
                st.session_state.patients.append(dup)
                st.session_state.last_updated = f"Duplicated {dup['id']}"
                st.session_state.is_dirty = True
                st.rerun()
                
    with ctrl_col3:
        if st.button("➖ Remove Last Patient", use_container_width=True):
            if len(st.session_state.patients) > 1:
                removed = st.session_state.patients.pop()
                st.session_state.last_updated = f"Removed {removed['id']}"
                st.session_state.is_dirty = True
                st.rerun()
            else:
                st.warning("At least 1 patient required.")
                
    with ctrl_col4:
        if st.button("🧹 Clear All & Reset", use_container_width=True):
            st.session_state.patients = [create_blank_patient("P01")]
            st.session_state.edited_patients = set()
            st.session_state.last_updated = "Cleared All"
            st.session_state.is_dirty = True
            st.rerun()

    st.markdown("---")
    st.subheader("📋 Excel-Style Active Patient Overview")
    
    table_rows = []
    for p in st.session_state.patients:
        p_id = p["id"]
        status = "✏️ Edited" if p_id in st.session_state.edited_patients else "Original"
        symptoms = ", ".join(p.get("other_symptoms", [])) if p.get("other_symptoms") else "None specified"
        table_rows.append({
            "Patient ID": p_id,
            "Age": p.get("age", "Unknown"),
            "Consciousness": p.get("consciousness", "Unknown"),
            "Breathing": p.get("breathing", "Unknown"),
            "Pulse": p.get("pulse", "Unknown"),
            "Key Symptoms": symptoms,
            "Data Status": status
        })
    st.dataframe(pd.DataFrame(table_rows), use_container_width=True, hide_index=True)

# ==============================================================================
# PAGE 3: PATIENT INFORMATION (DYNAMIC EDIT FORM)
# ==============================================================================
elif nav_page == "👤 Patient Information":
    st.header("👤 Structured Patient Information Form")
    st.caption("Edit individual patient observations. Edits automatically update the Prompt Engineering pipeline.")

    patient_ids = [p["id"] for p in st.session_state.patients]
    selected_id = st.selectbox("Select Patient to Edit:", patient_ids)
    
    p_idx = next((i for i, p in enumerate(st.session_state.patients) if p["id"] == selected_id), 0)
    p_data = st.session_state.patients[p_idx]

    with st.form("patient_edit_form"):
        col1, col2, col3 = st.columns(3)
        with col1:
            p_id = st.text_input("Patient ID:", value=p_data.get("id", "P01"))
            p_age = st.text_input("Approximate Age:", value=str(p_data.get("age", 30)))
            p_incident = st.text_input("Incident Type:", value=p_data.get("incident_type", "Emergency Incident"))
            
        with col2:
            consciousness_options = ["Alert", "Confused", "Unresponsive", "Unknown"]
            curr_c = p_data.get("consciousness", "Alert")
            p_c = st.selectbox("Consciousness State:", consciousness_options, index=consciousness_options.index(curr_c) if curr_c in consciousness_options else 0)
            
            breathing_options = ["Normal", "Difficulty breathing", "Abnormal breathing", "Not observed", "Unknown"]
            curr_b = p_data.get("breathing", "Normal")
            p_b = st.selectbox("Breathing Status:", breathing_options, index=breathing_options.index(curr_b) if curr_b in breathing_options else 0)
            p_rr = st.text_input("Respiratory Rate (optional):", value=p_data.get("respiratory_rate", "Unmeasured"))

        with col3:
            pulse_options = ["Normal pulse", "Weak pulse", "Unknown pulse"]
            curr_p = p_data.get("pulse", "Normal pulse")
            p_pulse = st.selectbox("Pulse Status:", pulse_options, index=pulse_options.index(curr_p) if curr_p in pulse_options else 0)
            p_pulse_val = st.text_input("Pulse Value (optional):", value=p_data.get("pulse_value", "Unmeasured"))
            
            bleeding_options = ["No severe bleeding observed", "Severe bleeding", "Unknown"]
            curr_bl = p_data.get("bleeding", "No severe bleeding observed")
            p_bleeding = st.radio("Bleeding Status:", bleeding_options, index=bleeding_options.index(curr_bl) if curr_bl in bleeding_options else 0)

        st.markdown("---")
        st.markdown("### Other Symptoms & History")
        symptom_list = ["Chest symptoms", "Seizure", "Visible injury", "Burn", "Head injury", "Fracture suspected", "Pain reported", "Dizziness", "Nausea", "Other"]
        curr_symptoms = p_data.get("other_symptoms", [])
        
        selected_symptoms = []
        s_cols = st.columns(4)
        for i, s_opt in enumerate(symptom_list):
            with s_cols[i % 4]:
                if st.checkbox(s_opt, value=(s_opt in curr_symptoms)):
                    selected_symptoms.append(s_opt)

        p_history = st.text_input("Known Conditions / Relevant History:", value=p_data.get("existing_conditions", "None reported"))
        p_additional = st.text_area("Additional Observations:", value=p_data.get("additional_obs", ""))

        submitted = st.form_submit_button("💾 Save & Update Patient Data", type="primary")
        if submitted:
            missing = []
            if p_rr in ["Unmeasured", "Unknown", ""]:
                missing.append("Respiratory rate")
            if p_pulse_val in ["Unmeasured", "Unknown", ""]:
                missing.append("Exact pulse rate")
            missing.extend(["Blood pressure", "Oxygen saturation", "Full clinical exam"])
            
            # Save into session state
            st.session_state.patients[p_idx] = {
                "id": p_id,
                "age": p_age,
                "incident_type": p_incident,
                "consciousness": p_c,
                "breathing": p_b,
                "respiratory_rate": p_rr,
                "pulse": p_pulse,
                "pulse_value": p_pulse_val,
                "bleeding": p_bleeding,
                "other_symptoms": selected_symptoms,
                "existing_conditions": p_history,
                "additional_obs": p_additional,
                "missing": missing
            }
            
            # Update state tracking flags
            st.session_state.edited_patients.add(p_id)
            st.session_state.last_updated = p_id
            st.session_state.is_dirty = True
            st.success(f"✅ Updated patient {p_id}! Engineered prompt automatically rebuilt.")
            st.rerun()

# ==============================================================================
# PAGE 4: PROMPT GENERATOR (DYNAMIC)
# ==============================================================================
elif nav_page == "🧠 Prompt Generator":
    st.header("🧠 Dynamic Prompt Optimization Engine")
    st.caption("Prompt generated strictly from current patient session state.")

    # Build prompt dynamically from current patients
    sections_dict = build_10_prompt_sections(
        st.session_state.patients,
        scenario_title=SCENARIOS.get(st.session_state.scenario_key, {}).get("title", "Emergency Simulation"),
        framework=st.session_state.framework
    )
    engineered_prompt = build_engineered_prompt(
        st.session_state.patients,
        scenario_title=SCENARIOS.get(st.session_state.scenario_key, {}).get("title", "Emergency Simulation"),
        framework=st.session_state.framework
    )

    st.subheader("✨ Exposed 10 Prompt Engineering Sections")
    tabs = st.tabs(list(sections_dict.keys()))
    for i, (sec_name, sec_content) in enumerate(sections_dict.items()):
        with tabs[i]:
            st.markdown(f"#### {sec_name}")
            st.code(sec_content, language="markdown")

    st.markdown("---")
    st.subheader("📄 Full Dynamically Assembled Prompt")
    st.markdown(f'<div class="prompt-box">{engineered_prompt}</div>', unsafe_allow_html=True)

    st.markdown("<br>", unsafe_allow_html=True)
    st.subheader("💡 Why Was This Prompt Improved?")
    checks = evaluate_prompt_completeness(engineered_prompt)
    improvements = get_prompt_improvements_explanation(checks)
    for imp in improvements:
        st.markdown(f"• **{imp['feature']}**: {imp['detail']}")

# ==============================================================================
# PAGE 5: PROMPT ANALYZER
# ==============================================================================
elif nav_page == "🔍 Prompt Analyzer":
    st.header("🔍 Dynamic Prompt Quality & Completeness Analyzer")

    target_text = build_engineered_prompt(st.session_state.patients)
    eval_results = evaluate_prompt_completeness(target_text)
    score = eval_results["score"]

    col_s1, col_s2 = st.columns([1, 2])
    with col_s1:
        st.markdown(f"""
        <div class="metric-card" style="border-left: 6px solid {'#16a34a' if score>=80 else '#dc2626'};">
            <div class="metric-value" style="color: {'#16a34a' if score>=80 else '#dc2626'};">{score}%</div>
            <div class="metric-label">Prompt Completeness Score</div>
        </div>
        """, unsafe_allow_html=True)
        st.progress(score / 100.0)

    with col_s2:
        st.markdown("### 📋 8-Point Structural Checklist")
        for key, item in eval_results["checks"].items():
            if item["passed"]:
                st.markdown(f"✓ **{item['label']}**: Passed `{item['desc']}`")
            else:
                st.markdown(f"✗ **{item['label']}**: Missing `({item['desc']})`")

# ==============================================================================
# PAGE 6: AI RESPONSE (DYNAMICALLY REGENERATED)
# ==============================================================================
elif nav_page == "🤖 AI Response":
    st.header("🤖 AI-Assisted Structured Analysis")
    st.caption(f"Execution Engine: `{st.session_state.execution_mode}`")

    engineered_prompt = build_engineered_prompt(st.session_state.patients)
    
    if st.button("🤖 Analyze Scenario with AI", type="primary", use_container_width=True):
        with st.spinner("Executing dynamic prompt analysis engine..."):
            force_demo = (st.session_state.execution_mode == "Demo Mode")
            ai_res = run_ai_analysis(
                engineered_prompt,
                force_demo=force_demo,
                scenario_key=st.session_state.scenario_key,
                patients_list=st.session_state.patients
            )
            # Save into session state
            st.session_state.ai_result = ai_res
            st.session_state.is_dirty = False
            st.rerun()

    # Render cached or newly generated AI result
    if st.session_state.ai_result is not None:
        res = st.session_state.ai_result
        st.markdown("---")
        st.subheader("📊 Structured AI Output")
        st.caption(f"Engine: `{res['engine_name']}` | Simulated: `{res['is_simulated']}`")

        if res.get("table_df") is not None:
            st.dataframe(res["table_df"], use_container_width=True, hide_index=True)
            
        st.markdown(res["raw_output"])
    else:
        st.info("💡 Click **'🤖 Analyze Scenario with AI'** above to generate the structured response from current patient state.")

# ==============================================================================
# PAGE 7: PROMPT COMPARISON
# ==============================================================================
elif nav_page == "📊 Prompt Comparison":
    st.header("📊 Before vs After Prompt Engineering Comparison")

    col1, col2 = st.columns(2)
    with col1:
        st.error("❌ BEFORE: Basic Raw Prompt")
        basic_p = build_raw_basic_prompt(st.session_state.patients)
        st.markdown(f'<div class="prompt-box">{basic_p}</div>', unsafe_allow_html=True)
    with col2:
        st.success("✅ AFTER: 10-Section Engineered Prompt")
        eng_p = build_engineered_prompt(st.session_state.patients)
        st.markdown(f'<div class="prompt-box">{eng_p}</div>', unsafe_allow_html=True)

# ==============================================================================
# PAGE 8: ABOUT PROJECT
# ==============================================================================
elif nav_page == "📘 About Project":
    st.header("📘 Project Documentation & Viva Preparation")
    
    st.subheader("🧩 7 Core Prompt Engineering Techniques")
    techniques = get_techniques_explanation()
    for tech_key, tech in techniques.items():
        with st.expander(f"**{tech['title']}** — *{tech['tagline']}*"):
            st.write(f"**Description**: {tech['description']}")
            st.code(tech['example'], language="markdown")
            st.info(f"💡 **Viva Talking Point**: {tech['viva_point']}")
