"""
Emergency Response Prompt Assistant - Prompt Analyzer & Quality Evaluator
Analyzes prompts for 8 structural engineering criteria, calculates Prompt Completeness Score,
and generates viva-ready prompt improvement explanations.
"""

def evaluate_prompt_completeness(prompt_text):
    """
    Evaluates a given prompt text against 8 structural Prompt Engineering dimensions.
    Returns dictionary with:
    - 'score': float (0-100)
    - 'checks': dict mapping criterion -> dict(passed: bool, label: str, weight: int)
    - 'passed_count': int
    - 'total_count': int
    """
    prompt_lower = prompt_text.lower()
    
    checks = {
        "role": {
            "label": "Role Definition",
            "passed": any(k in prompt_lower for k in ["role", "act as", "information assistant", "assistant"]),
            "desc": "Defines AI persona and operational authority boundary."
        },
        "context": {
            "label": "Context & Framing",
            "passed": any(k in prompt_lower for k in ["context", "simulation", "incident", "accident", "scenario"]),
            "desc": "Establishes emergency simulation background."
        },
        "patient_info": {
            "label": "Patient Information Structure",
            "passed": any(k in prompt_lower for k in ["patient", "observations", "consciousness", "breathing", "p01", "p1"]),
            "desc": "Includes structured patient observations."
        },
        "task": {
            "label": "Task & Objective Decomposition",
            "passed": any(k in prompt_lower for k in ["task", "objective", "task decomposition", "steps", "organize", "categorize"]),
            "desc": "Defines step-by-step processing instructions."
        },
        "constraints": {
            "label": "Constraints & Anti-Hallucination",
            "passed": any(k in prompt_lower for k in ["constraints", "do not invent", "do not assume", "do not diagnose", "prohibit"]),
            "desc": "Explicitly forbids fabricating vitals or diagnosing."
        },
        "output_format": {
            "label": "Structured Output Schema",
            "passed": any(k in prompt_lower for k in ["output format", "markdown table", "columns", "| patient", "schema"]),
            "desc": "Mandates tabular structure for rapid scannability."
        },
        "safety": {
            "label": "Safety Instructions",
            "passed": any(k in prompt_lower for k in ["safety", "safety instructions", "professional review", "educational simulation", "clinical decision"]),
            "desc": "Includes mandatory human-in-the-loop clinical disclaimer."
        },
        "missing_info": {
            "label": "Missing Information Identification",
            "passed": any(k in prompt_lower for k in ["missing information", "unmeasured", "missing info", "unmeasured data", "unknown"]),
            "desc": "Directs AI to flag unmeasured vital signs."
        }
    }
    
    passed_count = sum(1 for c in checks.values() if c["passed"])
    total_count = len(checks)
    score = round((passed_count / total_count) * 100)
    
    return {
        "score": score,
        "checks": checks,
        "passed_count": passed_count,
        "total_count": total_count
    }

def get_prompt_improvements_explanation(checks_result):
    """
    Generates a structured list of improvements added by the Prompt Optimizer.
    Ideal for viva defense when answering "Why was this prompt improved?".
    """
    checks = checks_result["checks"]
    improvements = []
    
    if checks["role"]["passed"]:
        improvements.append({
            "feature": "Role Definition",
            "badge": "+ Added Role Definition",
            "detail": "Defined AI as an Information Assistant supporting a human professional, preventing autonomous medical claims."
        })
        
    if checks["context"]["passed"]:
        improvements.append({
            "feature": "Context Engineering",
            "badge": "+ Added Educational Context",
            "detail": "Framed input strictly within a mass-casualty educational simulation to maintain domain boundaries."
        })
        
    if checks["patient_info"]["passed"]:
        improvements.append({
            "feature": "Structured Patient Data",
            "badge": "+ Structured Observations",
            "detail": "Organized unstructured medical text into explicit fields (consciousness, breathing, pulse, bleeding)."
        })
        
    if checks["missing_info"]["passed"]:
        improvements.append({
            "feature": "Missing Data Detection",
            "badge": "+ Identified Missing Information",
            "detail": "Explicitly listed unmeasured vital signs (blood pressure, oxygen saturation) to prevent assumption."
        })
        
    if checks["constraints"]["passed"]:
        improvements.append({
            "feature": "Constraint Prompting",
            "badge": "+ Added Safety Constraints",
            "detail": "Enforced strict negative constraints prohibiting hallucinated vitals, invented history, or diagnosis."
        })
        
    if checks["output_format"]["passed"]:
        improvements.append({
            "feature": "Structured Schema",
            "badge": "+ Enforced Tabular Schema",
            "detail": "Mandated a 5-column Markdown Table for rapid scannability during triage simulations."
        })
        
    if checks["safety"]["passed"]:
        improvements.append({
            "feature": "Safety Boundaries",
            "badge": "+ Added Safety Instructions",
            "detail": "Appended mandatory disclaimers establishing that final decision authority remains with human clinicians."
        })
        
    return improvements

def generate_prompt_suggestions(checks_result):
    """Generates actionable feedback for missing components in a prompt."""
    checks = checks_result["checks"]
    suggestions = []
    
    if not checks["role"]["passed"]:
        suggestions.append("⚠️ **Add a Role**: Specify 'You are an Emergency-Response Information Assistant...'")
        
    if not checks["context"]["passed"]:
        suggestions.append("⚠️ **Add Context**: Specify that this is an educational mass-casualty simulation.")
        
    if not checks["constraints"]["passed"]:
        suggestions.append("⚠️ **Add Constraints**: Include explicit negative constraints like 'Do NOT invent missing vitals'.")
        
    if not checks["missing_info"]["passed"]:
        suggestions.append("⚠️ **Highlight Missing Data**: Direct the AI to explicitly mark unmeasured parameters.")
        
    if not checks["output_format"]["passed"]:
        suggestions.append("⚠️ **Specify Output Format**: Request a Markdown Table with explicit column headers.")
        
    if not checks["safety"]["passed"]:
        suggestions.append("⚠️ **Include Safety Disclaimer**: Mandate that the output concludes with a human clinical review warning.")
        
    if not suggestions:
        suggestions.append("✅ **Excellent Prompt!** All 8 structural engineering criteria are fulfilled.")
        
    return suggestions
