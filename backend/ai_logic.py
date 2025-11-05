from transformers import pipeline
import re

# Load the model once
classifier = pipeline("zero-shot-classification", model="facebook/bart-large-mnli")

# Base labels
DEPARTMENTS = ["Electricity", "Roads", "Water", "Sanitation", "Gas", "Emergency", "General"]

# Smart keyword map for Jaipur's civic context
KEYWORD_MAP = {
    "Electricity": ["light", "power", "electric", "wire", "transformer", "bulb", "streetlight", "pole"],
    "Roads": ["road", "pothole", "traffic", "signal", "footpath", "construction", "accident"],
    "Water": ["water", "leak", "pipeline", "tap", "drainage", "sewage", "overflow", "tank"],
    "Sanitation": ["garbage", "waste", "clean", "toilet", "trash", "mosquito", "smell", "dustbin"],
    "Gas": ["gas", "leak", "cylinder", "lpg", "png", "flame", "explosion"],
    "Emergency": ["fire", "accident", "rescue", "drowning", "ambulance", "help", "injury"],
}

def rule_based_department(text):
    """Quick pattern match for obvious cases"""
    text_lower = text.lower()
    for dept, keywords in KEYWORD_MAP.items():
        for word in keywords:
            if re.search(rf"\b{word}\b", text_lower):
                return dept
    return None

def analyze_complaint(text):
    # Step 1: Try keyword override
    dept = rule_based_department(text)

    # Step 2: If unclear, use zero-shot classification with context
    if not dept:
        prompt = (
            f"This is a citizen complaint from Jaipur. "
            f"Which civic department should handle it? Options: {', '.join(DEPARTMENTS)}.\n\n"
            f"Complaint: {text}"
        )
        result = classifier(prompt, DEPARTMENTS)
        dept = result["labels"][0]

    # Step 3: Severity logic
    text_lower = text.lower()
    if any(x in text_lower for x in ["urgent", "help", "danger", "fire", "leak", "accident", "gas", "drowning"]):
        severity = "High"
    elif any(x in text_lower for x in ["not working", "broken", "delay", "pending", "slow", "problem"]):
        severity = "Medium"
    else:
        severity = "Low"

    return {"department": dept, "severity": severity}
