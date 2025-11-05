import { useState, useEffect } from "react";
import ChatInput from "../components/ChatInput";

export default function CitizenPortal({ complaints, setComplaints }) {
  const [showPopup, setShowPopup] = useState(false);
  const [pendingComplaint, setPendingComplaint] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("complaints");
    if (saved) setComplaints(JSON.parse(saved));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    localStorage.setItem("complaints", JSON.stringify(complaints));
  }, [complaints]);

  const handleSubmit = async (data) => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const location = { lat: pos.coords.latitude, lon: pos.coords.longitude };
          analyzeComplaint(data, location);
        },
        (err) => {
          console.warn("Geo permission denied", err);
          analyzeComplaint(data, null);
        }
      );
    } else {
      analyzeComplaint(data, null);
    }
  };

  const analyzeComplaint = async (data, location) => {
    try {
      const res = await fetch("http://127.0.0.1:5001/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: data.text,
          lat: location?.lat,
          lon: location?.lon,
        }),
      });

      const result = await res.json();
      const { department, severity, assigned_office } = result;

      const newComplaint = {
        id: Date.now(),
        name: data.name || "Anonymous",
        text: data.text,
        image: data.image ? URL.createObjectURL(data.image) : null,
        severity: severity || "Medium",
        department: department || "General",
        assigned_office: assigned_office || {},
        location,
        status: "Pending",
        timestamp: new Date().toISOString(),
      };

      setPendingComplaint(newComplaint);
      setShowPopup(true);
    } catch (err) {
      console.error("AI/Geo error:", err);
      alert("Something went wrong while processing your complaint.");
    }
  };

  const confirmComplaint = () => {
    const updated = [pendingComplaint, ...complaints];
    setComplaints(updated);
    setShowPopup(false);
    setPendingComplaint(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-20 pt-16">
      <div className="px-4">
        <ChatInput onSubmit={handleSubmit} />
      </div>

      {/* confirmation popup */}
      {showPopup && pendingComplaint && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-lg">
            <h3 className="text-xl font-semibold mb-4 text-center">Confirm Your Complaint</h3>

            <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
            <select
              value={pendingComplaint.department}
              onChange={(e) => setPendingComplaint({ ...pendingComplaint, department: e.target.value })}
              className="border rounded-lg p-2 w-full mb-3"
            >
              <option>Electricity</option>
              <option>Roads</option>
              <option>Water</option>
              <option>Sanitation</option>
              <option>Gas</option>
              <option>Emergency</option>
              <option>General</option>
            </select>

            <label className="block text-sm font-medium text-gray-700 mb-1">Severity</label>
            <select
              value={pendingComplaint.severity}
              onChange={(e) => setPendingComplaint({ ...pendingComplaint, severity: e.target.value })}
              className="border rounded-lg p-2 w-full mb-4"
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <p className="text-sm text-gray-600 mb-1">
              <strong>Nearest Office:</strong> {pendingComplaint.assigned_office?.office || "Central Jaipur"}
            </p>
            <p className="text-sm text-gray-600 mb-1">
              <strong>Agency:</strong> {pendingComplaint.assigned_office?.agency || "—"}
            </p>
            <p className="text-sm text-gray-600 mb-2">
              <strong>Distance:</strong>{" "}
              {pendingComplaint.assigned_office?.distance_km != null
                ? `${pendingComplaint.assigned_office.distance_km} km`
                : "Not available"}
              {pendingComplaint.assigned_office?.note && (
                <span className="text-red-500 text-xs ml-2">({pendingComplaint.assigned_office.note})</span>
              )}
            </p>

            <div className="flex gap-3">
              <button onClick={confirmComplaint} className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                Confirm & Submit
              </button>
              <button onClick={() => setShowPopup(false)} className="flex-1 border rounded-lg py-2">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
