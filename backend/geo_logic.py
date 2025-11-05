import json
import math
import os

def haversine(lat1, lon1, lat2, lon2):
    R = 6371  # Earth radius in km
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = (
        math.sin(dlat / 2) ** 2
        + math.cos(math.radians(lat1))
        * math.cos(math.radians(lat2))
        * math.sin(dlon / 2) ** 2
    )
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return R * c

def load_offices():
    path = os.path.join(os.path.dirname(__file__), "geo_offices.json")
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)

def find_responsible_office(department, user_lat, user_lon):
    """
    Returns nearest office for given department.
    Always returns the nearest office (even if outside radius_km).
    Adds 'note' when the user is outside the office radius.
    """
    offices = load_offices()

    # Filter to department (case-insensitive)
    candidates = [o for o in offices if o.get("department", "").lower() == (department or "").lower()]

    # If no candidates for that department, fallback to all offices
    if not candidates:
        candidates = offices

    nearest = None
    min_dist = float("inf")

    for office in candidates:
        try:
            lat = float(office["lat"])
            lon = float(office["lon"])
        except Exception:
            continue
        dist = haversine(user_lat, user_lon, lat, lon)
        if dist < min_dist:
            min_dist = dist
            nearest = office

    if not nearest:
        # ultimate fallback
        return {"office": "Jaipur Central Office", "agency": department or "Authority", "distance_km": None}

    nearest_info = {
        "office": nearest.get("office"),
        "agency": nearest.get("agency"),
        "lat": nearest.get("lat"),
        "lon": nearest.get("lon"),
        "distance_km": round(min_dist, 2)
    }

    # add note if outside radius
    try:
        radius = float(nearest.get("radius_km", 0))
    except Exception:
        radius = 0

    if min_dist > radius:
        nearest_info["note"] = "Outside Jaipur jurisdiction"

    return nearest_info
