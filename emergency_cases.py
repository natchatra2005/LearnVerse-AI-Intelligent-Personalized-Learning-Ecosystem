"""
Emergency Response Prompt Assistant - Scenario & Patient Data Module
Contains fictional mass-casualty scenarios and sample patient data for educational simulations.
"""

SCENARIOS = {
    "traffic_accident": {
        "title": "🚗 Scenario 1 — Road Traffic Accident (Bus & Car Collision)",
        "icon": "🚗",
        "type": "Road Traffic Collision",
        "description": "Fictional collision between a high-occupancy city bus and a sedan at a busy intersection. 10 patients require immediate structured evaluation.",
        "location": "Metropolitan Highway 104 & Main St",
        "patients": [
            {
                "id": "P01",
                "age": 45,
                "incident_type": "Road Traffic Accident",
                "consciousness": "Unresponsive",
                "breathing": "Abnormal breathing",
                "respiratory_rate": "Unmeasured",
                "pulse": "Weak pulse",
                "pulse_value": "Unmeasured",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Head injury"],
                "existing_conditions": "COVID-19",
                "additional_obs": "Bystanders state patient was restrained driver, unbelted during impact.",
                "missing": ["Blood pressure", "Exact pulse rate", "Respiratory rate", "Oxygen saturation", "GCS score"]
            },
            {
                "id": "P02",
                "age": 28,
                "incident_type": "Road Traffic Accident",
                "consciousness": "Alert",
                "breathing": "Normal",
                "respiratory_rate": "18/min",
                "pulse": "Normal pulse",
                "pulse_value": "78 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Visible injury"],
                "existing_conditions": "None reported",
                "additional_obs": "Walking at scene. Minor laceration on right forearm.",
                "missing": ["Full musculoskeletal assessment", "Tetanus status"]
            },
            {
                "id": "P03",
                "age": 52,
                "incident_type": "Road Traffic Accident",
                "consciousness": "Alert",
                "breathing": "Normal",
                "respiratory_rate": "22/min",
                "pulse": "Weak pulse",
                "pulse_value": "110 bpm",
                "bleeding": "Severe bleeding",
                "other_symptoms": ["Visible injury", "Pain reported"],
                "existing_conditions": "Hypertension",
                "additional_obs": "Active arterial bleeding from deep laceration on right thigh.",
                "missing": ["Blood pressure", "Hemoglobin / hematocrit", "Distal pulses"]
            },
            {
                "id": "P04",
                "age": 36,
                "incident_type": "Road Traffic Accident",
                "consciousness": "Confused",
                "breathing": "Difficulty breathing",
                "respiratory_rate": "32/min",
                "pulse": "Weak pulse",
                "pulse_value": "118 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Chest symptoms", "Pain reported"],
                "existing_conditions": "Asthma",
                "additional_obs": "Complaining of sharp chest pain with inspiration. Trachea midline.",
                "missing": ["Oxygen saturation", "Blood pressure", "Chest X-ray", "ECG"]
            },
            {
                "id": "P05",
                "age": 19,
                "incident_type": "Road Traffic Accident",
                "consciousness": "Alert",
                "breathing": "Normal",
                "respiratory_rate": "16/min",
                "pulse": "Normal pulse",
                "pulse_value": "82 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Fracture suspected", "Pain reported"],
                "existing_conditions": "None reported",
                "additional_obs": "Deformity and swelling of left lower leg. Distal foot warm.",
                "missing": ["Blood pressure", "Radiograph of left tibia/fibula"]
            },
            {
                "id": "P06",
                "age": "Unknown",
                "incident_type": "Road Traffic Accident",
                "consciousness": "Unresponsive",
                "breathing": "Not observed",
                "respiratory_rate": "Unknown",
                "pulse": "Unknown",
                "pulse_value": "Unknown",
                "bleeding": "Unknown",
                "other_symptoms": ["Head injury"],
                "existing_conditions": "Unknown",
                "additional_obs": "Extracted from crushed passenger side. Found slumped over wheel.",
                "missing": ["All vital signs", "Airway status", "Breathing check", "Pulse check", "GCS score"]
            },
            {
                "id": "P07",
                "age": 61,
                "incident_type": "Road Traffic Accident",
                "consciousness": "Alert",
                "breathing": "Normal",
                "respiratory_rate": "20/min",
                "pulse": "Normal pulse",
                "pulse_value": "90 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Chest symptoms"],
                "existing_conditions": "Coronary artery disease",
                "additional_obs": "Seatbelt sign across anterior chest wall. Mild sternal tenderness.",
                "missing": ["12-lead ECG", "Troponin level", "Blood pressure", "Chest CT"]
            },
            {
                "id": "P08",
                "age": 24,
                "incident_type": "Road Traffic Accident",
                "consciousness": "Alert",
                "breathing": "Normal",
                "respiratory_rate": "14/min",
                "pulse": "Normal pulse",
                "pulse_value": "72 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Visible injury"],
                "existing_conditions": "None reported",
                "additional_obs": "Walking independently. Superficial facial glass scratches.",
                "missing": ["Visual acuity test", "C-spine clearance"]
            },
            {
                "id": "P09",
                "age": 41,
                "incident_type": "Road Traffic Accident",
                "consciousness": "Confused",
                "breathing": "Normal",
                "respiratory_rate": "20/min",
                "pulse": "Normal pulse",
                "pulse_value": "88 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Head injury", "Seizure"],
                "existing_conditions": "Epilepsy",
                "additional_obs": "Brief 30-second tonic-clonic seizure observed post-collision by EMS.",
                "missing": ["Head CT", "Blood glucose level", "Anti-epileptic drug levels", "Blood pressure"]
            },
            {
                "id": "P10",
                "age": 33,
                "incident_type": "Road Traffic Accident",
                "consciousness": "Alert",
                "breathing": "Normal",
                "respiratory_rate": "16/min",
                "pulse": "Normal pulse",
                "pulse_value": "76 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": [],
                "existing_conditions": "None reported",
                "additional_obs": "Uninjured passenger from city bus. Denies pain or physical trauma.",
                "missing": ["Complete physical examination"]
            }
        ]
    },
    "building_collapse": {
        "title": "🏢 Scenario 2 — Building Collapse (Structural Emergency)",
        "icon": "🏢",
        "type": "Structural Emergency",
        "description": "Fictional partial collapse of a 4-story commercial building during structural renovation. 10 victims pulled from debris field.",
        "location": "Downtown Commercial Plaza - Zone B",
        "patients": [
            {
                "id": "P01",
                "age": 38,
                "incident_type": "Building Collapse",
                "consciousness": "Alert",
                "breathing": "Normal",
                "respiratory_rate": "24/min",
                "pulse": "Weak pulse",
                "pulse_value": "112 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Fracture suspected", "Pain reported"],
                "existing_conditions": "None reported",
                "additional_obs": "Left leg trapped beneath reinforced concrete block for 45 minutes. Severe pain upon release.",
                "missing": ["Distal pulse assessment", "Compartment pressure", "Serum potassium / CK", "Blood pressure"]
            },
            {
                "id": "P02",
                "age": 29,
                "incident_type": "Building Collapse",
                "consciousness": "Alert",
                "breathing": "Normal",
                "respiratory_rate": "16/min",
                "pulse": "Normal pulse",
                "pulse_value": "80 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Visible injury"],
                "existing_conditions": "None reported",
                "additional_obs": "Walked out of dust cloud independently. Facial dust coating and minor forehead abrasion.",
                "missing": ["Inhalation injury screen", "Fluorescein eye exam"]
            },
            {
                "id": "P03",
                "age": 55,
                "incident_type": "Building Collapse",
                "consciousness": "Unresponsive",
                "breathing": "Abnormal breathing",
                "respiratory_rate": "8/min",
                "pulse": "Weak pulse",
                "pulse_value": "54 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Head injury"],
                "existing_conditions": "Diabetes Type 2",
                "additional_obs": "Unconscious when extricated. Right pupil dilated (5mm) and non-reactive to light.",
                "missing": ["Emergency Head CT", "Blood glucose", "GCS score", "C-spine CT"]
            },
            {
                "id": "P04",
                "age": 47,
                "incident_type": "Building Collapse",
                "consciousness": "Confused",
                "breathing": "Difficulty breathing",
                "respiratory_rate": "30/min",
                "pulse": "Weak pulse",
                "pulse_value": "120 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Burn", "Chest symptoms"],
                "existing_conditions": "COPD",
                "additional_obs": "Heavy dust and smoke inhalation. Coughing up dark soot particulate. Audible inspiratory stridor.",
                "missing": ["Oxygen saturation", "Arterial blood gas", "Laryngoscopy airway evaluation", "Blood pressure"]
            },
            {
                "id": "P05",
                "age": 22,
                "incident_type": "Building Collapse",
                "consciousness": "Alert",
                "breathing": "Normal",
                "respiratory_rate": "18/min",
                "pulse": "Normal pulse",
                "pulse_value": "86 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Pain reported"],
                "existing_conditions": "None reported",
                "additional_obs": "Supporting left shoulder with right arm. Mild deformity over clavicle.",
                "missing": ["Clavicle and shoulder X-rays", "Blood pressure"]
            },
            {
                "id": "P06",
                "age": 64,
                "incident_type": "Building Collapse",
                "consciousness": "Unresponsive",
                "breathing": "Not observed",
                "respiratory_rate": "0/min",
                "pulse": "Weak pulse",
                "pulse_value": "35 bpm",
                "bleeding": "Severe bleeding",
                "other_symptoms": ["Head injury", "Chest symptoms"],
                "existing_conditions": "Hypertension",
                "additional_obs": "Severe crush trauma to torso and pelvic girdle. Massive hemorrhage noted.",
                "missing": ["Immediate CPR/Resuscitation protocol status", "EFAST ultrasound"]
            },
            {
                "id": "P07",
                "age": 31,
                "incident_type": "Building Collapse",
                "consciousness": "Alert",
                "breathing": "Normal",
                "respiratory_rate": "20/min",
                "pulse": "Normal pulse",
                "pulse_value": "92 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Visible injury", "Pain reported"],
                "existing_conditions": "None reported",
                "additional_obs": "Multiple dorsal hand abrasions and minor puncture wound on thigh.",
                "missing": ["Tetanus prophylaxis check", "Wound irrigation status"]
            },
            {
                "id": "P08",
                "age": 43,
                "incident_type": "Building Collapse",
                "consciousness": "Confused",
                "breathing": "Normal",
                "respiratory_rate": "22/min",
                "pulse": "Normal pulse",
                "pulse_value": "96 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Head injury"],
                "existing_conditions": "None reported",
                "additional_obs": "Repeatedly asking where he is. Small parietal scalp hematoma.",
                "missing": ["Head CT", "C-Spine immobilisation evaluation", "Blood pressure"]
            },
            {
                "id": "P09",
                "age": 50,
                "incident_type": "Building Collapse",
                "consciousness": "Alert",
                "breathing": "Normal",
                "respiratory_rate": "16/min",
                "pulse": "Normal pulse",
                "pulse_value": "74 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": [],
                "existing_conditions": "None reported",
                "additional_obs": "Escaped collapse uninjured. Anxious but ambulatory and physical exam unremarkable.",
                "missing": ["Routine baseline vitals"]
            },
            {
                "id": "P10",
                "age": 27,
                "incident_type": "Building Collapse",
                "consciousness": "Alert",
                "breathing": "Difficulty breathing",
                "respiratory_rate": "26/min",
                "pulse": "Normal pulse",
                "pulse_value": "104 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Chest symptoms", "Fracture suspected"],
                "existing_conditions": "Mild asthma",
                "additional_obs": "Tenderness over left 5th-7th ribs laterally. Pain worsens on deep breath.",
                "missing": ["Chest X-ray", "Oxygen saturation", "Blood pressure"]
            }
        ]
    },
    "industrial_incident": {
        "title": "🏭 Scenario 3 — Industrial Incident (Chemical Vapor Release)",
        "icon": "🏭",
        "type": "Chemical Hazard Release",
        "description": "Fictional rupture of an industrial solvent storage tank releasing toxic irritating chemical vapor across a plant floor. 10 workers exposed.",
        "location": "Chemical Processing Plant Unit 4",
        "patients": [
            {
                "id": "P01",
                "age": 34,
                "incident_type": "Industrial Incident",
                "consciousness": "Alert",
                "breathing": "Difficulty breathing",
                "respiratory_rate": "28/min",
                "pulse": "Normal pulse",
                "pulse_value": "108 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Burn", "Visible injury"],
                "existing_conditions": "Contact allergies",
                "additional_obs": "Direct chemical splash to face and eyes. Screaming with intense ocular burning and severe eyelid spasm.",
                "missing": ["Chemical SDS identification", "Decontamination / eye irrigation duration", "Visual acuity"]
            },
            {
                "id": "P02",
                "age": 49,
                "incident_type": "Industrial Incident",
                "consciousness": "Unresponsive",
                "breathing": "Abnormal breathing",
                "respiratory_rate": "6/min",
                "pulse": "Weak pulse",
                "pulse_value": "48 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Seizure"],
                "existing_conditions": "Unknown",
                "additional_obs": "Found collapsed near chemical vessel rupture point. Central cyanosis noted. Brief involuntary twitching.",
                "missing": ["Airway patency", "Oxygen saturation", "Chemical toxidrome identification", "Blood gas"]
            },
            {
                "id": "P03",
                "age": 42,
                "incident_type": "Industrial Incident",
                "consciousness": "Conscious",
                "breathing": "Difficulty breathing",
                "respiratory_rate": "34/min",
                "pulse": "Weak pulse",
                "pulse_value": "115 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Chest symptoms"],
                "existing_conditions": "Asthma",
                "additional_obs": "Severe diffuse wheezing and inspiratory tightness post chemical vapor inhalation.",
                "missing": ["Peak flow measurement", "Oxygen saturation", "Bronchodilator response", "Blood pressure"]
            },
            {
                "id": "P04",
                "age": 26,
                "incident_type": "Industrial Incident",
                "consciousness": "Alert",
                "breathing": "Normal",
                "respiratory_rate": "18/min",
                "pulse": "Normal pulse",
                "pulse_value": "84 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Burn"],
                "existing_conditions": "None reported",
                "additional_obs": "Ambulatory. Chemical erythema and localized chemical burn on both forearms.",
                "missing": ["Decontamination verification", "Total body surface area (TBSA) calculation"]
            },
            {
                "id": "P05",
                "age": 58,
                "incident_type": "Industrial Incident",
                "consciousness": "Alert",
                "breathing": "Normal",
                "respiratory_rate": "16/min",
                "pulse": "Normal pulse",
                "pulse_value": "78 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": [],
                "existing_conditions": "Hypertension",
                "additional_obs": "Mild dizziness and transient headache while standing outside plant boundary.",
                "missing": ["Neurological screen", "Blood pressure measurement"]
            },
            {
                "id": "P06",
                "age": 39,
                "incident_type": "Industrial Incident",
                "consciousness": "Confused",
                "breathing": "Difficulty breathing",
                "respiratory_rate": "26/min",
                "pulse": "Weak pulse",
                "pulse_value": "110 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Chest symptoms"],
                "existing_conditions": "None reported",
                "additional_obs": "Disoriented to time. Nausea and heavy diaphoresis observed.",
                "missing": ["Blood glucose", "Toxin exposure level", "Blood pressure", "ECG"]
            },
            {
                "id": "P07",
                "age": 23,
                "incident_type": "Industrial Incident",
                "consciousness": "Alert",
                "breathing": "Normal",
                "respiratory_rate": "16/min",
                "pulse": "Normal pulse",
                "pulse_value": "76 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Visible injury"],
                "existing_conditions": "None reported",
                "additional_obs": "Chemical splash onto safety boots. No skin contact reported.",
                "missing": ["Full clothing removal and skin inspection"]
            },
            {
                "id": "P08",
                "age": 51,
                "incident_type": "Industrial Incident",
                "consciousness": "Alert",
                "breathing": "Normal",
                "respiratory_rate": "20/min",
                "pulse": "Normal pulse",
                "pulse_value": "88 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Burn"],
                "existing_conditions": "Diabetes Type 2",
                "additional_obs": "Chemical aerosol contact with neck and throat skin. Mild erythema.",
                "missing": ["Subcutaneous emphysema check", "Blood glucose level"]
            },
            {
                "id": "P09",
                "age": 30,
                "incident_type": "Industrial Incident",
                "consciousness": "Alert",
                "breathing": "Normal",
                "respiratory_rate": "14/min",
                "pulse": "Normal pulse",
                "pulse_value": "72 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": [],
                "existing_conditions": "None reported",
                "additional_obs": "Plant safety officer present on scene. Wearing full respirator during evacuation.",
                "missing": ["Asymptomatic baseline exam"]
            },
            {
                "id": "P10",
                "age": 46,
                "incident_type": "Industrial Incident",
                "consciousness": "Confused",
                "breathing": "Normal",
                "respiratory_rate": "22/min",
                "pulse": "Normal pulse",
                "pulse_value": "94 bpm",
                "bleeding": "No severe bleeding observed",
                "other_symptoms": ["Seizure"],
                "existing_conditions": "Epilepsy",
                "additional_obs": "Reported brief absence-like confusion after chemical alarm sounded.",
                "missing": ["Neurological evaluation", "Serum electrolyte panel", "Blood pressure"]
            }
        ]
    }
}

def create_blank_patient(patient_id_str="P11"):
    """Generates a default blank patient structure for patient addition."""
    return {
        "id": patient_id_str,
        "age": 30,
        "incident_type": "Emergency Incident",
        "consciousness": "Alert",
        "breathing": "Normal",
        "respiratory_rate": "Unmeasured",
        "pulse": "Normal pulse",
        "pulse_value": "Unmeasured",
        "bleeding": "No severe bleeding observed",
        "other_symptoms": [],
        "existing_conditions": "None reported",
        "additional_obs": "New observation entry.",
        "missing": ["Vital signs", "Full clinical assessment"]
    }

def format_patient_summary_text(patient):
    """Formats a single patient dictionary into a readable text block."""
    symptoms = ", ".join(patient.get("other_symptoms", [])) if patient.get("other_symptoms") else "None specified"
    missing = ", ".join(patient.get("missing", [])) if patient.get("missing") else "Unmeasured data"
    
    text = (
        f"PATIENT ID: {patient['id']} (Age: {patient.get('age', 'Unknown')})\n"
        f"Consciousness: {patient.get('consciousness', 'Unknown')}\n"
        f"Breathing: {patient.get('breathing', 'Unknown')} (RR: {patient.get('respiratory_rate', 'Unmeasured')})\n"
        f"Circulation: {patient.get('pulse', 'Unknown')} (Pulse: {patient.get('pulse_value', 'Unmeasured')}), Bleeding: {patient.get('bleeding', 'Unknown')}\n"
        f"Other Symptoms: {symptoms}\n"
        f"Existing Conditions: {patient.get('existing_conditions', 'None reported')}\n"
        f"Additional Observations: {patient.get('additional_obs', 'None')}\n"
        f"Missing/Unmeasured Info: ⚠️ {missing}"
    )
    return text

def format_all_patients_text(patients_list):
    """Formats a list of patient dictionaries into a clean structured text representation for prompts."""
    return "\n\n---\n\n".join([format_patient_summary_text(p) for p in patients_list])
