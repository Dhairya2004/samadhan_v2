import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const userIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/149/149060.png",
  iconSize: [28, 28],
});

const officeIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [28, 28],
});

export default function MyComplaints({ complaints }) {
  if (!complaints || complaints.length === 0) {
    return <div className="text-center text-gray-500 mt-20">No complaints submitted yet.</div>;
  }

  return (
    <div className="p-4 mt-16">
      <h2 className="text-xl font-semibold mb-4">My Complaints</h2>
      <div className="space-y-4">
        {complaints.map((c) => {
          const hasLocation = !!(c.location && c.location.lat && c.location.lon);
          const officeHasCoords = !!(c.assigned_office && c.assigned_office.lat && c.assigned_office.lon);

          return (
            <div key={c.id} className="bg-white rounded-xl shadow-md p-4 border border-gray-200">
              <p className="text-sm text-gray-400 mb-1">Complaint ID: <span className="font-mono">{c.id}</span></p>
              <p className="text-gray-800 mb-1"><strong>Category:</strong> {c.department}</p>
              <p className="text-gray-800 mb-1"><strong>Severity:</strong> {c.severity}</p>
              <p className="text-gray-800 mb-1"><strong>Status:</strong> {c.status}</p>
              <p className="text-gray-800 mb-1"><strong>User Comment:</strong> {c.text}</p>
              <p className="text-gray-800 mb-1"><strong>Assigned Office:</strong> {c.assigned_office?.office || "Central Jaipur"}</p>
              <p className="text-gray-800 mb-1"><strong>Agency:</strong> {c.assigned_office?.agency || "—"}</p>
              {c.assigned_office?.distance_km != null && (
                <p className="text-gray-800 mb-1"><strong>Distance:</strong> {c.assigned_office.distance_km} km {c.assigned_office.note && <span className="text-red-500">({c.assigned_office.note})</span>}</p>
              )}
              <p className="text-xs text-gray-400 mt-2">Submitted on: {new Date(c.timestamp).toLocaleString()}</p>

              {hasLocation && (
                <div className="mt-3 border border-gray-300 rounded-lg overflow-hidden">
                  <MapContainer center={[c.location.lat, c.location.lon]} zoom={13} style={{ height: "220px", width: "100%" }} scrollWheelZoom={false}>
                    <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/">OSM</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                    <Marker position={[c.location.lat, c.location.lon]} icon={userIcon}><Popup>Your reported location</Popup></Marker>
                    {officeHasCoords && (
                      <Marker position={[c.assigned_office.lat, c.assigned_office.lon]} icon={officeIcon}><Popup>{c.assigned_office.office}</Popup></Marker>
                    )}
                  </MapContainer>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
