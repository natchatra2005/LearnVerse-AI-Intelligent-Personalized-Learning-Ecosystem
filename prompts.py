"""
Prompt templates and Prompt Engineering techniques definitions.
"""

from scenarios import format_patient_text

POOR_PROMPT_TEXT = "Help me deal with these patients."

BETTER_PROMPT_TEXT = "Analyze these patients and organize them by priority."

def get_poor_prompt(scenario_data):
    patients_txt = format_patient_text(scenario_data["patients"])
    return f"{POOR_PROMPT_TEXT}\n\nPatient Data:\n{patients_txt}"

def get_better_prompt(scenario_data):
    patients_txt = format_patient_text(scenario_data["patients"])
    return f"{BETTER_PROMPT_TEXT}\n\nPatient Data:\n{patients_txt}"

def get_engineered_prompt(scenario_data):
    patients_txt = format_patient_text(scenario_data["patients"])
    return f"""ROLE
Act as an Emergency-Response Information Assistant for an educational simulation.

CONTEXT
The following is a fictional mass-casualty scenario ({scenario_data['title']}).
Use ONLY the patient information supplied below.

PATIENT INFORMATION
{patients_txt}

TASK
1. Extract the supplied information for each patient.
2. Identify missing or unmeasured information explicitly.
3. Organize patients using standard educational triage concepts based solely on provided facts.
4. Explain the clinical basis for each category.
5. Produce a concise summary table formatted for rapid professional review.

CONSTRAINTS
- Do NOT invent vital signs, symptoms, or patient histories.
- Do NOT assume missing information.
- Clearly identify uncertainty and missing data.
- Do NOT diagnose patients or provide autonomous treatment instructions.
- Do NOT replace qualified medical judgment.

FEW-SHOT EXAMPLE FORMAT
Input Example:
Patient A: Walking, alert, minor scrape on knee.
Output Example:
| Patient | Priority Category | Observed Information | Missing Information | Reason / Basis |
| Patient A | Lower-priority example | Walking; alert; minor knee scrape | Complete musculoskeletal assessment | Patient is ambulatory and alert |

OUTPUT FORMAT
Return a Markdown table with the exact columns:
| Patient | Priority | Observed Information | Missing Information | Reason |
Followed by a prominent warning banner: '⚠️ Professional Review Required: This output is an educational simulation. A qualified emergency professional must verify all information and make all clinical decisions.'"""

def generate_custom_prompt(scenario_data, techniques_active):
    """
    Generates a prompt dynamically based on which of the 6 techniques are active.
    techniques_active is a dict with boolean values for keys:
    - 'role', 'context', 'decomposition', 'structured_output', 'constraints', 'few_shot'
    """
    patients_txt = format_patient_text(scenario_data["patients"])
    sections = []

    # Base instruction if no techniques are selected
    if not any(techniques_active.values()):
        return f"Help me deal with these patients.\n\n{patients_txt}"

    if techniques_active.get('role'):
        sections.append("ROLE:\nAct as an Emergency-Response Information Assistant for an educational simulation.")

    if techniques_active.get('context'):
        sections.append(f"CONTEXT:\nThis is a fictional mass-casualty educational simulation ({scenario_data['title']}). Use ONLY supplied patient data.")
    else:
        sections.append("CONTEXT:\nHere are some patients from an emergency event.")

    sections.append(f"PATIENT INFORMATION:\n{patients_txt}")

    if techniques_active.get('decomposition'):
        sections.append("TASK:\n1. Extract supplied patient info.\n2. Identify missing data.\n3. Organize by educational triage priority.\n4. Explain basis for category.\n5. Summarize for medical review.")
    else:
        sections.append("TASK:\nOrganize these patients by priority.")

    if techniques_active.get('constraints'):
        sections.append("CONSTRAINTS:\n- Do NOT invent vital signs or data.\n- Do NOT assume missing values.\n- Highlight uncertainty.\n- Do NOT diagnose or prescribe treatment.\n- Do NOT replace human medical judgment.")

    if techniques_active.get('few_shot'):
        sections.append("FEW-SHOT EXAMPLE:\nInput: Patient A: Walking, alert, minor scratch.\nOutput: | Patient A | Lower-priority | Walking; alert; scratch | Full exam | Patient ambulatory |")

    if techniques_active.get('structured_output'):
        sections.append("OUTPUT FORMAT:\nProvide a markdown table with columns: | Patient | Priority | Observed Information | Missing Information | Reason | followed by a mandatory safety review notice.")

    return "\n\n".join(sections)


TECHNIQUES_DETAILS = {
    "role": {
        "title": "① Role Prompting",
        "badge": "Authority & Boundary Control",
        "description": "Instructs the AI on its specific persona and operational boundary.",
        "example": '"You are an Emergency-Response Information Assistant for an educational simulation."',
        "why_it_helps": "Prevents the model from acting as an autonomous medical authority or providing dangerous clinical diagnoses."
    },
    "context": {
        "title": "② Context Prompting",
        "badge": "Domain Framing",
        "description": "Establishes the scenario background, constraints, and scope.",
        "example": '"This is a fictional mass-casualty simulation involving a highway traffic collision..."',
        "why_it_helps": "Keeps responses anchored to the provided scenario rather than treating the input as an unconstrained live medical query."
    },
    "decomposition": {
        "title": "③ Task Decomposition",
        "badge": "Step-by-Step Execution",
        "description": "Breaks down a vague request into discrete, sequential analysis steps.",
        "example": '1. Extract Info → 2. Find Missing Info → 3. Organize → 4. Explain Basis → 5. Summarize',
        "why_it_helps": "Ensures the AI evaluates every required dimension methodically instead of jumping straight to an unverified summary."
    },
    "structured_output": {
        "title": "④ Structured Output",
        "badge": "Readability & Standardization",
        "description": "Mandates an exact table or schema for the output.",
        "example": '| Patient | Priority | Observations | Missing Information | Reason |',
        "why_it_helps": "Enables busy emergency doctors to scan patient summaries rapidly without reading dense, unstructured paragraphs."
    },
    "constraints": {
        "title": "⑤ Constraint Prompting",
        "badge": "Safety & Hallucination Defense",
        "description": "Explicitly prohibits high-risk behaviors.",
        "example": '"DO NOT invent vitals. DO NOT assume missing values. DO NOT diagnose. FLAG uncertainty."',
        "why_it_helps": "Prevents dangerous AI hallucinations where missing blood pressure or respiratory rates are filled in with guessed values."
    },
    "few_shot": {
        "title": "⑥ Few-Shot Prompting",
        "badge": "Pattern Alignment",
        "description": "Provides a mini input-output demonstration of the expected format.",
        "example": 'Input: Patient A: Walking, alert -> Output: | A | Lower-priority | Walking | ...',
        "why_it_helps": "Guides the AI to strictly adhere to table schema and formatting conventions without deviation."
    }
}
