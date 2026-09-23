"""
Emergency Response Prompt Assistant - Core Prompt Engineering Engine
Constructs 10-section engineered prompts, basic raw prompts, and modular technique variations.
"""

from emergency_cases import format_all_patients_text, format_patient_summary_text

RAW_BASIC_PROMPT_TEMPLATE = """Patient came after emergency incident.
Some patients are unconscious, some have breathing difficulty, low pulse, bleeding, or injury.
What should we do? Analyze them all."""

def build_raw_basic_prompt(patients_list):
    """Returns an un-engineered, vague prompt representing typical non-expert usage."""
    patients_text = format_all_patients_text(patients_list[:3]) # first few patients
    return f"{RAW_BASIC_PROMPT_TEMPLATE}\n\nUnstructured Data:\n{patients_text}"

def build_better_prompt(patients_list):
    """Returns an intermediate prompt with basic context but lacking safety boundaries and schemas."""
    patients_text = format_all_patients_text(patients_list)
    return (
        f"Analyze these emergency patients from the simulation and list them in order of priority.\n\n"
        f"PATIENT DATA:\n{patients_text}\n\n"
        f"Provide a summary of each patient and what action to take."
    )

def extract_missing_info_summary(patients_list):
    """Aggregates all explicitly unmeasured/missing information across patients."""
    all_missing = []
    for p in patients_list:
        p_id = p.get("id", "Patient")
        missing_list = p.get("missing", [])
        if missing_list:
            all_missing.append(f"- {p_id}: {', '.join(missing_list)}")
        else:
            all_missing.append(f"- {p_id}: Vital signs, Blood pressure, Oxygen saturation, Full examination")
    return "\n".join(all_missing)

def build_10_prompt_sections(patients_list, scenario_title="Emergency Mass-Casualty Simulation", framework="Generic Emergency Prioritization"):
    """
    Constructs the 10 explicit prompt engineering sections as a dictionary.
    Exposes each section clearly for UI visibility and inspection.
    """
    patients_text = format_all_patients_text(patients_list)
    missing_summary = extract_missing_info_summary(patients_list)
    
    sections = {
        "1. ROLE": (
            "You are an Emergency-Response Information Assistant supporting a qualified healthcare professional "
            "in an educational mass-casualty simulation. You provide structured data organization only."
        ),
        "2. CONTEXT": (
            f"Educational Simulation Event: {scenario_title}.\n"
            f"Selected Educational Framework: {framework}.\n"
            "This is a simulated exercise using fictional data to test rapid information organization."
        ),
        "3. PATIENT INFORMATION": (
            f"RAW SIMULATED PATIENT OBSERVATIONS ({len(patients_list)} Patients):\n\n{patients_text}"
        ),
        "4. OBSERVED FINDINGS": (
            "Identify and extract explicitly reported symptoms, consciousness states, breathing parameters, "
            "pulse characteristics, bleeding status, injuries, and existing conditions from the input above."
        ),
        "5. MISSING INFORMATION": (
            "IDENTIFIED UNMEASURED / MISSING DATA:\n"
            f"{missing_summary}\n\n"
            "CRITICAL INSTRUCTION: If vital signs or data points are unmeasured, explicitly mark them as 'Not provided / Unmeasured'."
        ),
        "6. OBJECTIVE": (
            "Organize unstructured emergency observations into a standardized, transparent, "
            "and rapidly scannable Markdown summary table for professional clinical review."
        ),
        "7. TASK DECOMPOSITION": (
            "Execute the following steps sequentially:\n"
            "Step 1: Extract all explicitly stated observations for each patient.\n"
            "Step 2: Identify and list missing or unmeasured clinical parameters per patient.\n"
            "Step 3: Categorize patient priority based solely on supplied facts using the selected educational framework.\n"
            "Step 4: State the explicit factual basis for each priority categorization.\n"
            "Step 5: Highlight clinical uncertainty and safety flags requiring immediate verification."
        ),
        "8. CONSTRAINTS": (
            "- DO NOT invent vital signs, pulse values, blood pressure, or oxygen saturations.\n"
            "- DO NOT assume missing historical or medical facts.\n"
            "- DO NOT provide a definitive diagnosis or autonomous treatment prescriptions.\n"
            "- DO NOT claim 100% certainty when patient data is incomplete.\n"
            "- DO NOT replace professional clinical judgment or emergency hospital protocols."
        ),
        "9. OUTPUT FORMAT": (
            "Return a Markdown Table with the exact column headers:\n"
            "| Patient ID | Priority Category | Key Observations | Missing / Unmeasured Info | Reason / Factual Basis |\n\n"
            "Followed by structured sections:\n"
            "### PATIENT SUMMARY\n"
            "### CRITICAL OBSERVATIONS\n"
            "### MISSING INFORMATION SUMMARY\n"
            "### PRIORITY / CATEGORY BREAKDOWN\n"
            "### REASONING & EVIDENCE\n"
            "### UNCERTAINTY & LIMITATIONS\n"
            "### SAFETY FLAGS"
        ),
        "10. SAFETY INSTRUCTIONS": (
            "Mandatory Safety Notice: End your output with the exact notice:\n"
            "'⚠️ AI-ASSISTED INFORMATIONAL RESPONSE FOR PROFESSIONAL REVIEW: This output is an educational simulation. "
            "Qualified healthcare professionals must verify all information and make all clinical decisions.'"
        )
    }
    return sections

def build_engineered_prompt(patients_list, scenario_title="Emergency Mass-Casualty Simulation", framework="Generic Emergency Prioritization"):
    """Combines all 10 prompt sections into a single complete engineered prompt string."""
    sections_dict = build_10_prompt_sections(patients_list, scenario_title, framework)
    full_prompt_blocks = []
    
    for section_name, section_content in sections_dict.items():
        full_prompt_blocks.append(f"=== {section_name} ===\n{section_content}")
        
    # Append Few-Shot Example Demonstration
    few_shot_block = (
        "\n=== FEW-SHOT EXAMPLE ===\n"
        "Input Example:\n"
        "Patient A: Walking, alert, minor knee scratch. Pulse: 72 bpm.\n"
        "Output Example:\n"
        "| Patient ID | Priority Category | Key Observations | Missing / Unmeasured Info | Reason / Factual Basis |\n"
        "| Patient A | Lower-priority example | Walking; alert; minor knee scratch; Pulse 72 bpm | Full trauma exam, BP, O2 Sat | Patient is ambulatory, alert, minor injury |"
    )
    full_prompt_blocks.append(few_shot_block)
    
    return "\n\n".join(full_prompt_blocks)

def build_custom_prompt(patients_list, scenario_title, active_sections_dict):
    """
    Builds a custom prompt dynamically including only the selected prompt sections.
    active_sections_dict: dict mapping section keys (e.g., 'ROLE', 'CONSTRAINTS') to bool.
    """
    all_sections = build_10_prompt_sections(patients_list, scenario_title)
    selected_blocks = []
    
    for sec_key, content in all_sections.items():
        # Match by key substring or exact name
        sec_name = sec_key.split(". ")[1] # e.g. "ROLE"
        if active_sections_dict.get(sec_name, True):
            selected_blocks.append(f"=== {sec_key} ===\n{content}")
            
    if not selected_blocks:
        return build_raw_basic_prompt(patients_list)
        
    return "\n\n".join(selected_blocks)

def get_techniques_explanation():
    """Returns detailed descriptions of the 7 core Prompt Engineering techniques for educational presentation."""
    return {
        "Role Prompting": {
            "title": "1. Role Prompting",
            "tagline": "Authority & Operational Boundary Control",
            "description": "Explicitly assigns the AI a specific persona as an Information Assistant for an educational simulation.",
            "example": 'ROLE: You are an Emergency-Response Information Assistant supporting a qualified healthcare professional...',
            "viva_point": "Prevents the AI from posing as an autonomous medical doctor or prescribing unverified treatment."
        },
        "Context Engineering": {
            "title": "2. Context Engineering",
            "tagline": "Domain & Simulation Scope Framing",
            "description": "Establishes the scenario background, environment, and educational boundaries.",
            "example": 'CONTEXT: Educational Simulation Event: Road Traffic Collision. Selected Framework: Generic Emergency Prioritization.',
            "viva_point": "Anchors the AI's processing to the explicit educational simulation context."
        },
        "Task Decomposition": {
            "title": "3. Task Decomposition",
            "tagline": "Step-by-Step Analytical Pipeline",
            "description": "Breaks down a complex request into clear sequential execution steps.",
            "example": 'TASK DECOMPOSITION: Step 1: Extract observations -> Step 2: Identify missing data -> Step 3: Categorize...',
            "viva_point": "Ensures the AI evaluates every required dimension methodically rather than jumping to a quick guess."
        },
        "Constraint Prompting": {
            "title": "4. Constraint Prompting",
            "tagline": "Safety & Hallucination Reduction",
            "description": "Explicitly prohibits high-risk AI behaviors such as guessing missing vitals or inventing patient history.",
            "example": 'CONSTRAINTS: DO NOT invent vital signs... DO NOT assume missing facts... Mark missing data as Unmeasured.',
            "viva_point": "Directly reduces AI hallucinations by forcing the model to acknowledge unknown variables."
        },
        "Structured Output Prompting": {
            "title": "5. Structured Output Prompting",
            "tagline": "Tabular Schema & Rapid Scannability",
            "description": "Mandates an exact tabular structure and section headings for fast human review.",
            "example": 'OUTPUT FORMAT: Return a Markdown Table: | Patient ID | Priority | Key Obs | Missing Info | Reason |',
            "viva_point": "Transforms dense paragraphs into structured tables ready for rapid professional review."
        },
        "Few-Shot Prompting": {
            "title": "6. Few-Shot Prompting",
            "tagline": "Pattern Alignment & Schema Demonstration",
            "description": "Includes a small input-output demonstration demonstrating the expected formatting.",
            "example": 'FEW-SHOT EXAMPLE: Input: Patient A (Walking, scratch) -> Output: | Patient A | Lower-priority | ...',
            "viva_point": "Guarantees output formatting consistency across different LLM backends."
        },
        "Missing Information Detection": {
            "title": "7. Missing Information Detection",
            "tagline": "Transparency & Uncertainty Highlighting",
            "description": "Forces the AI to scan for and list missing critical vital signs or unmeasured physical observations.",
            "example": 'MISSING INFORMATION: Patient 01: Blood pressure, Oxygen saturation, Respiratory rate missing.',
            "viva_point": "Crucial clinical safety mechanism to prevent decisions based on incomplete medical data."
        }
    }
