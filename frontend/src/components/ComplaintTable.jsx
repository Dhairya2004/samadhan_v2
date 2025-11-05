export default function ComplaintTable({ complaints, onUpdate }) {
  return (
    <div className="overflow-x-auto mt-4">
      <table className="min-w-full bg-white shadow-md rounded-xl">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="py-2 px-4">User</th>
            <th className="py-2 px-4">Complaint</th>
            <th className="py-2 px-4">Severity</th>
            <th className="py-2 px-4">Status</th>
            <th className="py-2 px-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((c) => (
            <tr key={c.id} className="border-t text-sm text-gray-700">
              <td className="py-2 px-4">{c.name}</td>
              <td className="py-2 px-4">{c.text}</td>
              <td className="py-2 px-4">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    c.severity === "High"
                      ? "bg-red-100 text-red-700"
                      : c.severity === "Medium"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {c.severity}
                </span>
              </td>
              <td className="py-2 px-4 font-medium">{c.status}</td>
              <td className="py-2 px-4">
                <select
                  value={c.status}
                  onChange={(e) => onUpdate(c.id, e.target.value)}
                  className="border rounded-lg px-2 py-1"
                >
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Resolved</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
