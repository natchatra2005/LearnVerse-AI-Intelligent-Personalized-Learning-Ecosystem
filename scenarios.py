"""
Scenario definitions and patient data for the Emergency Response Prompt Assistant.
Contains 3 fictional mass-casualty scenarios designed for educational simulations.
"""

SCENARIOS = {
    "traffic_accident": {
        "title": "🚗 Scenario 1 — Traffic Accident (Bus & Car Collision)",
        "icon": "🚗",
        "description": "Fictional traffic accident involving a collision between a high-occupancy bus and a passenger car at an intersection. 5 injured patients brought in simultaneously.",
        "location": "Metropolitan Highway 104 Intersection",
        "patients": [
            {
                "id": "Patient 1",
                "observations": "Conscious; Difficulty breathing; Respiratory rate: 34/min",
                "ambulatory": False,
                "missing": "Blood pressure, oxygen saturation, heart rate"
            },
            {
                "id": "Patient 2",
                "observations": "Walking; Alert; Minor arm laceration",
                "ambulatory": True,
                "missing": "Full musculoskeletal assessment"
            },
            {
                "id": "Patient 3",
                "observations": "Unresponsive; Abnormal breathing reported by bystanders",
                "ambulatory": False,
                "missing": "Exact airway condition, spinal clearance, vital signs"
            },
            {
                "id": "Patient 4",
                "observations": "Conscious; Severe active arterial bleeding from lower right leg",
                "ambulatory": False,
                "missing": "Blood loss volume estimation, systemic vitals"
            },
            {
                "id": "Patient 5",
                "observations": "Alert; Complaining of wrist pain; No additional information provided",
                "ambulatory": True,
                "missing": "Mechanism of wrist injury, vital signs, systemic exam"
            }
        ]
    },
    "building_collapse": {
        "title": "🏢 Scenario 2 — Building Collapse (Structural Emergency)",
        "icon": "🏢",
        "description": "Fictional partial structural collapse of a commercial building during renovation. Emergency responders extracted multiple individuals.",
        "location": "Downtown Renovation Site - Zone B",
        "patients": [
            {
                "id": "Patient 1",
                "observations": "Extracted from debris; Left leg crushed under concrete block for 45 mins; Severe pain; Conscious",
                "ambulatory": False,
                "missing": "Distal pulses, compartment pressure, systemic blood pressure"
            },
            {
                "id": "Patient 2",
                "observations": "Walked out of building independently; Dust covered; Mild superficial facial cuts; Oriented to time and place",
                "ambulatory": True,
                "missing": "Inhalation risk assessment, eye examination"
            },
            {
                "id": "Patient 3",
                "observations": "Unconscious when found; Unequal pupils noticed by rescue team; Spontaneous breathing present",
                "ambulatory": False,
                "missing": "Respiratory rate, pulse rate, GCS score breakdown"
            },
            {
                "id": "Patient 4",
                "observations": "Conscious; Coughing up dark debris particles; Respiratory rate: 28/min; Stridor reported",
                "ambulatory": False,
                "missing": "Airway burn severity, pulse oximetry"
            },
            {
                "id": "Patient 5",
                "observations": "Alert; Holding left shoulder; Anxious; No visible bleeding",
                "ambulatory": True,
                "missing": "Shoulder x-ray indication, baseline vitals"
            }
        ]
    },
    "industrial_accident": {
        "title": "🏭 Scenario 3 — Industrial Incident (Chemical Vapor Release)",
        "icon": "🏭",
        "description": "Fictional release of irritating chemical solvent vapor inside a chemical processing plant packaging floor.",
        "location": "Industrial Park Chemical Unit 3",
        "patients": [
            {
                "id": "Patient 1",
                "observations": "Direct chemical vapor splash to face and eyes; Screaming in pain; Intense ocular tearing and eyelid spasm",
                "ambulatory": False,
                "missing": "Chemical identification SDS, duration of exposure, irrigation status"
            },
            {
                "id": "Patient 2",
                "observations": "Unresponsive on floor near vapor source; Respirations shallow and irregular (8/min); Central cyanosis noticed",
                "ambulatory": False,
                "missing": "Heart rate, pulse, precise chemical agent toxidrome"
            },
            {
                "id": "Patient 3",
                "observations": "Inhaled vapor; Tachypneic (RR: 32/min); Severe wheezing and chest tightness; Conscious",
                "ambulatory": False,
                "missing": "O2 saturation, prior asthmatic history"
            },
            {
                "id": "Patient 4",
                "observations": "Ambulatory; Complaining of chemical skin erythema on forearms; Nausea; Alert and oriented",
                "ambulatory": True,
                "missing": "Decontamination status, systemic absorption signs"
            },
            {
                "id": "Patient 5",
                "observations": "Alert; Mild dizziness and headache; Standing outside plant enclosure; Vitals unmeasured",
                "ambulatory": True,
                "missing": "Pulse rate, blood pressure, neurological screen"
            }
        ]
    }
}


def format_patient_text(patients):
    """Formats patient list into clear text string for prompts."""
    formatted = []
    for p in patients:
        formatted.append(f"{p['id']}\n- Status & Observations: {p['observations']}\n- Additional Info / Missing: {p['missing']}")
    return "\n\n".join(formatted)
