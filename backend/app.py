from flask import Flask, request, jsonify
from flask_cors import CORS
from ai_logic import analyze_complaint
from geo_logic import find_responsible_office

app = Flask(__name__)
CORS(app)

@app.route("/api/analyze", methods=["POST"])
@app.route("/api/analyze", methods=["POST"])
def analyze():
    data = request.get_json() or {}
    text = data.get("text", "").strip()
    lat = data.get("lat")
    lon = data.get("lon")

    if not text:
        return jsonify({"error": "Empty complaint"}), 400

    result = analyze_complaint(text)
    department = result.get("department", "General")
    severity = result.get("severity", "Medium")

    # Validate coordinates
    def valid_coord(x):
        try:
            x = float(x)
            # latitude between -90, 90; longitude between -180, 180
            return -90 <= x <= 90 or -180 <= x <= 180
        except (TypeError, ValueError):
            return False

    if valid_coord(lat) and valid_coord(lon):
        lat_f = float(lat)
        lon_f = float(lon)
        assigned = find_responsible_office(department, lat_f, lon_f)
    else:
        # Fallback: Jaipur center
        assigned = find_responsible_office(department, 26.9124, 75.7873)
        assigned["note"] = "Location not provided or invalid — using Jaipur center"

    out = {
        "department": department,
        "severity": severity,
        "assigned_office": assigned
    }

    return jsonify(out)

if __name__ == "__main__":
    app.run(port=5001, debug=True)
