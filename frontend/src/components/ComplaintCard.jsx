export default function ComplaintCard({ complaint }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 mt-3 w-full max-w-md mx-auto">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-semibold text-gray-800">{complaint.text}</h3>
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
            complaint.severity === "High"
              ? "bg-red-100 text-red-700"
              : complaint.severity === "Medium"
              ? "bg-yellow-100 text-yellow-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {complaint.severity}
        </span>
      </div>

      <p className="text-sm text-gray-600"><strong>Department:</strong> {complaint.department}</p>

      {complaint.assigned_office && (
        <>
          <p className="text-sm text-gray-600 mt-1">
            <strong>Assigned Office:</strong> {complaint.assigned_office.office}
          </p>
          <p className="text-sm text-gray-600">
            <strong>Agency:</strong> {complaint.assigned_office.agency}
            {complaint.assigned_office.distance_km != null && (
              <span className="ml-2">• {complaint.assigned_office.distance_km} km</span>
            )}
            {complaint.assigned_office.note && (
              <span className="text-red-500 ml-2">({complaint.assigned_office.note})</span>
            )}
          </p>
        </>
      )}

      {complaint.image && (
        <img src={complaint.image} alt="Complaint" className="rounded-lg mt-2 max-h-48 object-cover" />
      )}

      <p className="text-sm mt-2 text-gray-600">
        Status: <span className="font-semibold">{complaint.status}</span>
      </p>
    </div>
  );
}
